var Shelf=(()=>{var bc=Object.defineProperty;var ap=Object.getOwnPropertyDescriptor;var op=Object.getOwnPropertyNames;var lp=Object.prototype.hasOwnProperty;var cp=(i,t)=>{for(var e in t)bc(i,e,{get:t[e],enumerable:!0})},hp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of op(t))!lp.call(i,s)&&s!==e&&bc(i,s,{get:()=>t[s],enumerable:!(n=ap(t,s))||n.enumerable});return i};var up=i=>hp(bc({},"__esModule",{value:!0}),i);var pv={};cp(pv,{code:()=>sv,start:()=>fv});var Ju=0,ch=1,$u=2;var ks=1,Ku=2,wr=3,ys=0,Rn=1,bn=2,os=0,Tr=1,Ar=2,hh=3,uh=4,hl=5;var ls=100,Qu=101,ju=102,td=103,ed=104,nd=200,Ta=201,id=202,sd=203,dh=204,fh=205,rd=206,ad=207,od=208,ld=209,cd=210,hd=211,ud=212,dd=213,fd=214,Po=0,Io=1,Lo=2,hr=3,Do=4,No=5,Uo=6,Fo=7,ul=0,pd=1,md=2,qi=0,ph=1,mh=2,gh=3,Aa=4,xh=5,_h=6,vh=7;var yh=300,cs=301,Ms=302,Ra=303,Ca=304,Bi=1e3,Oi=1001,Oo=1002,ln=1003,dl=1004;var Mh=1005;var Dn=1006,gd=1007;var Hs=1008;var ei=1009,Sh=1010,bh=1011,Rr=1012,fl=1013,ui=1014,di=1015,fi=1016,pl=1017,ml=1018,Gs=1020,Eh=35902,wh=35899,Th=1021,Ah=1022,Ci=1023,zi=1026,Yi=1027,gl=1028,xl=1029,Ss=1030,_l=1031;var vl=1033,Pa=33776,Ia=33777,La=33778,Da=33779,yl=35840,Ml=35841,Sl=35842,bl=35843,El=36196,wl=37492,Tl=37496,Al=37488,Rl=37489,Na=37490,Cl=37491,Pl=37808,Il=37809,Ll=37810,Dl=37811,Nl=37812,Ul=37813,Fl=37814,Ol=37815,Bl=37816,zl=37817,kl=37818,Hl=37819,Gl=37820,Vl=37821,Wl=36492,Xl=36494,ql=36495,Yl=36283,Zl=36284,Ua=36285,Jl=36286;var Qr=2300,Bo=2301,Ao=2302,Jc=2303,$c=2400,Kc=2401,Qc=2402;var xd=3200;var Fa=0,_d=1,qn="",Mn="srgb",jr="srgb-linear",ta="linear",$e="srgb";var Ro=7680;var vd=519,yd=512,Md=513,Sd=514,Rh=515,bd=516,Ed=517,Ch=518,Ph=519,wd=35044,Ih=35048;var Lh="300 es",gi=2e3,ur=2001;function dp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var fp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fp.Float16Array=Float16Array);function pp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Td(){let i=dr("canvas");return i.style.display="block",i}var cu={},fr=null;function Dh(...i){let t="THREE."+i.shift();fr?fr("log",t,...i):console.log(t,...i)}function Ad(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ue(...i){i=Ad(i);let t="THREE."+i.shift();if(fr)fr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ce(...i){i=Ad(i);let t="THREE."+i.shift();if(fr)fr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function xi(...i){let t=i.join(" ");t in cu||(cu[t]=!0,ue(...i))}function Rd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Cd={[Po]:Po,[Lo]:Uo,[Do]:Do,[hr]:No,[Io]:Io,[Uo]:Lo,[Fo]:Fo,[No]:hr},ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hu=1234567,Zr=Math.PI/180,pr=180/Math.PI;function Vs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]+"-"+Gn[t&255]+Gn[t>>8&255]+"-"+Gn[t>>16&15|64]+Gn[t>>24&255]+"-"+Gn[e&63|128]+Gn[e>>8&255]+"-"+Gn[e>>16&255]+Gn[e>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function Te(i,t,e){return Math.max(t,Math.min(e,i))}function Nh(i,t){return(i%t+t)%t}function mp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function gp(i,t,e){return i!==t?(e-i)/(t-i):0}function Jr(i,t,e){return(1-e)*i+e*t}function xp(i,t,e,n){return Jr(i,t,1-Math.exp(-e*n))}function _p(i,t=1){return t-Math.abs(Nh(i,t*2)-t)}function vp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function yp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Mp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Sp(i,t){return i+Math.random()*(t-i)}function bp(i){return i*(.5-Math.random())}function Ep(i){i!==void 0&&(hu=i);let t=hu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wp(i){return i*Zr}function Tp(i){return i*pr}function Ap(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Rp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Oa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Cp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*h,o*c);break;default:ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Id(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Fh={DEG2RAD:Zr,RAD2DEG:pr,generateUUID:Vs,clamp:Te,euclideanModulo:Nh,mapLinear:mp,inverseLerp:gp,lerp:Jr,damp:xp,pingpong:_p,smoothstep:vp,smootherstep:yp,randInt:Mp,randFloat:Sp,randFloatSpread:bp,seededRandom:Ep,degToRad:wp,radToDeg:Tp,isPowerOfTwo:Ap,ceilPowerOfTwo:Rp,floorPowerOfTwo:Oa,setQuaternionFromProperEuler:Cp,normalize:Id,denormalize:Pd},St=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==m){let g=l*u+c*f+h*m+d*y;g<0&&(u=-u,f=-f,m=-m,y=-y,g=-g);let x=1-o;if(g<.9995){let b=Math.acos(g),R=Math.sin(b);x=Math.sin(x*b)/R,o=Math.sin(o*b)/R,l=l*x+u*o,c=c*x+f*o,h=h*x+m*o,d=d*x+y*o}else{l=l*x+u*o,c=c*x+f*o,h=h*x+m*o,d=d*x+y*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ec.copy(this).projectOnVector(t),this.sub(Ec)}reflect(t){return this.sub(Ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ec=new H,uu=new Nn,ge=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],y=s[0],g=s[3],x=s[6],b=s[1],R=s[4],E=s[7],C=s[2],w=s[5],p=s[8];return r[0]=a*y+o*b+l*C,r[3]=a*g+o*R+l*w,r[6]=a*x+o*E+l*p,r[1]=c*y+h*b+d*C,r[4]=c*g+h*R+d*w,r[7]=c*x+h*E+d*p,r[2]=u*y+f*b+m*C,r[5]=u*g+f*R+m*w,r[8]=u*x+f*E+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wc.makeScale(t,e)),this}rotate(t){return xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wc.makeRotation(-t)),this}translate(t,e){return xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wc=new ge,du=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pp(){let i={enabled:!0,workingColorSpace:jr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===$e&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$e&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qn?ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jr]:{primaries:t,whitePoint:n,transfer:ta,toXYZ:du,fromXYZ:fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:n,transfer:$e,toXYZ:du,fromXYZ:fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var Ne=Pp();function is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,zo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zs===void 0&&(Zs=dr("canvas")),Zs.width=t.width,Zs.height=t.height;let s=Zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=is(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(is(e[n]/255)*255):e[n]=is(e[n]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ip=0,mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Tc(s[a].image)):r.push(Tc(s[a]))}else r=Tc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var Lp=0,Ac=new H,Un=class i extends ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=Dn,a=Hs,o=Ci,l=ei,c=i.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Vs(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ac).x}get height(){return this.source.getSize(Ac).y}get depth(){return this.source.getSize(Ac).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bi:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case Oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bi:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case Oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=yh;Un.DEFAULT_ANISOTROPY=1;var Xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Te(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,E=(f+1)/2,C=(x+1)/2,w=(h+u)/4,p=(d+y)/4,v=(m+g)/4;return R>E&&R>C?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=w/n,r=p/n):E>C?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=w/s,r=v/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=p/r,s=v/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(d-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ko=class extends ki{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends ko{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ea=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ho=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ge=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,m,y,g)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,m,y,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=u,x[3]=f,x[7]=m,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Js.setFromMatrixColumn(t,0).length(),r=1/Js.setFromMatrixColumn(t,1).length(),a=1/Js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,y=c*d;e[0]=u+y*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,y=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,m=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,f=a*c,m=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dp,t,Np)}lookAt(t,e,n){let s=this.elements;return ai.subVectors(t,e),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),us.crossVectors(n,ai),us.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),us.crossVectors(n,ai)),us.normalize(),$a.crossVectors(ai,us),s[0]=us.x,s[4]=$a.x,s[8]=ai.x,s[1]=us.y,s[5]=$a.y,s[9]=ai.y,s[2]=us.z,s[6]=$a.z,s[10]=ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],y=n[6],g=n[10],x=n[14],b=n[3],R=n[7],E=n[11],C=n[15],w=s[0],p=s[4],v=s[8],T=s[12],S=s[1],A=s[5],N=s[9],L=s[13],B=s[2],G=s[6],q=s[10],O=s[14],J=s[3],X=s[7],et=s[11],V=s[15];return r[0]=a*w+o*S+l*B+c*J,r[4]=a*p+o*A+l*G+c*X,r[8]=a*v+o*N+l*q+c*et,r[12]=a*T+o*L+l*O+c*V,r[1]=h*w+d*S+u*B+f*J,r[5]=h*p+d*A+u*G+f*X,r[9]=h*v+d*N+u*q+f*et,r[13]=h*T+d*L+u*O+f*V,r[2]=m*w+y*S+g*B+x*J,r[6]=m*p+y*A+g*G+x*X,r[10]=m*v+y*N+g*q+x*et,r[14]=m*T+y*L+g*O+x*V,r[3]=b*w+R*S+E*B+C*J,r[7]=b*p+R*A+E*G+C*X,r[11]=b*v+R*N+E*q+C*et,r[15]=b*T+R*L+E*O+C*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],y=t[7],g=t[11],x=t[15],b=l*f-c*u,R=o*f-c*d,E=o*u-l*d,C=a*f-c*h,w=a*u-l*h,p=a*d-o*h;return e*(y*b-g*R+x*E)-n*(m*b-g*C+x*w)+s*(m*R-y*C+x*p)-r*(m*E-y*w+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],y=t[13],g=t[14],x=t[15],b=e*o-n*a,R=e*l-s*a,E=e*c-r*a,C=n*l-s*o,w=n*c-r*o,p=s*c-r*l,v=h*y-d*m,T=h*g-u*m,S=h*x-f*m,A=d*g-u*y,N=d*x-f*y,L=u*x-f*g,B=b*L-R*N+E*A+C*S-w*T+p*v;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/B;return t[0]=(o*L-l*N+c*A)*G,t[1]=(s*N-n*L-r*A)*G,t[2]=(y*p-g*w+x*C)*G,t[3]=(u*w-d*p-f*C)*G,t[4]=(l*S-a*L-c*T)*G,t[5]=(e*L-s*S+r*T)*G,t[6]=(g*E-m*p-x*R)*G,t[7]=(h*p-u*E+f*R)*G,t[8]=(a*N-o*S+c*v)*G,t[9]=(n*S-e*N-r*v)*G,t[10]=(m*w-y*E+x*b)*G,t[11]=(d*E-h*w-f*b)*G,t[12]=(o*T-a*A-l*v)*G,t[13]=(e*A-n*T+s*v)*G,t[14]=(y*R-m*C-g*b)*G,t[15]=(h*C-d*R+u*b)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,y=a*h,g=a*d,x=o*d,b=l*c,R=l*h,E=l*d,C=n.x,w=n.y,p=n.z;return s[0]=(1-(y+x))*C,s[1]=(f+E)*C,s[2]=(m-R)*C,s[3]=0,s[4]=(f-E)*w,s[5]=(1-(u+x))*w,s[6]=(g+b)*w,s[7]=0,s[8]=(m+R)*p,s[9]=(g-b)*p,s[10]=(1-(u+y))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Js.set(s[0],s[1],s[2]).length(),o=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Si.copy(this);let c=1/a,h=1/o,d=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=d,Si.elements[9]*=d,Si.elements[10]*=d,e.setFromRotationMatrix(Si),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=gi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===gi)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ur)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=gi,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===gi)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===ur)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Js=new H,Si=new Ge,Dp=new H(0,0,0),Np=new H(1,1,1),us=new H,$a=new H,ai=new H,pu=new Ge,mu=new Nn,li=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Up=0,gu=new H,$s=new Nn,Qi=new Ge,Ka=new H,Hr=new H,Fp=new H,Op=new Nn,xu=new H(1,0,0),_u=new H(0,1,0),vu=new H(0,0,1),yu={type:"added"},Bp={type:"removed"},Ks={type:"childadded",child:null},Rc={type:"childremoved",child:null},Cc=!0,Pc=!0,Sn=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new li,n=new Nn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new ge}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=Cc,this.matrixWorldAutoUpdate=Pc,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(xu,t)}rotateY(t){return this.rotateOnAxis(_u,t)}rotateZ(t){return this.rotateOnAxis(vu,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xu,t)}translateY(t){return this.translateOnAxis(_u,t)}translateZ(t){return this.translateOnAxis(vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ka.copy(t):Ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Hr,Ka,this.up):Qi.lookAt(Ka,Hr,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Qi),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yu),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bp),Rc.child=t,this.dispatchEvent(Rc),Rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yu),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,Fp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pc=t}};Sn.DEFAULT_UP=new H(0,1,0);var en=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},zp={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function Ic(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ne.workingColorSpace){if(t=Nh(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ic(a,r,t+1/3),this.g=Ic(a,r,t),this.b=Ic(a,r,t-1/3)}return Ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=Ld[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}copyLinearToSRGB(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return Ne.workingToColorSpace(Vn.copy(this),t),Math.round(Te(Vn.r*255,0,255))*65536+Math.round(Te(Vn.g*255,0,255))*256+Math.round(Te(Vn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(Vn.copy(this),e);let n=Vn.r,s=Vn.g,r=Vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(Vn.copy(this),e),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=Mn){Ne.workingToColorSpace(Vn.copy(this),t);let e=Vn.r,n=Vn.g,s=Vn.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(Ps),bi.s===0&&(bi.h=Ps.h),Ps.s===0&&(Ps.h=bi.h);let n=Jr(bi.h,Ps.h,e),s=Jr(bi.s,Ps.s,e),r=Jr(bi.l,Ps.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new te;te.NAMES=Ld;var Hi=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ei=new H,ji=new H,Lc=new H,ts=new H,Qs=new H,js=new H,Mu=new H,Dc=new H,Nc=new H,Uc=new H,Fc=new Xe,Oc=new Xe,Bc=new Xe,na=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ei.subVectors(t,e),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ei.subVectors(s,e),ji.subVectors(n,e),Lc.subVectors(t,e);let a=Ei.dot(Ei),o=Ei.dot(ji),l=Ei.dot(Lc),c=ji.dot(ji),h=ji.dot(Lc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(a,ts.y),l.addScaledVector(o,ts.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Fc.setScalar(0),Oc.setScalar(0),Bc.setScalar(0),Fc.fromBufferAttribute(t,e),Oc.fromBufferAttribute(t,n),Bc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Fc,r.x),a.addScaledVector(Oc,r.y),a.addScaledVector(Bc,r.z),a}static isFrontFacing(t,e,n,s){return Ei.subVectors(n,e),ji.subVectors(t,e),Ei.cross(ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ei.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Ei.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Qs.subVectors(s,n),js.subVectors(r,n),Dc.subVectors(t,n);let l=Qs.dot(Dc),c=js.dot(Dc);if(l<=0&&c<=0)return e.copy(n);Nc.subVectors(t,s);let h=Qs.dot(Nc),d=js.dot(Nc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Qs,a);Uc.subVectors(t,r);let f=Qs.dot(Uc),m=js.dot(Uc);if(m>=0&&f<=m)return e.copy(r);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(js,o);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Mu.subVectors(r,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(Mu,o);let x=1/(g+y+u);return a=y*x,o=u*x,e.copy(n).addScaledVector(Qs,a).addScaledVector(js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wi):wi.fromBufferAttribute(r,a),wi.applyMatrix4(t.matrixWorld),this.expandByPoint(wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qa.copy(n.boundingBox)),Qa.applyMatrix4(t.matrixWorld),this.union(Qa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,wi),wi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Gr),ja.subVectors(this.max,Gr),tr.subVectors(t.a,Gr),er.subVectors(t.b,Gr),nr.subVectors(t.c,Gr),!zc(kp,tr,er,nr,ja)))return!1;ds.subVectors(er,tr),fs.subVectors(nr,er),Is.subVectors(tr,nr);let e=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-Is.z,Is.y,ds.z,0,-ds.x,fs.z,0,-fs.x,Is.z,0,-Is.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-Is.y,Is.x,0];return zc(e,tr,er,nr,ja)?(to.crossVectors(ds,fs),e=[to.x,to.y,to.z],zc(e,tr,er,nr,ja)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},es=[new H,new H,new H,new H,new H,new H,new H,new H],wi=new H,Qa=new Gi,tr=new H,er=new H,nr=new H,ds=new H,fs=new H,Is=new H,Gr=new H,ja=new H,to=new H,Ls=new H,kp=[1,0,0,0,1,0,0,0,1];function zc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ls.fromArray(i,r);let o=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=t.dot(Ls),c=e.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var yn=new H,eo=new St,Hp=0,Tn=class extends ki{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wd,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=t!==void 0?Uh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Id(t,this.array)}};var ia=class extends Tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sa=class extends Tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ce=class extends Tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Gp=new Gi,Vr=new H,kc=new H,Ai=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);let e=Vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(kc)),this.expandByPoint(Vr.copy(t.center).sub(kc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vp=0,mi=new Ge,Hc=new Sn,ir=new H,oi=new Gi,Wr=new Gi,Ui=new H,no=new H,io=new H,rn=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dp(t)?sa:ia)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,n){return mi.makeTranslation(t,e,n),this.applyMatrix4(mi),this}scale(t,e,n){return mi.makeScale(t,e,n),this.applyMatrix4(mi),this}lookAt(t){return Hc.lookAt(t),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,oi.min),io.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(no),this.boundingBox.expandByPoint(io)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(no.addVectors(oi.min,Wr.min),io.addVectors(oi.max,Wr.max),oi.expandByPoint(no),oi.expandByPoint(io)):(oi.expandByPoint(Wr.min),oi.expandByPoint(Wr.max))}oi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ui.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ui));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ui.fromBufferAttribute(o,c),l&&(ir.fromBufferAttribute(t,c),Ui.add(ir)),s=Math.max(s,n.distanceToSquared(Ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)o[T]=new H,l[T]=new H;let h=new H,d=new H,u=new H,f=new St,m=new St,y=new St,g=new H,x=new H;function b(T,S,A){c[T]=c[S]=c[A]=1,h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,S),u.fromBufferAttribute(n,A),f.fromBufferAttribute(r,T),m.fromBufferAttribute(r,S),y.fromBufferAttribute(r,A),d.sub(h),u.sub(h),m.sub(f),y.sub(f);let N=1/(m.x*y.y-y.x*m.y);isFinite(N)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(N),x.copy(u).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(N),o[T].add(g),o[S].add(g),o[A].add(g),l[T].add(x),l[S].add(x),l[A].add(x))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let T=0,S=R.length;T<S;++T){let A=R[T],N=A.start,L=A.count;for(let B=N,G=Math.min(t.count,N+L);B<G;B+=3)b(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let E=new H,C=new H,w=new H,p=new H;function v(T){w.fromBufferAttribute(s,T),p.copy(w);let S=o[T];E.copy(S),E.sub(w.multiplyScalar(w.dot(S))).normalize(),E.lengthSq()===0&&(Math.abs(p.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(p,E).normalize()),C.crossVectors(p,S);let N=C.dot(l[T])<0?-1:1;a.setXYZW(T,E.x,E.y,E.z,N)}for(let T=0,S=n.count;T<S;++T)c[T]&&v(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,d=new H;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ui.fromBufferAttribute(t,e),Ui.normalize(),t.setXYZ(e,Ui.x,Ui.y,Ui.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let x=0;x<h;x++)u[m++]=c[f++]}return new Tn(u,h,d)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gc=new H,Wp=new H,Xp=new ge,Ti=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Gc.subVectors(n,e).cross(Wp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xp.getNormalMatrix(t),s=this.coplanarPoint(Gc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qp=0,Vi=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=Tr,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dh,this.blendDst=fh,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new St().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ns=new H,Vc=new H,so=new H,ro=new H,_r=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ns)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ns.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ns.copy(this.origin).addScaledVector(this.direction,e),ns.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vc.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),ro.copy(this.origin).sub(Vc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(so),o=ro.dot(this.direction),l=-ro.dot(so),c=ro.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Vc).addScaledVector(so,u),f}intersectSphere(t,e){if(t.radius<0)return null;ns.subVectors(t.center,this.origin);let n=ns.dot(this.direction),s=ns.dot(ns)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ns)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,y=e.y-a.y,g=e.z-a.z,x=n.x-a.x,b=n.y-a.y,R=n.z-a.z,E=Math.abs(l),C=Math.abs(c),w=Math.abs(h),p,v,T,S,A,N,L,B,G,q,O,J;if(E>=C&&E>=w?(T=l,N=d,G=m,J=x,l>=0?(p=c,v=h,S=u,A=f,L=y,B=g,q=b,O=R):(p=h,v=c,S=f,A=u,L=g,B=y,q=R,O=b)):C>=w?(T=c,N=u,G=y,J=b,c>=0?(p=h,v=l,S=f,A=d,L=g,B=m,q=R,O=x):(p=l,v=h,S=d,A=f,L=m,B=g,q=x,O=R)):(T=h,N=f,G=g,J=R,h>=0?(p=l,v=c,S=d,A=u,L=m,B=y,q=x,O=b):(p=c,v=l,S=u,A=d,L=y,B=m,q=b,O=x)),T===0)return null;let X=p/T,et=v/T,V=1/T,nt=S-X*N,ut=A-et*N,$=L-X*G,mt=B-et*G,wt=q-X*J,Nt=O-et*J,lt=wt*mt-Nt*$,Ut=nt*Nt-ut*wt,ne=$*ut-mt*nt;if(s){if(lt<0||Ut<0||ne<0)return null}else if((lt<0||Ut<0||ne<0)&&(lt>0||Ut>0||ne>0))return null;let Yt=lt+Ut+ne;if(Yt===0)return null;let Kt=V*(lt*N+Ut*G+ne*J);return(Yt>0?Kt<0:Kt>0)?null:this.at(Kt/Yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mn=class extends Vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Su=new Ge,Ds=new _r,ao=new Ai,bu=new H,oo=new H,lo=new H,co=new H,Eu=new H,wu=new H,Tu=new H,ho=new St,uo=new St,fo=new St,Wc=new Xe,po=new Xe,Au=new H,mo=new H,Ht=class extends Sn{constructor(t=new rn,e=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){po.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Wc.fromBufferAttribute(a[c],e),o?po.addScaledVector(Wc,d):po.addScaledVector(Wc.sub(n),d))}n.add(po)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),Ds.copy(t.ray).recast(t.near),!(ao.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(ao,bu)===null||Ds.origin.distanceToSquared(bu)>(t.far-t.near)**2))&&(Su.copy(r).invert(),Ds.copy(t.ray).applyMatrix4(Su),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ds)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let g=u[m],x=a[g.materialIndex],b=Math.max(g.start,f.start),R=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let E=b,C=R;E<C;E+=3){let w=o.getX(E),p=o.getX(E+1),v=o.getX(E+2);s=go(this,x,t,n,c,h,d,w,p,v),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=m,x=y;g<x;g+=3){let b=o.getX(g),R=o.getX(g+1),E=o.getX(g+2);s=go(this,a,t,n,c,h,d,b,R,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let g=u[m],x=a[g.materialIndex],b=Math.max(g.start,f.start),R=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let E=b,C=R;E<C;E+=3){let w=E,p=E+1,v=E+2;s=go(this,x,t,n,c,h,d,w,p,v),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=m,x=y;g<x;g+=3){let b=g,R=g+1,E=g+2;s=go(this,a,t,n,c,h,d,b,R,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Yp(i,t,e,n,s,r,a,o){let l;if(t.side===Rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ys,o),l===null)return null;mo.copy(o),mo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(mo);return c<e.near||c>e.far?null:{distance:c,point:mo.clone(),object:i}}function go(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,oo),i.getVertexAttribute("position",l,lo),i.getVertexAttribute("position",c,co);let h=Yp(i,t,e,n,oo,lo,co,Au);if(h){let d=new H;na.getBarycoord(Au,oo,lo,co,d),s&&(i.getVertexAttribute("uv",o,ho),i.getVertexAttribute("uv",l,uo),i.getVertexAttribute("uv",c,fo),h.uv=new St().addScaledVector(ho,d.x).addScaledVector(uo,d.y).addScaledVector(fo,d.z)),r&&(i.getVertexAttribute("uv1",o,ho),i.getVertexAttribute("uv1",l,uo),i.getVertexAttribute("uv1",c,fo),h.uv1=new St().addScaledVector(ho,d.x).addScaledVector(uo,d.y).addScaledVector(fo,d.z)),a&&(i.getVertexAttribute("normal",o,Eu),i.getVertexAttribute("normal",l,wu),i.getVertexAttribute("normal",c,Tu),h.normal=new H().addScaledVector(Eu,d.x).addScaledVector(wu,d.y).addScaledVector(Tu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new H,materialIndex:0};na.getNormal(oo,lo,co,u.normal),h.face=u,h.barycoord=d}return h}var Wi=class extends Un{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ln,h=ln,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ra=class extends Tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sr=new Ge,Ru=new Ge,xo=[],Cu=new Gi,Zp=new Ge,Xr=new Ht,qr=new Ai,aa=class extends Ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ra(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),Cu.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(Cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),qr.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),t.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),Ru.multiplyMatrices(n,sr),Xr.matrixWorld=Ru,Xr.raycast(t,xo);for(let a=0,o=xo.length;a<o;a++){let l=xo[a];l.instanceId=r,l.object=this,e.push(l)}xo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wi(new Float32Array(s*this.count),s,this.count,gl,di));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ns=new Ai,Jp=new St(.5,.5),_o=new H,ms=class{constructor(t=new Ti,e=new Ti,n=new Ti,s=new Ti,r=new Ti,a=new Ti){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],y=r[9],g=r[10],x=r[11],b=r[12],R=r[13],E=r[14],C=r[15];if(s[0].setComponents(c-a,f-h,x-m,C-b).normalize(),s[1].setComponents(c+a,f+h,x+m,C+b).normalize(),s[2].setComponents(c+o,f+d,x+y,C+R).normalize(),s[3].setComponents(c-o,f-d,x-y,C-R).normalize(),n)s[4].setComponents(l,u,g,E).normalize(),s[5].setComponents(c-l,f-u,x-g,C-E).normalize();else if(s[4].setComponents(c-l,f-u,x-g,C-E).normalize(),e===gi)s[5].setComponents(c+l,f+u,x+g,C+E).normalize();else if(e===ur)s[5].setComponents(l,u,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){Ns.center.set(0,0,0);let e=Jp.distanceTo(t.center);return Ns.radius=.7071067811865476+e,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_o.x=s.normal.x>0?t.max.x:t.min.x,_o.y=s.normal.y>0?t.max.y:t.min.y,_o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pu=new Ge,Go=class i{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ms),n[s].setFromProjectionMatrix(Pu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ms),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Vo=class extends Vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Iu=new Ge,jc=new _r,vo=new Ai,yo=new H,oa=class extends Sn{constructor(t=new rn,e=new Vo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,t.ray.intersectsSphere(vo)===!1)return;Iu.copy(s).invert(),jc.copy(t.ray).applyMatrix4(Iu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,y=f;m<y;m++){let g=c.getX(m);yo.fromBufferAttribute(d,g),Lu(yo,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,y=f;m<y;m++)yo.fromBufferAttribute(d,m),Lu(yo,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lu(i,t,e,n,s,r,a){let o=jc.distanceSqToPoint(i);if(o<e){let l=new H;jc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var la=class extends Un{constructor(t=[],e=cs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ss=class extends Un{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ri=class extends Un{constructor(t,e,n=ui,s,r,a,o=ln,l=ln,c,h=zi,d=1){if(h!==zi&&h!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ca=class extends Ri{constructor(t,e=ui,n=cs,s,r,a=ln,o=ln,l,c=zi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xn=class i extends rn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(d,2));function m(y,g,x,b,R,E,C,w,p,v,T){let S=E/p,A=C/v,N=E/2,L=C/2,B=w/2,G=p+1,q=v+1,O=0,J=0,X=new H;for(let et=0;et<q;et++){let V=et*A-L;for(let nt=0;nt<G;nt++){let ut=nt*S-N;X[y]=ut*b,X[g]=V*R,X[x]=B,c.push(X.x,X.y,X.z),X[y]=0,X[g]=0,X[x]=w>0?1:-1,h.push(X.x,X.y,X.z),d.push(nt/p),d.push(1-et/v),O+=1}}for(let et=0;et<v;et++)for(let V=0;V<p;V++){let nt=u+V+G*et,ut=u+V+G*(et+1),$=u+(V+1)+G*(et+1),mt=u+(V+1)+G*et;l.push(nt,ut,mt),l.push(ut,$,mt),J+=6}o.addGroup(f,J,T),f+=J,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var vr=class i extends rn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new H,h=new St;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_i=class i extends rn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,y=[],g=n/2,x=0;b(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(u,3)),this.setAttribute("uv",new Ce(f,2));function b(){let E=new H,C=new H,w=0,p=(e-t)/n;for(let v=0;v<=r;v++){let T=[],S=v/r,A=S*(e-t)+t;for(let N=0;N<=s;N++){let L=N/s,B=L*l+o,G=Math.sin(B),q=Math.cos(B);C.x=A*G,C.y=-S*n+g,C.z=A*q,d.push(C.x,C.y,C.z),E.set(G,p,q).normalize(),u.push(E.x,E.y,E.z),f.push(L,1-S),T.push(m++)}y.push(T)}for(let v=0;v<s;v++)for(let T=0;T<r;T++){let S=y[T][v],A=y[T+1][v],N=y[T+1][v+1],L=y[T][v+1];(t>0||T!==0)&&(h.push(S,A,L),w+=3),(e>0||T!==r-1)&&(h.push(A,N,L),w+=3)}c.addGroup(x,w,0),x+=w}function R(E){let C=m,w=new St,p=new H,v=0,T=E===!0?t:e,S=E===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,g*S,0),u.push(0,S,0),f.push(.5,.5),m++;let A=m;for(let N=0;N<=s;N++){let B=N/s*l+o,G=Math.cos(B),q=Math.sin(B);p.x=T*q,p.y=g*S,p.z=T*G,d.push(p.x,p.y,p.z),u.push(0,S,0),w.x=G*.5+.5,w.y=q*.5*S+.5,f.push(w.x,w.y),m++}for(let N=0;N<s;N++){let L=C+N,B=A+N;E===!0?h.push(B,B+1,L):h.push(B+1,B,L),v+=3}c.addGroup(x,v,E===!0?1:2),x+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new St:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],a=[],o=new H,l=new Ge;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Te(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Te(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},yr=class extends ci{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new St){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wo=class extends yr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Oh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Du=new H,Nu=new H,Xc=new Oh,qc=new Oh,Yc=new Oh,Xo=class extends ci{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Nu.subVectors(s[0],s[1]).add(s[0]),c=Nu);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Du.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Du),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Xc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,y,g),qc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,y,g),Yc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(Xc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),qc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Yc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Xc.calc(l),qc.calc(l),Yc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function $p(i,t){let e=1-i;return e*e*t}function Kp(i,t){return 2*(1-i)*i*t}function Qp(i,t){return i*i*t}function $r(i,t,e,n){return $p(i,t)+Kp(i,e)+Qp(i,n)}function jp(i,t){let e=1-i;return e*e*e*t}function tm(i,t){let e=1-i;return 3*e*e*i*t}function em(i,t){return 3*(1-i)*i*i*t}function nm(i,t){return i*i*i*t}function Kr(i,t,e,n,s){return jp(i,t)+tm(i,e)+em(i,n)+nm(i,s)}var ua=class extends ci{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Kr(t,s.x,r.x,a.x,o.x),Kr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qo=class extends ci{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Kr(t,s.x,r.x,a.x,o.x),Kr(t,s.y,r.y,a.y,o.y),Kr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},da=class extends ci{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends ci{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends ci{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($r(t,s.x,r.x,a.x),$r(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends ci{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($r(t,s.x,r.x,a.x),$r(t,s.y,r.y,a.y),$r(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Uu(o,l.x,c.x,h.x,d.x),Uu(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},th=Object.freeze({__proto__:null,ArcCurve:Wo,CatmullRomCurve3:Xo,CubicBezierCurve:ua,CubicBezierCurve3:qo,EllipseCurve:yr,LineCurve:da,LineCurve3:Yo,QuadraticBezierCurve:fa,QuadraticBezierCurve3:Zo,SplineCurve:pa}),Jo=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new th[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new th[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},gs=class extends Jo{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new da(this.currentPoint.clone(),new St(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new fa(this.currentPoint.clone(),new St(t,e),new St(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ua(this.currentPoint.clone(),new St(t,e),new St(n,s),new St(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new pa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new yr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xi=class extends gs{constructor(t){super(t),this.uuid=Vs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new gs().fromJSON(s))}return this}};function im(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Dd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=lm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],m=i[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ma(r,a,e,o,l,c,0),a}function Dd(i,t,e,n,s){let r;if(s===vm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Fu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Fu(a/n|0,i[a],i[a+1],r);return r&&Mr(r,r.next)&&(xa(r),r=r.next),r}function Fs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Mr(e,e.next)||pn(e.prev,e,e.next)===0)){if(xa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ma(i,t,e,n,s,r,a){if(!i)return;!a&&r&&fm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?rm(i,n,s,r):sm(i)){t.push(l.i,i.i,c.i),xa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=am(Fs(i),t),ma(i,t,e,n,s,r,2)):a===2&&om(i,t,e,n,s,r):ma(Fs(i),t,e,n,s,r,1);break}}}function sm(i){let t=i.prev,e=i,n=i.next;if(pn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Yr(s,o,r,l,a,c,m.x,m.y)&&pn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function rm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(pn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),m=Math.min(h,d,u),y=Math.max(o,l,c),g=Math.max(h,d,u),x=eh(f,m,t,e,n),b=eh(y,g,t,e,n),R=i.prevZ,E=i.nextZ;for(;R&&R.z>=x&&E&&E.z<=b;){if(R.x>=f&&R.x<=y&&R.y>=m&&R.y<=g&&R!==s&&R!==a&&Yr(o,h,l,d,c,u,R.x,R.y)&&pn(R.prev,R,R.next)>=0||(R=R.prevZ,E.x>=f&&E.x<=y&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&Yr(o,h,l,d,c,u,E.x,E.y)&&pn(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;R&&R.z>=x;){if(R.x>=f&&R.x<=y&&R.y>=m&&R.y<=g&&R!==s&&R!==a&&Yr(o,h,l,d,c,u,R.x,R.y)&&pn(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;E&&E.z<=b;){if(E.x>=f&&E.x<=y&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&Yr(o,h,l,d,c,u,E.x,E.y)&&pn(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function am(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Mr(n,s)&&Ud(n,e,e.next,s)&&ga(n,s)&&ga(s,n)&&(t.push(n.i,e.i,s.i),xa(e),xa(e.next),e=i=s),e=e.next}while(e!==i);return Fs(e)}function om(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gm(a,o)){let l=Fd(a,o);a=Fs(a,a.next),l=Fs(l,l.next),ma(a,t,e,n,s,r,0),ma(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function lm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Dd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(mm(c))}s.sort(cm);for(let r=0;r<s.length;r++)e=hm(s[r],e);return e}function cm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function hm(i,t){let e=um(i,t);if(!e)return t;let n=Fd(e,i);return Fs(n,n.next),Fs(e,e.next)}function um(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Mr(i,e))return e;do{if(Mr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Nd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);ga(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&dm(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function dm(i,t){return pn(i.prev,i,t.prev)<0&&pn(t.next,i,i.next)<0}function fm(i,t,e,n){let s=i;do s.z===0&&(s.z=eh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pm(s)}function pm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function eh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function mm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Nd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Yr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Nd(i,t,e,n,s,r,a,o)}function gm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!xm(i,t)&&(ga(i,t)&&ga(t,i)&&_m(i,t)&&(pn(i.prev,i,t.prev)||pn(i,t.prev,t))||Mr(i,t)&&pn(i.prev,i,i.next)>0&&pn(t.prev,t,t.next)>0)}function pn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Mr(i,t){return i.x===t.x&&i.y===t.y}function Ud(i,t,e,n){let s=So(pn(i,t,e)),r=So(pn(i,t,n)),a=So(pn(e,n,i)),o=So(pn(e,n,t));return!!(s!==r&&a!==o||s===0&&Mo(i,e,t)||r===0&&Mo(i,n,t)||a===0&&Mo(e,i,n)||o===0&&Mo(e,t,n))}function Mo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function So(i){return i>0?1:i<0?-1:0}function xm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ud(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ga(i,t){return pn(i.prev,i,i.next)<0?pn(i,t,i.next)>=0&&pn(i,i.prev,t)>=0:pn(i,t,i.prev)<0||pn(i,i.next,t)<0}function _m(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Fd(i,t){let e=nh(i.i,i.x,i.y),n=nh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Fu(i,t,e,n){let s=nh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ih=class{static triangulate(t,e,n=2){return im(t,e,n)}},Us=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ou(t),Bu(n,t);let a=t.length;e.forEach(Ou);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Bu(n,e[l]);let o=ih.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ou(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Bu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var rs=class i extends rn{constructor(t=new Xi([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ce(s,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:ym,R,E=!1,C,w,p,v;if(x){R=x.getSpacedPoints(h),E=!0,u=!1;let it=x.isCatmullRomCurve3?x.closed:!1;C=x.computeFrenetFrames(h,it),w=new H,p=new H,v=new H}u||(g=0,f=0,m=0,y=0);let T=o.extractPoints(c),S=T.shape,A=T.holes;!Us.isClockWise(S)&&(S=S.reverse());for(let it=0,Mt=A.length;it<Mt;it++){let dt=A[it];Us.isClockWise(dt)&&(A[it]=dt.reverse())}function L(it){let dt=10000000000000001e-36,Rt=it[0];for(let bt=1;bt<=it.length;bt++){let oe=bt%it.length,vt=it[oe],Ct=vt.x-Rt.x,Gt=vt.y-Rt.y,he=Ct*Ct+Gt*Gt,z=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(Rt.x),Math.abs(Rt.y)),Oe=dt*z*z;if(he<=Oe){it.splice(oe,1),bt--;continue}Rt=vt}}L(S),A.forEach(L);let B=A.length,G=S;for(let it=0;it<B;it++){let Mt=A[it];S=S.concat(Mt)}function q(it,Mt,dt){return Mt||ce("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(Mt,dt)}let O=S.length;function J(it,Mt,dt){let Rt,bt,oe,vt=it.x-Mt.x,Ct=it.y-Mt.y,Gt=dt.x-it.x,he=dt.y-it.y,z=vt*vt+Ct*Ct,Oe=vt*he-Ct*Gt;if(Math.abs(Oe)>Number.EPSILON){let ie=Math.sqrt(z),pe=Math.sqrt(Gt*Gt+he*he),yt=Mt.x-Ct/ie,Ie=Mt.y+vt/ie,ee=dt.x-he/pe,se=dt.y+Gt/pe,I=((ee-yt)*he-(se-Ie)*Gt)/(vt*he-Ct*Gt);Rt=yt+vt*I-it.x,bt=Ie+Ct*I-it.y;let M=Rt*Rt+bt*bt;if(M<=2)return new St(Rt,bt);oe=Math.sqrt(M/2)}else{let ie=!1;vt>Number.EPSILON?Gt>Number.EPSILON&&(ie=!0):vt<-Number.EPSILON?Gt<-Number.EPSILON&&(ie=!0):Math.sign(Ct)===Math.sign(he)&&(ie=!0),ie?(Rt=-Ct,bt=vt,oe=Math.sqrt(z)):(Rt=vt,bt=Ct,oe=Math.sqrt(z/2))}return new St(Rt/oe,bt/oe)}let X=[];for(let it=0,Mt=G.length,dt=Mt-1,Rt=it+1;it<Mt;it++,dt++,Rt++)dt===Mt&&(dt=0),Rt===Mt&&(Rt=0),X[it]=J(G[it],G[dt],G[Rt]);let et=[],V,nt=X.concat();for(let it=0,Mt=B;it<Mt;it++){let dt=A[it];V=[];for(let Rt=0,bt=dt.length,oe=bt-1,vt=Rt+1;Rt<bt;Rt++,oe++,vt++)oe===bt&&(oe=0),vt===bt&&(vt=0),V[Rt]=J(dt[Rt],dt[oe],dt[vt]);et.push(V),nt=nt.concat(V)}let ut;if(g===0)ut=Us.triangulateShape(G,A);else{let it=[],Mt=[];for(let dt=0;dt<g;dt++){let Rt=dt/g,bt=f*Math.cos(Rt*Math.PI/2),oe=m*Math.sin(Rt*Math.PI/2)+y;for(let vt=0,Ct=G.length;vt<Ct;vt++){let Gt=q(G[vt],X[vt],oe);Ut(Gt.x,Gt.y,-bt),Rt===0&&it.push(Gt)}for(let vt=0,Ct=B;vt<Ct;vt++){let Gt=A[vt];V=et[vt];let he=[];for(let z=0,Oe=Gt.length;z<Oe;z++){let ie=q(Gt[z],V[z],oe);Ut(ie.x,ie.y,-bt),Rt===0&&he.push(ie)}Rt===0&&Mt.push(he)}}ut=Us.triangulateShape(it,Mt)}let $=ut.length,mt=m+y;for(let it=0;it<O;it++){let Mt=u?q(S[it],nt[it],mt):S[it];E?(p.copy(C.normals[0]).multiplyScalar(Mt.x),w.copy(C.binormals[0]).multiplyScalar(Mt.y),v.copy(R[0]).add(p).add(w),Ut(v.x,v.y,v.z)):Ut(Mt.x,Mt.y,0)}for(let it=1;it<=h;it++)for(let Mt=0;Mt<O;Mt++){let dt=u?q(S[Mt],nt[Mt],mt):S[Mt];E?(p.copy(C.normals[it]).multiplyScalar(dt.x),w.copy(C.binormals[it]).multiplyScalar(dt.y),v.copy(R[it]).add(p).add(w),Ut(v.x,v.y,v.z)):Ut(dt.x,dt.y,d/h*it)}for(let it=g-1;it>=0;it--){let Mt=it/g,dt=f*Math.cos(Mt*Math.PI/2),Rt=m*Math.sin(Mt*Math.PI/2)+y;for(let bt=0,oe=G.length;bt<oe;bt++){let vt=q(G[bt],X[bt],Rt);Ut(vt.x,vt.y,d+dt)}for(let bt=0,oe=A.length;bt<oe;bt++){let vt=A[bt];V=et[bt];for(let Ct=0,Gt=vt.length;Ct<Gt;Ct++){let he=q(vt[Ct],V[Ct],Rt);E?Ut(he.x,he.y+R[h-1].y,R[h-1].x+dt):Ut(he.x,he.y,d+dt)}}}wt(),Nt();function wt(){let it=s.length/3;if(u){let Mt=0,dt=O*Mt;for(let Rt=0;Rt<$;Rt++){let bt=ut[Rt];ne(bt[2]+dt,bt[1]+dt,bt[0]+dt)}Mt=h+g*2,dt=O*Mt;for(let Rt=0;Rt<$;Rt++){let bt=ut[Rt];ne(bt[0]+dt,bt[1]+dt,bt[2]+dt)}}else{for(let Mt=0;Mt<$;Mt++){let dt=ut[Mt];ne(dt[2],dt[1],dt[0])}for(let Mt=0;Mt<$;Mt++){let dt=ut[Mt];ne(dt[0]+O*h,dt[1]+O*h,dt[2]+O*h)}}n.addGroup(it,s.length/3-it,0)}function Nt(){let it=s.length/3,Mt=0;lt(G,Mt),Mt+=G.length;for(let dt=0,Rt=A.length;dt<Rt;dt++){let bt=A[dt];lt(bt,Mt),Mt+=bt.length}n.addGroup(it,s.length/3-it,1)}function lt(it,Mt){let dt=it.length;for(;--dt>=0;){let Rt=dt,bt=dt-1;bt<0&&(bt=it.length-1);for(let oe=0,vt=h+g*2;oe<vt;oe++){let Ct=O*oe,Gt=O*(oe+1),he=Mt+Rt+Ct,z=Mt+bt+Ct,Oe=Mt+bt+Gt,ie=Mt+Rt+Gt;Yt(he,z,Oe,ie)}}}function Ut(it,Mt,dt){l.push(it),l.push(Mt),l.push(dt)}function ne(it,Mt,dt){Kt(it),Kt(Mt),Kt(dt);let Rt=s.length/3,bt=b.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);re(bt[0]),re(bt[1]),re(bt[2])}function Yt(it,Mt,dt,Rt){Kt(it),Kt(Mt),Kt(Rt),Kt(Mt),Kt(dt),Kt(Rt);let bt=s.length/3,oe=b.generateSideWallUV(n,s,bt-6,bt-3,bt-2,bt-1);re(oe[0]),re(oe[1]),re(oe[3]),re(oe[1]),re(oe[2]),re(oe[3])}function Kt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function re(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Mm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new th[s.type]().fromJSON(s)),new i(n,t.options)}},ym={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new St(r,a),new St(o,l),new St(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],y=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new St(a,1-l),new St(c,1-d),new St(u,1-m),new St(y,1-x)]:[new St(o,1-l),new St(h,1-d),new St(f,1-m),new St(g,1-x)]}};function Mm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var cn=class i extends rn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],y=[],g=[];for(let x=0;x<h;x++){let b=x*u-a;for(let R=0;R<c;R++){let E=R*d-r;m.push(E,-b,0),y.push(0,0,1),g.push(R/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let b=0;b<o;b++){let R=b+c*x,E=b+c*(x+1),C=b+1+c*(x+1),w=b+1+c*x;f.push(R,E,w),f.push(E,C,w)}this.setIndex(f),this.setAttribute("position",new Ce(m,3)),this.setAttribute("normal",new Ce(y,3)),this.setAttribute("uv",new Ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Os=class i extends rn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new H,m=new St;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let x=r+g/n*a;f.x=d*Math.cos(x),f.y=d*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let y=0;y<s;y++){let g=y*(n+1);for(let x=0;x<n;x++){let b=x+g,R=b,E=b+n+1,C=b+n+2,w=b+1;o.push(R,E,w),o.push(E,C,w)}}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var as=class i extends rn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new H,u=new H,f=[],m=[],y=[],g=[];for(let x=0;x<=n;x++){let b=[],R=x/n,E=a+R*o,C=t*Math.cos(E),w=Math.sqrt(t*t-C*C),p=0;x===0&&a===0?p=.5/e:x===n&&l===Math.PI&&(p=-.5/e);for(let v=0;v<=e;v++){let T=v/e,S=s+T*r;d.x=-w*Math.cos(S),d.y=C,d.z=w*Math.sin(S),m.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),g.push(T+p,1-R),b.push(c++)}h.push(b)}for(let x=0;x<n;x++)for(let b=0;b<e;b++){let R=h[x][b+1],E=h[x][b],C=h[x+1][b],w=h[x+1][b+1];(x!==0||a>0)&&f.push(R,E,w),(x!==n-1||l<Math.PI)&&f.push(E,C,w)}this.setIndex(f),this.setAttribute("position",new Ce(m,3)),this.setAttribute("normal",new Ce(y,3)),this.setAttribute("uv",new Ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Bs=class i extends rn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new H,f=new H,m=new H;for(let y=0;y<=n;y++){let g=a+y/n*o;for(let x=0;x<=s;x++){let b=x/s*r;f.x=(t+e*Math.cos(g))*Math.cos(b),f.y=(t+e*Math.cos(g))*Math.sin(b),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(x/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let x=(s+1)*y+g-1,b=(s+1)*(y-1)+g-1,R=(s+1)*(y-1)+g,E=(s+1)*y+g;l.push(x,b,E),l.push(b,R,E)}this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ws(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(zu(s))s.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(zu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Yn(i){let t={};for(let e=0;e<i.length;e++){let n=Ws(i[e]);for(let s in n)t[s]=n[s]}return t}function zu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}var Od={clone:Ws,merge:Yn},bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends Vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=Em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=Sm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(s.value);break;case"v2":this.uniforms[n].value=new St().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$o=class extends Fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nn=class extends Vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ti=class extends nn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Te(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var _a=class extends Vi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ko=class extends Vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qo=class extends Vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function bo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jo=class extends xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$c,endingEnd:$c}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kc:r=t,o=2*e-n;break;case Qc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kc:a=t,l=2*n-e;break;case Qc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),y=m*m,g=y*m,x=-u*g+2*u*y-u*m,b=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*m+1,R=(-1-f)*g+(1.5+f)*y+.5*m,E=f*g-f*y;for(let C=0;C!==o;++C)r[C]=x*a[h+C]+b*a[c+C]+R*a[l+C]+E*a[d+C];return r}},tl=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},el=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nl=class extends xs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),y=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*m;return r}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let y=a[c+m],g=a[l+m],x=f*u+m*2,b=d[x],R=d[x+1],E=t*u+m*2,C=h[E],w=h[E+1],p=Tm(n,e,b,C,s);r[m]=Bd(p,y,R,w,g)}return r}};function Bd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function wm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Tm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Bd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=wm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var hi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rr(e,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:rr(t.times,Array),values:rr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),bo(t.settings)&&(n.settings={inTangents:rr(t.settings.inTangents,Array),outTangents:rr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qr:e=this.InterpolantFactoryMethodDiscrete;break;case Bo:e=this.InterpolantFactoryMethodLinear;break;case Ao:e=this.InterpolantFactoryMethodSmooth;break;case Jc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ue("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return Ao;case this.InterpolantFactoryMethodBezier:return Jc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;bo(this.settings)&&(ku(this.settings.inTangents,t),ku(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;bo(this.settings)&&(Hu(this.settings.inTangents,t),Hu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ce("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&pp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ce("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ao,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let y=e[d+m];if(y!==e[u+m]||y!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,bo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ku(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Hu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Bo;var _s=class extends hi{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Qr;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="color";var sl=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};sl.prototype.ValueTypeName="number";var rl=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},va=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends hi{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Qr;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};al.prototype.ValueTypeName="vector";var Co={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Gu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Gu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Gu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ol=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zd=new ol,Sr=class{constructor(t){this.manager=t!==void 0?t:zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=new WeakMap,ll=class extends Sr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Co.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=ar.get(a);d===void 0&&(d=[],ar.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=dr("img");function l(){h(),e&&e(this);let d=ar.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}ar.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),Co.remove(`image:${t}`);let u=ar.get(this)||[];for(let f=0;f<u.length;f++){let m=u[f];m.onError&&m.onError(d)}ar.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Co.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ya=class extends Sr{constructor(t){super(t)}load(t,e,n,s){let r=new Un,a=new ll(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ma=class extends Sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Zc=new Ge,Vu=new H,Wu=new H,Sa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vu),Wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Zc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ur||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Zc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Eo=new H,wo=new Nn,Fi=new H,zs=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Eo,wo,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,wo,Fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Eo,wo,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,wo,Fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ps=new H,Xu=new St,qu=new St,Wn=class extends zs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ps.x,ps.y).multiplyScalar(-t/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-t/ps.z)}getViewSize(t,e){return this.getViewBounds(t,Xu,qu),e.subVectors(qu,Xu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var sh=class extends Sa{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0}},ba=class extends Ma{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ea=class extends zs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rh=class extends Sa{constructor(){super(new Ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},br=class extends Ma{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new rh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var or=-90,lr=1,Er=class extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(or,lr,t,e);s.layers=this.layers,this.add(s);let r=new Wn(or,lr,t,e);r.layers=this.layers,this.add(r);let a=new Wn(or,lr,t,e);a.layers=this.layers,this.add(a);let o=new Wn(or,lr,t,e);o.layers=this.layers,this.add(o);let l=new Wn(or,lr,t,e);l.layers=this.layers,this.add(l);let c=new Wn(or,lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},cl=class extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zh="\\[\\]\\.:\\/",Am=new RegExp("["+zh+"]","g"),kh="[^"+zh+"]",Rm="[^"+zh.replace("\\.","")+"]",Cm=/((?:WC+[\/:])*)/.source.replace("WC",kh),Pm=/(WCOD+)?/.source.replace("WCOD",Rm),Im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),Lm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),Dm=new RegExp("^"+Cm+Pm+Im+Lm+"$"),Nm=["material","materials","bones","map"],To=["__proto__","constructor","prototype"],ah=class{constructor(t,e,n){let s=n||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},on=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Am,"")}static parseTrackName(t){let e=Dm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(To.includes(n)||To.includes(e.objectIndex)||To.includes(s)||To.includes(r)){ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=ah;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gv=new Float32Array(1);var Yu=new Ge,wa=class{constructor(t,e,n=0,s=1/0){this.ray=new _r(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ce("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yu),this}intersectObject(t,e=!0,n=[]){return oh(t,this,n,e),n.sort(Zu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)oh(t[s],this,n,e);return n.sort(Zu),n}};function Zu(i,t){return i.distance-t.distance}function oh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)oh(r[a],t,e,!0)}}var lh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Hh(i,t,e,n){let s=Um(n);switch(e){case Th:return i*t;case gl:return i*t/s.components*s.byteLength;case xl:return i*t/s.components*s.byteLength;case Ss:return i*t*2/s.components*s.byteLength;case _l:return i*t*2/s.components*s.byteLength;case Ah:return i*t*3/s.components*s.byteLength;case Ci:return i*t*4/s.components*s.byteLength;case vl:return i*t*4/s.components*s.byteLength;case Pa:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case La:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:case bl:return Math.max(i,16)*Math.max(t,8)/4;case yl:case Sl:return Math.max(i,8)*Math.max(t,8)/2;case El:case wl:case Al:case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tl:case Na:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wl:case Xl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ua:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Um(i){switch(i){case ei:case Sh:return{byteLength:1,components:1};case Rr:case bh:case fi:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case ui:case fl:case di:return{byteLength:4,components:1};case Eh:case wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function lf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Om(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let y=u[f],g=u[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,u[f]=g)}u.length=f+1;for(let m=0,y=u.length;m<y;m++){let g=u[m];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zm=`#ifdef USE_ALPHAHASH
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
#endif`,km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wm=`#ifdef USE_AOMAP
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
#endif`,Xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qm=`#ifdef USE_BATCHING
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
#endif`,Ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Km=`#ifdef USE_IRIDESCENCE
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
#endif`,Qm=`#ifdef USE_BUMPMAP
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,o0=`#define PI 3.141592653589793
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
} // validated`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E0=`#ifdef USE_GRADIENTMAP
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
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,C0=`#ifdef USE_ANISOTROPY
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
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N0=`PhysicalMaterial material;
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
#endif`,U0=`uniform sampler2D dfgLUT;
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
}`,F0=`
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y0=`#if defined( USE_POINTS_UV )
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
#endif`,Z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`#ifdef USE_MORPHTARGETS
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
#endif`,tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ag=`#ifdef USE_NORMALMAP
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
#endif`,og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sg=`float getShadowMask() {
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
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bg=`uniform sampler2D t2D;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform float backgroundBlurriness;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`#include <common>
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
}`,Wg=`#if DEPTH_PACKING == 3200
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
}`,Xg=`#define DISTANCE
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
}`,qg=`#define DISTANCE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`uniform float scale;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,Qg=`uniform vec3 diffuse;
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
}`,jg=`#define LAMBERT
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
}`,t1=`#define LAMBERT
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
}`,e1=`#define MATCAP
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
}`,n1=`#define MATCAP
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
}`,i1=`#define NORMAL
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
}`,s1=`#define NORMAL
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
}`,r1=`#define PHONG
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
}`,a1=`#define PHONG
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
}`,o1=`#define STANDARD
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
}`,l1=`#define STANDARD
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
}`,c1=`#define TOON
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
}`,h1=`#define TOON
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
}`,u1=`uniform float size;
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
}`,d1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,p1=`uniform vec3 color;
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
}`,m1=`uniform float rotation;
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
}`,g1=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:Bm,alphahash_pars_fragment:zm,alphamap_fragment:km,alphamap_pars_fragment:Hm,alphatest_fragment:Gm,alphatest_pars_fragment:Vm,aomap_fragment:Wm,aomap_pars_fragment:Xm,batching_pars_vertex:qm,batching_vertex:Ym,begin_vertex:Zm,beginnormal_vertex:Jm,bsdfs:$m,iridescence_fragment:Km,bumpmap_pars_fragment:Qm,clipping_planes_fragment:jm,clipping_planes_pars_fragment:t0,clipping_planes_pars_vertex:e0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:s0,color_pars_vertex:r0,color_vertex:a0,common:o0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:h0,emissivemap_fragment:u0,emissivemap_pars_fragment:d0,colorspace_fragment:f0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:x0,envmap_pars_vertex:_0,envmap_physical_pars_fragment:C0,envmap_vertex:v0,fog_vertex:y0,fog_pars_vertex:M0,fog_fragment:S0,fog_pars_fragment:b0,gradientmap_pars_fragment:E0,lightmap_pars_fragment:w0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:A0,lights_pars_begin:R0,lights_toon_fragment:P0,lights_toon_pars_fragment:I0,lights_phong_fragment:L0,lights_phong_pars_fragment:D0,lights_physical_fragment:N0,lights_physical_pars_fragment:U0,lights_fragment_begin:F0,lights_fragment_maps:O0,lights_fragment_end:B0,lightprobes_pars_fragment:z0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:V0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:q0,map_particle_pars_fragment:Y0,metalnessmap_fragment:Z0,metalnessmap_pars_fragment:J0,morphinstance_vertex:$0,morphcolor_vertex:K0,morphnormal_vertex:Q0,morphtarget_pars_vertex:j0,morphtarget_vertex:tg,normal_fragment_begin:eg,normal_fragment_maps:ng,normal_pars_fragment:ig,normal_pars_vertex:sg,normal_vertex:rg,normalmap_pars_fragment:ag,clearcoat_normal_fragment_begin:og,clearcoat_normal_fragment_maps:lg,clearcoat_pars_fragment:cg,iridescence_pars_fragment:hg,opaque_fragment:ug,packing:dg,premultiplied_alpha_fragment:fg,project_vertex:pg,dithering_fragment:mg,dithering_pars_fragment:gg,roughnessmap_fragment:xg,roughnessmap_pars_fragment:_g,shadowmap_pars_fragment:vg,shadowmap_pars_vertex:yg,shadowmap_vertex:Mg,shadowmask_pars_fragment:Sg,skinbase_vertex:bg,skinning_pars_vertex:Eg,skinning_vertex:wg,skinnormal_vertex:Tg,specularmap_fragment:Ag,specularmap_pars_fragment:Rg,tonemapping_fragment:Cg,tonemapping_pars_fragment:Pg,transmission_fragment:Ig,transmission_pars_fragment:Lg,uv_pars_fragment:Dg,uv_pars_vertex:Ng,uv_vertex:Ug,worldpos_vertex:Fg,background_vert:Og,background_frag:Bg,backgroundCube_vert:zg,backgroundCube_frag:kg,cube_vert:Hg,cube_frag:Gg,depth_vert:Vg,depth_frag:Wg,distance_vert:Xg,distance_frag:qg,equirect_vert:Yg,equirect_frag:Zg,linedashed_vert:Jg,linedashed_frag:$g,meshbasic_vert:Kg,meshbasic_frag:Qg,meshlambert_vert:jg,meshlambert_frag:t1,meshmatcap_vert:e1,meshmatcap_frag:n1,meshnormal_vert:i1,meshnormal_frag:s1,meshphong_vert:r1,meshphong_frag:a1,meshphysical_vert:o1,meshphysical_frag:l1,meshtoon_vert:c1,meshtoon_frag:h1,points_vert:u1,points_frag:d1,shadow_vert:f1,shadow_frag:p1,sprite_vert:m1,sprite_frag:g1},ka=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new la(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xn(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:os});r.uniforms.tEquirect.value=e;let a=new Ht(s,r),o=e.minFilter;return e.minFilter===Hs&&(e.minFilter=Dn),new Er(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ql=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Er(1,10,null),this._boxMesh=new Ht(new Xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===cs||t.mapping===Ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jl(i,t,e){return new ka(i,{minFilter:Hs,generateMipmaps:t,type:fi,colorSpace:jr,depthBuffer:e})}function Ir(i,t,e){return new Fn({name:i,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:Rn,blending:os,depthTest:!1,depthWrite:!1})}function kd(i){return Ir(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hd(i){return Ir(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var x1=256,Gd=256,_1=512,Wh=class{constructor(t){this._cubeMapGenerator=new Ql(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Oa(6/r),16),x1),o=Math.min(2*a,Gd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=jl(a,!1,!1),n.texture.minFilter=Dn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=v1());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===cs||t.mapping===Ms?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Oa(s),Gd),_1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function v1(){return Ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Vt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Ji={basic:{uniforms:Yn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Yn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Yn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Yn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Yn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new te(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Yn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Yn([Vt.points,Vt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Yn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Yn([Vt.common,Vt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Yn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Yn([Vt.sprite,Vt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:Yn([Vt.common,Vt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:Yn([Vt.lights,Vt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Ji.physical={uniforms:Yn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var $l={r:0,b:0,g:0},y1=new Ge,cf=new ge;cf.set(-1,0,0,0,1,0,0,0,1);function M1(i,t,e,n,s,r){let a=new te(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function y(C){let w=C.isScene===!0?C.background:null;if(w&&w.isTexture){let p=w.mapping;(p===cs||p===Ms||p===Ra||p===Ca)&&C.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(C):w=t.get(w)}return w}function g(C){let w=C.background,p=f.get(C);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(C,p));let v=C.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==v){let T=w.image;if(!(T&&(w.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;m===null&&(m=new Wh(i)),p.renderTarget=m.fromTexture(w,v,p.renderTarget),p.texture!==w&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),w.addEventListener("dispose",p.onTextureDispose),p.texture=w),p.version=w.pmremVersion,p.blurriness=v}return p.renderTarget.texture}function x(C){let w=!1,p=y(C);p===null?R(a,o):p&&p.isColor&&(R(p,1),w=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(C,w){let p=y(w);p&&p.isCubeTexture?(c===void 0&&(c=new Ht(new Xn(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Ws(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(y1.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cf),c.material.toneMapped=Ne.getTransfer(p.colorSpace)!==$e,(h!==p||d!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Ht(new cn(2,2),new Fn({name:"BackgroundMaterial",uniforms:Ws(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(p.colorSpace)!==$e,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function R(C,w){C.getRGB($l,Bh(i)),e.buffers.color.setClear($l.r,$l.g,$l.b,w,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(C,w=1){a.set(C),o=w,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,R(a,o)},render:x,addToRenderList:b,dispose:E}}function S1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(A,N,L,B,G){let q=!1,O=d(A,B,L,N);r!==O&&(r=O,c(r.object)),q=f(A,B,L,G),q&&m(A,B,L,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,E(A,N,L,B),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function d(A,N,L,B){let G=B.wireframe===!0,q=n[N.id];q===void 0&&(q={},n[N.id]=q);let O=A.isInstancedMesh===!0?A.id:0,J=q[O];J===void 0&&(J={},q[O]=J);let X=J[L.id];X===void 0&&(X={},J[L.id]=X);let et=X[G];return et===void 0&&(et=u(l()),X[G]=et),et}function u(A){let N=[],L=[],B=[];for(let G=0;G<e;G++)N[G]=0,L[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:B,object:A,attributes:{},index:null}}function f(A,N,L,B){let G=r.attributes,q=N.attributes,O=0,J=L.getAttributes();for(let X in J)if(J[X].location>=0){let V=G[X],nt=q[X];if(nt===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(nt=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(nt=A.instanceColor)),V===void 0||V.attribute!==nt||nt&&V.data!==nt.data)return!0;O++}return r.attributesNum!==O||r.index!==B}function m(A,N,L,B){let G={},q=N.attributes,O=0,J=L.getAttributes();for(let X in J)if(J[X].location>=0){let V=q[X];V===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(V=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(V=A.instanceColor));let nt={};nt.attribute=V,V&&V.data&&(nt.data=V.data),G[X]=nt,O++}r.attributes=G,r.attributesNum=O,r.index=B}function y(){let A=r.newAttributes;for(let N=0,L=A.length;N<L;N++)A[N]=0}function g(A){x(A,0)}function x(A,N){let L=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;L[A]=1,B[A]===0&&(i.enableVertexAttribArray(A),B[A]=1),G[A]!==N&&(i.vertexAttribDivisor(A,N),G[A]=N)}function b(){let A=r.newAttributes,N=r.enabledAttributes;for(let L=0,B=N.length;L<B;L++)N[L]!==A[L]&&(i.disableVertexAttribArray(L),N[L]=0)}function R(A,N,L,B,G,q,O){O===!0?i.vertexAttribIPointer(A,N,L,G,q):i.vertexAttribPointer(A,N,L,B,G,q)}function E(A,N,L,B){y();let G=B.attributes,q=L.getAttributes(),O=N.defaultAttributeValues;for(let J in q){let X=q[J];if(X.location>=0){let et=G[J];if(et===void 0&&(J==="instanceMatrix"&&A.instanceMatrix&&(et=A.instanceMatrix),J==="instanceColor"&&A.instanceColor&&(et=A.instanceColor)),et!==void 0){let V=et.normalized,nt=et.itemSize,ut=t.get(et);if(ut===void 0)continue;let $=ut.buffer,mt=ut.type,wt=ut.bytesPerElement,Nt=mt===i.INT||mt===i.UNSIGNED_INT||et.gpuType===fl;if(et.isInterleavedBufferAttribute){let lt=et.data,Ut=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,ne=et.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Yt=0;Yt<X.locationSize;Yt++)x(X.location+Yt,lt.meshPerAttribute);A.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Yt=0;Yt<X.locationSize;Yt++)g(X.location+Yt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Yt=0;Yt<X.locationSize;Yt++)R(X.location+Yt,nt/X.locationSize,mt,V,Ut*wt,(ne+nt/X.locationSize*Yt)*wt,Nt)}else{if(et.isInstancedBufferAttribute){for(let lt=0;lt<X.locationSize;lt++)x(X.location+lt,et.meshPerAttribute);A.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let lt=0;lt<X.locationSize;lt++)g(X.location+lt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let lt=0;lt<X.locationSize;lt++)R(X.location+lt,nt/X.locationSize,mt,V,nt*wt,nt/X.locationSize*lt*wt,Nt)}}else if(O!==void 0){let V=O[J];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(X.location,V);break;case 3:i.vertexAttrib3fv(X.location,V);break;case 4:i.vertexAttrib4fv(X.location,V);break;default:i.vertexAttrib1fv(X.location,V)}}}}b()}function C(){T();for(let A in n){let N=n[A];for(let L in N){let B=N[L];for(let G in B){let q=B[G];for(let O in q)h(q[O].object),delete q[O];delete B[G]}}delete n[A]}}function w(A){if(n[A.id]===void 0)return;let N=n[A.id];for(let L in N){let B=N[L];for(let G in B){let q=B[G];for(let O in q)h(q[O].object),delete q[O];delete B[G]}}delete n[A.id]}function p(A){for(let N in n){let L=n[N];for(let B in L){let G=L[B];if(G[A.id]===void 0)continue;let q=G[A.id];for(let O in q)h(q[O].object),delete q[O];delete G[A.id]}}}function v(A){for(let N in n){let L=n[N],B=A.isInstancedMesh===!0?A.id:0,G=L[B];if(G!==void 0){for(let q in G){let O=G[q];for(let J in O)h(O[J].object),delete O[J];delete G[q]}delete L[B],Object.keys(L).length===0&&delete n[N]}}}function T(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:g,disableUnusedAttributes:b}}function b1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function E1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Ci&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let v=p===fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==ei&&p!==di&&!v&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:b,maxVaryings:R,maxFragmentUniforms:E,maxSamples:C,samples:w}}function w1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ti,o=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,x=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,R=b*4,E=x.clippingState||null;l.value=E,E=h(m,u,R,f);for(let C=0;C!==R;++C)E[C]=e[C];x.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let x=f+y*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<x)&&(g=new Float32Array(x));for(let R=0,E=f;R!==y;++R,E+=4)a.copy(d[R]).applyMatrix4(b,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var Vd=256,T1=3,A1=20,hf=256,uf=16,R1=3,C1=new H,P1=new te,Pr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ql(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=C1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(P1));let g=new Er(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vd,Oa(t))}_fromTexture(t,e){t.mapping===cs||t.mapping===Ms?this._setSize(t.image.length===0?Vd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=jl(t,!1,!1),n=Math.log2(t)-T1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=I1(),this._integrationMaterial=L1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/uf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-R1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(hf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=D1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function I1(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hf}u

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
	`)}function L1(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uf}},`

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
	`)}function D1(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${A1}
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
	`)}function N1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ra||f===Ca)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new ka(m.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Ra||f===Ca,y=f===cs||f===Ms;if(m||y){let g=e.get(u),x=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Pr(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let b=u.image;return m&&b&&b.height>0||y&&b&&l(b)?(n===null&&(n=new Pr(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Ra?u.mapping=cs:f===Ca&&(u.mapping=Ms),u}function l(u){let f=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function U1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xi("WebGLRenderer: "+n+" extension not supported."),s}}}function F1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function d(m){let y=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let b=y!==null?y.count:g.count-1,R=g.count>=65535?sa:ia,E=new R(Math.ceil(b/3)*6,1),C=E.array;if(y!==null){let p=y.array;x=y.version;for(let v=0,T=0;v<b;v+=3){let S=p[v+0],A=p[v+1],N=p[v+2];C[T++]=S,C[T++]=A,C[T++]=A,C[T++]=N,C[T++]=N,C[T++]=S}}else{x=g.version;for(let p=0,v=0;p<b;p+=3){let T=p+0,S=p+1,A=p+2;C[v++]=T,C[v++]=S,C[v++]=S,C[v++]=A,C[v++]=A,C[v++]=T}}E.version=x;let w=r.get(m);w&&t.remove(w),r.set(m,E)}function u(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function O1(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let g=0;g<f;g++)y+=u[g];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function B1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ce("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function z1(i,t,e){let n=new WeakMap,s=new Xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let T=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],R=0;f===!0&&(R=1),m===!0&&(R=2),y===!0&&(R=3);let E=o.attributes.position.count*R,C=1;E>t.maxTextureSize&&(C=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let w=new Float32Array(E*C*4*d),p=new ea(w,E,C,d);p.type=di,p.needsUpdate=!0;let v=R*4;for(let S=0;S<d;S++){let A=g[S],N=x[S],L=b[S],B=E*C*4*S;for(let G=0;G<A.count;G++){let q=G*v;f===!0&&(s.fromBufferAttribute(A,G),w[B+q+0]=s.x,w[B+q+1]=s.y,w[B+q+2]=s.z,w[B+q+3]=0),m===!0&&(s.fromBufferAttribute(N,G),w[B+q+4]=s.x,w[B+q+5]=s.y,w[B+q+6]=s.z,w[B+q+7]=0),y===!0&&(s.fromBufferAttribute(L,G),w[B+q+8]=s.x,w[B+q+9]=s.y,w[B+q+10]=s.z,w[B+q+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:p,size:new St(E,C)},n.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function k1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var H1={[ph]:"LINEAR_TONE_MAPPING",[mh]:"REINHARD_TONE_MAPPING",[gh]:"CINEON_TONE_MAPPING",[Aa]:"ACES_FILMIC_TONE_MAPPING",[_h]:"AGX_TONE_MAPPING",[vh]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function G1(i,t,e,n,s,r){let a=new An(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new rn;h.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let d=new $o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ht(h,d),f=new Ea(-1,1,1,-1,0,1),m=null,y=null,g=!1,x,b=null,R=[],E=!1,C=performance.now();this.setSize=function(w,p){a.setSize(w,p),o!==null&&o.setSize(w,p),l!==null&&l.setSize(w,p);for(let v=0;v<R.length;v++){let T=R[v];T.setSize&&T.setSize(w,p)}},this.setEffects=function(w){R=w,E=R.length>0&&R[0].isRenderPass===!0;let p=a.width,v=a.height;R.length>0&&o===null&&(o=new An(p,v,{type:fi,depthBuffer:!1,stencilBuffer:!1}),l=new An(p,v,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&R.some(S=>S.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Ri(p,v),r===!0&&(c.format=Yi,c.type=Gs)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let S=0;S<R.length;S++){let A=R[S];A.setSize&&A.setSize(p,v),T&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,p){if(g||w.toneMapping===qi&&R.length===0)return!1;if(b=p,p!==null){let v=p.width,T=p.height;(a.width!==v||a.height!==T)&&this.setSize(v,T)}return E===!1&&w.setRenderTarget(a),x=w.toneMapping,w.toneMapping=qi,!0},this.hasRenderPass=function(){return E},this.end=function(w){w.toneMapping=x,g=!0;let p=performance.now(),v=(p-C)/1e3;C=p;let T=a,S=o;for(let A=0;A<R.length;A++){let N=R[A];N.enabled!==!1&&(N.render(w,S,T,v),N.needsSwap!==!1&&(T=S,S=S===o?l:o))}if(m!==w.outputColorSpace||y!==w.toneMapping){m=w.outputColorSpace,y=w.toneMapping,d.defines={},Ne.getTransfer(m)===$e&&(d.defines.SRGB_TRANSFER="");let A=H1[y];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=T.texture,w.setRenderTarget(b),w.render(u,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var df=new Un,ff=new Ri(1,1),pf=new ca(1),mf=new ea,gf=new Ho,xf=new la,Wd=[],Xd=[],qd=new Float32Array(16),Yd=new Float32Array(9),Zd=new Float32Array(4);function Lr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wd[s];if(r===void 0&&(r=new Float32Array(s),Wd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ec(i,t){let e=Xd[t];e===void 0&&(e=new Int32Array(t),Xd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function V1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2fv(this.addr,t),Pn(e,t)}}function X1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Cn(e,t))return;i.uniform3fv(this.addr,t),Pn(e,t)}}function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4fv(this.addr,t),Pn(e,t)}}function Y1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pn(e,t)}else{if(Cn(e,n))return;Zd.set(n),i.uniformMatrix2fv(this.addr,!1,Zd),Pn(e,n)}}function Z1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pn(e,t)}else{if(Cn(e,n))return;Yd.set(n),i.uniformMatrix3fv(this.addr,!1,Yd),Pn(e,n)}}function J1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pn(e,t)}else{if(Cn(e,n))return;qd.set(n),i.uniformMatrix4fv(this.addr,!1,qd),Pn(e,n)}}function $1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function K1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2iv(this.addr,t),Pn(e,t)}}function Q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;i.uniform3iv(this.addr,t),Pn(e,t)}}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4iv(this.addr,t),Pn(e,t)}}function tx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2uiv(this.addr,t),Pn(e,t)}}function nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;i.uniform3uiv(this.addr,t),Pn(e,t)}}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4uiv(this.addr,t),Pn(e,t)}}function nc(i){return i.version===0&&(i.compareFunction=Ph,i.needsUpdate=!0),i}function sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nc(ff):r=df,e.setTexture2D(t||r,s)}function rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gf,s)}function ax(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nc(pf):r=xf,e.setTextureCube(t||r,s)}function ox(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mf,s)}function lx(i){switch(i){case 5126:return V1;case 35664:return W1;case 35665:return X1;case 35666:return q1;case 35674:return Y1;case 35675:return Z1;case 35676:return J1;case 5124:case 35670:return $1;case 35667:case 35671:return K1;case 35668:case 35672:return Q1;case 35669:case 35673:return j1;case 5125:return tx;case 36294:return ex;case 36295:return nx;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return ox}}function cx(i,t){i.uniform1fv(this.addr,t)}function hx(i,t){let e=Lr(t,this.size,2);i.uniform2fv(this.addr,e)}function ux(i,t){let e=Lr(t,this.size,3);i.uniform3fv(this.addr,e)}function dx(i,t){let e=Lr(t,this.size,4);i.uniform4fv(this.addr,e)}function fx(i,t){let e=Lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function px(i,t){let e=Lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function mx(i,t){let e=Lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function gx(i,t){i.uniform1iv(this.addr,t)}function xx(i,t){i.uniform2iv(this.addr,t)}function _x(i,t){i.uniform3iv(this.addr,t)}function vx(i,t){i.uniform4iv(this.addr,t)}function yx(i,t){i.uniform1uiv(this.addr,t)}function Mx(i,t){i.uniform2uiv(this.addr,t)}function Sx(i,t){i.uniform3uiv(this.addr,t)}function bx(i,t){i.uniform4uiv(this.addr,t)}function Ex(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=nc(ff):a=df;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function wx(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||gf,r[a])}function Tx(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=nc(pf):a=xf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Ax(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||mf,r[a])}function Rx(i){switch(i){case 5126:return cx;case 35664:return hx;case 35665:return ux;case 35666:return dx;case 35674:return fx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return xx;case 35668:case 35672:return _x;case 35669:case 35673:return vx;case 5125:return yx;case 36294:return Mx;case 36295:return Sx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return Ax}}var Xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=lx(e.type)}},qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rx(e.type)}},Yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Gh=/(\w+)(\])?(\[|\.)?/g;function Jd(i,t){i.seq.push(t),i.map[t.id]=t}function Cx(i,t,e){let n=i.name,s=n.length;for(Gh.lastIndex=0;;){let r=Gh.exec(n),a=Gh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Jd(e,c===void 0?new Xh(o,i,t):new qh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Yh(o),Jd(e,d)),e=d}}}var Cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Cx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function $d(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Px=37297,Ix=0;function Lx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Kd=new ge;function Dx(i){Ne._getMatrix(Kd,Ne.workingColorSpace,i);let t=`mat3( ${Kd.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(i)){case ta:return[t,"LinearTransferOETF"];case $e:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Lx(i.getShaderSource(t),o)}else return r}function Nx(i,t){let e=Dx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ux={[ph]:"Linear",[mh]:"Reinhard",[gh]:"Cineon",[Aa]:"ACESFilmic",[_h]:"AgX",[vh]:"Neutral",[xh]:"Custom"};function Fx(i,t){let e=Ux[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kl=new H;function Ox(){Ne.getLuminanceCoefficients(Kl);let i=Kl.x.toFixed(4),t=Kl.y.toFixed(4),e=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function zx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function za(i){return i!==""}function jd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zh(i){return i.replace(Hx,Gx)}function Gx(i,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zh(e)}var Vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ef(i){return i.replace(Vx,Wx)}function Wx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Xx={[ks]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function qx(i){return Xx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Yx={[Ms]:"ENVMAP_MODE_REFRACTION"};function Zx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Yx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jx={[ul]:"ENVMAP_BLENDING_MULTIPLY",[pd]:"ENVMAP_BLENDING_MIX",[md]:"ENVMAP_BLENDING_ADD"};function $x(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jx[i.combine]||"ENVMAP_BLENDING_NONE"}function Kx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=qx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Zx(e),d=$x(e),u=Bx(e),f=zx(r),m=s.createProgram(),y,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(za).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(za).join(`
`),g.length>0&&(g+=`
`)):(y=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),g=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?ye.tonemapping_pars_fragment:"",e.toneMapping!==qi?Fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,Nx("linearToOutputTexel",e.outputColorSpace),Ox(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(za).join(`
`)),a=Zh(a),a=jd(a,e),a=tf(a,e),o=Zh(o),o=jd(o,e),o=tf(o,e),a=ef(a),o=ef(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=x+y+a,R=x+g+o,E=$d(s,s.VERTEX_SHADER,b),C=$d(s,s.FRAGMENT_SHADER,R);s.attachShader(m,E),s.attachShader(m,C),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(S){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(E)||"",L=s.getShaderInfoLog(C)||"",B=A.trim(),G=N.trim(),q=L.trim(),O=!0,J=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,E,C);else{let X=Qd(s,E,"vertex"),et=Qd(s,C,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+B+`
`+X+`
`+et)}else B!==""?ue("WebGLProgram: Program Info Log:",B):(G===""||q==="")&&(J=!1);J&&(S.diagnostics={runnable:O,programLog:B,vertexShader:{log:G,prefix:y},fragmentShader:{log:q,prefix:g}})}s.deleteShader(E),s.deleteShader(C),p=new Cr(s,m),v=kx(s,m)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(m,Px)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ix++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=C,this}var Qx=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $h(t),e.set(t,n)),n}},$h=class{constructor(t){this.id=Qx++,this.code=t,this.usedTimes=0}};function jx(i){return i===Ss||i===Na||i===Ua}function t_(i,t,e,n,s,r){let a=new gr,o=new Jh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,v,T,S,A,N){let L=S.fog,B=A.geometry,G=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?S.environment:null,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,O=t.get(p.envMap||G,q),J=u[p.type],X=n.precision;p.precision!==null&&(X=n.getMaxPrecision(p.precision),X!==p.precision&&ue("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));let et=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,V=et!==void 0?et.length:0,nt=0;B.morphAttributes.position!==void 0&&(nt=1),B.morphAttributes.normal!==void 0&&(nt=2),B.morphAttributes.color!==void 0&&(nt=3);let ut,$,mt,wt;if(J){let kt=Ji[J];ut=kt.vertexShader,$=kt.fragmentShader}else{ut=p.vertexShader,$=p.fragmentShader;let kt=o.getVertexShaderStage(p),ve=o.getFragmentShaderStage(p);o.update(p,kt,ve),mt=kt.id,wt=ve.id}let Nt=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),Ut=A.isInstancedMesh===!0,ne=A.isBatchedMesh===!0,Yt=!!p.map,Kt=!!p.matcap,re=!!O,it=re&&O.isPMREMTexture===!0,Mt=!!p.aoMap,dt=!!p.lightMap,Rt=!!p.bumpMap&&p.wireframe===!1,bt=!!p.normalMap,oe=!!p.displacementMap,vt=!!p.emissiveMap,Ct=!!p.metalnessMap,Gt=!!p.roughnessMap,he=p.anisotropy>0,z=p.clearcoat>0,Oe=p.diffuseRoughness>0,ie=p.dispersion>0,pe=p.retroreflectivity>0,yt=p.iridescence>0,Ie=p.sheen>0,ee=p.transmission>0,se=he&&!!p.anisotropyMap,I=z&&!!p.clearcoatMap,M=z&&!!p.clearcoatNormalMap,Z=z&&!!p.clearcoatRoughnessMap,pt=Oe&&!!p.diffuseRoughnessMap,at=yt&&!!p.iridescenceMap,It=yt&&!!p.iridescenceThicknessMap,Lt=Ie&&!!p.sheenColorMap,rt=Ie&&!!p.sheenRoughnessMap,tt=!!p.specularMap,Pt=!!p.specularColorMap,Ot=!!p.specularIntensityMap,U=ee&&!!p.transmissionMap,st=ee&&!!p.thicknessMap,ht=!!p.gradientMap,Et=!!p.alphaMap,gt=p.alphaTest>0,zt=!!p.alphaHash,ae=!!p.extensions,_t=qi;p.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(_t=i.toneMapping);let me=it?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Xt={shaderID:J,shaderType:p.type,shaderName:p.name,vertexShader:ut,fragmentShader:$,defines:p.defines,customVertexShaderID:mt,customFragmentShaderID:wt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:ne,batchingColor:ne&&A._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&A.instanceColor!==null,instancingMorph:Ut&&A.morphTexture!==null,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:Ne.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Yt,matcap:Kt,envMap:re,envMapMode:re&&O.mapping,envMapPMREM:it,envMapMaxLod:it?me.length-1:null,envMapSize:it?me[0].width:null,aoMap:Mt,lightMap:dt,bumpMap:Rt,normalMap:bt,displacementMap:oe,emissiveMap:vt,normalMapObjectSpace:bt&&p.normalMapType===_d,normalMapTangentSpace:bt&&p.normalMapType===Fa,packedNormalMap:bt&&p.normalMapType===Fa&&jx(p.normalMap.format),metalnessMap:Ct,roughnessMap:Gt,anisotropy:he,anisotropyMap:se,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:M,clearcoatRoughnessMap:Z,diffuseRoughness:Oe,diffuseRoughnessMap:pt,dispersion:ie,retroreflection:pe,iridescence:yt,iridescenceMap:at,iridescenceThicknessMap:It,sheen:Ie,sheenColorMap:Lt,sheenRoughnessMap:rt,specularMap:tt,specularColorMap:Pt,specularIntensityMap:Ot,transmission:ee,transmissionMap:U,thicknessMap:st,gradientMap:ht,opaque:p.transparent===!1&&p.blending===Tr&&p.alphaToCoverage===!1,alphaMap:Et,alphaTest:gt,alphaHash:zt,combine:p.combine,mapUv:Yt&&f(p.map.channel),aoMapUv:Mt&&f(p.aoMap.channel),lightMapUv:dt&&f(p.lightMap.channel),bumpMapUv:Rt&&f(p.bumpMap.channel),normalMapUv:bt&&f(p.normalMap.channel),displacementMapUv:oe&&f(p.displacementMap.channel),emissiveMapUv:vt&&f(p.emissiveMap.channel),metalnessMapUv:Ct&&f(p.metalnessMap.channel),roughnessMapUv:Gt&&f(p.roughnessMap.channel),anisotropyMapUv:se&&f(p.anisotropyMap.channel),clearcoatMapUv:I&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:It&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:rt&&f(p.sheenRoughnessMap.channel),specularMapUv:tt&&f(p.specularMap.channel),specularColorMapUv:Pt&&f(p.specularColorMap.channel),specularIntensityMapUv:Ot&&f(p.specularIntensityMap.channel),transmissionMapUv:U&&f(p.transmissionMap.channel),thicknessMapUv:st&&f(p.thicknessMap.channel),alphaMapUv:Et&&f(p.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(bt||he),vertexNormals:!!B.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!B.attributes.uv&&(Yt||Et),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||B.attributes.normal===void 0&&bt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:lt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:nt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(kt=>kt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:Yt&&p.map.isVideoTexture===!0&&Ne.getTransfer(p.map.colorSpace)===$e,decodeVideoTextureEmissive:vt&&p.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(p.emissiveMap.colorSpace)===$e,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===bn,flipSided:p.side===Rn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ae&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&p.extensions.multiDraw===!0||ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function y(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let T in p.defines)v.push(T),v.push(p.defines[T]);return p.isRawShaderMaterial===!1&&(g(v,p),x(v,p)),v.push(p.customProgramCacheKey),v.join()}function g(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function x(p,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function b(p){let v=u[p.type],T;if(v){let S=Ji[v];T=Od.clone(S.uniforms)}else T=p.uniforms;return T}function R(p,v){let T=h.get(v);return T!==void 0?++T.usedTimes:(T=new Kx(i,v,p,s),c.push(T),h.set(v,T)),T}function E(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function C(p){o.remove(p)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:b,acquireProgram:R,releaseProgram:E,releaseShaderCache:C,programs:c,dispose:w}}function e_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function n_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function sf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,y,g,x){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:x},i[t]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=m,b.materialVariant=a(u),b.groupOrder=y,b.renderOrder=u.renderOrder,b.z=g,b.group=x),t++,b}function l(u,f,m,y,g,x,b){b.reversedDepth===!0&&(g=-g);let R=o(u,f,m,y,g,x);m.transmission>0?n.push(R):m.transparent===!0?s.push(R):e.push(R)}function c(u,f,m,y,g,x){let b=o(u,f,m,y,g,x);m.transmission>0?n.unshift(b):m.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,f){e.length>1&&e.sort(u||n_),n.length>1&&n.sort(f||sf),s.length>1&&s.sort(f||sf)}function d(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function i_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new rf,i.set(n,[a])):s>=r.length?(a=new rf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function s_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new te};break;case"SpotLight":e={position:new H,direction:new H,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function r_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var a_=0;function o_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function l_(i){let t=new s_,e=r_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new Ge,a=new Ge;function o(c){let h=0,d=0,u=0,f=0,m=0,y=0,g=0,x=0,b=0,R=0,E=0,C=0,w=0,p=0,v=0,T=0;c.sort(o_);for(let A=0,N=c.length;A<N;A++){let L=c[A],B=L.color,G=L.intensity,q=L.distance,O=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ss?O=L.shadow.map.texture:O=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*G,d+=B.g*G,u+=B.b*G;else if(L.isSunLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,et=e.get(L);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=et,n.sunShadowMap[m]=O;let V=X.getViewportCount();for(let nt=0;nt<V;nt++)n.sunShadowMatrix[y+nt]=X.getMatrix(nt),n.sunShadowCascade[y+nt]=X._cascadeData[nt];y+=V,m++}n.sun[f]=J,f++}else if(L.isDirectionalLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,et=e.get(L);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,n.directionalShadow[g]=et,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=L.shadow.matrix,C++}n.directional[g]=J,g++}else if(L.isSpotLight){let J=t.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(B).multiplyScalar(G),J.distance=q,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,n.spot[b]=J;let X=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,X.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[b]=X.matrix,L.castShadow){let et=e.get(L);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,n.spotShadow[b]=et,n.spotShadowMap[b]=O,p++}b++}else if(L.isRectAreaLight){let J=t.get(L);J.color.copy(B).multiplyScalar(G),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),n.rectArea[R]=J,R++}else if(L.isPointLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let X=L.shadow,et=e.get(L);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,et.shadowCameraNear=X.camera.near,et.shadowCameraFar=X.camera.far,n.pointShadow[x]=et,n.pointShadowMap[x]=O,n.pointShadowMatrix[x]=L.shadow.matrix,w++}n.point[x]=J,x++}else if(L.isHemisphereLight){let J=t.get(L);J.skyColor.copy(L.color).multiplyScalar(G),J.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[E]=J,E++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let S=n.hash;(S.sunLength!==f||S.directionalLength!==g||S.pointLength!==x||S.spotLength!==b||S.rectAreaLength!==R||S.hemiLength!==E||S.numSunShadows!==m||S.numDirectionalShadows!==C||S.numPointShadows!==w||S.numSpotShadows!==p||S.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=g,n.spot.length=b,n.rectArea.length=R,n.point.length=x,n.hemi.length=E,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+v-T,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=T,S.sunLength=f,S.directionalLength=g,S.pointLength=x,S.spotLength=b,S.rectAreaLength=R,S.hemiLength=E,S.numSunShadows=m,S.numDirectionalShadows=C,S.numPointShadows=w,S.numSpotShadows=p,S.numSpotMaps=v,n.version=a_++)}function l(c,h){let d=0,u=0,f=0,m=0,y=0,g=0,x=h.matrixWorldInverse;for(let b=0,R=c.length;b<R;b++){let E=c[b];if(E.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(x),d++}else if(E.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),u++}else if(E.isSpotLight){let C=n.spot[m];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),m++}else if(E.isRectAreaLight){let C=n.rectArea[y];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(x),a.identity(),r.copy(E.matrixWorld),r.premultiply(x),a.extractRotation(r),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(E.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(x),f++}else if(E.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function af(i){let t=new l_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function c_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new af(i),t.set(s,[o])):r>=a.length?(o=new af(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var h_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u_=`uniform sampler2D shadow_pass;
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
}`,d_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],f_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],of=new Ge,Ba=new H,Vh=new H;function p_(i,t,e){let n=new ms,s=new St,r=new St,a=new Xe,o=new Ko,l=new Qo,c={},h=e.maxTextureSize,d={[ys]:Rn,[Rn]:ys,[bn]:bn},u=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:h_,fragmentShader:u_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new rn;m.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ht(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let x=this.type;this.render=function(w,p,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Ku&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks);let T=i.getRenderTarget(),S=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),N=i.state;N.setBlending(os),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=x!==this.type;L&&p.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(G=>G.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,G=w.length;B<G;B++){let q=w[B],O=q.shadow;if(O===void 0){ue("WebGLShadowMap:",q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let J=O.getFrameExtents();s.multiply(J),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,O.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=X,O.map===null||L===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===wr){if(q.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new An(s.x,s.y,{format:Ss,type:fi,minFilter:Dn,magFilter:Dn,generateMipmaps:!1}),O.map.texture.name=q.name+".shadowMap",O.map.depthTexture=new Ri(s.x,s.y,di),O.map.depthTexture.name=q.name+".shadowMapDepth",O.map.depthTexture.format=zi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ln,O.map.depthTexture.magFilter=ln}else q.isPointLight?(O.map=new ka(s.x),O.map.depthTexture=new ca(s.x,ui)):(O.map=new An(s.x,s.y),O.map.depthTexture=new Ri(s.x,s.y,ui)),O.map.depthTexture.name=q.name+".shadowMap",O.map.depthTexture.format=zi,this.type===ks?(O.map.depthTexture.compareFunction=X?Ch:Rh,O.map.depthTexture.minFilter=Dn,O.map.depthTexture.magFilter=Dn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ln,O.map.depthTexture.magFilter=ln);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let et=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();q.isPointLight!==!0&&O.updateMatrices(q,v);let V=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:v.layers;for(let nt=0;nt<et;nt++){let ut=O.getCamera(nt);if(q.isPointLight){let $=O.camera,mt=O.matrix,wt=q.distance||$.far;wt!==$.far&&($.far=wt,$.updateProjectionMatrix()),Ba.setFromMatrixPosition(q.matrixWorld),$.position.copy(Ba),Vh.copy($.position),Vh.add(d_[nt]),$.up.copy(f_[nt]),$.lookAt(Vh),$.updateMatrixWorld(),mt.makeTranslation(-Ba.x,-Ba.y,-Ba.z),of.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),O._frustum.setFromProjectionMatrix(of,$.coordinateSystem,$.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,nt),i.clear();else{nt===0&&(i.setRenderTarget(O.map),i.clear());let $=O.getViewport(nt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),N.viewport(a)}n=O.getFrustum(nt),E(p,v,ut,q,V,this.type)}O.isPointLightShadow!==!0&&this.type===wr&&b(O,v),O.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(T,S,A)};function b(w,p){let v=t.update(y);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new An(s.x,s.y,{format:Ss,type:fi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(p,null,v,u,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(p,null,v,f,y,null)}function R(w,p,v,T){let S=null,A=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)S=A;else if(S=v.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let N=S.uuid,L=p.uuid,B=c[N];B===void 0&&(B={},c[N]=B);let G=B[L];G===void 0&&(G=S.clone(),B[L]=G,p.addEventListener("dispose",C)),S=G}if(S.visible=p.visible,S.wireframe=p.wireframe,T===wr?S.side=p.shadowSide!==null?p.shadowSide:p.side:S.side=p.shadowSide!==null?p.shadowSide:d[p.side],S.alphaMap=p.alphaMap,S.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,S.map=p.map,S.clipShadows=p.clipShadows,S.clippingPlanes=p.clippingPlanes,S.clipIntersection=p.clipIntersection,S.displacementMap=p.displacementMap,S.displacementScale=p.displacementScale,S.displacementBias=p.displacementBias,S.wireframeLinewidth=p.wireframeLinewidth,S.linewidth=p.linewidth,v.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let N=i.properties.get(S);N.light=v}return S}function E(w,p,v,T,S,A){if(w.visible===!1)return;if(w.layers.test(S)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===wr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let B=t.update(w),G=w.material;if(Array.isArray(G)){let q=B.groups;for(let O=0,J=q.length;O<J;O++){let X=q[O],et=G[X.materialIndex];if(et&&et.visible){let V=R(w,et,T,A);w.onBeforeShadow(i,w,p,v,B,V,X),i.renderBufferDirect(v,null,B,V,w,X),w.onAfterShadow(i,w,p,v,B,V,X)}}}else if(G.visible){let q=R(w,G,T,A);w.onBeforeShadow(i,w,p,v,B,q,null),i.renderBufferDirect(v,null,B,q,w,null),w.onAfterShadow(i,w,p,v,B,q,null)}}let L=w.children;for(let B=0,G=L.length;B<G;B++)E(L[B],p,v,T,S,A)}function C(w){w.target.removeEventListener("dispose",C);for(let v in c){let T=c[v],S=w.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}function m_(i,t){function e(){let U=!1,st=new Xe,ht=null,Et=new Xe(0,0,0,0);return{setMask:function(gt){ht!==gt&&!U&&(i.colorMask(gt,gt,gt,gt),ht=gt)},setLocked:function(gt){U=gt},setClear:function(gt,zt,ae,_t,me){me===!0&&(gt*=_t,zt*=_t,ae*=_t),st.set(gt,zt,ae,_t),Et.equals(st)===!1&&(i.clearColor(gt,zt,ae,_t),Et.copy(st))},reset:function(){U=!1,ht=null,Et.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,ht=null,Et=null,gt=null;return{setReversed:function(zt){if(st!==zt){let ae=t.get("EXT_clip_control");zt?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),st=zt;let _t=gt;gt=null,this.setClear(_t)}},getReversed:function(){return st},setTest:function(zt){zt?lt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(zt){ht!==zt&&!U&&(i.depthMask(zt),ht=zt)},setFunc:function(zt){if(st&&(zt=Cd[zt]),Et!==zt){switch(zt){case Po:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case Do:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=zt}},setLocked:function(zt){U=zt},setClear:function(zt){gt!==zt&&(gt=zt,st&&(zt=1-zt),i.clearDepth(zt))},reset:function(){U=!1,ht=null,Et=null,gt=null,st=!1}}}function s(){let U=!1,st=null,ht=null,Et=null,gt=null,zt=null,ae=null,_t=null,me=null;return{setTest:function(Xt){U||(Xt?lt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Xt){st!==Xt&&!U&&(i.stencilMask(Xt),st=Xt)},setFunc:function(Xt,kt,ve){(ht!==Xt||Et!==kt||gt!==ve)&&(i.stencilFunc(Xt,kt,ve),ht=Xt,Et=kt,gt=ve)},setOp:function(Xt,kt,ve){(zt!==Xt||ae!==kt||_t!==ve)&&(i.stencilOp(Xt,kt,ve),zt=Xt,ae=kt,_t=ve)},setLocked:function(Xt){U=Xt},setClear:function(Xt){me!==Xt&&(i.clearStencil(Xt),me=Xt)},reset:function(){U=!1,st=null,ht=null,Et=null,gt=null,zt=null,ae=null,_t=null,me=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],y=null,g=!1,x=null,b=null,R=null,E=null,C=null,w=null,p=null,v=new te(0,0,0),T=0,S=!1,A=null,N=null,L=null,B=null,G=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,J=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=J>=2);let et=null,V={},nt=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),$=new Xe().fromArray(nt),mt=new Xe().fromArray(ut);function wt(U,st,ht,Et){let gt=new Uint8Array(4),zt=i.createTexture();i.bindTexture(U,zt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ae=0;ae<ht;ae++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(st+ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return zt}let Nt={};Nt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(hr),bt(!1),oe(ch),lt(i.CULL_FACE),dt(os);function lt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Ut(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function ne(U,st){return U===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===st&&u[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),u[i.DRAW_FRAMEBUFFER]=st,u[i.READ_FRAMEBUFFER]=st,!0):u[U]===st?!1:(i.bindFramebuffer(U,st),u[U]=st,!0)}function Yt(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),u[U]||null}function Kt(U,st){let ht=m,Et=!1;if(U){ht=f.get(st),ht===void 0&&(ht=[],f.set(st,ht));let gt=U.textures;if(ht.length!==gt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let zt=0,ae=gt.length;zt<ae;zt++)ht[zt]=i.COLOR_ATTACHMENT0+zt;ht.length=gt.length,Et=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,Et=!0);Et&&i.drawBuffers(ht)}function re(U){return y!==U?(i.useProgram(U),y=U,!0):!1}let it={[ls]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[ju]:i.FUNC_REVERSE_SUBTRACT};it[td]=i.MIN,it[ed]=i.MAX;let Mt={[nd]:i.ZERO,[Ta]:i.ONE,[id]:i.SRC_COLOR,[dh]:i.SRC_ALPHA,[cd]:i.SRC_ALPHA_SATURATE,[od]:i.DST_COLOR,[rd]:i.DST_ALPHA,[sd]:i.ONE_MINUS_SRC_COLOR,[fh]:i.ONE_MINUS_SRC_ALPHA,[ld]:i.ONE_MINUS_DST_COLOR,[ad]:i.ONE_MINUS_DST_ALPHA,[hd]:i.CONSTANT_COLOR,[ud]:i.ONE_MINUS_CONSTANT_COLOR,[dd]:i.CONSTANT_ALPHA,[fd]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(U,st,ht,Et,gt,zt,ae,_t,me,Xt){if(U===os){g===!0&&(Ut(i.BLEND),g=!1);return}if(g===!1&&(lt(i.BLEND),g=!0),U!==hl){if(U!==x||Xt!==S){if((b!==ls||C!==ls)&&(i.blendEquation(i.FUNC_ADD),b=ls,C=ls),Xt)switch(U){case Tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ar:i.blendFunc(i.ONE,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ce("WebGLState: Invalid blending: ",U);break}else switch(U){case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hh:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",U);break}R=null,E=null,w=null,p=null,v.set(0,0,0),T=0,x=U,S=Xt}return}gt=gt||st,zt=zt||ht,ae=ae||Et,(st!==b||gt!==C)&&(i.blendEquationSeparate(it[st],it[gt]),b=st,C=gt),(ht!==R||Et!==E||zt!==w||ae!==p)&&(i.blendFuncSeparate(Mt[ht],Mt[Et],Mt[zt],Mt[ae]),R=ht,E=Et,w=zt,p=ae),(_t.equals(v)===!1||me!==T)&&(i.blendColor(_t.r,_t.g,_t.b,me),v.copy(_t),T=me),x=U,S=!1}function Rt(U,st){U.side===bn?Ut(i.CULL_FACE):lt(i.CULL_FACE);let ht=U.side===Rn;st&&(ht=!ht),bt(ht),U.blending===Tr&&U.transparent===!1?dt(os):dt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Et=U.stencilWrite;o.setTest(Et),Et&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ct(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(U){A!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),A=U)}function oe(U){U!==Ju?(lt(i.CULL_FACE),U!==N&&(U===ch?i.cullFace(i.BACK):U===$u?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),N=U}function vt(U){U!==L&&(O&&i.lineWidth(U),L=U)}function Ct(U,st,ht){U?(lt(i.POLYGON_OFFSET_FILL),(B!==st||G!==ht)&&(B=st,G=ht,a.getReversed()&&(st=-st,ht=-ht),i.polygonOffset(st,ht))):Ut(i.POLYGON_OFFSET_FILL)}function Gt(U){U?lt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function he(U){U===void 0&&(U=i.TEXTURE0+q-1),et!==U&&(i.activeTexture(U),et=U)}function z(U,st,ht){ht===void 0&&(et===null?ht=i.TEXTURE0+q-1:ht=et);let Et=V[ht];Et===void 0&&(Et={type:void 0,texture:void 0},V[ht]=Et),(Et.type!==U||Et.texture!==st)&&(et!==ht&&(i.activeTexture(ht),et=ht),i.bindTexture(U,st||Nt[U]),Et.type=U,Et.texture=st)}function Oe(){let U=V[et];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ie(){try{i.compressedTexImage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function yt(){try{i.texSubImage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function Ie(){try{i.texSubImage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function se(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function I(){try{i.texStorage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function M(){try{i.texStorage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function Z(){try{i.texImage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function pt(){try{i.texImage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function at(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function It(U,st){d[U]!==st&&(i.pixelStorei(U,st),d[U]=st)}function Lt(U){$.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),$.copy(U))}function rt(U){mt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),mt.copy(U))}function tt(U,st){let ht=c.get(st);ht===void 0&&(ht=new WeakMap,c.set(st,ht));let Et=ht.get(U);Et===void 0&&(Et=i.getUniformBlockIndex(st,U.name),i.uniformBlockBinding(st,Et,Et),ht.set(U,Et))}function Pt(U,st,ht){let gt=c.get(st).get(U);l[gt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,ht),l[gt]=ht)}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},et=null,V={},u={},l={},f=new WeakMap,m=[],y=null,g=!1,x=null,b=null,R=null,E=null,C=null,w=null,p=null,v=new te(0,0,0),T=0,S=!1,A=null,N=null,L=null,B=null,G=null,$.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Ut,bindFramebuffer:ne,getBoundFramebuffer:Yt,drawBuffers:Kt,useProgram:re,setBlending:dt,setMaterial:Rt,setFlipSided:bt,setCullFace:oe,setLineWidth:vt,setPolygonOffset:Ct,setScissorTest:Gt,activeTexture:he,bindTexture:z,unbindTexture:Oe,compressedTexImage2D:ie,compressedTexImage3D:pe,texImage2D:Z,texImage3D:pt,pixelStorei:It,getParameter:at,updateUBOMapping:tt,uniformBlockBinding:Pt,texStorage2D:I,texStorage3D:M,texSubImage2D:yt,texSubImage3D:Ie,compressedTexSubImage2D:ee,compressedTexSubImage3D:se,scissor:Lt,viewport:rt,reset:Ot}}function g_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,y=new FinalizationRegistry(I=>m.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,M){return g?new OffscreenCanvas(I,M):dr("canvas")}function b(I,M,Z){let pt=1,at=se(I);if((at.width>Z||at.height>Z)&&(pt=Z/Math.max(at.width,at.height)),pt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let It=Math.floor(pt*at.width),Lt=Math.floor(pt*at.height);u===void 0&&(u=x(It,Lt));let rt=M?x(It,Lt):u;return rt.width=It,rt.height=Lt,rt.getContext("2d").drawImage(I,0,0,It,Lt),ue("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+It+"x"+Lt+")."),rt}else return"data"in I&&ue("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),I;return I}function R(I){return I.type===di&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function E(I){i.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,M,Z,pt,at,It=!1){if(I!==null){if(i[I]!==void 0)return i[I];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Lt;pt&&(Lt=t.get("EXT_texture_norm16"),Lt||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=M;if(M===i.RED&&(Z===i.FLOAT&&(rt=i.R32F),Z===i.HALF_FLOAT&&(rt=i.R16F),Z===i.UNSIGNED_BYTE&&(rt=i.R8),Z===i.UNSIGNED_SHORT&&Lt&&(rt=Lt.R16_EXT),Z===i.SHORT&&Lt&&(rt=Lt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.R8UI),Z===i.UNSIGNED_SHORT&&(rt=i.R16UI),Z===i.UNSIGNED_INT&&(rt=i.R32UI),Z===i.BYTE&&(rt=i.R8I),Z===i.SHORT&&(rt=i.R16I),Z===i.INT&&(rt=i.R32I)),M===i.RG&&(Z===i.FLOAT&&(rt=i.RG32F),Z===i.HALF_FLOAT&&(rt=i.RG16F),Z===i.UNSIGNED_BYTE&&(rt=i.RG8),Z===i.UNSIGNED_SHORT&&Lt&&(rt=Lt.RG16_EXT),Z===i.SHORT&&Lt&&(rt=Lt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.RG8UI),Z===i.UNSIGNED_SHORT&&(rt=i.RG16UI),Z===i.UNSIGNED_INT&&(rt=i.RG32UI),Z===i.BYTE&&(rt=i.RG8I),Z===i.SHORT&&(rt=i.RG16I),Z===i.INT&&(rt=i.RG32I)),M===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),Z===i.UNSIGNED_INT&&(rt=i.RGB32UI),Z===i.BYTE&&(rt=i.RGB8I),Z===i.SHORT&&(rt=i.RGB16I),Z===i.INT&&(rt=i.RGB32I)),M===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),Z===i.UNSIGNED_INT&&(rt=i.RGBA32UI),Z===i.BYTE&&(rt=i.RGBA8I),Z===i.SHORT&&(rt=i.RGBA16I),Z===i.INT&&(rt=i.RGBA32I)),M===i.RGB&&(Z===i.UNSIGNED_SHORT&&Lt&&(rt=Lt.RGB16_EXT),Z===i.SHORT&&Lt&&(rt=Lt.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),M===i.RGBA){let tt=It?ta:Ne.getTransfer(at);Z===i.FLOAT&&(rt=i.RGBA32F),Z===i.HALF_FLOAT&&(rt=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(rt=tt===$e?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Lt&&(rt=Lt.RGBA16_EXT),Z===i.SHORT&&Lt&&(rt=Lt.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function p(I,M){let Z;return I?M===null||M===ui||M===Gs?Z=i.DEPTH24_STENCIL8:M===di?Z=i.DEPTH32F_STENCIL8:M===Rr&&(Z=i.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ui||M===Gs?Z=i.DEPTH_COMPONENT24:M===di?Z=i.DEPTH_COMPONENT32F:M===Rr&&(Z=i.DEPTH_COMPONENT16),Z}function v(I,M){return R(I)===!0||I.isFramebufferTexture&&I.minFilter!==ln&&I.minFilter!==Dn?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function T(I){let M=new WeakRef(I);n.get(I).__ref=M,m.add(M),y.register(I,M,M)}function S(I){let M=n.get(I).__ref;M!==void 0&&(m.delete(M),y.unregister(M))}function A(I){L(I.target)}function N(I){B(I.target)}function L(I){I.removeEventListener("dispose",A),S(I),q(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function B(I){I.removeEventListener("dispose",N),S(I),J(I)}function G(){for(let I of m){let M=I.deref();M!==void 0&&(M.isRenderTarget===!0?B(M):L(M))}m.clear(),d.clear()}function q(I){let M=n.get(I);if(M.__webglInit===void 0)return;let Z=I.source,pt=f.get(Z);if(pt){let at=pt[M.__cacheKey];at.usedTimes--,at.usedTimes===0&&O(I),Object.keys(pt).length===0&&f.delete(Z)}n.remove(I)}function O(I){let M=n.get(I);i.deleteTexture(M.__webglTexture);let Z=I.source,pt=f.get(Z);delete pt[M.__cacheKey],a.memory.textures--}function J(I){let M=n.get(I);M.__depthDisposeCallback&&M.__depthDisposeCallback();let Z=I.depthTexture;if(Z&&Z.renderTarget===I&&L(Z),I.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(M.__webglFramebuffer[at]))for(let It=0;It<M.__webglFramebuffer[at].length;It++)i.deleteFramebuffer(M.__webglFramebuffer[at][It]);else i.deleteFramebuffer(M.__webglFramebuffer[at]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[at])}else{if(Array.isArray(M.__webglFramebuffer))for(let at=0;at<M.__webglFramebuffer.length;at++)i.deleteFramebuffer(M.__webglFramebuffer[at]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let at=0;at<M.__webglColorRenderbuffer.length;at++)M.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[at]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let pt=I.textures;for(let at=0,It=pt.length;at<It;at++){let Lt=n.get(pt[at]);Lt.__webglTexture&&(i.deleteTexture(Lt.__webglTexture),a.memory.textures--),n.remove(pt[at])}n.remove(I)}let X=0;function et(){X=0}function V(){return X}function nt(I){X=I}function ut(){let I=X;return I>=s.maxTextures&&ue("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,I}function $(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.mipmapsAutoUpdate),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function mt(I,M){let Z=n.get(I);if(I.isVideoTexture&&Ie(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){let pt=I.image;if(pt===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(Z,I,M);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+M)}function wt(I,M){let Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){dt(Z,I,M);return}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+M)}function Nt(I,M){let Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){dt(Z,I,M);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+M)}function lt(I,M){let Z=n.get(I);if(I.version>0&&Z.__version!==I.version){Rt(Z,I,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+M)}let Ut={[Bi]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[Oo]:i.MIRRORED_REPEAT},ne={[ln]:i.NEAREST,[dl]:i.NEAREST_MIPMAP_NEAREST,[Mh]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[gd]:i.LINEAR_MIPMAP_NEAREST,[Hs]:i.LINEAR_MIPMAP_LINEAR},Yt={[yd]:i.NEVER,[Ph]:i.ALWAYS,[Md]:i.LESS,[Rh]:i.LEQUAL,[Sd]:i.EQUAL,[Ch]:i.GEQUAL,[bd]:i.GREATER,[Ed]:i.NOTEQUAL};function Kt(I,M){let Z=M.magFilter,pt=M.minFilter;if(M.type===di&&M.format!==zi&&M.format!==Yi&&t.has("OES_texture_float_linear")===!1&&((Z!==ln||pt!==ln&&pt!==dl)&&xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=ln,pt=pt!==ln&&pt!==Dn&&M.mipmaps.length>0?dl:ln),i.texParameteri(I,i.TEXTURE_WRAP_S,Ut[M.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ut[M.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ut[M.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ne[Z]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ne[pt]),M.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Yt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ln||M.minFilter!==Mh&&M.minFilter!==Hs||M.type===di&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function re(I,M){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",A),T(M));let pt=M.source,at=f.get(pt);at===void 0&&(at={},f.set(pt,at));let It=$(M);if(It!==I.__cacheKey){at[It]===void 0&&(at[It]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),at[It].usedTimes++;let Lt=at[I.__cacheKey];Lt!==void 0&&(at[I.__cacheKey].usedTimes--,Lt.usedTimes===0&&O(M)),I.__cacheKey=It,I.__webglTexture=at[It].texture}return Z}function it(I,M,Z){return Math.floor(Math.floor(I/Z)/M)}function Mt(I,M,Z,pt){let It=I.updateRanges;if(It.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,Z,pt,M.data);else{It.sort((Ot,U)=>Ot.start-U.start);let Lt=0;for(let Ot=1;Ot<It.length;Ot++){let U=It[Lt],st=It[Ot],ht=U.start+U.count,Et=it(st.start,M.width,4),gt=it(U.start,M.width,4);st.start<=ht+1&&Et===gt&&it(st.start+st.count-1,M.width,4)===Et?U.count=Math.max(U.count,st.start+st.count-U.start):(++Lt,It[Lt]=st)}It.length=Lt+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),Pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Ot=0,U=It.length;Ot<U;Ot++){let st=It[Ot],ht=Math.floor(st.start/4),Et=Math.ceil(st.count/4),gt=ht%M.width,zt=Math.floor(ht/M.width),ae=Et,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,zt),e.texSubImage2D(i.TEXTURE_2D,0,gt,zt,ae,_t,Z,pt,M.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function dt(I,M,Z){let pt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(pt=i.TEXTURE_3D);let at=re(I,M),It=M.source;e.bindTexture(pt,I.__webglTexture,i.TEXTURE0+Z);let Lt=n.get(It);if(It.version!==Lt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let _t=Ne.getPrimaries(Ne.workingColorSpace),me=M.colorSpace===qn?null:Ne.getPrimaries(M.colorSpace),Xt=M.colorSpace===qn||_t===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let tt=b(M.image,!1,s.maxTextureSize);tt=ee(M,tt);let Pt=r.convert(M.format,M.colorSpace),Ot=r.convert(M.type),U=w(M.internalFormat,Pt,Ot,M.normalized,M.colorSpace,M.isVideoTexture);Kt(pt,M);let st,ht=M.mipmaps,Et=M.isVideoTexture!==!0,gt=Lt.__version===void 0||at===!0,zt=It.dataReady,ae=v(M,tt);if(M.isDepthTexture)U=p(M.format===Yi,M.type),gt&&(Et?e.texStorage2D(i.TEXTURE_2D,1,U,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,U,tt.width,tt.height,0,Pt,Ot,null));else if(M.isDataTexture)if(ht.length>0){Et&&gt&&e.texStorage2D(i.TEXTURE_2D,ae,U,ht[0].width,ht[0].height);for(let _t=0,me=ht.length;_t<me;_t++)st=ht[_t],Et?zt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,st.width,st.height,Pt,Ot,st.data):e.texImage2D(i.TEXTURE_2D,_t,U,st.width,st.height,0,Pt,Ot,st.data);M.generateMipmaps=!1}else Et?(gt&&e.texStorage2D(i.TEXTURE_2D,ae,U,tt.width,tt.height),zt&&Mt(M,tt,Pt,Ot)):e.texImage2D(i.TEXTURE_2D,0,U,tt.width,tt.height,0,Pt,Ot,tt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Et&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,U,ht[0].width,ht[0].height,tt.depth);for(let _t=0,me=ht.length;_t<me;_t++)if(st=ht[_t],M.format!==Ci)if(Pt!==null)if(Et){if(zt)if(M.layerUpdates.size>0){let Xt=Hh(st.width,st.height,M.format,M.type);for(let kt of M.layerUpdates){let ve=st.data.subarray(kt*Xt/st.data.BYTES_PER_ELEMENT,(kt+1)*Xt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,kt,st.width,st.height,1,Pt,ve)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,st.width,st.height,tt.depth,Pt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,U,st.width,st.height,tt.depth,0,st.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,st.width,st.height,tt.depth,Pt,Ot,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,U,st.width,st.height,tt.depth,0,Pt,Ot,st.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Et&&gt&&e.texStorage2D(i.TEXTURE_2D,ae,U,ht[0].width,ht[0].height);for(let _t=0,me=ht.length;_t<me;_t++)st=ht[_t],M.format!==Ci?Pt!==null?Et?zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,st.width,st.height,Pt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,U,st.width,st.height,0,st.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?zt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,st.width,st.height,Pt,Ot,st.data):e.texImage2D(i.TEXTURE_2D,_t,U,st.width,st.height,0,Pt,Ot,st.data)}else if(M.isDataArrayTexture)if(Et){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,U,tt.width,tt.height,tt.depth),zt)if(M.layerUpdates.size>0){let _t=Hh(tt.width,tt.height,M.format,M.type);for(let me of M.layerUpdates){let Xt=tt.data.subarray(me*_t/tt.data.BYTES_PER_ELEMENT,(me+1)*_t/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,tt.width,tt.height,1,Pt,Ot,Xt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,Pt,Ot,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,tt.width,tt.height,tt.depth,0,Pt,Ot,tt.data);else if(M.isData3DTexture)Et?(gt&&e.texStorage3D(i.TEXTURE_3D,ae,U,tt.width,tt.height,tt.depth),zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,Pt,Ot,tt.data)):e.texImage3D(i.TEXTURE_3D,0,U,tt.width,tt.height,tt.depth,0,Pt,Ot,tt.data);else if(M.isFramebufferTexture){if(gt)if(Et)e.texStorage2D(i.TEXTURE_2D,ae,U,tt.width,tt.height);else{let _t=tt.width,me=tt.height;for(let Xt=0;Xt<ae;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,U,_t,me,0,Pt,Ot,null),_t>>=1,me>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _t=i.canvas;if(_t.getAttribute("content")!=="drawable"&&_t.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==_t){_t.appendChild(tt),d.add(M),_t.onpaint=ve=>{let an=ve.changedElements;for(let On of d)an.includes(On.image)&&(On.needsUpdate=!0)},_t.requestPaint();return}let me;try{me=_t.getElementImageDefaultSize(tt)}catch(ve){if(ve.name!=="InvalidStateError")throw ve;_t.requestPaint();return}let Xt=Math.ceil(me.width),kt=Math.ceil(me.height);if(Xt===0||kt===0)return;(gt||I.__width!==Xt||I.__height!==kt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xt,kt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Xt,I.__height=kt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:Xt,height:kt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(Et&&gt){let _t=se(ht[0]);e.texStorage2D(i.TEXTURE_2D,ae,U,_t.width,_t.height)}for(let _t=0,me=ht.length;_t<me;_t++)st=ht[_t],Et?zt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Pt,Ot,st):e.texImage2D(i.TEXTURE_2D,_t,U,Pt,Ot,st);M.generateMipmaps=!1}else if(Et){if(gt){let _t=se(tt);e.texStorage2D(i.TEXTURE_2D,ae,U,_t.width,_t.height)}zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Ot,tt)}else e.texImage2D(i.TEXTURE_2D,0,U,Pt,Ot,tt);R(M)&&M.mipmapsAutoUpdate===!0&&E(pt),Lt.__version=It.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Rt(I,M,Z){if(M.image.length!==6)return;let pt=re(I,M),at=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Z);let It=n.get(at);if(at.version!==It.__version||pt===!0){e.activeTexture(i.TEXTURE0+Z);let Lt=Ne.getPrimaries(Ne.workingColorSpace),rt=M.colorSpace===qn?null:Ne.getPrimaries(M.colorSpace),tt=M.colorSpace===qn||Lt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let Pt=M.isCompressedTexture||M.image[0].isCompressedTexture,Ot=M.image[0]&&M.image[0].isDataTexture,U=[];for(let kt=0;kt<6;kt++)!Pt&&!Ot?U[kt]=b(M.image[kt],!0,s.maxCubemapSize):U[kt]=Ot?M.image[kt].image:M.image[kt],U[kt]=ee(M,U[kt]);let st=U[0],ht=r.convert(M.format,M.colorSpace),Et=r.convert(M.type),gt=w(M.internalFormat,ht,Et,M.normalized,M.colorSpace),zt=M.isVideoTexture!==!0,ae=It.__version===void 0||pt===!0,_t=at.dataReady,me=v(M,st);Kt(i.TEXTURE_CUBE_MAP,M);let Xt;if(M.isDepthTexture){if(gt=p(M.format===Yi,M.type),ae)if(zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,st.width,st.height);else for(let kt=0;kt<6;kt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,gt,st.width,st.height,0,ht,Et,null)}else if(Pt){zt&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,me,gt,st.width,st.height);for(let kt=0;kt<6;kt++){Xt=U[kt].mipmaps;for(let ve=0;ve<Xt.length;ve++){let an=Xt[ve];M.format!==Ci?ht!==null?zt?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve,0,0,an.width,an.height,ht,an.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve,gt,an.width,an.height,0,an.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve,0,0,an.width,an.height,ht,Et,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve,gt,an.width,an.height,0,ht,Et,an.data)}}}else{if(Xt=M.mipmaps,zt&&ae){Xt.length>0&&me++;let kt=se(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,me,gt,kt.width,kt.height)}for(let kt=0;kt<6;kt++)if(Ot){zt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,U[kt].width,U[kt].height,ht,Et,U[kt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,gt,U[kt].width,U[kt].height,0,ht,Et,U[kt].data);for(let ve=0;ve<Xt.length;ve++){let On=Xt[ve].image[kt].image;zt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve+1,0,0,On.width,On.height,ht,Et,On.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve+1,gt,On.width,On.height,0,ht,Et,On.data)}}else{zt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,ht,Et,U[kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,gt,ht,Et,U[kt]);for(let ve=0;ve<Xt.length;ve++){let an=Xt[ve];zt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve+1,0,0,ht,Et,an.image[kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,ve+1,gt,ht,Et,an.image[kt])}}}R(M)&&M.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),It.__version=at.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function bt(I,M,Z,pt,at,It){let Lt=r.convert(Z.format,Z.colorSpace),rt=r.convert(Z.type),tt=w(Z.internalFormat,Lt,rt,Z.normalized,Z.colorSpace),Pt=n.get(M),Ot=n.get(Z);if(Ot.__renderTarget=M,!Pt.__hasExternalTextures){let U=Math.max(1,M.width>>It),st=Math.max(1,M.height>>It);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,It,tt,U,st,M.depth,0,Lt,rt,null):e.texImage2D(at,It,tt,U,st,0,Lt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),yt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,at,Ot.__webglTexture,0,pe(M)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,at,Ot.__webglTexture,It),e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(I,M,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),M.depthBuffer){let pt=M.depthTexture,at=pt&&pt.isDepthTexture?pt.type:null,It=p(M.stencilBuffer,at),Lt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(M),It,M.width,M.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(M),It,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,It,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,I)}else{let pt=M.textures;for(let at=0;at<pt.length;at++){let It=pt[at],Lt=r.convert(It.format,It.colorSpace),rt=r.convert(It.type),tt=w(It.internalFormat,Lt,rt,It.normalized,It.colorSpace);yt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(M),tt,M.width,M.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(M),tt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,tt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(I,M,Z){let pt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(M.depthTexture);at.__renderTarget=M;let It=pt?M.depthTexture.image[0]:M.depthTexture.image;(!at.__webglTexture||It.width!==M.width||It.height!==M.height)&&(It.width=M.width,It.height=M.height,M.depthTexture.needsUpdate=!0),pt?lt(M.depthTexture,0):mt(M.depthTexture,0);let Lt=at.__webglTexture,rt=pe(M),tt=pt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Pt=M.depthTexture.format===Yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===zi)yt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,tt,Lt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,tt,Lt,0);else if(M.depthTexture.format===Yi)yt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,tt,Lt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,tt,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ct(I){let M=n.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let pt=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),pt){let at=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,pt.removeEventListener("dispose",at)};pt.addEventListener("dispose",at),M.__depthDisposeCallback=at}M.__boundDepthTexture=pt}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(Z)for(let pt=0;pt<6;pt++)vt(M.__webglFramebuffer[pt],I,pt);else I.texture.mipmaps.length>0?vt(M.__webglFramebuffer[0],I,0):vt(M.__webglFramebuffer,I,0);else if(Z){M.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[pt]),M.__webglDepthbuffer[pt]===void 0)M.__webglDepthbuffer[pt]=i.createRenderbuffer(),oe(M.__webglDepthbuffer[pt],I,!1);else{let at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=M.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,It),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,It)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),oe(M.__webglDepthbuffer,I,!1);else{let at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,It),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,It)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(I,M,Z){let pt=n.get(I);M!==void 0&&bt(pt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Ct(I)}function he(I){let M=I.texture,Z=n.get(I),pt=n.get(M);I.addEventListener("dispose",N),T(I);let at=I.textures,It=I.isWebGLCubeRenderTarget===!0,Lt=at.length>1;if(Lt||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=M.version,a.memory.textures++),It){Z.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(M.mipmaps.length>0){Z.__webglFramebuffer[rt]=[];for(let tt=0;tt<M.mipmaps.length;tt++)Z.__webglFramebuffer[rt][tt]=i.createFramebuffer()}else Z.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(M.mipmaps.length>0){Z.__webglFramebuffer=[];for(let rt=0;rt<M.mipmaps.length;rt++)Z.__webglFramebuffer[rt]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let rt=0,tt=at.length;rt<tt;rt++){let Pt=n.get(at[rt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&yt(I)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let rt=0;rt<at.length;rt++){let tt=at[rt];Z.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[rt]);let Pt=r.convert(tt.format,tt.colorSpace),Ot=r.convert(tt.type),U=w(tt.internalFormat,Pt,Ot,tt.normalized,tt.colorSpace,I.isXRRenderTarget===!0),st=pe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,U,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,Z.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(Z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(It){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,M);for(let rt=0;rt<6;rt++)if(M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)bt(Z.__webglFramebuffer[rt][tt],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,tt);else bt(Z.__webglFramebuffer[rt],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);R(M)?E(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Lt){for(let rt=0,tt=at.length;rt<tt;rt++){let Pt=at[rt],Ot=n.get(Pt),U=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(U=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Ot.__webglTexture),Kt(U,Pt),bt(Z.__webglFramebuffer,I,Pt,i.COLOR_ATTACHMENT0+rt,U,0),R(Pt)&&E(U)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(rt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,pt.__webglTexture),Kt(rt,M),M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)bt(Z.__webglFramebuffer[tt],I,M,i.COLOR_ATTACHMENT0,rt,tt);else bt(Z.__webglFramebuffer,I,M,i.COLOR_ATTACHMENT0,rt,0);R(M)?E(rt):M.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Ct(I)}function z(I){let M=I.textures;for(let Z=0,pt=M.length;Z<pt;Z++){let at=M[Z];if(R(at)&&at.mipmapsAutoUpdate===!0){let It=C(I),Lt=n.get(at).__webglTexture;e.bindTexture(It,Lt),E(It),e.unbindTexture()}}}let Oe=[];function ie(I){if(I.samples>0){if(yt(I)===!1){let M=I.textures,Z=I.width,pt=I.height,at=i.COLOR_BUFFER_BIT,It=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(I),rt=M.length>1;if(rt)for(let Pt=0;Pt<M.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Pt=0;Pt<M.length;Pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Pt]);let Ot=n.get(M[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ot,0)}i.blitFramebuffer(0,0,Z,pt,0,0,Z,pt,at,i.NEAREST),l===!0&&(Oe.length=0,Oe.push(i.COLOR_ATTACHMENT0+Pt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Oe.push(It),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let Pt=0;Pt<M.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Pt]);let Ot=n.get(M[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,Ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let M=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function pe(I){return Math.min(s.maxSamples,I.samples)}function yt(I){let M=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ie(I){let M=a.render.frame;h.get(I)!==M&&(h.set(I,M),I.update())}function ee(I,M){let Z=I.colorSpace,pt=I.format,at=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==jr&&Z!==qn&&(Ne.getTransfer(Z)===$e?(pt!==Ci||at!==ei)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",Z)),M}function se(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=ut,this.resetTextureUnits=et,this.getTextureUnits=V,this.setTextureUnits=nt,this.setTexture2D=mt,this.setTexture2DArray=wt,this.setTexture3D=Nt,this.setTextureCube=lt,this.rebindTextures=Gt,this.setupRenderTarget=he,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=yt,this.dispose=G}function x_(i,t){function e(n,s=qn){let r,a=Ne.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sh)return i.BYTE;if(n===bh)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===fi)return i.HALF_FLOAT;if(n===Th)return i.ALPHA;if(n===Ah)return i.RGB;if(n===Ci)return i.RGBA;if(n===zi)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===gl)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===_l)return i.RG_INTEGER;if(n===vl)return i.RGBA_INTEGER;if(n===Pa||n===Ia||n===La||n===Da)if(a===$e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===Ml||n===Sl||n===bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===wl||n===Tl||n===Al||n===Rl||n===Na||n===Cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===El||n===wl)return a===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Al)return r.COMPRESSED_R11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Na)return r.COMPRESSED_RG11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Gl||n===Vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pl)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ll)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ol)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bl)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kl)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vl)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wl||n===Xl||n===ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wl)return a===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===Zl||n===Ua||n===Jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var __=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v_=`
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

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fn({vertexShader:__,fragmentShader:v_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qh=class extends ki{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,y=typeof XRWebGLBinding<"u",g=new Kh,x={},b=e.getContextAttributes(),R=null,E=null,C=[],w=[],p=new St,v=null,T=null,S=new Wn;S.viewport=new Xe;let A=new Wn;A.viewport=new Xe;let N=[S,A],L=new cl,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let mt=C[$];return mt===void 0&&(mt=new xr,C[$]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function($){let mt=C[$];return mt===void 0&&(mt=new xr,C[$]=mt),mt.getGripSpace()},this.getHand=function($){let mt=C[$];return mt===void 0&&(mt=new xr,C[$]=mt),mt.getHandSpace()};function q($){let mt=w.indexOf($.inputSource);if(mt===-1)return;let wt=C[mt];wt!==void 0&&(wt.update($.inputSource,$.frame,c||a),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",J);for(let $=0;$<C.length;$++){let mt=w[$];mt!==null&&(w[$]=null,C[$].disconnect(mt))}B=null,G=null,g.reset();for(let $ in x)delete x[$];if(t.setRenderTarget(R),f=null,u=null,d=null,s=null,E=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(p.width,p.height,!1),T!==null){let $=T.camera;$.fov=T.fov,$.zoom=T.zoom,$.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",O),s.addEventListener("inputsourceschange",J),b.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Nt=null,lt=null;b.depth&&(lt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=b.stencil?Yi:zi,Nt=b.stencil?Gs:ui);let Ut={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new An(u.textureWidth,u.textureHeight,{format:Ci,type:ei,depthTexture:new Ri(u.textureWidth,u.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new An(f.framebufferWidth,f.framebufferHeight,{format:Ci,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J($){for(let mt=0;mt<$.removed.length;mt++){let wt=$.removed[mt],Nt=w.indexOf(wt);Nt>=0&&(w[Nt]=null,C[Nt].disconnect(wt))}for(let mt=0;mt<$.added.length;mt++){let wt=$.added[mt],Nt=w.indexOf(wt);if(Nt===-1){for(let Ut=0;Ut<C.length;Ut++)if(Ut>=w.length){w.push(wt),Nt=Ut;break}else if(w[Ut]===null){w[Ut]=wt,Nt=Ut;break}if(Nt===-1)break}let lt=C[Nt];lt&&lt.connect(wt)}}function X($,mt){mt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(mt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let mt=$.near,wt=$.far;g.texture!==null&&(g.depthNear>0&&(mt=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),L.near=A.near=S.near=mt,L.far=A.far=S.far=wt,(B!==L.near||G!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,G=L.far),L.layers.mask=$.layers.mask|6,S.layers.mask=L.layers.mask&-5,A.layers.mask=L.layers.mask&-3;let Nt=$.parent,lt=L.cameras;X(L,Nt);for(let Ut=0;Ut<lt.length;Ut++)X(lt[Ut],Nt);L.projectionMatrix.copy(S.projectionMatrix),L.projectionMatrixInverse.copy(S.projectionMatrixInverse),T===null&&$.isPerspectiveCamera&&(T={camera:$,fov:$.fov,zoom:$.zoom}),et($,L,Nt)};function et($,mt,wt){wt===null?$.matrix.copy(mt.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(mt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(mt.projectionMatrix),$.projectionMatrixInverse.copy(mt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=pr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function($){return x[$]};let V=null;function nt($,mt){if(h=mt.getViewerPose(c||a),m=mt,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let Nt=!1;wt.length!==L.cameras.length&&(L.cameras.length=0,Nt=!0);for(let Yt=0;Yt<wt.length;Yt++){let Kt=wt[Yt],re=null;if(f!==null)re=f.getViewport(Kt);else{let Mt=d.getViewSubImage(u,Kt);re=Mt.viewport,Yt===0&&(t.setRenderTargetTextures(E,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(E))}let it=N[Yt];it===void 0&&(it=new Wn,it.layers.enable(Yt),it.viewport=new Xe,N[Yt]=it),it.matrix.fromArray(Kt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Kt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(re.x,re.y,re.width,re.height),Yt===0&&(L.matrix.copy(it.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Nt===!0&&L.cameras.push(it)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Yt=d.getDepthInformation(wt[0]);Yt&&Yt.isValid&&Yt.texture&&g.init(Yt,s.renderState)}if(lt&&lt.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let Yt=0;Yt<wt.length;Yt++){let Kt=wt[Yt].camera;if(Kt){let re=x[Kt];re||(re=new ha,x[Kt]=re);let it=d.getCameraImage(Kt);re.sourceTexture=it}}}}for(let wt=0;wt<C.length;wt++){let Nt=w[wt],lt=C[wt];Nt!==null&&lt!==void 0&&lt.update(Nt,mt,c||a)}V&&V($,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),m=null}let ut=new lf;ut.setAnimationLoop(nt),this.setAnimationLoop=function($){V=$},this.dispose=function(){}}},y_=new Ge,_f=new ge;_f.set(-1,0,0,0,1,0,0,0,1);function M_(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Bh(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,b,R,E){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),d(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),u(g,x),x.isMeshPhysicalMaterial&&f(g,x,E)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,b,R):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Rn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Rn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let b=t.get(x),R=b.envMap,E=b.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(y_.makeRotationFromEuler(E)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(_f),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,b,R){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*b,g.scale.value=R*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function d(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function u(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,b){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Rn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let b=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function S_(i,t,e,n){let s={},r={};function a(b,R){let E=R.program;n.uniformBlockBinding(b,E,s[b.id])}function o(b,R){let E=s[b.id];E===void 0&&(m(b),E=l(b),s[b.id]=E,b.addEventListener("dispose",g));let C=R.program;n.updateUBOMapping(b,C);let w=t.render.frame;r[b.id]!==w&&(c(b),r[b.id]=w)}function l(b){let R=i.createBuffer(),E=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,E,C),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(b){let R=s[b.id],E=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let w=0,p=E.length;w<p;w++){let v=E[w];if(Array.isArray(v))for(let T=0,S=v.length;T<S;T++)h(v[T],w,T,C);else h(v,w,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,R,E,C){if(u(b,R,E,C)===!0){let w=b.__offset,p=b.value;if(Array.isArray(p)){let v=0;for(let T=0;T<p.length;T++){let S=p[T],A=y(S,!0);d(S,b.__data,v),v+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,b.__data)}}function d(b,R,E){typeof b=="number"||typeof b=="boolean"?R[E]=b:b.isMatrix3?(R[E]=b.elements[0],R[E+1]=b.elements[1],R[E+2]=b.elements[2],R[E+3]=0,R[E+4]=b.elements[3],R[E+5]=b.elements[4],R[E+6]=b.elements[5],R[E+7]=0,R[E+8]=b.elements[6],R[E+9]=b.elements[7],R[E+10]=b.elements[8],R[E+11]=0):ArrayBuffer.isView(b)?R.set(b.subarray(0,R.length-E),E):b.toArray(R,E)}function u(b,R,E,C){let w=b.value,p=R+"_"+E;if(Array.isArray(w)){C[p]===void 0&&(C[p]=[]);let v=C[p],T=!1;for(let S=0;S<w.length;S++)f(w[S],v,S)===!0&&(T=!0);return T}return f(w,C,p)}function f(b,R,E){if(R[E]===void 0)return typeof b=="number"||typeof b=="boolean"?R[E]=b:ArrayBuffer.isView(b)?R[E]=b.slice():R[E]=b.clone(),!0;{let C=R[E];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return R[E]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(C.equals(b)===!1)return C.copy(b),!0}}return!1}function m(b){let R=b.uniforms,E=0,C=16;for(let p=0,v=R.length;p<v;p++){let T=Array.isArray(R[p])?R[p]:[R[p]];for(let S=0,A=T.length;S<A;S++){let N=T[S],L=Array.isArray(N.value)?N.value:[N.value],B=Array.isArray(R[p])||Array.isArray(N.value),G=E;for(let O=0,J=L.length;O<J;O++){let X=L[O],et=y(X,B),V=E%C,nt=V%et.boundary,ut=V+nt;E+=nt,ut!==0&&C-ut<et.storage&&(E+=C-ut),O===0&&(G=E),E+=et.storage}let q=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new q((E-G)/Float32Array.BYTES_PER_ELEMENT),N.__offset=G}}let w=E%C;return w>0&&(E+=C-w),b.__size=E,b.__cache={},this}function y(b,R){let E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=16,E.storage=48):b.isMatrix4?(E.boundary=16,E.storage=64):b.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(E.boundary=16,E.storage=b.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",b),R===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(b){let R=b.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function x(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:x}}var b_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zi=null;function E_(){return Zi===null&&(Zi=new Wi(b_,16,16,Ss,fi),Zi.name="DFG_LUT",Zi.minFilter=Dn,Zi.magFilter=Dn,Zi.wrapS=Oi,Zi.wrapT=Oi,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}var tc=class{constructor(t={}){let{canvas:e=Td(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ei}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=f,g=new Set([vl,_l,xl]),x=new Set([ei,ui,Rr,Gs,pl,ml]),b=new Uint32Array(4),R=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,w=null,p=[],v=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,A=!1,N=null,L=null,B=null,G=null;this._outputColorSpace=Mn;let q=0,O=0,J=null,X=-1,et=null,V=new Xe,nt=new Xe,ut=null,$=new te(0),mt=0,wt=e.width,Nt=e.height,lt=1,Ut=null,ne=null,Yt=new Xe(0,0,wt,Nt),Kt=new Xe(0,0,wt,Nt),re=!1,it=new ms,Mt=new Go,dt=!1,Rt=!1,bt=new Ge,oe=new H,vt=new Xe,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gt=!1;function he(){return J===null?lt:1}let z=n;function Oe(_,k){return e.getContext(_,k)}let ie,pe,yt,Ie,ee,se,I,M,Z,pt,at,It,Lt,rt,tt,Pt,Ot,U,st,ht,Et,gt,zt;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",me,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",kt,!1),z===null){let k="webgl2";if(z=Oe(k,_),z===null)throw Oe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(_){throw e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),ce("WebGLRenderer: "+_.message),_}function ae(){ie=new U1(z),ie.init(),Et=new x_(z,ie),pe=new E1(z,ie,t,Et),yt=new m_(z,ie),pe.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),L=z.createFramebuffer(),B=z.createFramebuffer(),G=z.createFramebuffer(),Ie=new B1(z),ee=new e_,se=new g_(z,ie,yt,ee,pe,Et,Ie),I=new N1(S),M=new Om(z),gt=new S1(z,M),Z=new F1(z,M,Ie,gt),pt=new k1(z,Z,M,gt,Ie),U=new z1(z,pe,se),tt=new w1(ee),at=new t_(S,I,ie,pe,gt,tt),It=new M_(S,ee),Lt=new i_,rt=new c_(ie),Ot=new M1(S,I,yt,pt,m,l),Pt=new p_(S,pt,pe),zt=new S_(z,Ie,pe,yt),st=new b1(z,ie,Ie),ht=new O1(z,ie,Ie),Ie.programs=at.programs,S.capabilities=pe,S.extensions=ie,S.properties=ee,S.renderLists=Lt,S.shadowMap=Pt,S.state=yt,S.info=Ie}y!==ei&&(T=new G1(y,e.width,e.height,o,s,r));let _t=new Qh(S,z);this.xr=_t,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let _=ie.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=ie.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(_){_===void 0||_===lt||(lt=_,this.setSize(wt,Nt,!1))},this.getSize=function(_){return _.set(wt,Nt)},this.setSize=function(_,k,j=!0){if(_t.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=_,Nt=k,e.width=Math.floor(_*lt),e.height=Math.floor(k*lt),j===!0&&(e.style.width=_+"px",e.style.height=k+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,_,k)},this.getDrawingBufferSize=function(_){return _.set(wt*lt,Nt*lt).floor()},this.setDrawingBufferSize=function(_,k,j){wt=_,Nt=k,lt=j,e.width=Math.floor(_*j),e.height=Math.floor(k*j),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,_,k)},this.setEffects=function(_){if(y===ei){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let k=0;k<_.length;k++)if(_[k].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(V)},this.getViewport=function(_){return _.copy(Yt)},this.setViewport=function(_,k,j,Y){_.isVector4?Yt.set(_.x,_.y,_.z,_.w):Yt.set(_,k,j,Y),yt.viewport(V.copy(Yt).multiplyScalar(he()).round())},this.getScissor=function(_){return _.copy(Kt)},this.setScissor=function(_,k,j,Y){_.isVector4?Kt.set(_.x,_.y,_.z,_.w):Kt.set(_,k,j,Y),yt.scissor(nt.copy(Kt).multiplyScalar(he()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(_){yt.setScissorTest(re=_)},this.setOpaqueSort=function(_){Ut=_},this.setTransparentSort=function(_){ne=_},this.getClearColor=function(_){return _.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(_=!0,k=!0,j=!0){let Y=0;if(_){let Q=!1;if(J!==null){let ft=J.texture.format;Q=g.has(ft)}if(Q){let ft=J.texture.type,$t=x.has(ft),Tt=Ot.getClearColor(),Dt=Ot.getClearAlpha(),Ft=Tt.r,Wt=Tt.g,Ee=Tt.b;$t?(b[0]=Ft,b[1]=Wt,b[2]=Ee,b[3]=Dt,z.clearBufferuiv(z.COLOR,0,b)):(R[0]=Ft,R[1]=Wt,R[2]=Ee,R[3]=Dt,z.clearBufferiv(z.COLOR,0,R))}else Y|=z.COLOR_BUFFER_BIT}k&&(Y|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),N=_},this.dispose=function(){e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),T!==null&&T.dispose(),Ot.dispose(),Lt.dispose(),rt.dispose(),se.dispose(),ee.dispose(),I.dispose(),pt.dispose(),Z.dispose(),gt.dispose(),zt.dispose(),at.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",fe),_t.removeEventListener("sessionend",Ln),hn.stop()};function me(_){_.preventDefault(),Dh("WebGLRenderer: Context Lost."),A=!0}function Xt(){Dh("WebGLRenderer: Context Restored."),A=!1;let _=Ie.autoReset,k=Pt.enabled,j=Pt.autoUpdate,Y=Pt.needsUpdate,Q=Pt.type;ae(),Ie.autoReset=_,Pt.enabled=k,Pt.autoUpdate=j,Pt.needsUpdate=Y,Pt.type=Q}function kt(_){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function ve(_){let k=_.target;k.removeEventListener("dispose",ve),an(k)}function an(_){On(_),ee.remove(_)}function On(_){let k=ee.get(_).programs;k!==void 0&&(k.forEach(function(j){at.releaseProgram(j)}),(_.isShaderMaterial||_.isNodeMaterial)&&at.releaseShaderCache(_))}this.renderBufferDirect=function(_,k,j,Y,Q,ft){k===null&&(k=Ct);let $t=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Tt=ni(_,k,j,Y,Q);yt.setMaterial(Y,$t);let Dt=j.index,Ft=1;if(Y.wireframe===!0){if(Dt=Z.getWireframeAttribute(j),Dt===void 0)return;Ft=2}let Wt=j.drawRange,Ee=j.attributes.position,Qt=Wt.start*Ft,Me=(Wt.start+Wt.count)*Ft;ft!==null&&(Qt=Math.max(Qt,ft.start*Ft),Me=Math.min(Me,(ft.start+ft.count)*Ft)),Dt!==null?(Qt=Math.max(Qt,0),Me=Math.min(Me,Dt.count)):Ee!=null&&(Qt=Math.max(Qt,0),Me=Math.min(Me,Ee.count));let Be=Me-Qt;if(Be<0||Be===1/0)return;gt.setup(Q,Y,Tt,j,Dt);let ze,Ve=st;if(Dt!==null&&(ze=M.get(Dt),Ve=ht,Ve.setIndex(ze)),Q.isMesh)Y.wireframe===!0?(yt.setLineWidth(Y.wireframeLinewidth*he()),Ve.setMode(z.LINES)):Ve.setMode(z.TRIANGLES);else if(Q.isLine){let dn=Y.linewidth;dn===void 0&&(dn=1),yt.setLineWidth(dn*he()),Q.isLineSegments?Ve.setMode(z.LINES):Q.isLineLoop?Ve.setMode(z.LINE_LOOP):Ve.setMode(z.LINE_STRIP)}else Q.isPoints?Ve.setMode(z.POINTS):Q.isSprite&&Ve.setMode(z.TRIANGLES);if(Q.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Ve.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let dn=Q._multiDrawStarts,Bt=Q._multiDrawCounts,En=Q._multiDrawCount,Ue=Dt?M.get(Dt).bytesPerElement:1,Mi=ee.get(Y).currentProgram.getUniforms();for(let sn=0;sn<En;sn++)Mi.setValue(z,"_gl_DrawID",sn),Ve.render(dn[sn]/Ue,Bt[sn])}else if(Q.isInstancedMesh)Ve.renderInstances(Qt,Be,Q.count);else if(j.isInstancedBufferGeometry){let dn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Bt=Math.min(j.instanceCount,dn);Ve.renderInstances(Qt,Be,Bt)}else Ve.render(Qt,Be)};function $i(_,k,j,Y){N!==null&&_.isNodeMaterial&&N.setObject(Y,_),dt===!0&&tt.setState(_,j,!1),_.transparent===!0&&_.side===bn&&_.forceSinglePass===!1?(_.side=Rn,_.needsUpdate=!0,Ii(_,k,Y),_.side=ys,_.needsUpdate=!0,Ii(_,k,Y),_.side=bn):Ii(_,k,Y)}this.compile=function(_,k,j=null){j===null&&(j=_),N!==null&&N.renderStart(_,k,j),w=rt.get(j),w.init(k),v.push(w),j.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),_!==j&&_.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),Rt=this.localClippingEnabled,dt=tt.init(this.clippingPlanes,Rt),dt===!0&&tt.setGlobalState(this.clippingPlanes,k),N!==null&&Pt.render(w.state.shadowsArray,j,k);let Y=new Set;return _.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let ft=Q.material;if(ft)if(Array.isArray(ft))for(let $t=0;$t<ft.length;$t++){let Tt=ft[$t];$i(Tt,j,k,Q),Y.add(Tt)}else $i(ft,j,k,Q),Y.add(ft)}),w=v.pop(),N!==null&&N.renderEnd(),Y},this.compileAsync=function(_,k,j=null){let Y=this.compile(_,k,j);return new Promise(Q=>{function ft(){if(Y.forEach(function($t){let Dt=ee.get($t).currentProgram;(Dt===void 0||Dt.isReady())&&Y.delete($t)}),Y.size===0){Q(_);return}setTimeout(ft,10)}ie.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let hs=null;function Ze(_){hs&&hs(_)}function fe(){hn.stop()}function Ln(){hn.start()}let hn=new lf;hn.setAnimationLoop(Ze),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(_){hs=_,_t.setAnimationLoop(_),_===null?hn.stop():hn.start()},_t.addEventListener("sessionstart",fe),_t.addEventListener("sessionend",Ln),this.render=function(_,k){if(k!==void 0&&k.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;N!==null&&N.renderStart(_,k);let j=_t.enabled===!0&&_t.isPresenting===!0,Y=T!==null&&(J===null||j)&&T.begin(S,J);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(k),k=_t.getCamera()),_.isScene===!0&&_.onBeforeRender(S,_,k,J),w=rt.get(_,v.length),w.init(k),w.state.textureUnits=se.getTextureUnits(),v.push(w),bt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Mt.setFromArrayCamera(k):it.setFromProjectionMatrix(bt,gi,k.reversedDepth),Rt=this.localClippingEnabled,dt=tt.init(this.clippingPlanes,Rt),C=Lt.get(_,p.length),C.init(),p.push(C),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let $t=S.xr.getDepthSensingMesh();$t!==null&&_e($t,k,-1/0,S.sortObjects)}_e(_,k,0,S.sortObjects),C.finish(),N!==null&&N.updateLights(w.state.lightsArray),S.sortObjects===!0&&C.sort(Ut,ne),Gt=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,Gt&&Ot.addToRenderList(C,_),this.info.autoReset===!0&&this.info.reset(),dt===!0&&tt.beginShadows();let Q=w.state.shadowsArray;if(Pt.render(Q,_,k),dt===!0&&tt.endShadows(),(Y&&T.hasRenderPass())===!1){let $t=C.opaque,Tt=C.transmissive;if(w.setupLights(),k.isArrayCamera){let Dt=k.cameras;if(Tt.length>0)for(let Ft=0,Wt=Dt.length;Ft<Wt;Ft++){let Ee=Dt[Ft];vc($t,Tt,_,Ee)}Gt&&Ot.render(_);for(let Ft=0,Wt=Dt.length;Ft<Wt;Ft++){let Ee=Dt[Ft];Pi(C,_,Ee,Ee.viewport)}}else Tt.length>0&&vc($t,Tt,_,k),Gt&&Ot.render(_),Pi(C,_,k)}J!==null&&O===0&&(se.updateMultisampleRenderTarget(J),se.updateRenderTargetMipmap(J)),Y&&T.end(S),_.isScene===!0&&_.onAfterRender(S,_,k),gt.resetDefaultState(),X=-1,et=null,v.pop(),v.length>0?(w=v[v.length-1],se.setTextureUnits(w.state.textureUnits),dt===!0&&tt.setGlobalState(S.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?C=p[p.length-1]:C=null,N!==null&&N.renderEnd()};function _e(_,k,j,Y){if(_.visible===!1)return;if(_.layers.test(k.layers)){if(_.isGroup)j=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(k);else if(_.isLight)w.pushLight(_),_.castShadow&&w.pushShadow(_);else if(_.isSprite){let $t=k.isArrayCamera?Mt:it;if(!_.frustumCulled||_.intersectsFrustum($t)){Y&&vt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(bt);let Tt=pt.update(_),Dt=_.material;Dt.visible&&C.push(_,Tt,Dt,j,vt.z,null,k)}}else if(_.isMesh||_.isLine||_.isPoints){let $t=k.isArrayCamera?Mt:it;if(!_.frustumCulled||_.intersectsFrustum($t)){let Tt=pt.update(_),Dt=_.material;if(Y&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),vt.copy(_.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),vt.copy(Tt.boundingSphere.center)),vt.applyMatrix4(_.matrixWorld).applyMatrix4(bt)),Array.isArray(Dt)){let Ft=Tt.groups;for(let Wt=0,Ee=Ft.length;Wt<Ee;Wt++){let Qt=Ft[Wt],Me=Dt[Qt.materialIndex];Me&&Me.visible&&C.push(_,Tt,Me,j,vt.z,Qt,k)}}else Dt.visible&&C.push(_,Tt,Dt,j,vt.z,null,k)}}}let ft=_.children;for(let $t=0,Tt=ft.length;$t<Tt;$t++)_e(ft[$t],k,j,Y)}function Pi(_,k,j,Y){let{opaque:Q,transmissive:ft,transparent:$t}=_;w.setupLightsView(j),dt===!0&&tt.setGlobalState(S.clippingPlanes,j),Y&&yt.viewport(V.copy(Y)),Q.length>0&&Qn(Q,k,j),ft.length>0&&Qn(ft,k,j),$t.length>0&&Qn($t,k,j),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function vc(_,k,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let Qt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new An(1,1,{generateMipmaps:!0,type:Qt?fi:ei,minFilter:Hs,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ne.workingColorSpace})}let ft=w.state.transmissionRenderTarget[Y.id],$t=Y.viewport||V;ft.setSize($t.z*S.transmissionResolutionScale,$t.w*S.transmissionResolutionScale);let Tt=S.getRenderTarget(),Dt=S.getActiveCubeFace(),Ft=S.getActiveMipmapLevel();S.setRenderTarget(ft),S.getClearColor($),mt=S.getClearAlpha(),mt<1&&S.setClearColor(16777215,.5),S.clear(),Gt&&Ot.render(j);let Wt=S.toneMapping;S.toneMapping=qi;let Ee=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),dt===!0&&tt.setGlobalState(S.clippingPlanes,Y),Qn(_,j,Y),se.updateMultisampleRenderTarget(ft),se.updateRenderTargetMipmap(ft),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Me=0,Be=k.length;Me<Be;Me++){let ze=k[Me],{object:Ve,geometry:dn,material:Bt,group:En}=ze;if(Bt.side===bn&&Ve.layers.test(Y.layers)){let Ue=Bt.side;Bt.side=Rn,Bt.needsUpdate=!0,yi(Ve,j,Y,dn,Bt,En),Bt.side=Ue,Bt.needsUpdate=!0,Qt=!0}}Qt===!0&&(se.updateMultisampleRenderTarget(ft),se.updateRenderTargetMipmap(ft))}S.setRenderTarget(Tt,Dt,Ft),S.setClearColor($,mt),Ee!==void 0&&(Y.viewport=Ee),S.toneMapping=Wt}function Qn(_,k,j){let Y=k.isScene===!0?k.overrideMaterial:null;for(let Q=0,ft=_.length;Q<ft;Q++){let $t=_[Q],{object:Tt,geometry:Dt,group:Ft}=$t,Wt=$t.material;Wt.allowOverride===!0&&Y!==null&&(Wt=Y),Tt.layers.test(j.layers)&&yi(Tt,k,j,Dt,Wt,Ft)}}function yi(_,k,j,Y,Q,ft){N!==null&&Q.isNodeMaterial&&N.setObject(_,Q),_.onBeforeRender(S,k,j,Y,Q,ft),_.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),Q.onBeforeRender(S,k,j,Y,_,ft),Q.transparent===!0&&Q.side===bn&&Q.forceSinglePass===!1?(Q.side=Rn,Q.needsUpdate=!0,S.renderBufferDirect(j,k,Y,Q,_,ft),Q.side=ys,Q.needsUpdate=!0,S.renderBufferDirect(j,k,Y,Q,_,ft),Q.side=bn):S.renderBufferDirect(j,k,Y,Q,_,ft),_.onAfterRender(S,k,j,Y,Q,ft)}function un(_){let k=0;for(let j of _)j.texture!==null&&k++;return k}function Ii(_,k,j){k.isScene!==!0&&(k=Ct);let Y=ee.get(_),Q=w.state.lights,ft=w.state.shadowsArray,$t=Q.state.version,Tt=at.getParameters(_,Q.state,ft,k,j,w.state.lightProbeGridArray),Dt=at.getProgramCacheKey(Tt),Ft=Y.programs;Y.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?k.environment:null,Y.fog=k.fog;let Wt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;Y.envMap=I.get(_.envMap||Y.environment,Wt),Y.envMapRotation=Y.environment!==null&&_.envMap===null?k.environmentRotation:_.envMapRotation,Ft===void 0&&(_.addEventListener("dispose",ve),Ft=new Map,Y.programs=Ft,Y.programVariants=new Map);let Ee=Ft.get(Dt);if(Ee!==void 0){if(Y.currentProgram===Ee&&Y.lightsStateVersion===$t)return zn(_,Tt),Ee}else Tt.uniforms=at.getUniforms(_),N!==null&&_.isNodeMaterial&&N.build(_,j,Tt),_.onBeforeCompile(Tt,S),Ee=at.acquireProgram(Tt,Dt),Ft.set(Dt,Ee),Y.uniforms=Tt.uniforms;let Qt=Y.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Qt.clippingPlanes=tt.uniform),zn(_,Tt),Y.needsLights=Ki(_),Y.lightsStateVersion=$t,Y.needsLights&&(Qt.ambientLightColor.value=Q.state.ambient,Qt.sunLights.value=Q.state.sun,Qt.sunLightShadows.value=Q.state.sunShadow,Qt.directionalLights.value=Q.state.directional,Qt.directionalLightShadows.value=Q.state.directionalShadow,Qt.spotLights.value=Q.state.spot,Qt.spotLightShadows.value=Q.state.spotShadow,Qt.rectAreaLights.value=Q.state.rectArea,Qt.ltc_1.value=Q.state.rectAreaLTC1,Qt.ltc_2.value=Q.state.rectAreaLTC2,Qt.pointLights.value=Q.state.point,Qt.pointLightShadows.value=Q.state.pointShadow,Qt.hemisphereLights.value=Q.state.hemi,Qt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Qt.sunShadowCascade.value=Q.state.sunShadowCascade,Qt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Qt.spotLightMatrix.value=Q.state.spotLightMatrix,Qt.spotLightMap.value=Q.state.spotLightMap,Qt.pointShadowMatrix.value=Q.state.pointShadowMatrix),Y.numLightProbeGrids=un(w.state.lightProbeGridArray),Y.currentProgram=Ee,Y.uniformsList=null,Ee}function Rs(_,k,j,Y,Q){let ft=ee.get(_),$t=ft.currentProgram.id+","+Y+","+Q,Tt=ft.programVariants.get($t);return Tt===void 0?(Tt=Ii(_,k,j),ft.programVariants.set($t,Tt)):(ft.currentProgram=Tt,ft.uniformsList=null,ft.outputColorSpace=Y,ft.toneMapping=Q),Tt}function Bn(_){if(_.uniformsList===null){let k=_.currentProgram.getUniforms();_.uniformsList=Cr.seqWithValue(k.seq,_.uniforms)}return _.uniformsList}function zn(_,k){let j=ee.get(_);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function ni(_,k,j,Y,Q){k.isScene!==!0&&(k=Ct),se.resetTextureUnits();let ft=k.fog,$t=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?k.environment:null,Tt=J===null?S.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ne.workingColorSpace,Dt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ft=I.get(Y.envMap||$t,Dt),Wt=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ee=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Qt=!!j.morphAttributes.position,Me=!!j.morphAttributes.normal,Be=!!j.morphAttributes.color,ze=qi;Y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ze=S.toneMapping);let Ve=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,dn=Ve!==void 0?Ve.length:0,Bt=ee.get(Y),En=w.state.lights;if(dt===!0&&(Rt===!0||_!==et)){let Je=_===et&&Y.id===X;tt.setState(Y,_,Je)}let Ue=!1,Mi=!1;Y.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==En.state.version||Q.isBatchedMesh&&Bt.batching===!1||!Q.isBatchedMesh&&Bt.batching===!0||Q.isBatchedMesh&&Bt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Bt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Bt.instancing===!1||!Q.isInstancedMesh&&Bt.instancing===!0||Q.isSkinnedMesh&&Bt.skinning===!1||!Q.isSkinnedMesh&&Bt.skinning===!0||Q.isInstancedMesh&&Bt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Bt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Bt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Bt.instancingMorph===!1&&Q.morphTexture!==null||Bt.envMap!==Ft||Y.fog===!0&&Bt.fog!==ft||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==tt.numPlanes||Bt.numIntersection!==tt.numIntersection)||Bt.vertexAlphas!==Wt||Bt.vertexTangents!==Ee||Bt.morphTargets!==Qt||Bt.morphNormals!==Me||Bt.morphColors!==Be||Bt.morphTargetsCount!==dn||Bt.numLightProbeGrids!==un(w.state.lightProbeGridArray)?Ue=!0:(Bt.outputColorSpace!==Tt||Bt.toneMapping!==ze)&&(Mi=!0):(Ue=!0,Bt.__version=Y.version);let sn=Bt.currentProgram;(Ue===!0||Mi===!0)&&(sn=Mi===!0?Rs(Y,k,Q,Tt,ze):Ii(Y,k,Q),N&&Y.isNodeMaterial&&N.onUpdateProgram(Y,sn,Bt));let qs=!1,Di=!1,Jn=!1,Re=sn.getUniforms(),gn=Bt.uniforms;if(yt.useProgram(sn.program)&&(qs=!0,Di=!0,Jn=!0),Y.id!==X&&(X=Y.id,Di=!0),qs||et!==_){yt.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Re.setValue(z,"projectionMatrix",_.projectionMatrix),Re.setValue(z,"viewMatrix",_.matrixWorldInverse);let Pe=Re.map.cameraPosition;Pe!==void 0&&Pe.setValue(z,oe.setFromMatrixPosition(_.matrixWorld)),pe.logarithmicDepthBuffer&&Re.setValue(z,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Re.setValue(z,"isOrthographic",_.isOrthographicCamera===!0),et!==_&&(et=_,Di=!0,Jn=!0)}if(Bt.needsLights&&(En.state.sunShadowMap.length>0&&Re.setValue(z,"sunShadowMap",En.state.sunShadowMap,se),En.state.directionalShadowMap.length>0&&Re.setValue(z,"directionalShadowMap",En.state.directionalShadowMap,se),En.state.spotShadowMap.length>0&&Re.setValue(z,"spotShadowMap",En.state.spotShadowMap,se),En.state.pointShadowMap.length>0&&Re.setValue(z,"pointShadowMap",En.state.pointShadowMap,se)),Q.isSkinnedMesh){Re.setOptional(z,Q,"bindMatrix"),Re.setOptional(z,Q,"bindMatrixInverse");let Je=Q.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Re.setValue(z,"boneTexture",Je.boneTexture,se))}Q.isBatchedMesh&&(Re.setOptional(z,Q,"batchingTexture"),Re.setValue(z,"batchingTexture",Q._matricesTexture,se),Re.setOptional(z,Q,"batchingIdTexture"),Re.setValue(z,"batchingIdTexture",Q._indirectTexture,se),Re.setOptional(z,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Re.setValue(z,"batchingColorTexture",Q._colorsTexture,se));let ii=j.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&U.update(Q,j,sn),(Di||Bt.receiveShadow!==Q.receiveShadow)&&(Bt.receiveShadow=Q.receiveShadow,Re.setValue(z,"receiveShadow",Q.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&k.environment!==null&&(gn.envMapIntensity.value=k.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=E_()),Di){if(Re.setValue(z,"toneMappingExposure",S.toneMappingExposure),Bt.needsLights&&jn(gn,Jn),ft&&Y.fog===!0&&It.refreshFogUniforms(gn,ft),It.refreshMaterialUniforms(gn,Y,lt,Nt,w.state.transmissionRenderTarget[_.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Je=E,Pe=0;for(let He of w.state.lightProbeGridArray)He.texture!==null&&(Je.textures[Pe]=He.texture,Je.min[Pe]=He.boundingBox.min,Je.max[Pe]=He.boundingBox.max,Je.resolution[Pe]=He.resolution,Je.intensity[Pe]=He.intensity,Pe++);for(let He in Je)Je[He].length=Pe;gn.probesSH.value=Je.textures,gn.probesMin.value=Je.min,gn.probesMax.value=Je.max,gn.probesResolution.value=Je.resolution,gn.probesIntensity.value=Je.intensity}Cr.upload(z,Bn(Bt),gn,se)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Cr.upload(z,Bn(Bt),gn,se),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Re.setValue(z,"center",Q.center),Re.setValue(z,"modelViewMatrix",Q.modelViewMatrix),Re.setValue(z,"normalMatrix",Q.normalMatrix),Re.setValue(z,"modelMatrix",Q.matrixWorld),Y.uniformsGroups!==void 0){let Je=Y.uniformsGroups;for(let Pe=0,He=Je.length;Pe<He;Pe++){let Br=Je[Pe];zt.update(Br,sn),zt.bind(Br,sn)}}return sn}function jn(_,k){_.ambientLightColor.needsUpdate=k,_.sunLights.needsUpdate=k,_.sunLightShadows.needsUpdate=k,_.directionalLights.needsUpdate=k,_.directionalLightShadows.needsUpdate=k,_.pointLights.needsUpdate=k,_.pointLightShadows.needsUpdate=k,_.spotLights.needsUpdate=k,_.spotLightShadows.needsUpdate=k,_.rectAreaLights.needsUpdate=k,_.hemisphereLights.needsUpdate=k}function Ki(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(_,k,j){let Y=ee.get(_);Y.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ee.get(_.texture).__webglTexture=k,ee.get(_.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,k){let j=ee.get(_);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(_,k=0,j=0){J=_,q=k,O=j;let Y=null,Q=!1,ft=!1;if(_){let Tt=ee.get(_);if(Tt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(z.FRAMEBUFFER,Tt.__webglFramebuffer),V.copy(_.viewport),nt.copy(_.scissor),ut=_.scissorTest,yt.viewport(V),yt.scissor(nt),yt.setScissorTest(ut),X=-1;return}else if(Tt.__webglFramebuffer===void 0)se.setupRenderTarget(_);else if(Tt.__hasExternalTextures)se.rebindTextures(_,ee.get(_.texture).__webglTexture,ee.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Wt=_.depthTexture;if(Tt.__boundDepthTexture!==Wt){if(Wt!==null&&ee.has(Wt)&&(_.width!==Wt.image.width||_.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(_)}}let Dt=_.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ft=!0);let Ft=ee.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ft[k])?Y=Ft[k][j]:Y=Ft[k],Q=!0):_.samples>0&&se.useMultisampledRTT(_)===!1?Y=ee.get(_).__webglMultisampledFramebuffer:Array.isArray(Ft)?Y=Ft[j]:Y=Ft,V.copy(_.viewport),nt.copy(_.scissor),ut=_.scissorTest}else V.copy(Yt).multiplyScalar(lt).round(),nt.copy(Kt).multiplyScalar(lt).round(),ut=re;if(j!==0&&(Y=L),yt.bindFramebuffer(z.FRAMEBUFFER,Y)&&yt.drawBuffers(_,Y),yt.viewport(V),yt.scissor(nt),yt.setScissorTest(ut),Q){let Tt=ee.get(_.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,Tt.__webglTexture,j)}else if(ft){let Tt=k;for(let Dt=0;Dt<_.textures.length;Dt++){let Ft=ee.get(_.textures[Dt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Dt,Ft.__webglTexture,j,Tt)}}else if(_!==null&&j!==0){let Tt=ee.get(_.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Tt.__webglTexture,j)}X=-1};function Li(_){let k=ee.get(_);return(k.__readFormat!==_.format||k.__readType!==_.type)&&(k.__readFormat=_.format,k.__readType=_.type,k.__formatReadable=pe.textureFormatReadable(_.format),k.__typeReadable=pe.textureTypeReadable(_.type)),k}this.readRenderTargetPixels=function(_,k,j,Y,Q,ft,$t,Tt=0){if(!(_&&_.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=ee.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&$t!==void 0&&(Dt=Dt[$t]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let Ft=yt.getBoundFramebuffer(z.READ_FRAMEBUFFER);yt.bindFramebuffer(z.READ_FRAMEBUFFER,Dt);try{let Wt=_.textures[Tt],Ee=Wt.format,Qt=Wt.type;_.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Tt);let Me=Li(Wt);if(Me.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=_.width-Y&&j>=0&&j<=_.height-Q&&z.readPixels(k,j,Y,Q,Et.convert(Ee),Et.convert(Qt),ft)}finally{yt.bindFramebuffer(z.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(_,k,j,Y,Q,ft,$t,Tt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=ee.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&$t!==void 0&&(Dt=Dt[$t]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(k>=0&&k<=_.width-Y&&j>=0&&j<=_.height-Q){let Ft=yt.getBoundFramebuffer(z.READ_FRAMEBUFFER);yt.bindFramebuffer(z.READ_FRAMEBUFFER,Dt);let Wt=_.textures[Tt],Ee=Wt.format,Qt=Wt.type;_.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Tt);let Me=Li(Wt);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Be),z.bufferData(z.PIXEL_PACK_BUFFER,ft.byteLength,z.STREAM_READ),z.readPixels(k,j,Y,Q,Et.convert(Ee),Et.convert(Qt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(z.READ_FRAMEBUFFER,Ft);let ze=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Rd(z,ze,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Be),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ft),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Be),z.deleteSync(ze),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,k=null,j=0){let Y=Math.pow(2,-j),Q=Math.floor(_.image.width*Y),ft=Math.floor(_.image.height*Y),$t=k!==null?k.x:0,Tt=k!==null?k.y:0;se.setTexture2D(_,0),yt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,$t,Tt,Q,ft),yt.unbindTexture()},this.copyTextureToTexture=function(_,k,j=null,Y=null,Q=0,ft=0){let $t,Tt,Dt,Ft,Wt,Ee,Qt,Me,Be,ze=_.isCompressedTexture?_.mipmaps[ft]:_.image;if(j!==null)$t=j.max.x-j.min.x,Tt=j.max.y-j.min.y,Dt=j.isBox3?j.max.z-j.min.z:1,Ft=j.min.x,Wt=j.min.y,Ee=j.isBox3?j.min.z:0;else{let Re=Math.pow(2,-Q);$t=Math.floor(_.width*Re),Tt=Math.floor(_.height*Re),_.isDataArrayTexture?Dt=ze.depth:_.isData3DTexture?Dt=Math.floor(ze.depth*Re):Dt=1,Ft=0,Wt=0,Ee=0}Y!==null?(Qt=Y.x,Me=Y.y,Be=Y.z):(Qt=0,Me=0,Be=0);let Ve=Et.convert(k.format),dn=Et.convert(k.type),Bt;k.isData3DTexture?(se.setTexture3D(k,0),Bt=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(se.setTexture2DArray(k,0),Bt=z.TEXTURE_2D_ARRAY):(se.setTexture2D(k,0),Bt=z.TEXTURE_2D),yt.activeTexture(z.TEXTURE0),yt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),yt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),yt.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let En=yt.getParameter(z.UNPACK_ROW_LENGTH),Ue=yt.getParameter(z.UNPACK_IMAGE_HEIGHT),Mi=yt.getParameter(z.UNPACK_SKIP_PIXELS),sn=yt.getParameter(z.UNPACK_SKIP_ROWS),qs=yt.getParameter(z.UNPACK_SKIP_IMAGES);yt.pixelStorei(z.UNPACK_ROW_LENGTH,ze.width),yt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ze.height),yt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ft),yt.pixelStorei(z.UNPACK_SKIP_ROWS,Wt),yt.pixelStorei(z.UNPACK_SKIP_IMAGES,Ee);let Di=_.isDataArrayTexture||_.isData3DTexture,Jn=k.isDataArrayTexture||k.isData3DTexture;if(_.isDepthTexture){let Re=ee.get(_),gn=ee.get(k),ii=ee.get(Re.__renderTarget),Je=ee.get(gn.__renderTarget);yt.bindFramebuffer(z.READ_FRAMEBUFFER,ii.__webglFramebuffer),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let Pe=0;Pe<Dt;Pe++)Di&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ee.get(_).__webglTexture,Q,Ee+Pe),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ee.get(k).__webglTexture,ft,Be+Pe)),z.blitFramebuffer(Ft,Wt,Ft+$t,Wt+Tt,Qt,Me,Qt+$t,Me+Tt,z.DEPTH_BUFFER_BIT,z.NEAREST);yt.bindFramebuffer(z.READ_FRAMEBUFFER,null),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Q!==0||_.isRenderTargetTexture||ee.has(_)){let Re=ee.get(_),gn=ee.get(k);yt.bindFramebuffer(z.READ_FRAMEBUFFER,B),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,G);for(let ii=0;ii<Dt;ii++)Di?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Re.__webglTexture,Q,Ee+ii):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Re.__webglTexture,Q),Jn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,gn.__webglTexture,ft,Be+ii):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,gn.__webglTexture,ft),Q!==0?z.blitFramebuffer(Ft,Wt,Ft+$t,Wt+Tt,Qt,Me,Qt+$t,Me+Tt,z.COLOR_BUFFER_BIT,z.NEAREST):Jn?z.copyTexSubImage3D(Bt,ft,Qt,Me,Be+ii,Ft,Wt,$t,Tt):z.copyTexSubImage2D(Bt,ft,Qt,Me,Ft,Wt,$t,Tt);yt.bindFramebuffer(z.READ_FRAMEBUFFER,null),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Jn?_.isDataTexture||_.isData3DTexture?z.texSubImage3D(Bt,ft,Qt,Me,Be,$t,Tt,Dt,Ve,dn,ze.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Bt,ft,Qt,Me,Be,ze.width,ze.height,Dt,Ve,ze.data):z.texSubImage3D(Bt,ft,Qt,Me,Be,$t,Tt,Dt,Ve,dn,ze):_.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ft,Qt,Me,$t,Tt,Ve,dn,ze.data):_.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ft,Qt,Me,ze.width,ze.height,Ve,ze.data):z.texSubImage2D(z.TEXTURE_2D,ft,Qt,Me,$t,Tt,Ve,dn,ze);yt.pixelStorei(z.UNPACK_ROW_LENGTH,En),yt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ue),yt.pixelStorei(z.UNPACK_SKIP_PIXELS,Mi),yt.pixelStorei(z.UNPACK_SKIP_ROWS,sn),yt.pixelStorei(z.UNPACK_SKIP_IMAGES,qs),ft===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Bt),yt.unbindTexture()},this.initRenderTarget=function(_){ee.get(_).__webglFramebuffer===void 0&&se.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?se.setTextureCube(_,0):_.isData3DTexture?se.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?se.setTexture2DArray(_,0):se.setTexture2D(_,0),yt.unbindTexture()},this.resetState=function(){q=0,O=0,J=null,yt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}};var w_=new te,$n=new Int32Array(12),T_=Math.sqrt(3),ic=1/3;function Ga(i,t){let e=new Tn(i,t);return e.setUsage(Ih),e}function Va(i,t){i.clearUpdateRanges(),i.addUpdateRange(0,t),i.needsUpdate=!0}function A_(i,t,e,n,s){if(n!=null){if(n.isColor===!0)return n;if(Array.isArray(n))return s.setRGB(Math.min(Math.abs(n[0]),1),Math.min(Math.abs(n[1]),1),Math.min(Math.abs(n[2]),1));try{return s.set(n)}catch{}}return s.setRGB(i,t,e)}function vf(i,t,e,n,s,r,a,o){let l=s*3;if(a[s]!==o){a[s]=o;let c=i[t-1]-i[t+1],h=i[t-e]-i[t+e],d=i[t-n]-i[t+n],u=c*c+h*h+d*d;if(u>0){let f=1/Math.sqrt(u);c*=f,h*=f,d*=f}r[l]=c,r[l+1]=h,r[l+2]=d}return l}function R_(i,t,e){return i[t]<e|(i[t+1]<e)<<1|(i[t+2]<e)<<2|(i[t+3]<e)<<3|(i[t+4]<e)<<4|(i[t+5]<e)<<5|(i[t+6]<e)<<6|(i[t+7]<e)<<7|(i[t+8]<e)<<8|(i[t+9]<e)<<9|(i[t+10]<e)<<10|(i[t+11]<e)<<11|(i[t+12]<e)<<12|(i[t+13]<e)<<13|(i[t+14]<e)<<14|(i[t+15]<e)<<15|(i[t+16]<e)<<16|(i[t+17]<e)<<17|(i[t+18]<e)<<18|(i[t+19]<e)<<19|(i[t+20]<e)<<20|(i[t+21]<e)<<21|(i[t+22]<e)<<22|(i[t+23]<e)<<23|(i[t+24]<e)<<24|(i[t+25]<e)<<25|(i[t+26]<e)<<26|(i[t+27]<e)<<27|(i[t+28]<e)<<28|(i[t+29]<e)<<29|(i[t+30]<e)<<30|(i[t+31]<e)<<31}var rc=class extends Ht{constructor(t,e,n=!1,s=!1,r=1e4){let a=new rn;a.boundingSphere=new Ai(new H,T_),a.setDrawRange(0,0),super(a,e),this.isMarchingCubes=!0,this.isolation=80,this.resolution=0,this.size=0,this.size2=0,this.size3=0,this.halfsize=0,this.delta=0,this.yd=0,this.zd=0,this.field=new Float32Array(0),this.palette=null;let o=r*3,l=r*3,c=l>=65535?Uint32Array:Uint16Array;this.indexArray=new c(o),this.positionArray=new Float32Array(l*3),this.normalArray=new Float32Array(l*3),this.uvArray=null,this.colorArray=null,a.setIndex(Ga(this.indexArray,1)),a.setAttribute("position",Ga(this.positionArray,3)),a.setAttribute("normal",Ga(this.normalArray,3)),this._enableUvs=!1,this._enableColors=!1,this._maxIndexCount=o,this._maxVertexCount=l,this._vertexCount=0,this._indexCount=0,this._overflow=!1,this._paletteWeight=null,this._paletteDirty=!1,this._planeValues=new Float32Array(0),this._wordsPerRow=0,this._bits0=new Uint32Array(0),this._bits1=new Uint32Array(0),this._packedSliceOr=0,this._packedSliceAnd=-1,this._edgeX0=new Int32Array(0),this._edgeX1=new Int32Array(0),this._edgeY0=new Int32Array(0),this._edgeY1=new Int32Array(0),this._edgeZ0=new Int32Array(0),this._normalSlice0=new Float32Array(0),this._normalSlice1=new Float32Array(0),this._normalStamp0=new Int32Array(0),this._normalStamp1=new Int32Array(0),this._stamp=0,this._stamp0=0,this._stamp1=0,this._blurBuffer=null,this._blurRow0=null,this._blurRow1=null,this.init(t),this.enableUvs=n,this.enableColors=s}get enableUvs(){return this._enableUvs}set enableUvs(t){this._enableUvs=!!t,this._enableUvs&&this.uvArray===null&&(this.uvArray=new Float32Array(this._maxVertexCount*2),this.geometry.setAttribute("uv",Ga(this.uvArray,2)))}get enableColors(){return this._enableColors}set enableColors(t){this._enableColors=!!t,this._enableColors&&(this.colorArray===null&&(this.colorArray=new Float32Array(this._maxVertexCount*3),this.geometry.setAttribute("color",Ga(this.colorArray,3))),this.palette===null&&this.size3>0&&(this.palette=new Float32Array(this.size3*3),this._paletteWeight=new Float32Array(this.size3)))}init(t){if(t===this.resolution&&this.size3>0){this.reset(),this.geometry.setDrawRange(0,0);return}let e=t,n=e*e,s=n*e;this.resolution=e,this.size=e,this.size2=n,this.size3=s,this.halfsize=e*.5,this.delta=e>0?2/e:0,this.yd=e,this.zd=n,this.field=new Float32Array(s),this._planeValues=new Float32Array(e),this._enableColors&&s>0?(this.palette=new Float32Array(s*3),this._paletteWeight=new Float32Array(s)):(this.palette=null,this._paletteWeight=null),this._paletteDirty=!1;let r=Math.max(0,e-2),a=r+31>>>5,o=r*(a+1);this._wordsPerRow=a,this._bits0=new Uint32Array(o),this._bits1=new Uint32Array(o),this._edgeX0=new Int32Array(n),this._edgeX1=new Int32Array(n),this._edgeY0=new Int32Array(n),this._edgeY1=new Int32Array(n),this._edgeZ0=new Int32Array(n),this._normalSlice0=new Float32Array(n*3),this._normalSlice1=new Float32Array(n*3),this._normalStamp0=new Int32Array(n),this._normalStamp1=new Int32Array(n),this._stamp=0,this._blurBuffer=null,this._blurRow0=null,this._blurRow1=null,this._vertexCount=0,this._indexCount=0,this.geometry.setDrawRange(0,0)}addBall(t,e,n,s,r,a){if(s===0||r<=0)return;let o=Math.sign(s),l=Math.abs(s),c=l/r,h=c-1e-6;if(h<=0)return;let d=this.size,u=this.size2,f=1/d,m=Math.sqrt(c),y=d*m,g=t*d,x=e*d,b=n*d,R=Math.max(1,Math.floor(g-y)),E=Math.min(d-1,Math.ceil(g+y)),C=Math.max(1,Math.floor(x-y)),w=Math.min(d-1,Math.ceil(x+y)),p=Math.max(1,Math.floor(b-y)),v=Math.min(d-1,Math.ceil(b+y));if(R>=E||C>=w||p>=v)return;let T=this.field,S=this._enableColors&&o>0,A=r*o,N=0,L=0,B=0,G=0,q=null,O=null;if(S){let J=A_(t,e,n,a,w_);N=J.r,L=J.g,B=J.b,G=1/m,q=this.palette,O=this._paletteWeight,this._paletteDirty=!0}for(let J=p;J<v;J++){let X=J*f-n,et=X*X,V=h-et;if(V<=0)continue;let nt=J*u;for(let ut=C;ut<w;ut++){let $=ut*f-e,mt=$*$,wt=V-mt;if(wt<=0)continue;let Nt=Math.sqrt(wt),lt=Math.max(R,Math.floor((t-Nt)*d)),Ut=Math.min(E,Math.ceil((t+Nt)*d)),ne=nt+ut*d,Yt=mt+et;if(S)for(let Kt=lt;Kt<Ut;Kt++){let re=Kt*f-t,it=re*re+Yt;if(it<h){let Mt=ne+Kt;T[Mt]+=l/(1e-6+it)-r;let dt=Math.sqrt(it)*G,Rt=1-dt*dt*dt*(dt*(dt*6-15)+10),bt=Mt*3;q[bt]+=N*Rt,q[bt+1]+=L*Rt,q[bt+2]+=B*Rt,O[Mt]+=Rt}}else for(let Kt=lt;Kt<Ut;Kt++){let re=Kt*f-t,it=re*re+Yt;it<h&&(T[ne+Kt]+=s/(1e-6+it)-A)}}}}addPlaneX(t,e){let n=this._computePlaneValues(t,e);if(n===0)return;let s=this.size,r=this.size2,a=this.field,o=this._planeValues;for(let l=0;l<s;l++){let c=l*r;for(let h=0;h<s;h++){let d=c+h*s;for(let u=0;u<n;u++)a[d+u]+=o[u]}}}addPlaneY(t,e){let n=this._computePlaneValues(t,e);if(n===0)return;let s=this.size,r=this.size2,a=this.field,o=this._planeValues;for(let l=0;l<s;l++){let c=l*r;for(let h=0;h<n;h++){let d=o[h],u=c+h*s;for(let f=0;f<s;f++)a[u+f]+=d}}}addPlaneZ(t,e){let n=this._computePlaneValues(t,e);if(n===0)return;let s=this.size2,r=this.field,a=this._planeValues;for(let o=0;o<n;o++){let l=a[o],c=o*s,h=c+s;for(let d=c;d<h;d++)r[d]+=l}}setCell(t,e,n,s){this.field[this.size2*n+this.size*e+t]=s}getCell(t,e,n){return this.field[this.size2*n+this.size*e+t]}blur(t=1){let e=this.size;if(e<=1||t===0)return;let n=this.size2,s=e-1,r=this.field;this._blurBuffer===null&&(this._blurBuffer=new Float32Array(this.size3),this._blurRow0=new Float32Array(e),this._blurRow1=new Float32Array(e));let a=this._blurBuffer,o=this._blurRow0,l=this._blurRow1;for(let c=0;c<e;c++){let h=c*n;for(let d=0;d<e;d++){let u=h+d*e;a[u]=(r[u]+r[u+1])*.5;for(let f=1;f<s;f++){let m=u+f;a[m]=(r[m-1]+r[m]+r[m+1])*ic}a[u+s]=(r[u+s-1]+r[u+s])*.5}}for(let c=0;c<e;c++){let h=c*n;for(let u=0;u<e;u++){let f=a[h+u];o[u]=f,a[h+u]=(f+a[h+e+u])*.5}for(let u=1;u<s;u++){let f=h+u*e,m=f+e;for(let g=0;g<e;g++){let x=a[f+g];l[g]=x,a[f+g]=(o[g]+x+a[m+g])*ic}let y=o;o=l,l=y}let d=h+s*e;for(let u=0;u<e;u++)a[d+u]=(o[u]+a[d+u])*.5}for(let c=0;c<e;c++){let h=c*n;if(c>0&&c<s){let d=h-n,u=h+n;if(t===1)for(let f=0;f<n;f++)r[h+f]=(a[d+f]+a[h+f]+a[u+f])*ic;else for(let f=0;f<n;f++)r[h+f]+=t*((a[d+f]+a[h+f]+a[u+f])*ic-r[h+f])}else{let d=h+(c===0?n:-n);if(t===1)for(let u=0;u<n;u++)r[h+u]=(a[h+u]+a[d+u])*.5;else for(let u=0;u<n;u++)r[h+u]+=t*((a[h+u]+a[d+u])*.5-r[h+u])}}}reset(){this.field.fill(0),this.palette!==null&&(this._enableColors||this._paletteDirty)&&(this.palette.fill(0),this._paletteWeight.fill(0),this._paletteDirty=!1)}update(){let t=this.size,e=this.geometry;if(t<4){e.setDrawRange(0,0);return}this._stamp>1073741823-t&&(this._normalStamp0.fill(0),this._normalStamp1.fill(0),this._stamp=0),this._vertexCount=0,this._indexCount=0,this._overflow=!1;let n=this.size2,s=t-2,r=t-3,a=r+31>>>5,o=r&31,l=o===0?-1:4294967295>>>32-o|0,c=this._wordsPerRow+1,h=this.delta,d=this._bits0,u=this._bits1;this._packSlice(1,d);let f=this._packedSliceOr,m=this._packedSliceAnd;this._stamp0=++this._stamp;t:for(let x=1;x<s;x++){this._packSlice(x+1,u);let b=this._packedSliceOr,R=this._packedSliceAnd;if(this._stamp1=++this._stamp,(f|b)!==0&&(m&R)!==-1){let C=x*n,w=x*h-1;for(let p=1;p<s;p++){let v=(p-1)*c,T=v+c,S=p*t,A=C+S,N=p*h-1;for(let L=0;L<a;L++){let B=d[v+L],G=d[T+L],q=u[v+L],O=u[T+L],J=B>>>1|d[v+L+1]<<31,X=G>>>1|d[T+L+1]<<31,et=q>>>1|u[v+L+1]<<31,V=O>>>1|u[T+L+1]<<31,nt=B|G|q|O|J|X|et|V,ut=B&G&q&O&J&X&et&V,$=L===a-1?l:-1,mt=nt&~ut&$;if(mt===0)continue;let wt=(L<<5)+1;for(;mt!==0;){let Nt=mt&-mt,lt=31-Math.clz32(Nt);mt^=Nt;let Ut=B>>>lt&1|(J>>>lt&1)<<1|(X>>>lt&1)<<2|(G>>>lt&1)<<3|(q>>>lt&1)<<4|(et>>>lt&1)<<5|(V>>>lt&1)<<6|(O>>>lt&1)<<7,ne=wt+lt;if(!this._polygonizeCell(ne,p,x,ne*h-1,N,w,A+ne,S+ne,Ut))break t}}}}let E=d;d=u,u=E,f=b,m=R,this._swapSlices()}this._bits0=d,this._bits1=u;let y=this._indexCount,g=this._vertexCount;e.setDrawRange(0,y),y>0&&(Va(e.index,y),Va(e.getAttribute("position"),g*3),Va(e.getAttribute("normal"),g*3),this._enableUvs&&Va(e.getAttribute("uv"),g*2),this._enableColors&&Va(e.getAttribute("color"),g*3)),this._overflow&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")}_swapSlices(){let t=this._edgeX0;this._edgeX0=this._edgeX1,this._edgeX1=t;let e=this._edgeY0;this._edgeY0=this._edgeY1,this._edgeY1=e;let n=this._normalSlice0;this._normalSlice0=this._normalSlice1,this._normalSlice1=n;let s=this._normalStamp0;this._normalStamp0=this._normalStamp1,this._normalStamp1=s,this._stamp0=this._stamp1}_computePlaneValues(t,e){if(t<=0||e<=0)return 0;let n=this.size,s=1/n,r=this._planeValues,a=Math.min(Math.ceil(n*Math.sqrt(t/e)),n),o=0;for(let l=0;l<a;l++){let c=l*s,h=t/(1e-4+c*c)-e;if(h<=0)break;r[o++]=h}return o}_packSlice(t,e){let n=this.field,s=this.size,r=s-2,a=this._wordsPerRow+1,o=r>>>5,l=r&31,c=l===0?0:~(4294967295>>>32-l|0),h=this.isolation,d=t*this.size2,u=0,f=-1;for(let m=1;m<=r;m++){let y=d+m*s+1,g=(m-1)*a;for(let x=0;x<o;x++){let b=R_(n,y+(x<<5),h);e[g+x]=b,u|=b,f&=b}if(l>0){let x=y+(o<<5),b=0;for(let R=0;R<l;R++)n[x+R]<h&&(b|=1<<R);e[g+o]=b,u|=b,f&=b|c}}this._packedSliceOr=u,this._packedSliceAnd=f}_polygonizeCell(t,e,n,s,r,a,o,l,c){let h=C_[c],d=this.yd,u=this.zd,f=this.delta,m=s+f,y=r+f,g=a+f,x=o+1,b=o+d,R=x+d,E=o+u,C=x+u,w=b+u,p=l+1,v=l+d,T=p+d,S=t>1,A=e>1,N=n>1,L=this._edgeX0,B=this._edgeX1,G=this._edgeY0,q=this._edgeY1,O=this._edgeZ0;if(h&1&&($n[0]=A||N?L[l]:L[l]=this._emitEdge(o,l,s,r,a,0,!1)),h&2&&($n[1]=N?G[p]:G[p]=this._emitEdge(x,p,m,r,a,1,!1)),h&4&&($n[2]=N?L[v]:L[v]=this._emitEdge(b,v,s,y,a,0,!1)),h&8&&($n[3]=S||N?G[l]:G[l]=this._emitEdge(o,l,s,r,a,1,!1)),h&16&&($n[4]=A?B[l]:B[l]=this._emitEdge(E,l,s,r,g,0,!0)),h&32&&($n[5]=q[p]=this._emitEdge(C,p,m,r,g,1,!0)),h&64&&($n[6]=B[v]=this._emitEdge(w,v,s,y,g,0,!0)),h&128&&($n[7]=S?q[l]:q[l]=this._emitEdge(E,l,s,r,g,1,!0)),h&256&&($n[8]=S||A?O[l]:O[l]=this._emitEdge(o,l,s,r,a,2,!1)),h&512&&($n[9]=A?O[p]:O[p]=this._emitEdge(x,p,m,r,a,2,!1)),h&1024&&($n[10]=O[T]=this._emitEdge(R,T,m,y,a,2,!1)),h&2048&&($n[11]=S?O[v]:O[v]=this._emitEdge(b,v,s,y,a,2,!1)),this._overflow)return!1;let J=this.indexArray,X=this._maxIndexCount,et=c<<4,V=this._indexCount;for(let nt=0;sc[et+nt]!==-1;nt+=3){if(V+3>X)return this._indexCount=V,this._overflow=!0,!1;J[V]=$n[sc[et+nt]],J[V+1]=$n[sc[et+nt+1]],J[V+2]=$n[sc[et+nt+2]],V+=3}return this._indexCount=V,!0}_emitEdge(t,e,n,s,r,a,o){let l=this._vertexCount;if(l>=this._maxVertexCount)return this._overflow=!0,-1;this._vertexCount=l+1;let c=this.yd,h=this.zd,d=this.delta,u=this.field,f=a===2,m=a===0?1:c,y=t+(f?h:m),g=f?e:e+m,x=u[t],b=(this.isolation-x)/(u[y]-x),R=a===0?n+b*d:n,E=a===1?s+b*d:s,C=f?r+b*d:r,w=l*3,p=this.positionArray;p[w]=R,p[w+1]=E,p[w+2]=C;let v=!f&&o,T=f||o,S=v?this._normalSlice1:this._normalSlice0,A=T?this._normalSlice1:this._normalSlice0,N=vf(u,t,c,h,e,S,v?this._normalStamp1:this._normalStamp0,v?this._stamp1:this._stamp0),L=vf(u,y,c,h,g,A,T?this._normalStamp1:this._normalStamp0,T?this._stamp1:this._stamp0),B=S[N]+(A[L]-S[N])*b,G=S[N+1]+(A[L+1]-S[N+1])*b,q=S[N+2]+(A[L+2]-S[N+2])*b,O=B*B+G*G+q*q;if(O>0){let X=1/Math.sqrt(O);B*=X,G*=X,q*=X}let J=this.normalArray;if(J[w]=B,J[w+1]=G,J[w+2]=q,this._enableUvs){let X=l*2;this.uvArray[X]=R,this.uvArray[X+1]=C}if(this._enableColors){let X=this.palette,et=this._paletteWeight,V=et[t],nt=et[y],ut=V>1?1/V:1,$=nt>1?1/nt:1,mt=t*3,wt=y*3,Nt=X[mt]*ut,lt=X[mt+1]*ut,Ut=X[mt+2]*ut,ne=this.colorArray;ne[w]=Nt+(X[wt]*$-Nt)*b,ne[w+1]=lt+(X[wt+1]*$-lt)*b,ne[w+2]=Ut+(X[wt+2]*$-Ut)*b}return l}},C_=new Uint16Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),sc=new Int8Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);var Dr=function(i,t){let s=i,r=Wa[t],a=null,o=0,l=null,c=[],h={},d=function(p,v){o=s*4+17,a=(function(T){let S=new Array(T);for(let A=0;A<T;A+=1){S[A]=new Array(T);for(let N=0;N<T;N+=1)S[A][N]=null}return S})(o),u(0,0),u(o-7,0),u(0,o-7),y(),m(),x(p,v),s>=7&&g(p),l==null&&(l=E(s,r,c)),b(l,v)},u=function(p,v){for(let T=-1;T<=7;T+=1)if(!(p+T<=-1||o<=p+T))for(let S=-1;S<=7;S+=1)v+S<=-1||o<=v+S||(0<=T&&T<=6&&(S==0||S==6)||0<=S&&S<=6&&(T==0||T==6)||2<=T&&T<=4&&2<=S&&S<=4?a[p+T][v+S]=!0:a[p+T][v+S]=!1)},f=function(){let p=0,v=0;for(let T=0;T<8;T+=1){d(!0,T);let S=Es.getLostPoint(h);(T==0||p>S)&&(p=S,v=T)}return v},m=function(){for(let p=8;p<o-8;p+=1)a[p][6]==null&&(a[p][6]=p%2==0);for(let p=8;p<o-8;p+=1)a[6][p]==null&&(a[6][p]=p%2==0)},y=function(){let p=Es.getPatternPosition(s);for(let v=0;v<p.length;v+=1)for(let T=0;T<p.length;T+=1){let S=p[v],A=p[T];if(a[S][A]==null)for(let N=-2;N<=2;N+=1)for(let L=-2;L<=2;L+=1)N==-2||N==2||L==-2||L==2||N==0&&L==0?a[S+N][A+L]=!0:a[S+N][A+L]=!1}},g=function(p){let v=Es.getBCHTypeNumber(s);for(let T=0;T<18;T+=1){let S=!p&&(v>>T&1)==1;a[Math.floor(T/3)][T%3+o-8-3]=S}for(let T=0;T<18;T+=1){let S=!p&&(v>>T&1)==1;a[T%3+o-8-3][Math.floor(T/3)]=S}},x=function(p,v){let T=r<<3|v,S=Es.getBCHTypeInfo(T);for(let A=0;A<15;A+=1){let N=!p&&(S>>A&1)==1;A<6?a[A][8]=N:A<8?a[A+1][8]=N:a[o-15+A][8]=N}for(let A=0;A<15;A+=1){let N=!p&&(S>>A&1)==1;A<8?a[8][o-A-1]=N:A<9?a[8][15-A-1+1]=N:a[8][15-A-1]=N}a[o-8][8]=!p},b=function(p,v){let T=-1,S=o-1,A=7,N=0,L=Es.getMaskFunction(v);for(let B=o-1;B>0;B-=2)for(B==6&&(B-=1);;){for(let G=0;G<2;G+=1)if(a[S][B-G]==null){let q=!1;N<p.length&&(q=(p[N]>>>A&1)==1),L(S,B-G)&&(q=!q),a[S][B-G]=q,A-=1,A==-1&&(N+=1,A=7)}if(S+=T,S<0||o<=S){S-=T,T=-T;break}}},R=function(p,v){let T=0,S=0,A=0,N=new Array(v.length),L=new Array(v.length);for(let O=0;O<v.length;O+=1){let J=v[O].dataCount,X=v[O].totalCount-J;S=Math.max(S,J),A=Math.max(A,X),N[O]=new Array(J);for(let ut=0;ut<N[O].length;ut+=1)N[O][ut]=255&p.getBuffer()[ut+T];T+=J;let et=Es.getErrorCorrectPolynomial(X),nt=Xa(N[O],et.getLength()-1).mod(et);L[O]=new Array(et.getLength()-1);for(let ut=0;ut<L[O].length;ut+=1){let $=ut+nt.getLength()-L[O].length;L[O][ut]=$>=0?nt.getAt($):0}}let B=0;for(let O=0;O<v.length;O+=1)B+=v[O].totalCount;let G=new Array(B),q=0;for(let O=0;O<S;O+=1)for(let J=0;J<v.length;J+=1)O<N[J].length&&(G[q]=N[J][O],q+=1);for(let O=0;O<A;O+=1)for(let J=0;J<v.length;J+=1)O<L[J].length&&(G[q]=L[J][O],q+=1);return G},E=function(p,v,T){let S=yf.getRSBlocks(p,v),A=Mf();for(let L=0;L<T.length;L+=1){let B=T[L];A.put(B.getMode(),4),A.put(B.getLength(),Es.getLengthInBits(B.getMode(),p)),B.write(A)}let N=0;for(let L=0;L<S.length;L+=1)N+=S[L].dataCount;if(A.getLengthInBits()>N*8)throw"code length overflow. ("+A.getLengthInBits()+">"+N*8+")";for(A.getLengthInBits()+4<=N*8&&A.put(0,4);A.getLengthInBits()%8!=0;)A.putBit(!1);for(;!(A.getLengthInBits()>=N*8||(A.put(236,8),A.getLengthInBits()>=N*8));)A.put(17,8);return R(A,S)};h.addData=function(p,v){v=v||"Byte";let T=null;switch(v){case"Numeric":T=P_(p);break;case"Alphanumeric":T=I_(p);break;case"Byte":T=L_(p);break;case"Kanji":T=D_(p);break;default:throw"mode:"+v}c.push(T),l=null},h.isDark=function(p,v){if(p<0||o<=p||v<0||o<=v)throw p+","+v;return a[p][v]},h.getModuleCount=function(){return o},h.make=function(){if(s<1){let p=1;for(;p<40;p++){let v=yf.getRSBlocks(p,r),T=Mf();for(let A=0;A<c.length;A++){let N=c[A];T.put(N.getMode(),4),T.put(N.getLength(),Es.getLengthInBits(N.getMode(),p)),N.write(T)}let S=0;for(let A=0;A<v.length;A++)S+=v[A].dataCount;if(T.getLengthInBits()<=S*8)break}s=p}d(!1,f())},h.createTableTag=function(p,v){p=p||2,v=typeof v>"u"?p*4:v;let T="";T+='<table style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: "+v+"px;",T+='">',T+="<tbody>";for(let S=0;S<h.getModuleCount();S+=1){T+="<tr>";for(let A=0;A<h.getModuleCount();A+=1)T+='<td style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: 0px;",T+=" width: "+p+"px;",T+=" height: "+p+"px;",T+=" background-color: ",T+=h.isDark(S,A)?"#000000":"#ffffff",T+=";",T+='"/>';T+="</tr>"}return T+="</tbody>",T+="</table>",T},h.createSvgTag=function(p,v,T,S){let A={};typeof arguments[0]=="object"&&(A=arguments[0],p=A.cellSize,v=A.margin,T=A.alt,S=A.title),p=p||2,v=typeof v>"u"?p*4:v,T=typeof T=="string"?{text:T}:T||{},T.text=T.text||null,T.id=T.text?T.id||"qrcode-description":null,S=typeof S=="string"?{text:S}:S||{},S.text=S.text||null,S.id=S.text?S.id||"qrcode-title":null;let N=h.getModuleCount()*p+v*2,L,B,G,q,O="",J;for(J="l"+p+",0 0,"+p+" -"+p+",0 0,-"+p+"z ",O+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',O+=A.scalable?"":' width="'+N+'px" height="'+N+'px"',O+=' viewBox="0 0 '+N+" "+N+'" ',O+=' preserveAspectRatio="xMinYMin meet"',O+=S.text||T.text?' role="img" aria-labelledby="'+C([S.id,T.id].join(" ").trim())+'"':"",O+=">",O+=S.text?'<title id="'+C(S.id)+'">'+C(S.text)+"</title>":"",O+=T.text?'<description id="'+C(T.id)+'">'+C(T.text)+"</description>":"",O+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',O+='<path d="',G=0;G<h.getModuleCount();G+=1)for(q=G*p+v,L=0;L<h.getModuleCount();L+=1)h.isDark(G,L)&&(B=L*p+v,O+="M"+B+","+q+J);return O+='" stroke="transparent" fill="black"/>',O+="</svg>",O},h.createDataURL=function(p,v){p=p||2,v=typeof v>"u"?p*4:v;let T=h.getModuleCount()*p+v*2,S=v,A=T-v;return O_(T,T,function(N,L){if(S<=N&&N<A&&S<=L&&L<A){let B=Math.floor((N-S)/p),G=Math.floor((L-S)/p);return h.isDark(G,B)?0:1}else return 1})},h.createImgTag=function(p,v,T){p=p||2,v=typeof v>"u"?p*4:v;let S=h.getModuleCount()*p+v*2,A="";return A+="<img",A+=' src="',A+=h.createDataURL(p,v),A+='"',A+=' width="',A+=S,A+='"',A+=' height="',A+=S,A+='"',T&&(A+=' alt="',A+=C(T),A+='"'),A+="/>",A};let C=function(p){let v="";for(let T=0;T<p.length;T+=1){let S=p.charAt(T);switch(S){case"<":v+="&lt;";break;case">":v+="&gt;";break;case"&":v+="&amp;";break;case'"':v+="&quot;";break;default:v+=S;break}}return v},w=function(p){p=typeof p>"u"?2:p;let T=h.getModuleCount()*1+p*2,S=p,A=T-p,N,L,B,G,q,O={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},J={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},X="";for(N=0;N<T;N+=2){for(B=Math.floor((N-S)/1),G=Math.floor((N+1-S)/1),L=0;L<T;L+=1)q="\u2588",S<=L&&L<A&&S<=N&&N<A&&h.isDark(B,Math.floor((L-S)/1))&&(q=" "),S<=L&&L<A&&S<=N+1&&N+1<A&&h.isDark(G,Math.floor((L-S)/1))?q+=" ":q+="\u2588",X+=p<1&&N+1>=A?J[q]:O[q];X+=`
`}return T%2&&p>0?X.substring(0,X.length-T-1)+Array(T+1).join("\u2580"):X.substring(0,X.length-1)};return h.createASCII=function(p,v){if(p=p||1,p<2)return w(v);p-=1,v=typeof v>"u"?p*2:v;let T=h.getModuleCount()*p+v*2,S=v,A=T-v,N,L,B,G,q=Array(p+1).join("\u2588\u2588"),O=Array(p+1).join("  "),J="",X="";for(N=0;N<T;N+=1){for(B=Math.floor((N-S)/p),X="",L=0;L<T;L+=1)G=1,S<=L&&L<A&&S<=N&&N<A&&h.isDark(B,Math.floor((L-S)/p))&&(G=0),X+=G?q:O;for(B=0;B<p;B+=1)J+=X+`
`}return J.substring(0,J.length-1)},h.renderTo2dContext=function(p,v){v=v||2;let T=h.getModuleCount();for(let S=0;S<T;S++)for(let A=0;A<T;A++)p.fillStyle=h.isDark(S,A)?"black":"white",p.fillRect(A*v,S*v,v,v)},h};Dr.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};Dr.createStringToBytes=function(i,t){let e=(function(){let s=U_(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),d=r(),u=String.fromCharCode(l<<8|c),f=h<<8|d;o[u]=f,a+=1}if(a!=t)throw a+" != "+t;return o})(),n=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=e[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var Zn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Wa={L:1,M:0,Q:3,H:2},bs={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Es=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^n},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},s.getPatternPosition=function(a){return i[a-1]},s.getMaskFunction=function(a){switch(a){case bs.PATTERN000:return function(o,l){return(o+l)%2==0};case bs.PATTERN001:return function(o,l){return o%2==0};case bs.PATTERN010:return function(o,l){return l%3==0};case bs.PATTERN011:return function(o,l){return(o+l)%3==0};case bs.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case bs.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case bs.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case bs.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=Xa([1],0);for(let l=0;l<a;l+=1)o=o.multiply(Xa([1,ws.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case Zn.MODE_NUMBER:return 10;case Zn.MODE_ALPHA_NUM:return 9;case Zn.MODE_8BIT_BYTE:return 8;case Zn.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case Zn.MODE_NUMBER:return 12;case Zn.MODE_ALPHA_NUM:return 11;case Zn.MODE_8BIT_BYTE:return 16;case Zn.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case Zn.MODE_NUMBER:return 14;case Zn.MODE_ALPHA_NUM:return 13;case Zn.MODE_8BIT_BYTE:return 16;case Zn.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let d=0;d<o;d+=1)for(let u=0;u<o;u+=1){let f=0,m=a.isDark(d,u);for(let y=-1;y<=1;y+=1)if(!(d+y<0||o<=d+y))for(let g=-1;g<=1;g+=1)u+g<0||o<=u+g||y==0&&g==0||m==a.isDark(d+y,u+g)&&(f+=1);f>5&&(l+=3+f-5)}for(let d=0;d<o-1;d+=1)for(let u=0;u<o-1;u+=1){let f=0;a.isDark(d,u)&&(f+=1),a.isDark(d+1,u)&&(f+=1),a.isDark(d,u+1)&&(f+=1),a.isDark(d+1,u+1)&&(f+=1),(f==0||f==4)&&(l+=3)}for(let d=0;d<o;d+=1)for(let u=0;u<o-6;u+=1)a.isDark(d,u)&&!a.isDark(d,u+1)&&a.isDark(d,u+2)&&a.isDark(d,u+3)&&a.isDark(d,u+4)&&!a.isDark(d,u+5)&&a.isDark(d,u+6)&&(l+=40);for(let d=0;d<o;d+=1)for(let u=0;u<o-6;u+=1)a.isDark(u,d)&&!a.isDark(u+1,d)&&a.isDark(u+2,d)&&a.isDark(u+3,d)&&a.isDark(u+4,d)&&!a.isDark(u+5,d)&&a.isDark(u+6,d)&&(l+=40);let c=0;for(let d=0;d<o;d+=1)for(let u=0;u<o;u+=1)a.isDark(u,d)&&(c+=1);let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},s})(),ws=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),Xa=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let a=0;a<i.length-s;a+=1)r[a]=i[a+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=ws.gexp(ws.glog(n.getAt(a))+ws.glog(s.getAt(o)));return Xa(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=ws.glog(n.getAt(0))-ws.glog(s.getAt(0)),a=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)a[o]=n.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=ws.gexp(ws.glog(s.getAt(o))+r);return Xa(a,0).mod(s)},n},yf=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},e={},n=function(s,r){switch(r){case Wa.L:return i[(s-1)*4+0];case Wa.M:return i[(s-1)*4+1];case Wa.Q:return i[(s-1)*4+2];case Wa.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let a=n(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let h=a[c*3+0],d=a[c*3+1],u=a[c*3+2];for(let f=0;f<h;f+=1)l.push(t(d,u))}return l},e})(),Mf=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},P_=function(i){let t=Zn.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(a){return e.length},n.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},I_=function(i){let t=Zn.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},L_=function(i){let t=Zn.MODE_8BIT_BYTE,e=i,n=Dr.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},s},D_=function(i){let t=Zn.MODE_KANJI,e=i,n=Dr.stringToBytes;(function(a,o){let l=n(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},Sf=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},N_=function(){let i=0,t=0,e=0,n="",s={},r=function(o){n+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(i=i<<8|o&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)n+="="}},s.toString=function(){return n},s},U_=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|a(l.charCodeAt(0)),s+=6}let o=n>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},F_=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,h,d){s[h*e+c]=d},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let h=2,d=o(h);c.writeByte(h);let u=0;for(;d.length-u>255;)c.writeByte(255),c.writeBytes(d,u,255),u+=255;c.writeByte(d.length-u),c.writeBytes(d,u,d.length-u),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,d=0,u=0,f={};return f.write=function(m,y){if(m>>>y)throw"length over";for(;d+y>=8;)h.writeByte(255&(m<<d|u)),y-=8-d,m>>>=8-d,u=0,d=0;u=m<<d|u,d=d+y},f.flush=function(){d>0&&h.writeByte(u)},f},o=function(c){let h=1<<c,d=(1<<c)+1,u=c+1,f=l();for(let b=0;b<h;b+=1)f.add(String.fromCharCode(b));f.add(String.fromCharCode(h)),f.add(String.fromCharCode(d));let m=Sf(),y=a(m);y.write(h,u);let g=0,x=String.fromCharCode(s[g]);for(g+=1;g<s.length;){let b=String.fromCharCode(s[g]);g+=1,f.contains(x+b)?x=x+b:(y.write(f.indexOf(x),u),f.size()<4095&&(f.size()==1<<u&&(u+=1),f.add(x+b)),x=b)}return y.write(f.indexOf(x),u),y.write(d,u),y.flush(),m.toByteArray()},l=function(){let c={},h=0,d={};return d.add=function(u){if(d.contains(u))throw"dup key:"+u;c[u]=h,h+=1},d.size=function(){return h},d.indexOf=function(u){return c[u]},d.contains=function(u){return typeof c[u]<"u"},d};return r},O_=function(i,t,e){let n=F_(i,t);for(let o=0;o<t;o+=1)for(let l=0;l<i;l+=1)n.setPixel(l,o,e(l,o));let s=Sf();n.write(s);let r=N_(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},bf=Dr,bS=Dr.stringToBytes;var qa=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d",{willReadFrequently:!0}),i,t),n},Ts=(i,t=1,e=t)=>{let n=new ss(i);return n.wrapS=n.wrapT=Bi,n.repeat.set(t,e),n.colorSpace=qn,n.anisotropy=8,n},Nr=i=>()=>(i=i*16807%2147483647)/2147483647,jh=(i,t,e)=>{let n=Nr(e),s=new Float32Array(i*i);for(let[r,a,o]of t){let l=Float32Array.from({length:r*a},n);for(let c=0;c<i;c++)for(let h=0;h<i;h++){let d=h/i*r,u=c/i*a,f=d|0,m=u|0,y=R=>R*R*(3-2*R),g=y(d-f),x=y(u-m),b=(R,E)=>l[E%a*r+R%r];s[c*i+h]+=o*((b(f,m)*(1-g)+b(f+1,m)*g)*(1-x)+(b(f,m+1)*(1-g)+b(f+1,m+1)*g)*x)}}return s},oc=(i,t,e,n)=>qa(t,e,s=>{let r=s.createImageData(t,e),a=r.data;for(let o=0;o<e;o++)for(let l=0;l<t;l++){let c=(i[o*t+(l+t-1)%t]-i[o*t+(l+1)%t])*n,h=(i[(o+1)%e*t+l]-i[(o+e-1)%e*t+l])*n,d=127.5/Math.hypot(c,h,1),u=(o*t+l)*4;a[u]=127.5+c*d,a[u+1]=127.5+h*d,a[u+2]=127.5+d,a[u+3]=255}s.putImageData(r,0,0)}),tu=(i,t,e,n,s)=>{let r=1e9,a=-1e9;for(let o of i)r=Math.min(r,o),a=Math.max(a,o);return qa(t,e,o=>{let l=o.createImageData(t,e);for(let c=0;c<i.length;c++)l.data[c*4]=l.data[c*4+1]=l.data[c*4+2]=255*(n+(s-n)*(i[c]-r)/(a-r)),l.data[c*4+3]=255;o.putImageData(l,0,0)})},eu=(i,t,e,n,s={},r)=>{i.onBeforeCompile=a=>{Object.assign(a.uniforms,s),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 sfW;`).replace("#include <project_vertex>",`#include <project_vertex>
sfW = (modelMatrix * vec4(transformed, 1.)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 sfW;
`+e);for(let[o,l]of n)a.fragmentShader=a.fragmentShader.replace(o,o+`
`+l)},i.customProgramCacheKey=()=>r,i.needsUpdate=!0},wf="float sfH(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float sfN(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(sfH(i), sfH(i + vec2(1., 0.)), f.x), mix(sfH(i + vec2(0., 1.)), sfH(i + 1.), f.x), f.y); }";function Tf(i,...t){let s=qa(1024,512,c=>c.drawImage(i,0,0,1024,512)).getContext("2d").getImageData(0,0,1024,512).data,r=new Float32Array(1024*512),a=new Float32Array(1024*512);for(let c=0;c<r.length;c++)r[c]=(s[c*4]*.3+s[c*4+1]*.59+s[c*4+2]*.11)/255;for(let c=0;c<1024;c++){let h=0;for(let d=-12;d<12;d++)h+=r[(d+512)%512*1024+c];for(let d=0;d<512;d++)h+=r[(d+12)%512*1024+c]-r[(d-12+512)%512*1024+c],a[d*1024+c]=r[d*1024+c]-h/24}let o=Ts(oc(a,1024,512,9)),l=Ts(tu(a,1024,512,.78,.5));for(let c of t)c.normalMap=o,c.normalScale.set(.55,.55),c.roughnessMap=l,c.roughness=.82,eu(c,"",wf,[["#include <map_fragment>","float sfP = sfN(sfW.xz * vec2(.55, 1.7) + sfW.y) * .65 + sfN(sfW.xz * vec2(1.9, 6.3) + 7.) * .35; diffuseColor.rgb *= .84 + .32 * sfP; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.08, .98, .86), sfP);"]],{},"counter")}function lc(i,t){eu(i,"",wf,[["#include <color_fragment>",`vec2 sfU = ${t?"vec2(sfW.y, sfW.x + sfW.z * .7)":"vec2(sfW.x, sfW.y + sfW.z)"}; float sfG = sfN(sfU * vec2(2.4, 46.)) * .5 + sfN(sfU * vec2(6., 130.) + 3.) * .3 + sfN(sfU * vec2(.8, 5.) + 9.) * .2; diffuseColor.rgb *= .82 + .36 * sfG;`],["#include <roughnessmap_fragment>","roughnessFactor = clamp(roughnessFactor + (.5 - sfG) * .35, .3, 1.);"]],{},t?"boards up":"boards")}function cc(i,t,e){return eu(i,"","uniform vec3 sfC; uniform float sfK;",[["#include <emissivemap_fragment>","float sfE = pow(1. - abs(dot(normalize(normal), normalize(vViewPosition))), 2.); float sfB = max(0., dot(normalize(vViewPosition), normalize((viewMatrix * vec4(.45, .5, -.75, 0.)).xyz)) * -.5 + .5); totalEmissiveRadiance += diffuseColor.rgb * sfC * sfK * (.35 + sfE * .9) * sfB;"]],{sfC:{value:new te(t)},sfK:{value:e}},"through"),i}var B_,Af=()=>B_??=(()=>{let i=jh(256,[[3,4,1],[7,9,.35],[2,13,.25]],11),t=jh(256,[[128,128,1],[64,64,.6],[9,7,.5]],5),e=jh(256,[[4,128,1],[9,256,.8],[2,32,.5]],23);return{wrap:Ts(oc(i,256,256,5),1,1.4),fine:Ts(oc(t,256,256,.9),9,4),fineR:Ts(tu(t,256,256,.78,1),9,4),brush:Ts(oc(e,256,256,.7),3,1),brushR:Ts(tu(e,256,256,.62,1),3,1)}})(),z_=i=>{let t=Nr(77);return Ts(qa(512,512,e=>{e.fillStyle="#383838",e.fillRect(0,0,512,512);for(let n=0;n<11;n++){let s=t()*512,r=t()*512,a=t()*3;e.save(),e.translate(s,r),e.rotate(a),e.scale(1,1.35),e.globalAlpha=.5+t()*.4;let o=e.createRadialGradient(0,0,2,0,0,26);o.addColorStop(0,"#999"),o.addColorStop(1,"#9990"),e.fillStyle=o,e.fillRect(-28,-28,56,56),e.strokeStyle="#ddd",e.lineWidth=1;for(let l=3;l<24;l+=2.6)e.beginPath(),e.ellipse(0,6,l,l*.9,0,Math.PI*.9+t()*.3,Math.PI*2.1-t()*.3),e.stroke();e.restore()}e.globalAlpha=.35,e.strokeStyle="#bbb";for(let n=0;n<9;n++){let s=t()*512,r=t()*512;e.lineWidth=5+t()*12,e.beginPath(),e.moveTo(s,r),e.quadraticCurveTo(s+60*t(),r+30,s+120*t(),r+20*t()),e.stroke()}}))},Ef,hc=new Set,Rf=i=>(i.clearcoatNormalMap=Af().wrap,i.clearcoatNormalScale=new St(.16,.16),i.clearcoatRoughness=.1,hc.add(i),i);function Cf({lid:i,side:t,face:e,black:n,trim:s}){let r=Af();for(let a of[i,t,n])a.normalMap=r.fine,a.normalScale.set(.35,.35),a.roughnessMap=r.fineR;i.roughness=t.roughness=.58,e.normalMap=r.brush,e.normalScale.set(.3,.3),e.roughnessMap=r.brushR,e.roughness=.52,s.roughnessMap=r.brushR,s.roughness=.4}function ac(i,t,e,[n,s,r],a,o,l={}){let c=Math.round(260),h=new ss(qa(Math.round(t*c),Math.round(e*c),u=>{u.scale(c,c),o(u,t,e)}));h.colorSpace=Mn,h.anisotropy=8;let d=new Ht(new cn(t,e),new nn({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,roughness:.6,...l}));return d.rotation.set(-Math.PI/2,0,a),d.position.set(n,s,r),d.receiveShadow=!0,d.raycast=()=>{},d.visible=!1,i.add(d),d}function Pf({sc:i,pl:t,LEDGE:e,FLOOR:n,TOP:s,DEEP:r}){let a=(u,f,m,y,g,x,b,R,E,C)=>{u.lineCap="round";for(let w=0;w<m;w++){let p=g+f()*b,v=x+f()*R,T=(f()-.5)*1.5,S=E*(.3+f());u.strokeStyle=y,u.globalAlpha=.08+f()**2*.42,u.lineWidth=C*(.5+f()),u.beginPath(),u.moveTo(p,v),u.quadraticCurveTo(p+Math.cos(T)*S*.5+(f()-.5)*.03,v+Math.sin(T)*S*.5+(f()-.5)*.03,p+Math.cos(T)*S,v+Math.sin(T)*S),u.stroke()}u.globalAlpha=1},o=(u,f,m)=>ac(t,2.66,r-.04,[0,s+.005,-r/2],0,(y,g,x)=>{let b=Nr(m);for(let R=0;R<f;R++){let E=b()**2.2,C=b(),w=C<.4?E*g*.5:C<.8?g-E*g*.5:b()*g,p=b()*x;y.fillStyle=`rgba(205,198,190,${.04+b()*.13})`,y.beginPath(),y.arc(w,p,.002+b()*.003,0,7),y.fill()}a(y,b,u,"#b9b5c4",.06,x*.62,g-.2,x*.32,.22,.003),a(y,b,u>>1,"#1b1a20",.06,x*.7,g-.2,x*.25,.16,.004)},{roughness:.45,metalness:.2}),l=(u,f)=>ac(i,6.4,1.6,[0,e+.002,1.36],0,(m,y,g)=>{let x=Nr(f);a(m,x,u,"#4a2a12",.2,.1,y-.6,g-.2,.34,.006),a(m,x,u,"#c9925e",.2,.1,y-.6,g-.2,.22,.004)},{opacity:.8}),c=(u,f)=>ac(i,6.4,1.1,[0,n+.002,-.2],0,(m,y,g)=>{let x=Nr(f);a(m,x,u,"#4a2a12",.2,.1,y-.6,g-.2,.3,.006),a(m,x,u,"#c9925e",.2,.1,y-.6,g-.2,.2,.004)},{opacity:.75}),h=(u,f,m,y,g)=>ac(i,.62*m,.62*m,[u,e+.003,f],y,(x,b)=>{let R=Nr(y*997|1),E=b/2;for(let C=0;C<260;C++){let w=C/260*Math.PI*2,p=.5+.5*Math.sin(w*2+y)*Math.cos(w+y*3);x.strokeStyle=`rgba(58,26,8,${(.12+p*.5)*g})`,x.lineWidth=.008+p*.016+R()*.004,x.beginPath(),x.arc(E,E,b*.39+(R()-.5)*.004,w,w+.06),x.stroke()}x.strokeStyle=`rgba(58,26,8,${.12*g})`,x.lineWidth=.05,x.beginPath(),x.arc(E,E,b*.37,.5,3.6),x.stroke();for(let C=0;C<6;C++)x.fillStyle=`rgba(58,26,8,${.35*g})`,x.beginPath(),x.arc(E+(R()-.5)*b*.9,E+(R()-.5)*b*.9,.006+R()*.011,0,7),x.fill()},{roughness:.35}),d=[[],[o(7,900,31),l(9,41),c(6,43)],[o(24,3600,51),l(30,61),c(20,63),h(-1.95,1.72,1,1,1),h(-1.7,1.86,1,4,.55)]];return u=>{d.forEach((f,m)=>f.forEach(y=>{y.visible=m===u})),u&&(Ef??=z_());for(let f of hc){let m=u?Ef:null,y=!f.clearcoatRoughnessMap!=!m;f.clearcoatRoughnessMap=m,f.clearcoatRoughness=u?[0,.45,.75][u]:.1,y&&(f.needsUpdate=!0)}}}var H_={c:[[.4767,0],[.477,.0208],[.4749,.0415],[.4652,.0612],[.4702,.0829],[.4694,.1041],[.458,.1227],[.4498,.1418],[.4511,.1642],[.4589,.1901],[.4547,.212],[.4479,.2332],[.441,.2546],[.4414,.2812],[.4355,.305],[.4251,.3262],[.4117,.3455],[.3975,.3643],[.3854,.3854],[.3693,.403],[.3514,.4188],[.3394,.4423],[.3188,.4553],[.3018,.4737],[.2821,.4886],[.2609,.5012],[.2398,.5143],[.2226,.5374],[.2009,.5521],[.1804,.5722],[.1574,.5876],[.1344,.6061],[.1075,.6098],[.0819,.6221],[.0547,.6251],[.0275,.6302],[0,.63],[-.0277,.6336],[-.0556,.6359],[-.0829,.6296],[-.1111,.6303],[-.136,.6134],[-.1609,.6005],[-.1862,.5905],[-.2101,.5771],[-.2318,.5597],[-.2472,.5302],[-.2659,.5108],[-.285,.4936],[-.3049,.4786],[-.3183,.4546],[-.3313,.4317],[-.346,.4124],[-.3581,.3908],[-.3659,.3659],[-.376,.3446],[-.3862,.3241],[-.3967,.3044],[-.4041,.283],[-.4083,.2601],[-.4164,.2404],[-.425,.2213],[-.4305,.2007],[-.4335,.1795],[-.4354,.1585],[-.4331,.1366],[-.4355,.1167],[-.4377,.097],[-.4391,.0774],[-.447,.0588],[-.4475,.0391],[-.4562,.0199],[-.4625,0]]},If={c:["#1a1022","#54446a"]},Lf=(i,t,e)=>{let n=(d,u,f)=>{let m=Math.sin(d*127.1+u*311.7+f*74.7)*43758.5453;return m-Math.floor(m)},s=Math.floor(i),r=Math.floor(t),a=Math.floor(e),o=i-s,l=t-r,c=e-a,h=(d,u,f)=>d+(u-d)*f*f*(3-2*f);return h(h(h(n(s,r,a),n(s+1,r,a),o),h(n(s,r+1,a),n(s+1,r+1,a),o),l),h(h(n(s,r,a+1),n(s+1,r,a+1),o),h(n(s,r+1,a+1),n(s+1,r+1,a+1),o),l),c)},uc=1.2,G_=.42,V_={},Df=(i,t)=>V_[i]??=(()=>{let e=new ya().load("geode/"+i,()=>dc.f());return t&&(e.colorSpace=Mn),e.anisotropy=8,e})(),dc={f(){}};function nu(i,t="c"){let e=new en,n=H_[t].slice(i>0?0:36,i>0?37:73).map(([R,E])=>[R*uc,E*uc]);i>0?n[36][0]=0:n[0][0]=0;let s=[0,0,0],r=[.5,30/900],a=[];for(let[R,E]of n)s.push(R,E,0),r.push(.5+R/uc,(30+1200*E/uc)/900);for(let R=1;R<n.length;R++)a.push(0,R,R+1);let o=new rn;o.setAttribute("position",new Ce(s,3)),o.setAttribute("uv",new Ce(r,2)),o.setIndex(a),o.computeVertexNormals();let l=new ti({color:"#969696",envMapIntensity:.7,map:Df(`geode-${t}.webp`,1),bumpMap:Df(`geode-${t}-map.webp`),bumpScale:3,roughness:.3,clearcoat:.55,clearcoatRoughness:.08});cc(l,"#ffb0e0",.55),e.add(new Ht(o,l));let c=9,h=[],d=[],u=[],f=new te(If[t][0]),m=new te(If[t][1]),y=new te;for(let R=0;R<=c;R++){let E=R/c*Math.PI/2,C=Math.cos(E)**.75,w=-G_*Math.sin(E);n.forEach(([p,v])=>{let T=Lf(p*11+40,v*11,w*11+20),S=Lf(p*34+9,v*34,w*34),A=R?C*(1+(T-.45)*.17+(S-.5)*.07):1;h.push(p*A,v*A,w+(R?(S-.5)*.03:0)),y.copy(f).lerp(m,Math.min(1,T*.55+S*.6)),d.push(y.r,y.g,y.b)})}let g=n.length;for(let R=0;R<c;R++)for(let E=0;E<g-1;E++){let C=R*g+E,w=C+g;u.push(C,w,C+1,C+1,w,w+1)}{let R=i>0?g-1:0,E=h.length/3;h.push(0,0,0),y.copy(f).lerp(m,.3),d.push(y.r,y.g,y.b);for(let C=0;C<c;C++)u.push(E,C*g+R,(C+1)*g+R)}let x=new rn;x.setAttribute("position",new Ce(h,3)),x.setAttribute("color",new Ce(d,3)),x.setIndex(u);let b=x.toNonIndexed();return b.computeVertexNormals(),e.add(new Ht(b,new nn({vertexColors:!0,roughness:.92,flatShading:!0,side:bn}))),e}var fc=class extends Hi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Xn;t.deleteAttribute("uv");let e=new nn({side:Rn}),n=new nn,s=new ba(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ht(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new aa(t,n,6),o=new Sn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ht(t,Ur(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ht(t,Ur(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ht(t,Ur(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Ht(t,Ur(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new Ht(t,Ur(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new Ht(t,Ur(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ur(i){return new _a({color:0,emissive:16777215,emissiveIntensity:i})}function Nf(i,t,e=21){let n=[],s=0,r=20,a=null,o=!1,l=c=>(i=c,n=[],s=0,r=8,c);return{get at(){return i},get done(){return o},feed(c){if(o||!(c>0))return null;if(r>0&&c<400)return r--,null;if(c>4e3||(n.push(c),s+=c,n.length<45&&!(s>2600&&n.length>=6)))return null;let h=n.sort((d,u)=>d-u)[n.length>>1];return n=[],s=0,h<=e?(a=null,null):(a??={at:i,m:h},i<t-1?l(i+1):(o=!0,h>a.m*.87&&a.at!==i?l(a.at):null))}}}function Uf({touch:i,cores:t=4,memory:e=4,renderer:n=""}){return/swiftshader|llvmpipe|softpipe|basic render|software/i.test(n)?4:i?t>=8&&e>=6||/apple/i.test(n)?1:2:/mali-[t4]|adreno \(tm\) [345]|hd graphics [2345]\d{2,3}\b/i.test(n)||t<=2?2:0}var Ya=9.6,pc=ye,Ff=Fh.lerp;pc.shadowmap_pars_fragment=pc.shadowmap_pars_fragment.replace(/shadow = \(\s*texture\( shadowMap[\s\S]*?\) \* 0\.2;/,"int taps = shadowMapSize.x > 4000. ? 18 : shadowMapSize.x > 2000. ? 11 : 6; shadow = 0.; for (int i = 0; i < taps; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, taps, phi) * radius, shadowCoord.z)); shadow /= float(taps);");pc.shadowmap_pars_fragment.includes("int taps")||console.warn("Shadows: the 3D library changed, using its own softness");var iu={Room:{key:["#fff4e6",5.2],rim:["#ff7ac0",1.2],at:[-3.4,4.4,4.3],env:.68},Sunset:{key:["#ffe0bd",6.2],rim:["#ff5fa8",1.8],at:[-4.4,3.5,4.1],env:.72,sky:["#54463f","#cdb09c","#7466a8"],panels:[[-7,3,5,3,3,"#ffcf94",20],[6,2,-5,5,2,"#ff8fbe",5],[0,9,2,7,3,"#d9ccff",5],[5,4,7,3.5,4,"#ffeedd",7]]},Studio:{key:["#ffffff",5.4],rim:["#cfe0ff",1.6],at:[-2.8,5,4.2],env:.66,sky:["#3a3a40","#75777f","#50535c"],panels:[[-6,4,5,2.4,6,"#ffffff",13],[6.5,3,5,2.4,6,"#eef3ff",11],[0,9,1,8,3,"#ffffff",8],[0,2,-8,9,.5,"#ffffff",6]]},Neon:{key:["#dcd2ff",4.8],rim:["#ff2fa0",2.8],at:[-3.4,4.4,4.2],env:.8,sky:["#1c1238","#4a3a86","#33307a"],panels:[[-7,2.5,4,1,7,"#ff5fb4",18],[7,2.5,4,1,7,"#3fe8d6",18],[0,8,2,8,1.2,"#b79aff",16],[0,1,-8,9,.6,"#ffae60",8],[0,3,9,6,2,"#ffffff",5]]}},W_={key:["#ffffff",1.7],rim:["#ff7ac0",1.1],at:[-2,3,5],env:1},Of=["ACES","AgX","Neutral","None"],As=[{ratio:2,map:4096,looks:20,bloom:!0,mirror:26,blur:26,air:!0,smooth:4},{ratio:1.5,map:2048,looks:12,bloom:!0,mirror:16,blur:14,air:!0,smooth:4},{ratio:1.25,map:2048,looks:0,bloom:!0,smooth:4},{ratio:1,map:1024,looks:0,bloom:!1,smooth:2},{ratio:1,plain:!0}],Bf={on:!0,level:matchMedia("(pointer: coarse)").matches?"Medium":"High",mood:"Room",env:1,key:1,rim:1,shadow:!0,shadowDark:.85,shadowSoft:.07,ao:!0,aoPower:1,aoSize:.22,bloom:!0,bloomPower:.55,bloomSize:.6,tone:"ACES",exposure:1.08,grade:!0,contrast:1.06,color:1.08,warm:0,tint:0,vignette:.28,mirror:1,blur:1,air:1},X_="varying vec2 u; void main() { u = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",q_=`uniform float fxOn, fxExp; vec3 unfilm(vec3 c) { const mat3 A = mat3(.59719, .07600, .02840, .35458, .90834, .13383, .04823, .01566, .83777), B = mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602); vec3 y = clamp(inverse(B) * min(c, vec3(.95)), 0., .97), a = 1. - .983729 * y, b = .0245786 - .432951 * y, k = 9.0537e-5 + .238081 * y; return max(inverse(A) * ((-b + sqrt(b * b + 4. * a * k)) / (2. * a)), 0.) * .6 / fxExp; }
`;function zf(i,t,e,n,s){let r={...Bf},a=()=>!r.on||As[r.level].plain,o={fxOn:{value:1},fxExp:{value:1}},l=new te("#ff9a4a"),c=new St,h=[],d=[],u=null,f=null,m=[],y=!0,g=1,x=new Pr(i),b={},R=vt=>b[vt]??=(()=>{let Ct=iu[vt];if(!Ct.sky)return x.fromScene(new fc,.03).texture;let Gt=new Hi,[he,z,Oe]=Ct.sky.map(pe=>new te(pe));Gt.add(new Ht(new as(20,32,24),new Fn({side:Rn,uniforms:{a:{value:he},b:{value:z},c:{value:Oe}},vertexShader:"varying vec3 p; void main() { p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform vec3 a, b, c; varying vec3 p; void main() { float y = normalize(p).y; gl_FragColor = vec4(y < 0. ? mix(b * .6, a, smoothstep(0., .35, -y)) : mix(b, c, smoothstep(0., .7, y)), 1.); }"})));for(let[pe,yt,Ie,ee,se,I,M]of Ct.panels){let Z=new Ht(new cn(ee,se),new mn({color:new te(I).multiplyScalar(M),side:bn}));Z.position.set(pe,yt,Ie),Z.lookAt(0,0,0),Gt.add(Z)}let ie=x.fromScene(Gt,.02).texture;return Gt.traverse(pe=>{pe.geometry?.dispose(),pe.material?.dispose()}),ie})(),E={env:null},C={key:new te("#fff"),rim:new te("#ff7ac0"),k:1.7,r:1.1,at:new H(-2,3,5)},w=new te,p=new H;n.shadow.camera.left=-Ya/2,n.shadow.camera.right=Ya/2,n.shadow.camera.top=Ya/2,n.shadow.camera.bottom=-Ya/2,n.shadow.camera.near=.5,n.shadow.camera.far=14,n.shadow.bias=-4e-4,n.shadow.normalBias=.014,i.shadowMap.type=ks,t.add(n.target),n.target.position.set(0,-.35,-.6);let v=new Ht(new rn().setAttribute("position",new Ce([-1,-1,0,3,-1,0,-1,3,0],3))),T=new Hi,S=new zs;v.frustumCulled=!1,T.add(v);let A=(vt,Ct,Gt)=>new Fn({vertexShader:X_,fragmentShader:vt,uniforms:Ct,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:os,...Gt}),N=(vt,Ct)=>{v.material=vt,i.setRenderTarget(Ct),i.render(T,S)},L=vt=>Object.fromEntries(Object.entries(vt).map(([Ct,Gt])=>[Ct,{value:Gt}])),B="uniform sampler2D dep; uniform vec4 lens; float deep(vec2 p) { float d = textureLod(dep, p, 0.).r; return lens.x * lens.y / (lens.y - d * (lens.y - lens.x)); } vec3 at(vec2 p) { float z = deep(p); return vec3((p * 2. - 1.) * z / lens.zw, z); }",G=A(`varying vec2 u; uniform vec2 px; uniform float size, looks; ${B}
    void main() { vec3 p = at(u); if (p.z > lens.y * .9) { gl_FragColor = vec4(1.); return; } vec3 l = p - at(u - vec2(px.x, 0.)), r = at(u + vec2(px.x, 0.)) - p, d = p - at(u - vec2(0., px.y)), t = at(u + vec2(0., px.y)) - p, n = normalize(cross(abs(l.z) < abs(r.z) ? l : r, abs(d.z) < abs(t.z) ? d : t)); if (n.z > 0.) n = -n;
      float a = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2831853, sum = 0.; vec2 reach = min(size / p.z * lens.zw * .5, vec2(.25));
      for (float i = 0.; i < looks; i++) { float k = (i + .5) / looks, w = a + i * 2.3999632; vec3 q = at(u + vec2(cos(w), sin(w)) * reach * k) - p; float dd = dot(q, q), f = max(0., 1. - dd / (size * size)); sum += f * f * max(0., dot(q, n) / sqrt(dd + 1e-6) - .12); }
      gl_FragColor = vec4(clamp(1. - 4.6 * sum / looks, 0., 1.), 0., 0., 1.); }`,L({dep:null,lens:new Xe,px:new St,size:.2,looks:12})),q=A(`varying vec2 u; uniform sampler2D tex; uniform vec2 way; ${B} void main() { float z = deep(u), s = 0., n = 0.; for (float i = -3.; i <= 3.; i++) { vec2 p = u + way * i; float w = exp(-i * i / 7.) * max(.001, 1. - abs(deep(p) - z) * 14.); s += textureLod(tex, p, 0.).r * w; n += w; } gl_FragColor = vec4(s / n, 0., 0., 1.); }`,L({tex:null,dep:null,lens:new Xe,way:new St})),O=A(`varying vec2 u; uniform sampler2D pic; uniform vec3 up, tops; uniform float looks; ${B}
    void main() { gl_FragColor = vec4(0.); vec3 p = at(u); if (p.z > lens.y * .5) return; float y = tops.x + dot(p, up); if (min(abs(y - tops.y), abs(y - tops.z)) > .004 + p.z * .0008) return;
      vec3 d = normalize(p), r = reflect(d, up); float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))), t = .012, last = 0.; vec3 q; vec2 s; bool hit = false;
      for (float i = 0.; i < looks; i++) { last = t; t = .012 + 1.9 * pow((i + .3 + n * .7) / looks, 1.7); q = p + up * .006 + r * t; s = q.xy * lens.zw / q.z * .5 + .5; if (s.x < 0. || s.x > 1. || s.y < 0. || s.y > 1.) return; float g = q.z - deep(s); if (g > .002 && g < .06 + (t - last) * 1.4) { hit = true; break; } }
      if (!hit) return; float a = last, b = t; for (int i = 0; i < 5; i++) { float m = (a + b) * .5; q = p + up * .006 + r * m; s = q.xy * lens.zw / q.z * .5 + .5; if (q.z - deep(s) > .002) b = m; else a = m; } if (abs(tops.x + dot(at(s), up) - y) < .012) return;
      vec4 c = textureLod(pic, s, 0.); float bare = 1. - max(0., dot(-d, up)), f = (.10 + .9 * pow(bare, 3.)) * exp(-b * 1.5) * smoothstep(0., .06, s.x) * smoothstep(1., .94, s.x) * smoothstep(1., .9, s.y); gl_FragColor = vec4(min(c.rgb / max(c.a, .01), vec3(6.)) * f, f); }`,L({pic:null,dep:null,lens:new Xe,up:new H,tops:new H,looks:20})),J=A("varying vec2 u; uniform sampler2D tex; uniform vec2 way; void main() { vec4 s = vec4(0.); float n = 0.; for (float i = -4.; i <= 4.; i++) { float w = exp(-i * i / 9.); s += textureLod(tex, u + way * i, 0.) * w; n += w; } gl_FragColor = s / n; }",L({tex:null,way:new St})),X=A("varying vec2 u; uniform sampler2D tex, own, dep; uniform vec2 lens, px; float far(float d) { return lens.x * lens.y / (lens.y - d * (lens.y - lens.x)); } void main() { vec4 c = textureLod(tex, u, 0.); /* what is behind something else, even by a hair (the inside of the player behind its front), must not glow: measured as a real distance, however far away the camera is */ float d = 0.; for (int i = 0; i < 4; i++) d = max(d, textureLod(dep, u + px * vec2(i % 2 * 2 - 1, i / 2 * 2 - 1), 0.).r); float hid = step(far(d) + .004, far(textureLod(own, u, 0.).r)); gl_FragColor = vec4(min(c.rgb, vec3(40.)) * (1. - hid), 1.); }",L({tex:null,own:null,dep:null,lens:new St,px:new St})),et=A("varying vec2 u; uniform sampler2D tex; uniform vec2 px; void main() { vec3 c = textureLod(tex, u, 0.).rgb * 4.; for (int i = 0; i < 4; i++) c += textureLod(tex, u + px * vec2(i % 2 * 2 - 1, i / 2 * 2 - 1), 0.).rgb; gl_FragColor = vec4(c / 8., 1.); }",L({tex:null,px:new St})),V=A("varying vec2 u; uniform sampler2D tex; uniform vec2 px; uniform float f; void main() { vec3 c = vec3(0.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) c += textureLod(tex, u + px * vec2(x, y), 0.).rgb * float((2 - abs(x)) * (2 - abs(y))); gl_FragColor = vec4(c / 16. * f, 1.); }",L({tex:null,px:new St,f:1}),{blending:hl,blendSrc:Ta,blendDst:Ta,blendEquation:ls}),nt=A(`varying vec2 u; uniform sampler2D pic, shade, glow, shine; uniform float shineF, focus, sharp, spread, dots; ${B} uniform float aoF, glowF, contrast, color, vig, wide; uniform vec3 gain; uniform int tone; uniform float exposure;
    ${pc.tonemapping_pars_fragment.replace("uniform float toneMappingExposure;","#define toneMappingExposure exposure")}
    vec3 film(vec3 c) { c = tone == 0 ? ACESFilmicToneMapping(c) : tone == 1 ? AgXToneMapping(c) : tone == 2 ? NeutralToneMapping(c) : clamp(c * exposure, 0., 1.); c = mix(c * 12.92, 1.055 * pow(max(c, vec3(.0031308)), vec3(1. / 2.4)) - .055, step(.0031308, c)); c *= gain; c = (c - .5) * contrast + .5; return clamp(mix(vec3(dot(c, vec3(.2126, .7152, .0722))), c, color), 0., 1.); }
    float off(vec2 q) { return smoothstep(sharp + .35, sharp + 2.2, deep(q)) * focus; }
    void main() { vec4 p = textureLod(pic, u, 0.); if (focus > .01) { float o = off(u); if (o > .02) { vec4 s = p * o; float n = o, r0 = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.28; for (float i = 0.; i < dots; i++) { float k = sqrt((i + .5) / dots), w = r0 + i * 2.3999632; vec2 q = u + vec2(cos(w) / wide, sin(w)) * k * spread * o; float e = off(q); s += textureLod(pic, q, 0.) * e; n += e; } p = mix(p, s / n, min(1., o * 3.)); } }
      float a = clamp(p.a, 0., 1.); vec3 c = a > .001 ? max(p.rgb, 0.) / a : vec3(0.), m = textureLod(shine, u, 0.).rgb * shineF; c += m;
      vec3 g = textureLod(glow, u, 0.).rgb * glowF; c *= mix(1., textureLod(shade, u, 0.).r, aoF); vec3 black = film(vec3(0.)), o = film(c + g) * a, h = max(film(g) - black, 0.) * (1. - a); o += h; a = max(a, min(1., a + max(h.r, max(h.g, h.b)))); vec2 d = (u - .5) * vec2(min(wide, 1.6), 1.) * 1.05; float k = 1. - vig * smoothstep(.32, 1.15, length(d) * 1.25); o *= k; a = 1. - (1. - a) * k;
      o += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5) / 255. * a; gl_FragColor = vec4(clamp(o, 0., 1.), a); }`,L({pic:null,shade:null,glow:null,shine:null,shineF:0,focus:0,sharp:6,spread:.008,dots:16,dep:null,lens:new Xe,aoF:0,glowF:0,contrast:1,color:1,vig:0,wide:1,gain:new H(1,1,1),tone:0,exposure:1})),ut={type:fi,minFilter:Dn,magFilter:Dn,depthBuffer:!1},$=new Wi(new Uint8Array([0,0,0,255]),1,1),mt=new Wi(new Uint8Array([255,255,255,255]),1,1);$.needsUpdate=mt.needsUpdate=!0;let wt,Nt,lt,Ut,ne,Yt=[new H,new H,new H],Kt=()=>{for(let vt of[u,lt,wt,Nt,Ut,ne,...m])vt?.depthTexture?.dispose(),vt?.dispose();u=lt=wt=Nt=Ut=ne=null,m=[]};function re(){Kt(),i.getDrawingBufferSize(c);let vt=Math.max(2,c.x),Ct=Math.max(2,c.y),Gt=As[r.level],he=Math.max(1,vt>>1),z=Math.max(1,Ct>>1),Oe=()=>{let yt=new Ri(1,1,ui);return yt.minFilter=yt.magFilter=ln,yt};u=new An(vt,Ct,{...ut,depthBuffer:!0,samples:Gt.smooth,depthTexture:Oe()}),lt=new An(he,z,{...ut,depthBuffer:!0,depthTexture:Oe()}),wt=new An(he,z,{depthBuffer:!1}),Nt=wt.clone(),Gt.mirror&&(Ut=new An(he,z,ut),ne=Ut.clone());let ie=he,pe=z;for(let yt=0;yt<6&&Math.min(ie,pe)>6;yt++)m.push(new An(ie,pe,ut)),ie=Math.max(1,ie>>1),pe=Math.max(1,pe>>1);n.shadow.mapSize.x!==Gt.map&&(n.shadow.map?.dispose(),n.shadow.map=null,n.shadow.mapSize.set(Gt.map,Gt.map)),y=!1}let it={v:r,MOODS:iu,TONES:Of,LEVELS:As,START:Bf,tops:[0,0],focus:0,sharp:6,alive:()=>r.on&&r.air>0&&!!As[r.level].air,ratio:()=>r.on?As[r.level].ratio:2,time(vt){if(!r.on)return;let Ct=oe.feed(vt);if(Ct!==null){it.set({level:Ct});try{localStorage.setItem("fine",JSON.stringify([Ct,Date.now()]))}catch{}}},resized(){y=!0},change:()=>{},set(vt){let Ct=r.level,Gt=r.on;Object.assign(r,vt),r.level!==Ct||r.on!==Gt?(y=!0,a()&&Kt(),it.change(!0)):it.change(!1)},glows(...vt){for(let Ct of vt)Ct.layers.enable(1),h.push(Ct)},exact(...vt){for(let Ct of vt)Ct.onBeforeCompile=Gt=>{Object.assign(Gt.uniforms,o),Gt.fragmentShader=q_+Gt.fragmentShader.replace("#include <tonemapping_fragment>",`if (fxOn > .5) gl_FragColor.rgb = unfilm(gl_FragColor.rgb);
#include <tonemapping_fragment>`)},Ct.customProgramCacheKey=()=>"exact",Ct.needsUpdate=!0},fake(vt,Ct=.4){d.push([vt,vt.opacity,Ct])},unfake(vt){for(let Ct=d.length;Ct--;)vt.includes(d[Ct][0])&&d.splice(Ct,1)},solid(vt){vt.traverse(Ct=>{if(!Ct.isMesh)return;let Gt=[Ct.material].flat();Ct.castShadow=Gt.some(he=>he.visible&&!he.transparent),Ct.receiveShadow=Gt.some(he=>he.isMeshStandardMaterial)})},compile(vt){!a()&&u&&i.setRenderTarget(u),i.compile(vt,e),i.setRenderTarget(null)},draw(vt,Ct){let Gt=r.on?iu[r.mood]:W_,he=(1.18-.87*vt)*(r.on?r.exposure:1),z=1-Math.exp(-5*Ct),Oe=!1;E.env!==Gt&&(E.env=Gt,t.environment=R(r.on?r.mood:"Room")),w.set(Gt.key[0]),C.key.lerp(w,z),w.set(Gt.rim[0]),C.rim.lerp(w,z),C.k=Ff(C.k,Gt.key[1],z),C.r=Ff(C.r,Gt.rim[1],z),C.at.lerp(p.set(...Gt.at),z),Math.abs(C.k-Gt.key[1])+Math.abs(C.r-Gt.rim[1])+C.at.distanceTo(p)>.004&&(Oe=!0),i.toneMappingExposure=he,t.environmentIntensity=(.62-.16*vt)*Gt.env*(r.on?r.env:1),n.color.copy(C.key).lerp(l,vt*.3),s.color.copy(C.rim).lerp(l,vt*.3),n.intensity=C.k*(r.on?r.key:1),s.intensity=C.r*(r.on?r.rim:1),n.position.copy(C.at);let ie=a(),pe=!ie&&r.shadow;document.documentElement.classList.toggle("lit",r.on&&r.grade),i.shadowMap.enabled!==pe&&(i.shadowMap.enabled=n.castShadow=pe),n.shadow.intensity=r.shadowDark;for(let tt of d)tt[0].opacity=tt[1]*(pe?1-(1-tt[2])*r.shadowDark:1);if(o.fxOn.value=ie?0:1,o.fxExp.value=he,ie)return i.setRenderTarget(null),i.render(t,e),Oe;(y||!u)&&re(),n.shadow.radius=r.shadowSoft*n.shadow.mapSize.x/Ya;let yt=As[r.level],Ie=u.width,ee=u.height,se=e.projectionMatrix.elements,I=[e.near,e.far,se[0],se[5]],M=nt.uniforms;i.setRenderTarget(u),i.setClearColor(0,0),i.clear(),i.render(t,e);let Z=i.autoClear;i.autoClear=!1;let pt=r.ao&&yt.looks&&r.aoPower>0;if(pt){let tt=G.uniforms,Pt=q.uniforms;tt.dep.value=Pt.dep.value=u.depthTexture,tt.lens.value.set(...I),Pt.lens.value.set(...I),tt.px.value.set(2/Ie,2/ee),tt.size.value=r.aoSize,tt.looks.value=yt.looks,N(G,wt),Pt.tex.value=wt.texture,Pt.way.value.set(2/Ie,0),N(q,Nt),Pt.tex.value=Nt.texture,Pt.way.value.set(0,2/ee),N(q,wt)}let at=r.bloom&&yt.bloom&&r.bloomPower>0;if(at){let tt=t.environmentIntensity;t.environmentIntensity=0;let Pt=i.shadowMap.enabled;i.shadowMap.autoUpdate=!1,e.layers.set(1),i.setRenderTarget(lt),i.clear(),i.render(t,e),e.layers.set(0),i.shadowMap.autoUpdate=!0,t.environmentIntensity=tt,X.uniforms.tex.value=lt.texture,X.uniforms.own.value=lt.depthTexture,X.uniforms.dep.value=u.depthTexture,X.uniforms.lens.value.set(e.near,e.far),X.uniforms.px.value.set(.5/Ie,.5/ee),N(X,m[0]);for(let Ot=1;Ot<m.length;Ot++)et.uniforms.tex.value=m[Ot-1].texture,et.uniforms.px.value.set(1/m[Ot-1].width,1/m[Ot-1].height),N(et,m[Ot]);for(let Ot=m.length-1;Ot>0;Ot--)V.uniforms.tex.value=m[Ot].texture,V.uniforms.px.value.set(1/m[Ot].width,1/m[Ot].height),V.uniforms.f.value=.35+r.bloomSize*.75,N(V,m[Ot-1])}let It=r.mirror>0&&yt.mirror;if(It){let tt=O.uniforms;e.matrixWorld.extractBasis(...Yt),tt.pic.value=u.texture,tt.dep.value=u.depthTexture,tt.lens.value.set(...I),tt.up.value.set(Yt[0].y,Yt[1].y,-Yt[2].y),tt.tops.value.set(e.position.y,it.tops[0],it.tops[1]),tt.looks.value=yt.mirror,N(O,Ut),J.uniforms.tex.value=Ut.texture,J.uniforms.way.value.set(1.6/Ie,0),N(J,ne),J.uniforms.tex.value=ne.texture,J.uniforms.way.value.set(0,3.2/ee),N(J,Ut)}M.shine.value=It?Ut.texture:$,M.shineF.value=It?r.mirror:0,M.focus.value=yt.blur?r.blur*it.focus:0,M.dots.value=yt.blur||1,M.sharp.value=it.sharp,M.dep.value=u.depthTexture,M.lens.value.set(...I);let Lt=r.grade;M.pic.value=u.texture,M.shade.value=pt?wt.texture:mt,M.aoF.value=pt?r.aoPower:0,M.glow.value=at?m[0].texture:$,M.glowF.value=at?r.bloomPower*.3:0,M.contrast.value=Lt?r.contrast:1,M.color.value=Lt?r.color:1,M.vig.value=Lt?r.vignette:0,M.wide.value=Ie/ee;let rt=it.gain();return M.gain.value.set(...rt),M.tone.value=Of.indexOf(r.tone),M.exposure.value=he,N(nt,null),i.autoClear=Z,Oe},gain(){return r.on&&r.grade?[1+r.warm*.16+r.tint*.05,1+r.warm*.02-r.tint*.1,1-r.warm*.2+r.tint*.05]:[1,1,1]}},Mt=i.getContext(),dt=Mt.getExtension("WEBGL_debug_renderer_info"),Rt=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float"),bt=Rt?Uf({touch:matchMedia("(pointer: coarse)").matches,cores:navigator.hardwareConcurrency,memory:navigator.deviceMemory,renderer:String(Mt.getParameter(dt?dt.UNMASKED_RENDERER_WEBGL:Mt.RENDERER))}):4;if(Rt)try{let[vt,Ct]=JSON.parse(localStorage.getItem("fine"));As[vt]&&(bt=Date.now()-Ct<6048e5?vt:Math.max(0,vt-1))}catch{}r.level=bt;let oe=Nf(bt,As.length);return it}function kf(i){let t={value:0},e={value:0},n={value:0},s=new en;s.visible=!1,i.add(s);let r="varying vec2 u; void main() { u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",a=`varying vec2 u; uniform float time, power, dim, seed; float h(float x) { return fract(sin(x * 91.7) * 4375.85); } float n(float x) { float i = floor(x), f = fract(x); f *= f * (3. - 2. * f); return mix(h(i), h(i + 1.), f); }
    void main() { float x = (u.x - .5) * 2. / mix(.55, 1., 1. - u.y), side = smoothstep(1., .25, abs(x)), rays = .55 + .45 * n(x * 5. + seed + time * .05) + .25 * n(x * 13. - time * .03 + seed); float a = side * rays * smoothstep(0., .45, u.y) * smoothstep(1.02, .6, u.y) * .17 * power; gl_FragColor = vec4(mix(vec3(1.5, 1.22, .86), vec3(1.2, .72, .36), dim), a * mix(1., .55, dim)); }`;for(let[f,m,y,g,x,b,R]of[[-1.55,.75,-1.35,1.9,4.4,-.62,1]]){let E=new Ht(new cn(g,x),new Fn({vertexShader:r,fragmentShader:a,transparent:!0,depthWrite:!1,uniforms:{time:t,power:e,dim:n,seed:{value:R}}}));E.position.set(f,m,y),E.rotation.z=-b,E.raycast=()=>{},s.add(E)}let o=150,l=new Float32Array(o*3),c=new Float32Array(o*3);for(let f=0;f<o;f++)l.set([Math.random()*5.6-3.1,Math.random()*2.9-1,Math.random()*3-1.4],f*3),c.set([Math.random(),Math.random(),Math.random()],f*3);let h=new rn;h.setAttribute("position",new Tn(l,3)),h.setAttribute("dice",new Tn(c,3));let d={value:700},u=new oa(h,new Fn({transparent:!0,depthWrite:!1,uniforms:{time:t,power:e,dim:n,px:d},vertexShader:`attribute vec3 dice; uniform float time, px, power; varying float a; void main() { vec3 q = position; float t = time * (.35 + dice.x * .5); q.x = mod(q.x + 3.1 + t * .035 + sin(t * .7 + dice.y * 40.) * .09, 5.6) - 3.1; q.y = mod(q.y + 1. - t * .022 + sin(t * .5 + dice.z * 40.) * .07, 2.9) - 1.; q.z += sin(t * .4 + dice.x * 40.) * .12;
    float in1 = 1. - smoothstep(.3, 1.35, abs((q.x + 1.2) * .81 + (q.y - .85) * .58)); a = (.16 + .84 * in1) * (.35 + .65 * dice.z) * (.65 + .35 * sin(t * 2.3 + dice.y * 60.)) * power * smoothstep(-1., -.8, q.y) * smoothstep(1.9, 1.6, q.y); vec4 v = modelViewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * v; gl_PointSize = clamp((.006 + .011 * dice.x * dice.x) * px / -v.z, 1.2, 9.); }`,fragmentShader:"uniform float dim; varying float a; void main() { float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(mix(vec3(2.2, 1.9, 1.5), vec3(2., 1.3, .7), dim), a * smoothstep(1., .1, d)); }"}));return u.frustumCulled=!1,u.raycast=()=>{},s.add(u),{set(f,m,y,g){s.visible=f>0,s.visible&&(e.value=f,t.value+=m,n.value=y,d.value=g/2/Math.tan(14*Math.PI/180))}}}var Hf=(i=420,t=17)=>({x:0,v:0,hit(e){this.v+=e},step(e,n=0){for(let s=Math.min(.05,e);s>0;s-=.008333333333333333){let r=Math.min(s,.008333333333333333);this.v+=(-i*(this.x-n)-t*this.v)*r,this.x+=this.v*r}return Math.abs(this.x-n)<2e-4&&Math.abs(this.v)<.004?(this.x=n,this.v=0,!1):!0}});var Ye=1.3,_n=1.83,qe=.16,vn=.585,vi=-_n/2,Kn=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,Ke=(i,t,e)=>Math.max(t,Math.min(e,i)),xn=(i,t,e)=>Kn(Ke((i-t)/(e-t),0,1)),mc={condensed:"700 {}px Condensed",stencil:"800 {}px Stencil","":"400 {}px Pixel"},Gf=4.4,Fr=(i,t)=>new Promise(e=>{if(!i)return e(null);let n=new Image;t===!0&&(n.fetchPriority="high"),n.onload=()=>e(n),n.onerror=()=>e(null),n.src="art/"+i}),In=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new ss(n);return s.colorSpace=Mn,s.anisotropy=8,s};function Or(i,t,e,n,s,r,a=.3){if(!t)return;let o=Math.max(s/t.width,r/t.height),l=s/o,c=r/o;i.drawImage(t,(t.width-l)/2,(t.height-c)*a,l,c,e,n,s,r)}function gc(i,t,e,n,s,r,a="#fff",o="left"){if(e){let h=r*e.height/e.width;return i.save(),i.shadowColor="#000a",i.shadowBlur=r*.03,i.drawImage(e,o==="center"?n-r/2:n,s-h,r,h),i.restore(),h}let l=t.type==="stencil"?t.name.toUpperCase():t.name;i.font=mc[t.type].replace("{}",100);let c=100*r/i.measureText(l).width;return i.font=mc[t.type].replace("{}",c),i.textAlign=o,i.textBaseline="alphabetic",i.fillStyle="#000",i.fillText(l,n+c*.035,s+c*.035),i.fillStyle=a,i.fillText(l,n,s),c*.75}function su(i,t,e,n,s,r){let a="";for(let o of t.split(" "))a&&i.measureText(a+" "+o).width>s?(i.fillText(a,e,n),n+=r,a=o):a=a?a+" "+o:o;return i.fillText(a,e,n),n+r}var Y_=i=>i.kind==="tool"?"Tool":"Game",xc=(i,t,e,n,s,r="left")=>{if(!t)return;let a=s*t.width/t.height;i.save(),i.shadowColor="#0008",i.shadowBlur=s*.12,i.drawImage(t,r==="center"?e-a/2:e,n-s/2,a,s),i.restore()};var Yf=(i,t,e)=>{let n=i.createLinearGradient(0,t,0,e);for(let[s,r]of[[0,"#06b87a"],[.16,"#ffb300"],[.32,"#f4511e"],[.5,"#d6068e"],[.72,"#5b06e0"],[1,"#3202f5"]])n.addColorStop(s,r);return n},Z_=(i,t)=>{let e=i.createLinearGradient(0,0,t,0);for(let[n,s]of[[0,"#06b87a"],[.2,"#ffb300"],[.42,"#f4511e"],[.68,"#d6068e"],[1,"#5b06e0"]])e.addColorStop(n,s);return e},Zf=(i,t,e,n,s,r=26)=>{i.fillStyle=s;let a=Math.abs(n-e)/(r/2),o=Math.sign(n-e);for(let l=0;l<=a;l++)for(let c=l%2?r/2:0;c<=t+r;c+=r){let h=r*.72*(1-l/a)**.8;h>.6&&(i.beginPath(),i.arc(c,e+o*l*r/2,h,0,7),i.fill())}},Jf=(i,t,e,n,s)=>{i.save(),i.translate(t,e),i.rotate(.16),i.shadowColor="#0009",i.shadowBlur=18,i.shadowOffsetY=6,i.fillStyle="#ffc21f",i.beginPath();for(let r=0;r<48;r++){let a=r/48*Math.PI*2,o=r%2?n:n*.9;i.lineTo(Math.cos(a)*o,Math.sin(a)*o)}i.closePath(),i.fill(),i.shadowColor="#0000",i.strokeStyle="#5b06e0",i.lineWidth=5,i.beginPath(),i.arc(0,0,n*.78,0,7),i.stroke(),i.fillStyle="#3b0a9a",i.font=`400 ${n*.56}px Pixel`,i.textAlign="center",i.textBaseline="middle",i.fillText(Y_(s),0,4),i.restore()},au=null,J_=(i,t,e,n)=>In(1024,1441,(s,r,a)=>{Or(s,t,0,112,r,a-112,.1);{let l=s.createLinearGradient(0,a*.62,0,a);l.addColorStop(0,"#0000"),l.addColorStop(1,"#000c"),s.fillStyle=l,s.fillRect(0,a*.6,r,a*.4)}let o=Yf(s,0,330);s.fillStyle=o,s.fillRect(0,0,r,176),Zf(s,r,176,318,o,22),au&&(s.save(),s.globalAlpha=.16,s.scale(.6,.6),s.fillStyle=s.createPattern(au,"repeat"),s.fillRect(0,0,r/.6,176/.6),s.restore()),n&&xc(s,n,r/2-70,92,Math.min(150,770*n.height/n.width),"center"),Jf(s,r-104,122,84,i),gc(s,i,e,60,a-74,r-120)}),$_=new Path2D("M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"),K_=(i,t,e,n,s,r,a,o,l=66)=>{let c=t.back||{title:"",text:t.about,points:[]},h=s-n;i.textAlign="left",i.textBaseline="alphabetic",i.fillStyle="#fff";let d=l;do i.font=`700 ${d}px Condensed`;while(i.measureText(c.title).width>h&&--d>46);c.title&&(r=su(i,c.title,n,r,h,d+4)-8),i.font="500 40px Condensed",r=su(i,c.text,n,r,h,47);let u=(h-24)/2,f=u*.54;return e[1]&&(a(e[1],n,r-14,u,f,0),e[2]&&a(e[2],n+u+24,r-14,u,f,1),r+=f+36,t.early&&(i.font="500 30px Condensed",i.fillStyle="#fffc",i.fillText(t.early,n,r-14),i.fillStyle="#fff",i.font="500 40px Condensed",r+=34)),i.font="500 40px Condensed",c.points.forEach((m,y)=>{i.fillStyle=o(y),i.fillRect(n,r-24,16,16),i.fillStyle="#fff",r=su(i,m,n+36,r,h-60,47)}),r},Q_=(i,t,e,n,s,r,a,o)=>{let l=t-o-(r-20),c=a?a.height/a.width:.24;gc(i,e,a,n,t-o,Math.min(400,l/c)),i.fillStyle="#fff",i.textAlign="right",e.github&&(i.font="700 38px Condensed",i.fillText("On GitHub",s,t-250),i.save(),i.translate(s-i.measureText("On GitHub").width-50,t-283),i.scale(1.6,1.6),i.fill($_),i.restore()),e.made&&(i.font="700 38px Condensed",i.fillText("First made",s,t-178),i.font="500 38px Condensed",i.fillText(e.made,s,t-134))},$f=(i,t,e,n,s,r,a)=>{t&&xc(i,t,e,n,Math.min(s,r*t.height/t.width),a)},Kf=["#06b87a","#ffb300","#f4511e","#d6068e","#5b06e0"],j_=(i,t,e,n,s,r)=>{let a=document.createElement("canvas");a.width=t,a.height=r;let o=a.getContext("2d");Or(o,n,0,s,t,r-s,.35),o.globalCompositeOperation="destination-out";let l=o.createLinearGradient(0,s+(r-s)*.42,0,r);l.addColorStop(0,"#0000"),l.addColorStop(.55,"#000c"),l.addColorStop(1,"#000"),o.fillStyle=l,o.fillRect(0,0,t,r),i.drawImage(a,0,0)},tv=(i,t,e,n)=>{let s=Yf(i,0,236);i.fillStyle=s,i.fillRect(0,0,t,134),Zf(i,t,134,226,s,19),$f(i,e,50,74,116,620),Jf(i,t-98,104,74,n)},ev=i=>(t,e,n,s,r,a)=>{Or(i,t,e,n,s,r,.5),i.strokeStyle=a?"#d6068e":"#7a1cff",i.lineWidth=7,i.strokeRect(e,n,s,r)},nv=(i,t,e,n)=>In(1024,1441,(s,r,a)=>{s.fillStyle=i.color,s.fillRect(0,0,r,a),s.fillStyle="#000b",s.fillRect(0,0,r,a),j_(s,r,i,t[0],100,640),tv(s,r,n,i);let o=K_(s,i,t,56,r-56,530,ev(s),l=>Kf[l%4],74);Q_(s,a,i,56,r-56,o,e,62),$f(s,n,r-56-330,a-74,80,330),s.fillStyle=Z_(s,r),s.fillRect(0,a-28,r,28)}),iv=(i,t,e)=>In(1441,126,(n,s,r)=>{n.fillStyle=i.color,n.fillRect(0,0,s,r),n.fillStyle="#0002",n.fillRect(0,0,s,r);let a=s-48-236;if(t){let o=Math.min(108,a*t.height/t.width);n.save(),n.shadowColor="#000a",n.shadowBlur=7,n.shadowOffsetX=n.shadowOffsetY=2,n.drawImage(t,48,(r-o)/2,o*t.width/t.height,o),n.restore()}else{let o=i.type==="stencil"?i.name.toUpperCase():i.name,l=1.3;n.textAlign="left",n.textBaseline="alphabetic",n.font=mc[i.type].replace("{}",100);let c=n.measureText("T").actualBoundingBoxAscent,h=Math.min(9e3/c,100*a/l/n.measureText(o).width);n.font=mc[i.type].replace("{}",h),n.translate(48,r/2+c*h/200),n.scale(l,1),n.fillStyle="#fff",n.fillText(o,0,0),n.setTransform(1,0,0,1,0,0)}if(n.fillStyle="#0b0614",n.fillRect(s-176,0,176,r),Kf.forEach((o,l)=>{n.fillStyle=o,n.fillRect(s-206+l*6,0,6.5,r)}),e){n.save(),n.translate(s-86,r/2),n.rotate(-Math.PI/2);let o=Math.min(92,112*e.height/e.width);xc(n,e,0,3,o,"center"),n.restore()}}),ru=(i,t,e,n)=>In(1024,1024,(s,r)=>{let a=r/2;s.beginPath(),s.arc(a,a,a,0,7),s.clip(),s.fillStyle=i.color,s.fillRect(0,0,r,r),Or(s,t,0,0,r,r,.3);let o=s.createLinearGradient(0,r*.55,0,r);o.addColorStop(0,"#0000"),o.addColorStop(1,"#000d"),s.fillStyle=o,s.fillRect(0,0,r,r);{let l=e?e.height/e.width:.2;gc(s,i,e,a,r*.87,Math.min(r*.56,r*.15/l),"#fff","center")}if(xc(s,n,a,r*.925,52,"center"),i.sub){s.save(),s.shadowColor="#000",s.shadowBlur=22,s.fillStyle="#fff",s.font="700 88px Condensed",s.textAlign="center";for(let l=0;l<3;l++)s.fillText(i.sub,a,r*.155);s.restore()}for(let[l,c]of[[.205,"#fff3"],[.19,"#d9dbe2"],[.135,"#b9bcc6"],[.125,"#e6e8ee"]])s.beginPath(),s.arc(a,a,r*l,0,7),s.fillStyle=c,s.fill();s.strokeStyle="#ffffffb0",s.lineWidth=8,s.beginPath(),s.arc(a,a,a-5,0,7),s.stroke()}),sv=i=>{let t=bf(0,"L");t.addData("https://github.com/"+i),t.make();let e=t.getModuleCount(),n=10,s=document.createElement("canvas"),r=s.getContext("2d");s.width=s.height=(e+6)*n,r.fillStyle="#fff",r.fillRect(0,0,s.width,s.width),r.fillStyle="#111";for(let a=0;a<e;a++)for(let o=0;o<e;o++)t.isDark(a,o)&&r.fillRect((o+3)*n,(a+3)*n,n,n);return s.toDataURL()},Vf=(i,t,e)=>In(740,1040,(n,s,r)=>{Or(n,t,0,0,s,r,.3),n.globalCompositeOperation="saturation",n.fillStyle="#888",n.fillRect(0,0,s,r),n.globalCompositeOperation="multiply",n.fillStyle=i.color,n.fillRect(0,0,s,r),n.globalCompositeOperation="screen",n.globalAlpha=.55,n.fillRect(0,0,s,r),n.globalAlpha=1,n.globalCompositeOperation="source-over",gc(n,i,e,60,r*.5,s-120),n.fillStyle="#fff",n.font="700 56px Condensed",n.textAlign="center",n.fillText("Manual",s/2,r-66),i.sub&&(n.font="700 84px Condensed",n.fillText(i.sub,s/2,r*.5+120))}),Qf=i=>{let t=new Wi(new Uint8Array([i,i,i,255]),1,1);return t.needsUpdate=!0,t},jf=Qf(0),Wf=Qf(255),rv=i=>new Fn({uniforms:{art:{value:null},has:{value:0},wiped:{value:jf},dye:{value:new te(i).lerp(new te("#2a1c6e"),.62)}},vertexShader:"varying vec3 vL, vW, vN, vT; void main() { vL = position; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * vec3(0., 0., 1.)); vT = normalize(mat3(modelMatrix) * vec3(position.xy / max(length(position.xy), .001), 0.)); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform sampler2D art, wiped; uniform float has; uniform vec3 dye; varying vec3 vL, vW, vN, vT;
    vec3 bow(float x) { return clamp(1. - pow(abs(4. * (x - vec3(.76, .5, .25))), vec3(2.)), 0., 1.); }
    void main() {
      float r = length(vL.xy) / ${vn}; vec3 V = normalize(cameraPosition - vW), N = normalize(vN), D = normalize(vT), T = cross(N, D); if (dot(N, V) < 0.) N = -N; float sky = pow(1. - max(dot(N, V), 0.), 3.);
      float etch = 0., seen = 0.; if (has > .5) { seen = texture2D(wiped, vL.xy / ${2*vn} + .5).r; etch = texture2D(art, vL.xy / ${2*vn} + .5).r * seen; } float data = smoothstep(.404, .41, r) * (1. - smoothstep(.978, .984, r));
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
#include`)}),Xf=(()=>{let i;return()=>{if(i)return i;let t=.035,e=-Ye/2,n=-_n/2,s=new Xi;return s.moveTo(e,n),s.lineTo(e+Ye-t,n),s.quadraticCurveTo(e+Ye,n,e+Ye,n+t),s.lineTo(e+Ye,n+_n-t),s.quadraticCurveTo(e+Ye,n+_n,e+Ye-t,n+_n),s.lineTo(e,n+_n),s.closePath(),i=new rs(s,{depth:.014,bevelEnabled:!0,bevelSize:.004,bevelThickness:.003,bevelSegments:2,curveSegments:6})}})(),je=(i,t,e,n,s,r,a)=>{let o=new Ht(new Xn(i,t,e),n);return o.position.set(s,r,a),o},Xs,av=()=>(Xs||(Xs=In(256,256,(i,t)=>{let e=i.createImageData(t,t);for(let n=0;n<e.data.length;n+=4)e.data[n]=e.data[n+1]=e.data[n+2]=110+Math.random()*90,e.data[n+3]=255;i.putImageData(e,0,0),i.globalAlpha=.5,i.filter="blur(1px)",i.drawImage(i.canvas,0,0)}),Xs.wrapS=Xs.wrapT=Bi,Xs.repeat.set(3,3),Xs.colorSpace=qn),new ti({color:"#0d0c10",roughness:.58,envMapIntensity:.45,bumpMap:Xs,bumpScale:.35,clearcoat:.12,clearcoatRoughness:.5,side:bn})),_c=i=>{let t;return()=>t||=i()},tp=(i,t,e)=>{let n=[],s=[];for(let l=0;l<=i;l++)for(let c=0;c<=t;c++)n.push(...e(l/i,c/t));for(let l=0;l<i;l++)for(let c=0;c<t;c++){let h=l*(t+1)+c,d=h+t+1;s.push(h,d,h+1,d,d+1,h+1)}let r=new rn,a=n.length/3,o=new Float32Array(a*2);for(let l=0;l<a;l++)o[l*2]=n[l*3],o[l*2+1]=n[l*3+1];return r.setAttribute("position",new Ce(n,3)),r.setAttribute("uv",new Tn(o,2)),r.setIndex(s),r.computeVertexNormals(),r},ov=_c(()=>{let i=new Xi,t=Ye/2-.02,e=_n/2-.02;i.moveTo(-t,-e),i.lineTo(t,-e),i.lineTo(t,e),i.lineTo(-t,e),i.closePath();let n=new gs;return n.absarc(.01,0,vn+.022,0,Math.PI*2,!0),i.holes.push(n),new rs(i,{depth:.02,bevelEnabled:!0,bevelSize:.006,bevelThickness:.005,bevelSegments:2,curveSegments:64})}),lv=_c(()=>tp(28,12,(i,t)=>{let e=Math.sin(Math.PI*i)**.55,n=vn+.012+t*(.03+.1*e),s=(i-.5)*.8;return[Math.cos(s)*n,Math.sin(s)*n,.018+.052*e*Math.sin(Math.PI*Math.min(1,t*1.02))**.75]})),qf=_c(()=>tp(20,10,(i,t)=>{let e=.062*(i>.72?Math.sqrt(Math.max(0,1-((i-.72)/.28)**2)):1),n=t*2-1;return[-i*.235,n*e,-.012-.058*Math.sin(Math.PI*Math.min(1,i*1.25))**.6*(i<.8,1)-(i>.4?.024:.024*i/.4)-.006*(1-n*n)]})),cv=.36,hv=.042,uv=_c(()=>{let i=new Xi,t=Ye/2,e=_n/2,n=.013,s=.026,r=(a,o)=>{let l=cv-a,c=t-a,h=o?1:-1,d=hv;return[["m",c,-h*e],["l",c,-h*(l+s)],["q",c,-h*l,c-s*.8,-h*l],["q",c-d,-h*l,c-d,-h*(l-s)],["l",c-d,h*(l-s)],["q",c-d,h*l,c-s*.8,h*l],["q",c,h*l,c,h*(l+s)],["l",c,h*e]]};for(let[a,o]of[r(0,!0),r(n,!1)].entries())for(let[l,...c]of o)l==="q"?i.quadraticCurveTo(...c):a===0&&l==="m"?i.moveTo(...c):i.lineTo(...c);return i.closePath(),new rs(i,{depth:qe/2,bevelEnabled:!1,curveSegments:8})});function dv(i,t){let e=av(),n=V=>Rf(new ti({map:V,roughness:.5,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:.75})),s=new en,r=new en,a=new en,o=new en,l=(V,nt)=>(V.userData={act:nt,i:t},V),c=new en,h=new en,d=(V,nt)=>V.add(je(Ye,.02,qe/2,e,0,_n/2-.01,nt),je(Ye,.02,qe/2,e,0,-_n/2+.01,nt),(()=>{let ut=new Ht(uv(),e);return ut.position.z=nt-qe/4,ut})()),u=new Ht(Xf(),e);u.position.z=-qe/2,r.add(u),d(r,-qe/4+.002);let f=-qe/2+.03;c.add(je(Ye-.04,_n-.04,.012,e,0,0,f-.006));let m=new Ht(ov(),e);m.position.z=f,c.add(m);for(let V of[.36,-.36])c.add(je(.022,.2,.03,e,Ye/2-.03,V,-.006),je(.03,.1,.022,e,Ye/2-.034,V*1.9,-.012));for(let V of[.8,2.34,3.94,5.48]){let nt=new Ht(lv(),e);nt.rotation.z=V,nt.position.set(.01,0,f),c.add(nt)}for(let[V,nt]of[[vn+.026,.012],[.19,.004],[.115,.006]]){let ut=new Ht(new Bs(V,nt,8,80),e);ut.position.set(.01,0,f+(V>.5?.02:.001)),c.add(ut)}let y=new en,g=new Ht(new _i(.05,.062,.034,28),e);g.rotation.x=Math.PI/2,g.position.z=.017,y.add(g);for(let V=0;V<9;V++){let nt=V/9*Math.PI*2,ut=je(.026,.021,.03,e,Math.cos(nt)*.05,Math.sin(nt)*.05,.045);ut.rotation.z=nt,y.add(ut)}let x=new Ht(new as(.022,16,10),e);x.position.z=.034,y.add(x),y.position.set(.01,0,f),c.add(y),r.add(c);let b=l(new Ht(new cn(Ye-.02,_n-.03),n(null)),"back");b.rotation.y=Math.PI,b.position.z=-qe/2-.006,r.add(b);let R=new Sn;R.position.set(.01,0,-qe/2+.062),r.add(R),a.position.set(-Ye/2,0,-qe/2);let E=je(.018,_n,qe,e,.009,0,qe/2),C=l(new Ht(new cn(_n-.03,qe-.012),n(null)),"front");C.rotation.set(0,-Math.PI/2,0),C.rotateZ(-Math.PI/2),C.position.set(-.002,0,qe/2),a.add(E,C);for(let V of[.24,.5,.76])a.add(je(.01,_n-.06,.012,e,.022,0,qe*V));for(let V of[.62,-.62])a.add(je(.018,.11,qe*.7,e,.024,V,qe/2));a.add(je(.014,.3,.02,e,.028,0,qe*.5)),o.position.set(0,0,qe);let w=new en;w.position.set(Ye/2,0,0),o.add(w);let p=new Ht(Xf(),e);p.position.z=-.014,w.add(p),d(w,-qe/4);let v=l(new Ht(new cn(Ye-.02,_n-.03),n(null)),"front");v.position.z=.005,w.add(v);let T=l(new Ht(new Xn(1.1,1.56,.016),[0,1,2,3].map(()=>new nn({color:"#f2efe6"})).concat(new nn({color:"#f2efe6"}),new ti({roughness:.45,clearcoat:.4}))),"manual"),S=new Sn;S.position.set(.02,0,-.03),w.add(S);for(let V of[.62,-.62]){let nt=new Ht(qf(),e);nt.position.set(Ye/2-.02,V,0),h.add(nt)}h.add(je(.03,.1,.06,e,Ye/2-.035,0,-.03),je(.08,.05,.012,e,Ye/2-.06,0,-.055),je(.02,_n-.5,.03,e,Ye/2-.028,0,-.02)),w.add(h),a.add(o),s.add(r,a);let A=null;if(i.second){c.clear(),c.add(je(Ye-.04,_n-.04,.012,e,0,0,f-.006));let V=new en,nt=vn+.035,ut=.62,$=new Xi;$.moveTo(0,-.78),$.lineTo(.07,-.78),$.bezierCurveTo(.2,-.78,.22,-.6,ut-.2,-Math.sqrt(nt*nt-.04)),$.absarc(ut,0,nt,Math.atan2(-Math.sqrt(nt*nt-.04),-.2)+Math.PI*2,Math.PI*2+Math.atan2(Math.sqrt(nt*nt-.04),-.2),!1),$.bezierCurveTo(.22,.6,.2,.78,.07,.78),$.lineTo(0,.78),$.closePath();let mt=l(new Ht(new rs($,{depth:.016,bevelEnabled:!0,bevelSize:.006,bevelThickness:.005,bevelSegments:2,curveSegments:48}),e),"disc");mt.position.z=-.008;let wt=new Os(.075,vn,96,1),Nt=l(new Ht(wt,new ti({roughness:.55,clearcoat:.35,clearcoatRoughness:.12,envMapIntensity:.55})),"disc"),lt=new Ht(new Bs(vn+.012,.009,8,90),e),Ut=new Ht(new _i(.055,.066,.034,28),e),ne=l(new Ht(wt,Nt.material.clone()),"disc"),Yt=()=>{let dt=new en,Rt=lt.clone(),bt=Ut.clone();Rt.position.set(ut,0,.018),bt.rotation.x=Math.PI/2,bt.position.set(ut,0,.03),dt.add(Rt,bt);for(let[oe,vt]of[[.19,.004],[.115,.006]]){let Ct=new Ht(new Bs(oe,vt,8,60),e);Ct.position.set(ut,0,.014),dt.add(Ct)}for(let oe=0;oe<9;oe++){let vt=oe/9*Math.PI*2,Ct=je(.022,.018,.022,e,ut+Math.cos(vt)*.044,Math.sin(vt)*.044,.05);Ct.rotation.z=vt,dt.add(Ct)}return dt};Nt.position.set(ut,0,.026),ne.rotation.y=Math.PI,ne.position.set(ut,0,-.026);let Kt=Yt();Kt.rotation.y=Math.PI,Kt.position.x=ut*2,V.add(Yt(),Kt);for(let dt of[.6,-.6]){let Rt=new Ht(new _i(.02,.02,.2,14),e);Rt.position.set(0,dt,0),V.add(Rt)}let re=l(new Ht(new Xn(1.1,1.56,.016),[0,1,2,3,4].map(()=>new nn({color:"#f2efe6"})).concat(new ti({roughness:.45,clearcoat:.4}))),"manual"),it=new Sn;it.position.set(-.02,0,-qe/2+.042),it.rotation.y=Math.PI,re.position.copy(it.position),re.rotation.copy(it.rotation);let Mt=new en;for(let dt of[.62,-.62]){let Rt=new Ht(qf(),e);Rt.rotation.y=Math.PI,Rt.scale.x=-1,Rt.position.set(Ye/2-.02,dt,-qe/2+.03),Mt.add(Rt)}c.add(re,it,Mt),V.add(mt,Nt,ne),a.add(V);for(let dt of[mt,Nt,ne])dt.userData={...dt.userData,leaf:!0};A={g:V,plate:mt,face:Nt,face2:ne,book:re,bs:it,f:0,hand:null,tex:[]}}let N=new en,L=new Os(.075,vn,96,1),B=l(new Ht(L,new ti({roughness:.55,clearcoat:.35,clearcoatRoughness:.12,envMapIntensity:.55})),"disc"),G=l(new Ht(L,rv(i.color)),"disc");B.position.z=.005,G.position.z=-.005,G.rotation.y=Math.PI;let q=new Ht(new _i(vn,vn,.01,96,1,!0),new nn({color:"#e8eaf2",metalness:.4,roughness:.2}));q.rotation.x=Math.PI/2,N.add(B,G,q);let O=l(new Ht(new vr(.23,24),new mn({visible:!1,side:bn})),"hub"),J=O.clone();O.position.z=.009,J.position.z=-.009,N.add(O,J);let X={leaf:A,side:0,game:i,root:s,tray:r,sp:a,lid:o,disc:N,at:R,man:T,ma:S,inside:[c,h],read:0,lift:0,mx:0,ix:t,empty:!1,away:0,job:!1,open:0,turn:0,hold:0,peek:0,spin:0,in:0,grab:0,clean:!1,ink:G.material.uniforms.wiped,hx:new H,hr:new Nn,hits:[v,b,C,T,B,G,O,J,...A?[A.plate,A.face,A.face2,A.book]:[]]};for(let V of[v,b,C])V.material.color.set(i.color);let et=(V,nt)=>{V.map?.dispose?.(),V.map=nt,V.color?.set("#fff"),V.needsUpdate=!0,dc.f?.()};return X.show=async()=>{let V=i,[nt,ut,$,mt,wt,Nt,lt]=await Promise.all([V.art,V.logo,"../damask.png","../logo-wide.svg",V.sticker,V.line,"../logo-mark.svg"].map(ne=>Fr(ne,!0)));au??=$;let Ut=J_(V,nt,ut,mt);if(wt){let ne=Ut.image.getContext("2d"),Yt=400,Kt=Yt*wt.height/wt.width;ne.save();let re=V.stuck==="left";ne.translate(re?232:742,396),ne.rotate(re?-.17:.17),ne.drawImage(wt,-Yt/2,-Kt/2,Yt,Kt),ne.restore()}et(v.material,Ut),et(C.material,iv(V,Nt,lt))},X.paint=async()=>{let V=i,[nt,ut,$,mt,wt,...Nt]=await Promise.all([V.art,V.logo,"../logo-wide.svg",V.disc||V.art,V.tattoo,...V.back?.pics||[V.art]].map(lt=>Fr(lt)));if(et(b.material,nv(V,Nt,ut,$)),A){let lt={...V,sub:V.second.name,color:V.second.color||V.color};et(A.face.material,ru(V,mt,ut,$)),et(A.face2.material,ru(lt,await Fr(V.second.disc),ut,$)),et(A.book.material[5],Vf(lt,await Fr(V.second.art)||nt,ut))}else et(B.material,ru(V,mt,ut,$));if(wt){let lt=G.material.uniforms;lt.art.value=In(1024,1024,Ut=>Or(Ut,wt,0,0,1024,1024,.5)),lt.art.value.colorSpace=qn,lt.has.value=1}et(T.material[5],Vf(V.booklet?.color?{...V,color:V.booklet.color}:V,V.booklet?.art&&await Fr(V.booklet.art)||nt,ut)),A&&(A.tex=[T.material[5].map,A.book.material[5].map])},X}function fv(i,t){let e=new tc({canvas:i,alpha:!0,antialias:!0});e.toneMapping=Aa,e.toneMappingExposure=1.18;let n=new Hi,s=new Wn(28,1,.05,40),r=new br("#fff",1.7);r.position.set(-2,3,5);let a=new br("#ff7ac0",1.1);a.position.set(4,1,-2),n.add(r,a);let o=zf(e,n,s,r,a),l=new nn({color:"#e08c04",roughness:.8}),c=je(40,6,3.62,l,0,vi-3,-1.39),h=vi-.3,d=je(40,6,1.83,new nn({color:"#cf7d02",roughness:.8}),0,h-3,1.335),u=[je(40,.02,.02,new mn({color:"#ffe9b0"}),0,h-.005,2.25),je(40,.02,.02,new mn({color:"#fff"}),0,vi-.005,.42)];n.add(c,d,...u);for(let D of[c,d]){let F=D.geometry.attributes.position,K=D.geometry.attributes.uv;for(let W=0;W<F.count;W++)K.setXY(W,(F.getX(W)+20.4)/Gf,(F.getY(W)+D.position.y-F.getZ(W)-D.position.z)/(Gf/2))}Fr("../wood.webp").then(D=>{if(!D)return;let F=new Un(D);F.wrapS=F.wrapT=Bi,F.anisotropy=8,F.colorSpace=Mn,F.needsUpdate=!0;for(let K of[c.material,d.material])K.map=F,K.roughness=.7,K.needsUpdate=!0;c.material.color.set("#fff"),d.material.color.set("#e6e6e6"),u[0].material.color.set("#b98254"),u[1].material.color.set("#c89465"),Tf(D,c.material,d.material),ft()});let f=In(128,128,D=>{let F=D.createRadialGradient(64,64,4,64,64,62);F.addColorStop(0,"#000b"),F.addColorStop(1,"#0000"),D.fillStyle=F,D.fillRect(0,0,128,128)}),m=-2.62,y=-.2,g=.68,x=(qe+.013)*g,b=new en,R=new nn({color:"#b86a05",roughness:.72}),E=new nn({color:"#8f5003",roughness:.8}),C=je(1,.075,.7,R,0,y-.0375,m),w=je(1,.014,.014,new mn({color:"#ffe9b0"}),0,y-.006,m+.35),p=R.clone(),v=[0,1,2].map(()=>je(.1,4,.7,p,0,vi+2,m)),T=je(1,.16,.04,E,0,vi+.08,m+.3),S=je(1,.1,.03,E,0,y-.125,m+.3);lc(R),lc(E),lc(p,!0);let A=In(8,128,(D,F,K)=>{let W=D.createLinearGradient(0,0,0,K);W.addColorStop(0,"#0009"),W.addColorStop(1,"#0000"),D.fillStyle=W,D.fillRect(0,0,F,K)}),N=new Ht(new cn(1,.62),new mn({map:A,transparent:!0,depthWrite:!1}));N.position.set(0,y-.385,m-.34);let L=new Ht(new cn(1,3),new mn({color:"#1b0638",transparent:!0,opacity:.3,depthWrite:!1}));L.position.set(0,vi+1.5,m-.35),b.add(L,N,C,w,S,T,...v),n.add(b);let B=["game","tool"].map(D=>{let F=nu(-1),K=nu(1);return n.add(F,K),{kind:D,l:F,q:K,gap:0}});dc.f=()=>ft();let G=D=>(D==="tool"?1:-1)*1.72*Math.min(1,Qn/1.75),q=D=>xn(D.away,.6,.93),O=new H,J=D=>{let F=Ze.filter(xt=>xt.game.kind===D.game.kind),K=F.filter(xt=>X(xt)<X(D)).length,W=K-(F.length-1)/2;return O.at=K/Math.max(1,F.length-1),O.set(G(D.game.kind)+W*x,y+_n*g/2,m+.31-Ye*g/2+.02)},X=D=>D.rank??=Ze.indexOf(D);function et(){let D=Math.min(3.5,(j.z-m)*Math.tan(14*Math.PI/180)*Qn*.93);for(let F of[C,w,S,T,N,L])F.scale.x=D*2;v.forEach((F,K)=>{F.position.x=(K-1)*D});for(let F of B){let K=Ze.filter(ot=>ot.game.kind===F.kind).length,W=G(F.kind),xt=.012+Kn(F.gap)*(K*x/2+.01);F.l.position.set(W-xt,y,m+.24),F.q.position.set(W+xt,y,m+.24)}}let V=new en,nt=1.27,ut=.34,$=.078,mt=-.66,wt=1.3,Nt=new nn({color:"#141318",roughness:.42,metalness:.35}),lt=new nn({color:"#b9bcc8",roughness:.28,metalness:.9}),Ut=new nn({roughness:.5,metalness:.25}),ne=new nn({roughness:.5,metalness:.4,map:In(1080,380,(D,F,K)=>{D.fillStyle="#4a4753",D.fillRect(0,0,F,K),D.fillStyle="#ffffff10",D.fillRect(0,0,F,10),D.fillStyle="#8b8896";for(let[W,xt]of[[36,40],[F-36,40],[36,K-44],[F-36,K-44]])D.beginPath(),D.arc(W,xt,9,0,7),D.fill()})}),Yt=new nn({roughness:.5,metalness:.4,map:In(380,136,(D,F,K)=>{D.fillStyle="#35323d",D.fillRect(0,0,F,K)})}),Kt=new mn({visible:!1}),re=new Ht(new Xn(2.7,ut,nt),[Kt,Kt,Kt,Nt,Ut,Nt]);re.position.z=-nt/2,re.userData={act:"body"},V.add(re,je(2.72,.012,.02,lt,0,ut/2,0),je(2.72,.012,.02,lt,0,-ut/2,0));for(let D of[-1.15,1.15])for(let F of[-.12,-nt+.12]){let K=new Ht(new _i(.06,.05,.035,20),Nt);K.position.set(D,-ut/2-.017,F),V.add(K)}{let F=(xt,ot,ct,Jt)=>{let qt=new Xi;qt.moveTo(0,0),qt.lineTo(xt,0),qt.lineTo(xt,ot),qt.lineTo(0,ot),qt.closePath();for(let[Ae,we,le,Se]of ct){let de=new gs,P=le/2;de.moveTo(Ae,we+P),de.lineTo(Ae,we+Se-P),de.absarc(Ae+P,we+Se-P,P,Math.PI,0,!0),de.lineTo(Ae+le,we+P),de.absarc(Ae+P,we+P,P,0,-Math.PI,!0),qt.holes.push(de)}let xe=new rs(qt,{depth:.022,bevelEnabled:!1,curveSegments:6}),We=xe.attributes.position,Le=xe.attributes.uv;for(let Ae=0;Ae<We.count;Ae++)Le.setXY(Ae,We.getX(Ae)/xt,We.getY(Ae)/ot);return new Ht(xe,[Jt,Nt])},K=nt/380,W=F(2.7,nt,[150,690].flatMap(xt=>Array.from({length:12},(ot,ct)=>[(xt+ct*20)/400,nt-200*K,10/400,130*K])),ne);W.rotation.x=-Math.PI/2,W.scale.x=2.707/2.7,W.position.set(-1.3535,ut/2-.022+.003,-.004),V.add(W);for(let xt of[-1,1]){let ot=F(nt,ut,Array.from({length:9},(ct,Jt)=>[(xt>0?90+Jt*24:280-Jt*24)*K,40*K,11*K,56*K]),Yt);ot.rotation.y=xt*Math.PI/2,ot.position.set(xt*(1.35-.022),-ut/2,(xt>0?0:-nt)-.004),V.add(ot)}}let it=new mn({vertexColors:!0,color:"#000",toneMapped:!1}),Mt=new mn({color:"#000",toneMapped:!1});{let D=new H(-.97,-.02,-.66),F=new H,K=new H,W=(qt,xe,We)=>{let Le=Math.hypot(qt-D.x,xe-D.y,We-D.z);return Math.exp(-Le*Le/.1)+.2*Math.exp(-Le/1.6)},xt=(qt,xe,We,Le,Ae,we)=>{let le=qt.toNonIndexed();le.translate(We,Le,Ae),le.computeVertexNormals();let Se=le.attributes.position,de=le.attributes.normal,P=new Float32Array(Se.count*3),jt=new te(xe);for(let be=0;be<Se.count;be++){K.fromBufferAttribute(Se,be),F.fromBufferAttribute(de,be).multiplyScalar(we?-1:1);let tn=W(K.x,K.y,K.z)*(.35+.9*Math.max(0,F.dot(K.clone().sub(D).negate().normalize())));P.set([jt.r*tn,jt.g*tn,jt.b*tn],be*3)}le.setAttribute("color",new Tn(P,3)),V.add(new Ht(le,it))};it.side=bn;let ot=-ut/2+.025;xt(new Xn(2.64,ut-.04,nt-.03,44,4,22),"#3f9a55",0,0,-nt/2,!0),xt(new Xn(1.36,.13,nt-.06,24,3,20),"#5a8f68",0,$-.002,-nt/2-.005);let ct=[[-1.18,-.35,.1,.05,.1],[-1.02,-.45,.16,.03,.16],[-.83,-.4,.06,.1,.06,1],[-.75,-.4,.06,.1,.06,1],[-1.2,-.62,.05,.08,.05,1],[-1.2,-.72,.05,.08,.05,1],[-.95,-.8,.22,.035,.12],[-.76,-.68,.08,.06,.2],[-1.12,-.95,.12,.07,.12],[-.9,-1.02,.3,.05,.06],[-1.24,-1.1,.07,.11,.07,1],[-.74,-1.1,.07,.11,.07,1],[.85,-.5,.2,.04,.2],[1.08,-.45,.07,.1,.07,1],[1.18,-.7,.1,.08,.3],[.9,-.9,.16,.05,.1],[.76,-.72,.05,.09,.05,1]];for(let[qt,xe,We,Le,Ae,we]of ct)xt(we?new _i(We/2,We/2,Le,14,3):new Xn(We,Le,Ae,3,2,3),we?"#a9c9b0":"#4c6b55",qt,ot+Le/2,xe);Mt.map=In(1080,508,(qt,xe,We)=>{qt.fillStyle="#1d6b35",qt.fillRect(0,0,xe,We);let Le=7,Ae=()=>(Le=Le*16807%2147483647)/2147483647;qt.lineWidth=3;for(let Se=0;Se<150;Se++){let de=Ae()*xe,P=Ae()*We;qt.strokeStyle=Ae()<.5?"#3fae5c":"#124a24",qt.beginPath(),qt.moveTo(de,P);for(let jt=0;jt<3;jt++){let be=(Ae()*8|0)*Math.PI/4,tn=20+Ae()*80;qt.lineTo(de+=Math.cos(be)*tn,P+=Math.sin(be)*tn)}qt.stroke(),qt.fillStyle="#c9e6b0",qt.beginPath(),qt.arc(de,P,4,0,7),qt.fill()}let we=qt.getImageData(0,0,xe,We),le=we.data;for(let Se=0;Se<We;Se++)for(let de=0;de<xe;de++){let P=Math.min(1,1.25*W(de/400-1.35,ot,-nt+Se/400)),jt=(Se*xe+de)*4;le[jt]*=P,le[jt+1]*=P,le[jt+2]*=P}qt.putImageData(we,0,0)});let Jt=new Ht(new cn(2.7,nt),Mt);Jt.rotation.x=-Math.PI/2,Jt.position.set(0,ot,-nt/2),V.add(Jt)}let dt=new mn({map:In(256,256,(D,F)=>{let K=D.createRadialGradient(128,128,0,128,128,128);K.addColorStop(0,"#2c8a44"),K.addColorStop(.45,"#0c3517"),K.addColorStop(1,"#000"),D.fillStyle=K,D.fillRect(0,0,F,F)}),color:"#000",transparent:!0,blending:Ar,depthWrite:!1,toneMapped:!1,side:bn});{let D=new Ht(new cn(.95,.8),dt);D.rotation.x=-Math.PI/2,D.position.set(-.76,ut/2+.007,-nt+170/380*nt),V.add(D)}let Rt=0,bt=new Ht(new cn(3.3,1.95),new mn({map:f,transparent:!0,depthWrite:!1}));bt.rotation.x=-Math.PI/2,n.add(bt);let oe=()=>{Ut.map?.dispose(),Ut.map=In(2160,272,(D,F,K)=>{let W=F/2.7,xt=Jt=>(Jt+1.35)*W,ot=Jt=>(ut/2-Jt)*W,ct=D.createLinearGradient(0,0,0,K);ct.addColorStop(0,"#34323c"),ct.addColorStop(.5,"#1d1b22"),ct.addColorStop(1,"#121116"),D.fillStyle=ct,D.fillRect(0,0,F,K),D.fillStyle="#ffffff08";for(let Jt=0;Jt<K;Jt+=3)D.fillRect(0,Jt,F,1);D.fillStyle="#000",D.fillRect(xt(-.655),ot($+.036),1.31*W,.072*W),D.fillStyle="#d6d4de",D.font="400 38px Pixel",D.textAlign="center",D.textBaseline="middle";for(let[Jt,qt]of[["Power",-.98],["Open",.85],["Play",1.14]])D.fillText(Jt,xt(qt),ot(-.132))}),Ut.needsUpdate=!0},vt=D=>In(128,128,F=>{F.fillStyle="#cfd1da",F.fillRect(0,0,128,128),F.fillStyle=F.strokeStyle="#17161b",F.lineWidth=12,D(F)}),Ct={},Gt=[re],he=D=>In(128,128,F=>{F.fillStyle="#000",F.fillRect(0,0,128,128),F.fillStyle=F.strokeStyle="#f4f1ea",F.lineWidth=12,D(F)}),z=(D,F,K,W,xt)=>{let ot=new nn({map:vt(xt),roughness:.35,metalness:.4,emissive:"#fff",emissiveMap:he(xt),emissiveIntensity:0}),ct=new Ht(new _i(K,K,.05,40),[lt,ot,lt]);ct.rotation.set(Math.PI/2,Math.PI/2,0),ct.position.set(F,.032,.012);let Jt=new Ht(new cn(W,ut),new mn({visible:!1}));Jt.position.set(F,0,.045),Jt.userData={act:D},V.add(ct,Jt),Gt.push(Jt),Ct[D]={k:ct,lamp:ot,p:0}};z("power",-.98,.085,.46,D=>{D.beginPath(),D.arc(64,68,30,-Math.PI*.32,Math.PI*1.32),D.stroke(),D.fillRect(58,26,12,40)}),z("eject",.85,.09,.3,D=>{D.beginPath(),D.moveTo(64,32),D.lineTo(98,74),D.lineTo(30,74),D.fill(),D.fillRect(30,84,68,13)}),z("start",1.14,.115,.34,D=>{D.beginPath(),D.moveTo(46,30),D.lineTo(100,64),D.lineTo(46,98),D.fill()});let Oe=new Ht(new vr(.014,20),new mn({color:"#5a1212"}));Oe.position.set(-.8,.032,.003),V.add(Oe);let ie=new Ht(new cn(1.24,.13),new mn({toneMapped:!1}));ie.position.set(0,-.083,.003),V.add(ie);let pe=null,yt=D=>{D!==pe&&(pe=D,ie.material.map?.dispose(),ie.material.map=In(992,104,(F,K,W)=>{if(F.fillStyle="#050807",F.fillRect(0,0,K,W),F.strokeStyle="#3a3942",F.lineWidth=6,F.strokeRect(3,3,K-6,W-6),!D)return;let xt=66;do F.font=`400 ${xt}px Pixel`;while(F.measureText(D).width>K-60&&(xt-=4)>30);F.textAlign="center",F.textBaseline="middle",F.shadowColor="#4dffc3",F.shadowBlur=18,F.fillStyle="#8dffdc",F.fillText(D,K/2,W/2+4)}),ie.material.needsUpdate=!0)},Ie=new en,ee=new nn({color:"#26242b",roughness:.6}),se=new Ht(new Os(.07,.61,64),new nn({color:"#121016",roughness:.4})),I=new Ht(new _i(.066,.07,.014,32),lt);se.rotation.x=-Math.PI/2,se.position.set(0,.0095,mt),I.position.set(0,.014,mt);let M=je(1.3,.062,.022,Nt,0,.002,.006);M.userData={act:"eject"},Gt.push(M),Ie.add(je(1.262,.018,1.3,ee,0,0,mt),se,I,M,je(1.3,.007,.024,lt,0,-.026,.007)),Ie.position.y=$,V.add(Ie),n.add(V),Cf({lid:ne,side:Yt,face:Ut,black:Nt,trim:lt});let Z=Pf({sc:n,pl:V,LEDGE:h,FLOOR:vi,TOP:ut/2,DEEP:nt}),pt=1,at=kf(n);o.tops=[h,vi];let It=!1,Lt=!1,rt=.55,tt={pos:0},Pt=Hf(150,25),Ot=D=>.5-.5*Math.cos(Math.PI*Ke(D,0,1));o.exact(it,Mt,dt,ie.material),o.glows(ie,Oe,...Object.values(Ct).map(D=>D.k)),V.traverse(D=>{[it,Mt,dt].includes(D.material)&&o.glows(D)}),o.fake(bt.material,.45),o.fake(N.material,.55),o.solid(n);for(let D of u)D.castShadow=!1;o.change=D=>{D&&$t(),ft()};let U={on:!1,open:!1,disc:"",text:""},st=0,ht=1,Et=0,gt=null,zt=0,ae=0,_t=0,me=0,Xt=new H,kt=new Nn,ve=new Nn().setFromEuler(new li(-Math.PI/2,0,0)),an=new H,On=new H,$i=new H,hs=new Nn,Ze=[],fe=[],Ln=0,hn=0,_e="shelf",Pi=!1,vc=1,Qn=1,yi=null,un=null,Ii=!1,Rs=0,Bn=0,zn=0,ni=0,jn=0,Ki=0,Li=0,_=null,k=!1,j={x:0,y:.16,z:6},Y=0,Q=0;addEventListener("focus",()=>ft()),document.addEventListener("visibilitychange",()=>{document.hidden||ft()});let ft=()=>{Ii||(Ii=!0,Rs=performance.now(),requestAnimationFrame(Me))},$t=()=>{let D=i.clientWidth,F=i.clientHeight;!D||!F||(e.setPixelRatio(Math.min(devicePixelRatio,o.ratio())),e.setSize(D,F,!1),o.resized(),Qn=D/F,s.aspect=Qn,s.updateProjectionMatrix(),ft())};new ResizeObserver($t).observe(i);let Tt=new Nn,Dt=new Nn,Ft=new H,Wt=new H,Ee=new li,Qt=new H;function Me(D){if(document.documentElement.classList.contains("away")){Ii=!1;return}!un&&!document.hidden&&Ze.length&&Lt&&D-Rs>3&&o.time(D-Rs);let F=Math.min(.05,Math.max(0,D-Rs)/1e3);Rs=D;let K=!1,W=(P,jt,be=9)=>{let tn=P+(jt-P)*(1-Math.exp(-be*F));return Math.abs(jt-tn)>6e-4?(K=!0,tn):jt},xt=(P,jt,be)=>{let tn=P<jt?Math.min(jt,P+be):Math.max(jt,P-be);return(tn!==jt||tn!==P)&&(K=!0),tn};It=Ze.some(P=>!fe.includes(P)&&P.away<.54);let ot=Math.max(0,...Ze.map(P=>P.lift||0));_?.kind==="move"?(K=!0,sp(F)):_?.kind==="shelf"?K=!0:It||(hn=W(hn,Ln,8));{let P=Math.round(Ke(hn,0,fe.length-1));P!==Mi&&(Mi>=0&&_e==="shelf"&&t("pass"),Mi=P)}let ct=un?(D-un.t0)/1e3:0;un&&(K=!0),Bt&&(K=!0,Di(F,D)),sn=W(sn,Math.max(0,Ue),7);{let P=F?(hn-tt.pos)/F:0;tt.pos=hn,Pt.step(F,Ke(-P*.022,-.11,.11)*rt)&&(K=!0)}let Jt=(j.z-1.5)*Math.tan(14*Math.PI/180)*Qn,qt=_?.kind==="slide";ht=Math.min(1,Jt*1.94/2.7),ae=W(ae,zt*.17,10),_t=W(_t,qt?_.tip:0,8),me=W(me,qt?1:0,10),V.scale.setScalar(ht),V.rotation.set(_t*.3,ae,0,"YXZ"),Dt.setFromEuler(V.rotation),Wt.set(0,0,nt/2*ht).applyQuaternion(Dt),V.position.set(W(V.userData.x??=0,zt*(Math.max(0,Jt-1.4*ht)+.06),10),h+(.035+ut/2)*ht+me*.05+_t*.1,.47+nt/2*ht+Math.abs(Math.sin(ae))*1.35*ht),V.userData.x=V.position.x,bt.position.set(V.position.x,h+.004,V.position.z),bt.rotation.z=ae,bt.scale.setScalar(ht*(1-me*.06)),V.position.add(Wt),st=xt(st,U.open?1:0,F/(U.open?.9:1.1)),Ie.position.z=wt*Kn(st),V.updateMatrixWorld(),Xt.set(0,$+.02,Ie.position.z+mt),V.localToWorld(Xt),kt.copy(V.quaternion).multiply(ve);for(let P of B)P.gap=xt(P.gap,Ze.some(jt=>jt.game.kind===P.kind&&(!fe.includes(jt)||q(jt)>0))?1:0,F/.34);et();for(let P in Ct){let jt=Ct[P];jt.p=W(jt.p,0,10),jt.k.position.z=.012-.026*jt.p,jt.lamp.emissiveIntensity=sn*1.15*Ke((Rt-{power:.1,eject:.45,start:.65}[P])*5,0,1),jt.lamp.color.setScalar(1-.72*sn)}Rt=U.on?xt(Rt,1,F/2.4):W(Rt,0,12);{let P=U.on&&Rt<.5&&(Rt*22|0)%3===1?.3*Rt:Rt;it.color.setScalar(P*(1.5-.35*sn)),Mt.color.setScalar(P*(1.7-.4*sn)),dt.color.setScalar(P*(.05+.12*sn))}if(Oe.material.color.set(!U.on||Rt<.12?"#0b0a0d":un&&(ct*9|0)%2?"#0d3a16":"#5dff72"),yt(U.on&&Rt>.55?U.text:""),Ze.forEach(P=>{let jt=fe.indexOf(P),be=jt>=0,tn=Ze.some(At=>At.game.kind!==P.game.kind&&At.away<.84&&(At.away>0||!fe.includes(At)));be&&P.away>=.84&&tn?(K=!0,P.away=xt(P.away,1,F/1.15)):!be&&P.away===0&&(Ze.some(At=>fe.includes(At)&&At.away>0&&At.away<.84)||P.open>.02||P.turn>.04)?K=!0:P.away=xt(P.away,be?0:1,F/1.15),be&&!It&&(P.ix=W(P.ix,jt,10));let si=P.ox=be?P.ix-hn:P.ox??0,ri=Math.min(1,Math.abs(si)),De=Math.sign(si),Zt=be&&jt===Ln,Qe=Zt&&(_e==="open"||_e==="disc");P.open=W(P.open,Qe||P.read>0?1:0,6.5),P.turn=W(P.turn,Zt&&Pi?1:0,7),P.hold=W(P.hold,Zt&&_e==="disc"?1:0,6.5),P.peek=W(P.peek,P.job&&_e==="shelf"?1:0,7);{let At=_?.kind==="move"&&_.c===P;if(At)P.drop=!0;else if(P.drop){let ke=be?P.ix-hn:0,fn=Math.sign(ke)*(Math.min(1,Math.abs(ke))*1.42+Math.max(0,Math.abs(ke)-1)*.62);P.mx=W(P.mx,fn,12),(!be||Math.abs(P.mx-fn)<.05&&Math.abs(hn-Ln)<.03&&fe.every((wn,pi)=>Math.abs(wn.ix-pi)<.03))&&(P.drop=!1)}P.lift=W(P.lift,At||P.drop?1:0,11)}P.read=xt(P.read,Zt&&yi?1:0,F/.85);let Fe=Kn(P.open),kn=Zt&&_e!=="shelf"?1:0;P.lift>.5?P.up=!0:P.up&&P.lift<.06&&(P.up=!1,t("thump",.4)),P.root.position.set(De*(ri*1.42+Math.max(0,Math.abs(si)-1)*.62)+Fe*(Ye+qe)/2,0,-ri*.75+Fe*.1),P.root.rotation.y=ri*.82+(1-ri)*.3*(1-Fe)+(P.turn*(Math.PI-.55)+(Zt?Y+Li:0))*(1-Fe),P.root.rotation.x=Zt?Ki*(1-Fe)*(1-Kn(P.away)):0;{let At=P.root.rotation.y,ke=Math.abs(Math.sin(At))*Ye/2+Math.abs(Math.cos(At))*qe/2;Fe<.5&&(P.root.position.z-=Math.max(0,ke-.36)*(1-Fe*2)*(1-Kn(P.away)))}if(P.sp.rotation.y=-Math.PI/2*Fe,P.lid.rotation.y=-Math.PI/2*Fe,ot>P.lift&&(P.root.position.z-=.36*(ot-P.lift)),P.lift>0){let At=P.lift;P.root.position.x+=(P.mx-P.root.position.x)*At,P.root.position.y=.1*At,P.root.position.z+=(.18-P.root.position.z)*At,P.root.rotation.y*=1-.55*At}P.root.rotation.z=P.lift*Math.sin(D/95)*.012+Pt.x*(1-ri)*(1-Fe)*(1-Kn(P.away))+P.lift*rt*Ke(-(P.mx-(P.mx0??P.mx))*2.2,-.16,.16),P.mx0=P.lift>0?(P.mx0??P.mx)+(P.mx-(P.mx0??P.mx))*(1-Math.exp(-9*F)):void 0;let Hn=xn(P.away,0,.62),Ys=1;if(P.away>0){let At=P.away,ke=P.root.position,fn=J(P),wn=xn(At,0,.22),pi=xn(At,.03,.54),Ni=xn(At,.44,.82),Cs=xn(At,.74+.07*fn.at,.93+.07*fn.at);ke.z+=(-.92-ke.z)*wn-1*pi,ke.x+=1.02*pi,ke.x+=(fn.x-ke.x)*Ni,ke.y+=(fn.y-ke.y)*Ni,ke.z+=(-1.87-ke.z)*Ni,ke.z+=(fn.z-ke.z)*Cs,Ys=1-.4*pi+(g-.6)*Cs;let Ja=P.root.rotation.y;Ja+=(.82-Ja)*wn,P.root.rotation.y=Ja+(Math.PI/2-Ja)*Ni}if(P.root.scale.setScalar(Ys),Fe<.5){yc.makeRotationFromEuler(P.root.rotation);let At=yc.elements,ke=(Math.abs(At[1])*Ye/2+Math.abs(At[5])*_n/2+Math.abs(At[9])*qe/2)*P.root.scale.y;P.root.position.y=Math.max(P.root.position.y,vi+ke)}P.shade.visible=Hn<.5,P.root.visible=Math.abs(si)<30||Hn>0,P.shade.position.set(P.root.position.x-Fe*(Ye+qe)/2,vi+.003,P.root.position.z+.02),P.shade.scale.set(1.6+Fe*1.6,.62,1),P.shade.rotation.z=-P.root.rotation.y*(1-Fe);for(let At of P.inside)At.visible=P.open>.004;if(P.man.visible=P.open>.004,P.leaf){let At=P.leaf;At.hand===null&&(At.f=xt(At.f,Zt&&Qe&&P.side?1:P.open<.005||Zt&&Qe?0:At.f,F/.8));let ke=At.hand===null?Kn(At.f):At.hand,fn=ke>.5;At.g.visible=P.open>.004,At.g.position.set(.03+.12*Fe,0,qe/2),At.g.rotation.y=Math.PI/2*Fe*(1-2*ke),At.face.visible=At.face2.visible=!P.empty,At.book.visible=!(fn&&P.read>0),At.tex.length&&(P.man.material[5].map=At.tex[fn&&P.read>0?1:0])}if(P.root.updateMatrixWorld(),P.at.matrixWorld.decompose(Ft,Tt,Qt),P.peek>0&&(P.spin+=F*5*P.peek,Wt.set(.52*Kn(P.peek),0,qe*.42).applyQuaternion(Tt),Ft.add(Wt),Tt.multiply(Dt.setFromAxisAngle(Wt.set(0,0,1),-P.spin))),P.hold>0){let At=Kn(P.hold);Wt.set(0,.12+Et*.22+(Bt?.close||0)*.1,1.5+(Bt?.close||0)*1.25),Dt.setFromEuler(Ee.set(Bn,zn,0,"XYZ")),Ft.lerp(Wt,At),Ft.z+=Math.sin(At*Math.PI)*.5-(Bt?.push||0)*At,Tt.slerp(Dt,At)}{let At=U.disc===P.game.id;At?!P.go&&P.in<.01&&(P.go={p:P.disc.position.clone(),q:P.disc.quaternion.clone(),s:P.disc.scale.x}):P.go=null,P.in=At?xt(P.in,1,F/.95):W(P.in,0,7)}if(P.go){let At=P.in,ke=Ot(At/.8),fn=Ot((At-.22)/.78),wn=P.go;gt?.c!==P&&(P.grab=0),Ft.set(wn.p.x+(Xt.x-wn.p.x)*ke,wn.p.y+(Xt.y-wn.p.y)*fn+Math.sin(Math.PI*ke)*.05,wn.p.z+(Xt.z-wn.p.z)*ke),Tt.copy(wn.q).slerp(kt,ke)}else if(P.in>0){let At=Kn(P.in);Ft.lerp(Xt,At),Tt.slerp(kt,At)}if(gt?.c===P?(np(F),P.grab=1,P.hx.copy($i),P.hr.copy(hs),K=!0):P.grab=W(P.grab,0,8),P.grab>0&&(Ft.lerp(P.hx,P.grab),Tt.slerp(P.hr,P.grab)),P.toss){let At=P.toss,ke=1+(ht-1)*1;if(At.t+=F,K=!0,At.v.y-=7.5*F,At.p.addScaledVector(At.v,F),At.down){let Cs=He.set(0,0,1).applyQuaternion(At.q);Dt.setFromUnitVectors(Cs,Wt.set(0,Cs.y<0?-1:1,0)),At.q.premultiply(Br.identity().slerp(Dt,1-Math.exp(-9*F))),At.q.premultiply(Dt.setFromAxisAngle(Wt.set(0,1,0),At.w*.55*F))}else At.q.premultiply(Dt.setFromAxisAngle(At.a,At.w*F));ep(At.p,At.q,ke),He.set(0,0,1).applyQuaternion(At.q);let fn=vn*ke,wn=fn*Math.sqrt(Math.max(0,1-He.y*He.y))+.012,pi=fn*Math.sqrt(Math.max(0,1-He.z*He.z)),Ni=At.p.z-pi<.42&&At.p.z<.42+pi?Math.max(vi,h):At.p.z<.42?vi:h;At.p.y-wn<Ni&&(At.p.y=Ni+wn,At.v.y<0&&(At.v.y*=At.v.y<-.7?-.32:0),At.down=!0),Ft.copy(At.p),Tt.copy(At.q),(At.t>1.2&&Math.abs(At.p.x)>(j.z-At.p.z)*Math.tan(14*Math.PI/180)*Qn+fn*1.3||At.t>9)&&(P.toss=null)}if(P.disc.position.copy(Ft),P.disc.quaternion.copy(Tt),P.disc.scale.setScalar(P.go&&!P.toss&&gt?.c!==P?P.go.s+(ht-P.go.s)*Ot(P.in):1+(ht-1)*Math.max(P.toss?1:0,P.in,P.grab*(P.near||0))),P.disc.visible=!P.leaf&&!!P.toss||!P.leaf&&!P.empty&&P.root.visible&&(P.in>.9&&P.grab<.05?st>.015:P.open>.01||P.peek>.01||P.hold>.01||P.in>.01||P.grab>.01),(P.leaf&&P.leaf.f>.5&&P.read>0?P.leaf.bs:P.ma).matrixWorld.decompose(Ft,Tt,Qt),P.read>0){let At=xn(P.read,0,.42),ke=xn(P.read,.34,1),fn=yi||P.last,wn=2*Math.tan(14*Math.PI/180)/i.clientHeight;if(fn){P.last=fn;let pi=1.56/(fn.h*wn),Ni=P.leaf&&P.leaf.f>.5,Cs=xn(P.read,.2,.46);Wt.set((Ni?.2:-.34)*At,0,-.1*Cs).applyQuaternion(Tt),Ft.add(Wt),Tt.multiply(Dt.setFromAxisAngle(Wt.set(0,0,1),(Ni?.03:-.09)*Math.sin(At*Math.PI))),Wt.set(fn.x*wn*pi,-fn.y*wn*pi,-pi).applyQuaternion(s.quaternion).add(s.position),Ft.lerp(Wt,ke),Dt.setFromEuler(Ee.set(0,Math.PI,0)).premultiply(s.quaternion),Tt.slerp(Dt,ke)}}P.man.position.copy(Ft),P.man.quaternion.copy(Tt),P.man.visible&&=P.root.visible&&!(yi&&P.read>.999)}),!Bt){if(k&&_e==="disc")zn=W(zn,-.3,2.6);else if(_e==="disc"&&!_){zn+=jn*F,Bn+=ni*F;let P=Math.exp(-1.6*F);ni*=P,jn=jn*P,Bn=W(Bn,Ke(Bn,-1.2,1.2),5),Math.abs(ni)+Math.abs(jn)>.02&&(K=!0)}}{let P=Math.cos(Bn)*Math.cos(zn),jt=_e==="disc"&&!gt&&(En?P<-.15:P<-.35);if(jt!==En&&(En=jt,t("face",jt)),jt&&!Bt){Ft.set(0,.12+Et*.22-vn-.05,1.5).project(s);let be=i.parentElement.style;be.setProperty("--dx",(Ft.x+1)*50+"%"),be.setProperty("--dy",i.offsetTop+(1-Ft.y)/2*i.clientHeight+"px")}}if(_e==="shelf"&&fe.some(P=>P.job)&&(K=!0),Ki||Li){let P=_e==="disc"?0:Math.exp(-F/2.6);Ki*=P,Li*=P,Math.abs(Ki)+Math.abs(Li)<.003?Ki=Li=0:K=!0}Y&&_?.kind!=="flip"&&(Y=W(Y,0,7),Math.abs(Y)<.002&&(Y=0));let xe=Math.max(3.08,(_e==="open"?3.15:_e==="shelf"?2.1:2)/Qn),We=xe/2/Math.tan(14*Math.PI/180);j.z=W(j.z,We,6),Et=W(Et,U.open||gt?1:0,4.5);let Le=(P,jt,be)=>P+(jt-P)*be,Ae=Le(.6,1.6,Et),we=j.z*Le(1,1.16,Et),le=Le(h-.09,h+.06,Et),Se=Le(.47+nt*ht,.47+(nt+1.28)*ht,Et),de=(Math.atan((Ae-le)/(we-Se))+Math.atan((Ae-.95)/we))/2;{let P=un?.05:.8;s.near!==P&&(s.near=P,s.updateProjectionMatrix())}if(s.position.set(0,Ae,we),an.set(0,Ae-Math.tan(de)*we,0),ze=W(ze,Be,9),ze>.001&&!un){dn.x=W(dn.x,Ve.x,8),dn.y=W(dn.y,Ve.y,8);let P=_e==="disc",jt=P?vn*1.04:_n/2*1.02,be=P?vn*1.04:_e==="open"?Ye+qe/2:Ye/2*1.06,tn=0,si=P?.12+Et*.22:0,ri=P?1.5:qe/2,De=Math.tan(14*Math.PI/180),Zt=Math.max(jt/De,be/(De*Qn))*1.07,Qe=ze<.5?Zt:Zt*.4**((ze-.5)*2),Fe=Kn(Math.min(1,ze*2)),kn=dn.x*Math.max(0,be-Qe*De*Qn*.92),Hn=dn.y*Math.max(0,jt-Qe*De*.92);Ft.set(tn+kn,si+Hn,ri+Qe),Wt.set(tn+kn,si+Hn,ri),s.position.lerp(Ft,Fe),an.lerp(Wt,Fe)}if(un){let P=Ke((ct-.45)/1.75,0,1),jt=P*P*(3-2*P),be=.235*ht;ie.getWorldPosition(On),Wt.copy(s.position).sub(On);let tn=Wt.length();Wt.normalize(),Ft.set(0,0,1).applyQuaternion(V.quaternion),Wt.lerp(Ft,jt).normalize().multiplyScalar(tn*(be/tn)**jt),s.position.copy(On).add(Wt),an.lerp(On,Math.min(1,Kn(Ke(P*2.2,0,1))))}if(s.lookAt(an),s.updateMatrixWorld(),!un||ct<2.6){let P=_e==="shelf"||un||yi?0:1;o.focus=W(o.focus,P,5),o.sharp=s.position.z-(_e==="disc"?.2:-.2),document.documentElement.classList.toggle("soft",!!P&&o.v.blur>0&&!!o.LEVELS[o.v.level].blur),at.set(o.alive()?o.v.air:0,F,sn,i.height),o.draw(sn,F)&&(K=!0)}if(un&&ct>.4){let P=i.getBoundingClientRect(),jt=.62,be=.065;t("port",ct>2.2?null:[[-jt,be],[jt,be],[jt,-be],[-jt,-be]].map(([tn,si])=>(Ft.set(tn,si,0),ie.localToWorld(Ft),Ft.project(s),[P.left+(Ft.x+1)/2*P.width,P.top+(1-Ft.y)/2*P.height])))}if(un?.marks)for(let P of un.marks)!P.done&&ct>=P.at&&(P.done=!0,P.f());Lt=K,K?requestAnimationFrame(Me):(Ii=!1,o.alive()&&!yi&&(clearTimeout(Q),Q=setTimeout(()=>{!document.hidden&&document.hasFocus()&&ft()},30)))}let Be=0,ze=0,Ve=new St,dn=new St,Bt=null,En=!1,Ue=-1,Mi=-1,sn=0,qs=()=>{let D=new ti({color:"#0b120c",roughness:.05,clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:1,envMapIntensity:1.1,specularIntensity:1,depthWrite:!1});D.onBeforeCompile=le=>{le.fragmentShader=le.fragmentShader.replace("#include <opaque_fragment>",`float edge = 1. - abs(dot(normalize(normal), normalize(vViewPosition))); float shine = smoothstep(.16, .95, dot(outgoingLight, vec3(.33))); vec3 body = mix(vec3(.95, 1., .92), vec3(.1, .13, .15), smoothstep(.25, .8, edge)); diffuseColor.a = clamp(.33 + .55 * smoothstep(.1, .7, edge) + shine * .8, 0., .97); outgoingLight = mix(body * .7, vec3(1.25), shine);
#include <opaque_fragment>`)};let F=new en,K=new rc(64,D,!1,!1,6e4);F.rotation.y=Math.PI,F.position.z=-.007;let W=.2,xt=.2;K.isolation=80,K.scale.set(.6,.6,.13),F.add(K);let ot=Array.from({length:26},(le,Se)=>{let de=new Ht(new as(1,10,8),D),P=Se*2.4,jt=.018*Math.sqrt(Se)*1.15;return de.userData={x:W+Math.cos(P)*jt,y:xt+.13+Math.sin(P)*jt,s:.007+Se*7%5*.0036,life:1},F.add(de),de}),ct=In(128,128,le=>{le.fillStyle="#888",le.fillRect(0,0,128,128);for(let Se=0;Se<128;Se+=8)for(let de=0;de<128;de+=8)le.fillStyle=(de+Se)/8%2?"#c8c8c8":"#4a4a4a",le.fillRect(de+1,Se+1,6,6)});ct.wrapS=ct.wrapT=Bi,ct.repeat.set(9,9),ct.colorSpace=qn;let Jt=new Ht(new cn(.66,.66,40,40),new ti({color:"#f0b429",roughness:.95,sheen:.5,sheenColor:new te("#fff0c0"),sheenRoughness:.5,bumpMap:ct,bumpScale:1.2,side:bn}));cc(Jt.material,"#ffd27a",.5),Jt.visible=!1,F.add(Jt),Jt.userData.p=Jt.geometry.attributes.position.array.slice();let qt=new Ht(new as(.05,24,16),D);qt.visible=!1,n.add(qt);let xe=new Ht(new cn(.7,.7),new mn({transparent:!0,depthWrite:!1,blending:Ar,map:In(256,256,le=>{le.translate(128,128);for(let[Se,de]of[[0,124],[Math.PI/2,124],[Math.PI/4,56],[-Math.PI/4,56]]){le.save(),le.rotate(Se);let P=le.createLinearGradient(-de,0,de,0);P.addColorStop(0,"#fff0"),P.addColorStop(.5,"#fff"),P.addColorStop(1,"#fff0"),le.fillStyle=P,le.beginPath(),le.moveTo(-de,0),le.quadraticCurveTo(0,-5,de,0),le.quadraticCurveTo(0,5,-de,0),le.fill(),le.restore()}})}));xe.visible=!1,xe.position.set(-.27,.3,.03),F.add(xe),o.glows(xe);let We=7,Le=()=>(We=We*16807%2147483647)/2147483647,Ae=[[.03,.13,.1],[-.05,.1,.07],[.1,.17,.062],[.02,.04,.062],[.09,.07,.05],[-.02,.19,.05]].map(([le,Se,de])=>({x:le-.03+W,y:Se+xt,r:de*1.12,run:0}));for(let le=0;le<9;le++){let Se=Le()*6.3,de=.14+Le()*.05;Ae.push({x:W+Math.cos(Se)*de,y:xt+.12+Math.sin(Se)*de*.9,r:.024+Le()*.018,run:0})}for(let le=0;le<13;le++){let Se=Le()*6.3,de=.24+Le()*.2,P=W+Math.cos(Se)*de,jt=xt+.12+Math.sin(Se)*de;Math.hypot(P,jt)<.54&&Math.hypot(P,jt)>.12&&Ae.push({x:P,y:jt,r:.021+Le()*.012,run:0,late:de*.12})}let we=[{x:W+.03,y:xt+.06,len:.52,r:.034,d:.15},{x:W+.115,y:xt+.06,len:.34,r:.025,d:.5},{x:W-.06,y:xt+.06,len:.17,r:.022,d:.8}];return{wet:F,mc:K,foam:ot,cloth:Jt,glob:qt,star:xe,blobs:Ae,runs:we}};function Di(D,F){let K=fe[Ln],W=Bt,xt=(F-W.t0)/1e3,ot=2.12,ct=2.5,Jt=4.2;W.wet.parent!==K.disc&&K.disc.add(W.wet);let qt=xt-ct,xe=xn(xt,0,.95),We=W.hand?0:xn(xt,6.5,7.35),Le=Math.PI-.18;W.close=xn(xt,.1,1.1)-xn(xt,6.45,7.3),zn=W.y0+(Le-W.y0)*xe-We*(Math.PI+.12),Bn=W.x0+(-.08-W.x0)*xe+We*.2+(qt>0?Math.sin(qt*26)*Math.exp(-qt*5)*.22:0),W.push=qt>0?Math.sin(Math.min(1,qt*9)*Math.PI/2)*Math.exp(-qt*4.5)*.3:0;let Ae=(xt-ot)/(ct-ot);W.glob.visible=Ae>0&&Ae<1,W.glob.visible&&(K.disc.updateMatrixWorld(),Wt.set(.2,.33,0).applyMatrix4(W.wet.matrixWorld),W.glob.position.set(.16,-.3,-.75).applyMatrix4(s.matrixWorld).lerp(Wt,Ae),W.glob.position.y+=Math.sin(Ae*Math.PI)*.32,W.glob.scale.set(1.1+Math.sin(F/21)*.15,1.05-Math.sin(F/21)*.15,2.2),W.glob.lookAt(Wt));let we=xt-Jt,le=-we*9.2+.6,Se=xn(we,-.35,.12),de=xn(we,1.75,2.2),P=.2+.06*Math.sin(we*3),jt=(1.5*(1-Se)+(Math.cos(le)*P+.13)*Se)*(1-de)-1.7*de,be=(.3*(1-Se)+(Math.sin(le)*P+.2-xn(we,.7,1.6)*.32)*Se)*(1-de)-.5*de;if(W.cloth.visible=we>-.4&&we<2.25,W.cloth.visible){W.cloth.position.set(jt,be,.05+.28*(1-Se)+.3*de),W.cloth.rotation.z=Math.sin(le)*.35+.3;let De=W.cloth.geometry.attributes.position,Zt=W.cloth.userData.p;for(let Qe=0;Qe<De.count;Qe++){let Fe=Zt[Qe*3],kn=Zt[Qe*3+1],Hn=Math.hypot(Fe,kn);De.array[Qe*3]=Fe*(1-.07*Math.sin(kn*9+1)**2),De.array[Qe*3+1]=kn*(1-.07*Math.sin(Fe*8)**2),De.array[Qe*3+2]=Math.max(-.02,.035*Math.sin(Fe*17+kn*7+le)+.026*Math.sin(kn*21-Fe*9-le*1.4)+Hn*Hn*.34+.02*Math.exp(-Hn*Hn*60))}De.needsUpdate=!0,W.cloth.geometry.computeVertexNormals()}let tn=(De,Zt)=>we>.02&&we<2&&Math.hypot(De-jt,Zt-be)<.27,si=qt>0?1-Math.exp(-qt*15)*Math.cos(qt*24):0;if(W.mc.reset(),W.mc.visible=qt>0&&we<1.9,W.mc.visible){let De=(Zt,Qe,Fe,kn=.5)=>{if(Fe>.004){let Hn=Fe/1.2;W.mc.addBall(.5+Zt/1.2,.5+Qe/1.2,kn,Hn*Hn*92,12)}};for(let Zt of W.blobs){(tn(Zt.x,Zt.y-(Zt.sag||0))||we>1.6)&&(Zt.run=Math.min(1,Zt.run+D*5.5)),Zt.sag=Math.max(0,qt-.2)*.014*(Zt.r/.1);let Qe=Zt.late?Ke((qt-Zt.late)*9,0,1):si;De(.2+(Zt.x-.2)*(Zt.late?Math.min(1,.3+qt*6):.55+.45*Math.min(1,si)),.33+(Zt.y-.33)*(Zt.late?Math.min(1,.3+qt*6):.55+.45*Math.min(1,si))-Zt.sag,Zt.r*Qe*(1-Zt.run))}for(let Zt of W.runs){let Qe=Ke((qt-Zt.d)/1.7,0,1),Fe=1-(1-Qe)**1.7,kn=Zt.y-Zt.len*Fe;if((tn(Zt.x,kn)||tn(Zt.x,(Zt.y+kn)/2)||we>1.6)&&(Zt.gone=Math.min(1,(Zt.gone||0)+D*4.5)),Qe>0){De(Zt.x+Math.sin(kn*14)*.008,kn,Zt.r*(1-(Zt.gone||0)));let Hn=Math.ceil(Zt.len*Fe/.024);for(let Ys=1;Ys<Hn;Ys++){let At=Zt.y-Zt.len*Fe*Ys/Hn;De(Zt.x+Math.sin(At*14)*.008,At,Zt.r*.52*(1-(Zt.gone||0)))}}}W.mc.update()}if(!K.clean&&!W.mask){let De=document.createElement("canvas");De.width=De.height=256,W.pen=De.getContext("2d"),W.pen.fillRect(0,0,256,256),W.mask=new ss(De),W.mask.colorSpace=qn}if(W.mask&&(K.ink.value=W.mask,we>0&&we<2.3)){let De=(jt/vn/2+.5)*256,Zt=(.5-be/vn/2)*256,Qe=W.pen.createRadialGradient(De,Zt,20,De,Zt,78),Fe=xn(we,1.45,2.1);Qe.addColorStop(0,"#ffff"),Qe.addColorStop(1,"#fff0"),W.pen.fillStyle=Qe,W.pen.fillRect(0,0,256,256),Fe>0&&(W.pen.globalAlpha=Fe*.5,W.pen.fillStyle="#fff",W.pen.fillRect(0,0,256,256),W.pen.globalAlpha=1),W.mask.needsUpdate=!0}for(let De of W.foam){let Zt=De.userData;tn(Zt.x,Zt.y)&&(Zt.life=Math.max(0,Zt.life-D*6));let Qe=Ke((qt-.06)*6,0,1)*Zt.life;De.visible=Qe>0&&we<1.9,De.scale.setScalar(Zt.s*Qe+1e-4),De.position.set(Zt.x,Zt.y-Math.max(0,qt-.2)*.014,.05-3*((Zt.x-.2)**2+(Zt.y-.33)**2))}let ri=Ke((xt-6.4)/.55,0,1);W.star.visible=ri>0&&ri<1,W.star.scale.setScalar(Math.sin(ri*Math.PI)*1.05+.001),W.star.rotation.z=ri*.9;for(let De of W.marks)!De.done&&xt>=De.at&&(De.done=!0,De.f());xt>7.55&&(K.clean=!0,K.ink.value=Wf,W.mask?.dispose(),Bt.wet.removeFromParent(),Bt.glob.removeFromParent(),Bt=null)}let Jn=new wa,Re=D=>{let F=i.getBoundingClientRect();Jn.setFromCamera(new St((D.clientX-F.left)/F.width*2-1,1-(D.clientY-F.top)/F.height*2),s);let K=Gt.concat(fe.flatMap(ot=>ot.root.visible?ot.hits.filter(ct=>ct.userData.leaf?ot.open>.5&&ct.visible:ot.leaf&&(ct===ot.leaf.book||ct===ot.man)?ot.open>.5&&ot.leaf.f>.5==(ct===ot.leaf.book):ct.userData.act==="disc"||ct.userData.act==="hub"?ot.disc.visible&&!ot.toss:ct===ot.man?ot.open>.5:!0):[])),W=Jn.intersectObjects(K,!1)[0],xt=W?.object.userData.leaf?{act:W.object.userData.act,i:W.object.userData.i,leaf:!0}:W?.object.userData;if(!W){let ot=Ze.find(ct=>!fe.includes(ct)&&ct.away>.9&&Jn.intersectObjects(ct.hits.slice(0,3),!1).length);if(ot)return{act:"shelved",id:ot.game.id}}return xt?.act==="back"&&fe[xt.i].game.github&&W.uv.x>.64&&W.uv.x<.95&&W.uv.y>.165&&W.uv.y<.222?{act:"github",i:xt.i}:xt},gn=()=>fe.forEach((D,F)=>D.hits.forEach(K=>{K.userData.i=F})),ii=D=>{let F=i.getBoundingClientRect();return new St((D.x-F.left)/F.width*2-1,1-(D.y-F.top)/F.height*2)},Je=(D,F)=>{let K=Jn.ray.origin,W=Jn.ray.direction,xt=D==="z"?(F-K.z)/W.z:(F-K.y)/W.y;return xt>0&&xt<40?new H().copy(W).multiplyScalar(xt).add(K):null},Pe=new H,He=new H,Br=new Nn;function ep(D,F,K){Pe.copy(D),V.worldToLocal(Pe);let W=vn*K/ht+.015;if(Math.abs(Pe.x)>1.36+W)return;He.set(0,0,1).applyQuaternion(F).applyQuaternion(Br.copy(V.quaternion).invert()),He.y+He.z<0&&He.negate(),He.x=0,He.y=Math.max(0,He.y),He.z=Math.max(0,He.z),He.normalize();let xt=ut/2+.02,ot=.03,ct=W*He.z,Jt=W*He.y,qt=!1;if(Pe.y-ct<xt&&Pe.z-Jt<ot){let We=(Pe.y-xt)*He.y+(Pe.z-ot)*He.z,Le=xt-(Pe.y-ct),Ae=ot-(Pe.z-Jt),we=.02;if(We<we){let le=we-We;Le<=le&&Le<=Ae?Pe.y+=Le:Ae<=le?Pe.z+=Ae:Pe.addScaledVector(He,le),qt=!0}}let xe=$+.02;Pe.z+Jt>ot&&Pe.z-Jt<ot+wt&&Pe.y-ct<xe&&(Pe.y=xe+ct,qt=!0),qt&&D.copy(V.localToWorld(Pe))}let yc=new Ge;function np(D){Jn.setFromCamera(ii(_||gt),s);let F=Je("z",1.25)||$i,K=-F.y,W=xn(K,-.3,.3),xt=xn(K,.06,.74),ot=xn(K,.08,.64),ct=Je("z",1.25+(Xt.z-1.25)*W)||F;{let xe=xt>0&&Je("y",Xt.y+.13);xe&&(ct.y+=(Xt.y+.13-ct.y)*xt,ct.x+=(xe.x-ct.x)*xt,ct.z+=Ke(xe.z-Xt.z,0,.5)*xt)}gt.c.near=xt,gt.near=xt,gt.x=_?.x??gt.x,gt.y=_?.y??gt.y;{let xe=gt.c,We=Ft.setFromMatrixPosition(xe.at.matrixWorld),Le=xt>.3||xe.open<.6||xe.empty?null:Je("z",We.z);gt.snug=Le?1-xn(Math.hypot(Le.x-We.x,Le.y-We.y),vn*.1,vn*1.5):0}let Jt=Dt.setFromEuler(Ee.set(-Math.PI/2*ot+.1*(1-ot),-.25*(1-ot),0)),qt=1-Math.exp(-17*D);if(gt.snug>0){let xe=Ft.setFromMatrixPosition(gt.c.at.matrixWorld);xe.z+=.16,ct.lerp(xe,gt.snug),Jt.slerp(Tt.setFromRotationMatrix(yc.extractRotation(gt.c.at.matrixWorld)),gt.snug)}$i.lerp(ct,qt),hs.slerp(Jt,qt)}function ou(D,F,K,W){D.in=D.grab=D.hold=0,D.go=null,Math.abs(W.x)<3.4&&(W.x=3.4*(Math.sign(W.x)||1)),D.toss={t:0,down:!1,p:F,q:K,v:W,a:new H(.35,.25,1).normalize(),w:-Math.sign(W.x)*(6+Math.abs(W.x)*1.4)},ft()}let ip=()=>gt&&gt.near>.35&&Math.abs($i.x-Xt.x)<.62*ht+.14;function sp(D){let F=_.c,K=i.getBoundingClientRect(),W=_.x-K.left-K.width/2,xt=2*j.z*Math.tan(14*Math.PI/180)/K.height,ot=Math.abs(W)*xt,ct=Math.abs(W)/K.width>.4?Math.sign(W):0;ct&&(hn=Ke(hn+ct*D*2.4,0,fe.length-1)),F.mx=W*xt*(j.z-.18)/j.z;let Jt=Ke(Math.round(hn+Math.sign(W)*(ot<1.42?ot/1.42:1+(ot-1.42)/.62)),0,fe.length-1),qt=fe.indexOf(F);if(Jt===qt)return;let xe=fe[Ln];fe.splice(qt,1),fe.splice(Jt,0,F),Ln=fe.indexOf(xe),gn(),t("swap")}let Mc=D=>{Re(D);let F=fe[Ln];return!!F&&Math.abs(hn-Ln)<.3&&Jn.intersectObjects(F.hits.filter(K=>!["disc","hub"].includes(K.userData.act)),!1).length>0};i.addEventListener("pointerdown",D=>{if(un||Bt||D.button)return;let F=Re(D),K=F&&fe[F.i]&&!fe[F.i].game.second&&(F.act==="hub"&&(_e==="open"||_e==="disc")&&F.i===Ln||/^(hub|disc)$/.test(F.act)&&U.disc===fe[F.i].game.id&&st>.5);if(_={grab:K?fe[F.i]:null,kind:F?.leaf&&_e==="open"&&F.i===Ln?"leaf":F?.act==="body"?"slide":K||F&&!("i"in F)?"press":_e==="disc"?"disc":_e==="shelf"&&(D.pointerType!=="touch"||Pi)&&Mc(D)?"flip":_e,x:D.clientX,y:D.clientY,x0:D.clientX,y0:D.clientY,p:hn,t:D.timeStamp,far:0,at:zt,tip:0},_.kind==="leaf"){let ot=_.leaf=fe[F.i],ct=i.getBoundingClientRect(),Jt=Ft.setFromMatrixPosition(ot.leaf.g.matrixWorld).project(s).x;_.hinge=ct.left+(Jt+1)/2*ct.width,_.a0=Kn(ot.leaf.f),_.reach=Math.max(40,Math.abs(D.clientX-_.hinge))*(_.a0>.5==D.clientX<_.hinge?1:1.02)}i.setPointerCapture(D.pointerId),ft();let W=_,xt=_e==="shelf"&&fe.length>1&&W.kind!=="press"&&W.kind!=="slide"&&F&&"i"in F?F:null;clearTimeout(zr),xt&&(zr=setTimeout(()=>{_!==W||W.far>6||un||_e!=="shelf"||(W.kind="move",Za(),W.c=fe[xt.i],Y=0,i.style.cursor="grabbing",navigator.vibrate?.(18),t("lift"),ft())},420))});let rp=D=>Mc({clientX:D.x0,clientY:D.y0}),zr=0;i.addEventListener("contextmenu",D=>D.preventDefault()),i.addEventListener("pointermove",D=>{if(!_){let ot=un?null:Re(D);i.style.cursor=ot?.act==="github"?"pointer":ot?.act==="body"||ot?.leaf&&_e==="open"&&ot.act==="disc"?"grab":ot&&!("i"in ot)?"pointer":ot&&(ot.act==="hub"&&_e!=="shelf"||/^(hub|disc)$/.test(ot.act)&&U.disc===fe[ot.i]?.game.id)?"grab":ot&&(_e==="disc"?ot.act==="disc"&&ot.i===Ln:_e!=="open"||ot.act!=="front")?_e==="disc"?"ew-resize":_e==="shelf"&&Mc(D)?"grab":"pointer":"default";return}let F=D.clientX-_.x,K=D.clientY-_.y,W=Math.max(.008,(D.timeStamp-_.t)/1e3),xt=Math.min(1,W/.045);if(_.sx=(_.sx||0)+(F/W-(_.sx||0))*xt,_.sy=(_.sy||0)+(K/W-(_.sy||0))*xt,_.x=D.clientX,_.y=D.clientY,_.t=D.timeStamp,_.far=Math.max(_.far,Math.hypot(D.clientX-_.x0,D.clientY-_.y0)),_.kind==="press"&&_.grab&&_.far>5){_.kind="pull";let ot=_.grab;$i.copy(ot.disc.position),hs.copy(ot.disc.quaternion),gt={c:ot,near:0,x:_.x,y:_.y},ot.in=0,i.style.cursor="grabbing",t("pull",ot.game.id),Za()}if(_.kind==="leaf"){if(_.far<5)return;let ot=(_.a0>.5?-1:1)*_.reach+D.clientX-_.x0;return _.leaf.leaf.hand=Math.acos(Ke(ot/_.reach,-1,1))/Math.PI,i.style.cursor="grabbing",ft()}if(_.kind==="slide")return zt=Ke(_.at+(D.clientX-_.x0)/(i.clientWidth*.3),-1,1),_.tip=Ke((_.y0-D.clientY)/120,-.25,1),i.style.cursor="grabbing",ft();if(_.kind==="move"||_.kind==="press"||_.kind==="pull")return ft();if(_.kind==="disc"&&(k=!1,zn+=F*.011,Bn+=K*.011,jn=F*.011/W*.6,ni=K*.011/W*.6,i.style.cursor="ew-resize"),(_.kind==="shelf"||_.kind==="flip")&&D.pointerType==="touch"&&!_.over&&_.far>14){let ot=Math.abs(D.clientY-_.y0)>Math.abs(D.clientX-_.x0)*1.4;if(_.over=!0,ot&&rp(_))return _.kind="over",Y=0,clearTimeout(zr),Pi=!Pi,t("turn",Pi),ft()}_.kind==="flip"&&_.far>6&&(Y+=F*.0105,i.style.cursor="grabbing"),_.kind==="shelf"&&(hn=Ke(_.p-(D.clientX-_.x0)/(i.clientHeight*.5),-.35,fe.length-.65)),ft()});let lu=D=>{if(!_)return;let F=_;if(_=null,clearTimeout(zr),F.leaf?.leaf.hand!=null){let K=F.leaf.leaf,W=K.hand,xt=D.timeStamp-F.t>110?0:F.sx||0,ot=0,ct=1;for(let Jt=0;Jt<24;Jt++){let qt=(ot+ct)/2;Kn(qt)<W?ot=qt:ct=qt}return K.f=ot,K.hand=null,i.style.cursor="default",t("leaf",xt<-350?1:xt>350?0:W>.5?1:0),ft()}if(F.kind==="pull"){let K=gt.c,W=ip()&&D.type==="pointerup",xt=!W&&gt.snug>.4,ot=2*Math.tan(14*Math.PI/180)*(s.position.z-1.25)/i.clientHeight,ct=D.type!=="pointerup"||D.timeStamp-F.t>110,Jt=ct?0:Ke((F.sx||0)*ot,-8,8),qt=ct?0:Ke(-(F.sy||0)*ot,-3,5),xe=!W&&!xt&&Math.abs(Jt)>2.4;W&&(K.in=1),gt=null,i.style.cursor="default",xe&&ou(K,$i.clone(),hs.clone(),new H(Jt,qt*.7+.9,.3)),t("drop",{id:K.game.id,home:W,back:xt,thrown:xe})}else if(F.kind==="move")i.style.cursor="default",t("order",{ids:fe.map(K=>K.game.id),id:F.c.game.id});else if(F.kind==="flip"&&F.far>6){let K=fe[Ln],W=Math.PI-.55,xt=.3+K.turn*W+Y,ot=Math.cos(xt)<0,ct=xt-.3-(ot?W:0);Y=Math.atan2(Math.sin(ct),Math.cos(ct)),K.turn=ot?1:0,Pi=ot,t("turn",ot)}else if(F.kind==="shelf"&&F.far>6)t("select",Ke(Math.round(hn+Math.sign(hn-F.p)*.25),0,fe.length-1));else if(F.far<=6&&D.type==="pointerup"){let K=Re(D);Ct[K?.act]&&(Ct[K.act].p=1),t("pick",K?{...K,act:K.act==="hub"?"disc":K.act}:null)}D.timeStamp-F.t>90&&(ni=jn=0),ft()};i.addEventListener("pointerup",lu),i.addEventListener("pointercancel",lu);let Sc=(D,F,K)=>{if(un||Bt||yi||gt)return;let W=i.getBoundingClientRect();Ve.set(Ke((F-W.left)/W.width*2-1,-1,1),Ke(1-(K-W.top)/W.height*2,-1,1));let xt=Be;Be=Ke(Be+D,0,1),Be<.02&&(Be=0),!xt!=!Be&&t("near",Be>0),ft()},Za=()=>{Be&&(Be=0,t("near",!1),ft())};i.addEventListener("wheel",D=>{D.preventDefault(),Sc(-Ke(D.deltaY*(D.deltaMode?30:1),-140,140)/900,D.clientX,D.clientY)},{passive:!1}),i.addEventListener("pointermove",D=>{Be&&!_&&Sc(0,D.clientX,D.clientY)});let kr=0;return i.addEventListener("touchstart",D=>{D.touches.length===2&&(_=null,clearTimeout(zr),kr=Math.hypot(D.touches[0].clientX-D.touches[1].clientX,D.touches[0].clientY-D.touches[1].clientY))},{passive:!0}),i.addEventListener("touchmove",D=>{if(D.touches.length!==2||!kr)return;let[F,K]=D.touches,W=Math.hypot(F.clientX-K.clientX,F.clientY-K.clientY);Sc((W-kr)/320,(F.clientX+K.clientX)/2,(F.clientY+K.clientY)/2),kr=W},{passive:!0}),i.addEventListener("touchend",()=>{kr=0}),{async games(D,F,K){hc.clear(),o.unfake(Ze.map(ct=>ct.shade.material));for(let ct of Ze)n.remove(ct.root,ct.disc,ct.shade,ct.man);Ze=D.map(dv),fe=[];for(let ct of Ze){ct.shade=new Ht(new cn(1,1),new mn({map:f,transparent:!0,depthWrite:!1})),ct.shade.rotation.x=-Math.PI/2,o.fake(ct.shade.material,.35),n.add(ct.root,ct.disc,ct.shade,ct.man);for(let Jt of[ct.root,ct.disc,ct.man])o.solid(Jt)}Z(pt),this.order(F),await Promise.all(["700 20px Condensed","500 20px Condensed","800 20px Stencil","700 20px Pixel","500 20px Pixel"].map(ct=>document.fonts.load(ct))),oe(),pe=null;let W=Ze,xt=Math.max(0,Ze.findIndex(ct=>ct.game.id===K)),ot=Ze.map((ct,Jt)=>[Math.abs(Jt-xt),ct]).sort((ct,Jt)=>ct[0]-Jt[0]).map(ct=>ct[1]);await ot[0]?.show(),await Promise.all(ot.slice(1).map(ct=>ct.show())),Ze===W&&(await ot[0]?.paint(),await Promise.all(ot.slice(1).map(ct=>ct.paint())),ft())},cover(D,F){let K=Ze.find(xt=>xt.game.id===D),W=F&&K?.leaf?K.leaf.tex[1]:K?.leaf?K.leaf.tex[0]:K?.man.material[5].map;try{return W?.image.toDataURL("image/jpeg",.92)||""}catch{return""}},set(D){("mode"in D&&D.mode!==_e||"sel"in D&&D.sel!==Ln||D.reading)&&Za(),"side"in D&&Ze.forEach((F,K)=>{F.side=F.game.id===D.side.id?D.side.at:0}),"sel"in D&&(Ln=D.sel),"mode"in D&&D.mode!==_e&&(_e=D.mode,_e==="disc"&&gt?(Bn=.05,zn=-.25,ni=jn=0,k=!1):_e==="disc"&&(Bn=.12,zn=-Math.PI*2-.3,ni=jn=0,k=!0)),"turned"in D&&(Pi=D.turned),"night"in D&&(Ue<0&&(sn=D.night?1:0),Ue=D.night?1:0),D.deck&&(U=D.deck),"reading"in D&&(yi=D.reading),D.is&&Ze.forEach(F=>{Object.assign(F,D.is[F.game.id]),Bt||(F.ink.value=F.clean?Wf:jf)}),ft()},order(D){if(_?.kind==="move"||D.length===fe.length&&D.every((ot,ct)=>fe[ct]?.game.id===ot))return;let F=fe;fe=D.map(ot=>Ze.find(ct=>ct.game.id===ot)).filter(Boolean);let K=!F.length,W=()=>{for(let ot of B)ot.gap=Ze.some(ct=>ct.game.kind===ot.kind&&!fe.includes(ct))?1:0},xt=Math.max(-1,...Ze.filter(ot=>!fe.includes(ot)&&ot.away<.54).map(ot=>ot.ix));Ze.forEach(ot=>{let ct=fe.indexOf(ot),Jt=ct>=0;K&&(ot.away=Jt?0:1,ot.ix=ct),Jt&&!F.includes(ot)&&ot.away>=.54&&(ot.ix=xt<0?ct:xt+1+ct)});{let ot=fe.map(X).sort((ct,Jt)=>ct-Jt);fe.forEach((ct,Jt)=>{ct.rank=ot[Jt]})}K&&W(),gn(),ft()},flip(D){_e!=="disc"||Bt||(k=!1,ni=0,jn=D*Math.PI*1.6,ft())},tilt(D,F){if(!(un||Bt||_||gt||yi||!fe.length)){if(_e==="disc"){if(k&&Math.abs(zn+.3)>.06)return;k=!1,ni=jn=0,Bn=Ke(Bn+D,-1.2,1.2),zn+=F}else if(_e==="shelf")Ki=Ke(Ki+D,-.3,.3),Li=Ke(Li+F,-.75,.75);else return;ft()}},spit(D,F){let K=Math.PI-.18;Bt={...qs(),t0:performance.now(),marks:D,hand:F,x0:F?Bn:.12,y0:F?K+Math.atan2(Math.sin(zn-K),Math.cos(zn-K)):-.3},k=!1,ni=jn=0,fe[Ln].disc.add(Bt.wet),o.compile(n),Bt.t0=performance.now(),ft()},enter(D){Za(),ze=0,ni=jn=0,un={t0:performance.now(),marks:D},ft()},reset(){un=null,ft()},laid:()=>(Ze.find(D=>D.game.id===U.disc)?.in??1)>=.999,shut:()=>st<=.001,toss(D){let F=Ze.find(K=>K.game.id===D);F&&ou(F,Xt.clone(),kt.clone(),new H(-2.5*Math.max(.75,ht),2.1,.55))},press(D){Ct[D]&&(Ct[D].p=1),ft()},fx:o,wake:ft,wear(D){Z(pt=D),ft()}}}return up(pv);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
