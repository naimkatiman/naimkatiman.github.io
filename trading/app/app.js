/* three.js r188, MIT, https://threejs.org/license. Source: trading/_src/app */
var zp=0,Zu=1,Hp=2;var Tr=1,Gp=2,Po=3,Qi=0,qn=1,nn=2,Ar=0,Lo=1,Ga=2,Ku=3,Ju=4,Vp=5;var Rr=100,Wp=101,qp=102,Xp=103,Yp=104,$p=200,Zp=201,Kp=202,Jp=203,ju=204,Qu=205,jp=206,Qp=207,em=208,tm=209,nm=210,im=211,sm=212,rm=213,om=214,rc=0,oc=1,ac=2,co=3,lc=4,cc=5,ho=6,hc=7,Uc=0,am=1,lm=2,Mi=0,ef=1,tf=2,nf=3,sf=4,rf=5,of=6,af=7,Lu="attached",cm="detached",lf=300,As=301,$s=302,Va=303,Wa=304,Zi=1e3,mi=1001,uo=1002,Ht=1003,No=1004;var qa=1005;var Vt=1006,Fc=1007;var es=1008;var ii=1009,cf=1010,hf=1011,Do=1012,Oc=1013,Oi=1014,Nn=1015,bn=1016,Bc=1017,kc=1018,Cr=1020,uf=35902,ff=35899,df=1021,pf=1022,Si=1023,Ki=1026,ts=1027,Zs=1028,zc=1029,ns=1030,Hc=1031;var Gc=1033,Xa=33776,Ya=33777,$a=33778,Za=33779,Vc=35840,Wc=35841,qc=35842,Xc=35843,Yc=36196,$c=37492,Zc=37496,Kc=37488,Jc=37489,Ka=37490,jc=37491,Qc=37808,eh=37809,th=37810,nh=37811,ih=37812,sh=37813,rh=37814,oh=37815,ah=37816,lh=37817,ch=37818,hh=37819,uh=37820,fh=37821,dh=36492,ph=36494,mh=36495,gh=36283,xh=36284,Ja=36285,_h=36286;var fr=2300,dr=2301,ic=2302,Nu=2303,Du=2400,Uu=2401,Fu=2402,hm=2500;var mf=0,ja=1,Uo=2,um=3200;var Qa=0,fm=1,Rs="",Xt="srgb",Gn="srgb-linear",fa="linear",Pt="srgb";var sc=7680;var dm=519,pm=512,mm=513,gm=514,gf=515,xm=516,_m=517,xf=518,_f=519,yf=35044,vf=35048;var Mf="300 es",gi=2e3,fo=2001;function Eg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Tg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tg.Float16Array=Float16Array);function Ag(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function po(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ym(){let i=po("canvas");return i.style.display="block",i}var Gd={},mo=null;function da(...i){let e="THREE."+i.shift();mo?mo("log",e,...i):console.log(e,...i)}function vm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=vm(i);let e="THREE."+i.shift();if(mo)mo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=vm(i);let e="THREE."+i.shift();if(mo)mo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function xi(...i){let e=i.join(" ");e in Gd||(Gd[e]=!0,nt(...i))}function Mm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Sm={[rc]:rc,[ac]:ho,[lc]:lc,[co]:cc,[oc]:oc,[ho]:ac,[hc]:hc,[cc]:co},Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vd=1234567,la=Math.PI/180,pr=180/Math.PI;function Bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Sf(i,e){return(i%e+e)%e}function Rg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Cg(i,e,t){return i!==e?(t-i)/(e-i):0}function ca(i,e,t){return(1-t)*i+t*e}function Ig(i,e,t,n){return ca(i,e,1-Math.exp(-t*n))}function Pg(i,e=1){return e-Math.abs(Sf(i,e*2)-e)}function Lg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ng(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Dg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ug(i,e){return i+Math.random()*(e-i)}function Fg(i){return i*(.5-Math.random())}function Og(i){i!==void 0&&(Vd=i);let e=Vd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bg(i){return i*la}function kg(i){return i*pr}function zg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Hg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function el(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Gg(i,e,t,n,s){let r=Math.cos,o=Math.sin,l=r(t/2),a=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(l*h,a*u,a*f,l*c);break;case"YZY":i.set(a*f,l*h,a*u,l*c);break;case"ZXZ":i.set(a*u,a*f,l*h,l*c);break;case"XZX":i.set(l*h,a*m,a*d,l*c);break;case"YXY":i.set(a*d,l*h,a*m,l*c);break;case"ZYZ":i.set(a*m,a*d,l*h,l*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function wf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Fo={DEG2RAD:la,RAD2DEG:pr,generateUUID:Bi,clamp:pt,euclideanModulo:Sf,mapLinear:Rg,inverseLerp:Cg,lerp:ca,damp:Ig,pingpong:Pg,smoothstep:Lg,smootherstep:Ng,randInt:Dg,randFloat:Ug,randFloatSpread:Fg,seededRandom:Og,degToRad:Bg,radToDeg:kg,isPowerOfTwo:zg,ceilPowerOfTwo:Hg,floorPowerOfTwo:el,setQuaternionFromProperEuler:Gg,normalize:wf,denormalize:bf},Ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(u!==x||a!==f||c!==d||h!==m){let p=a*f+c*d+h*m+u*x;p<0&&(f=-f,d=-d,m=-m,x=-x,p=-p);let g=1-l;if(p<.9995){let v=Math.acos(p),w=Math.sin(v);g=Math.sin(g*v)/w,l=Math.sin(l*v)/w,a=a*g+f*l,c=c*g+d*l,h=h*g+m*l,u=u*g+x*l}else{a=a*g+f*l,c=c*g+d*l,h=h*g+m*l,u=u*g+x*l;let v=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=v,c*=v,h*=v,u*=v}}e[t]=a,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=l*m+h*u+a*d-c*f,e[t+1]=a*m+h*f+c*u-l*d,e[t+2]=c*m+h*d+l*f-a*u,e[t+3]=h*m-l*u-a*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),f=a(n/2),d=a(s/2),m=a(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],c=t[2],h=t[6],u=t[10],f=n+l+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-a)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>l&&n>u){let d=2*Math.sqrt(1+n-l-u);this._w=(h-a)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(l>u){let d=2*Math.sqrt(1+l-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(a+h)/d}else{let d=2*Math.sqrt(1+u-n-l);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(a+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,c=t._z,h=t._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,t=Math.sin(t*c)/h,this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*s-l*n),h=2*(l*t-r*s),u=2*(r*n-o*t);return this.x=t+a*c+o*u-l*h,this.y=n+a*h+l*c-r*u,this.z=s+a*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return iu.copy(this).projectOnVector(e),this.sub(iu)}reflect(e){return this.sub(iu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},iu=new D,Wd=new zt,ut=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c)}set(e,t,n,s,r,o,l,a,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],p=s[3],g=s[6],v=s[1],w=s[4],y=s[7],E=s[2],b=s[5],_=s[8];return r[0]=o*x+l*v+a*E,r[3]=o*p+l*w+a*b,r[6]=o*g+l*y+a*_,r[1]=c*x+h*v+u*E,r[4]=c*p+h*w+u*b,r[7]=c*g+h*y+u*_,r[2]=f*x+d*v+m*E,r[5]=f*p+d*w+m*b,r[8]=f*g+d*y+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8];return t*o*h-t*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8],u=h*o-l*c,f=l*a-h*r,d=c*r-o*a,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(l*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*a)*x,e[5]=(s*r-l*t)*x,e[6]=d*x,e[7]=(n*a-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+e,-s*c,s*a,-s*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(su.makeScale(e,t)),this}rotate(e){return xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(su.makeRotation(-e)),this}translate(e,t){return xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},su=new ut,qd=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xd=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vg(){let i={enabled:!0,workingColorSpace:Gn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pt&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(s.r=lo(s.r),s.g=lo(s.g),s.b=lo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gn]:{primaries:e,whitePoint:n,transfer:fa,toXYZ:qd,fromXYZ:Xd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:qd,fromXYZ:Xd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}var xt=Vg();function gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $r,uc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$r===void 0&&($r=po("canvas")),$r.width=e.width,$r.height=e.height;let s=$r.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=po("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gs(t[n]/255)*255):t[n]=gs(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wg=0,go=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(ru(s[o].image)):r.push(ru(s[o]))}else r=ru(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ru(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var qg=0,ou=new D,pn=class i extends Ji{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mi,s=mi,r=Vt,o=es,l=Si,a=ii,c=i.DEFAULT_ANISOTROPY,h=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Bi(),this.name="",this.source=new go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ou).x}get height(){return this.source.getSize(ou).y}get depth(){return this.source.getSize(ou).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zi:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zi:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=lf;pn.DEFAULT_ANISOTROPY=1;var mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,a=e.elements,c=a[0],h=a[4],u=a[8],f=a[1],d=a[5],m=a[9],x=a[2],p=a[6],g=a[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,y=(d+1)/2,E=(g+1)/2,b=(h+f)/4,_=(u+x)/4,M=(m+p)/4;return w>y&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=_/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=M/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fc=class extends Ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=e,a.height=t,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new go(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends fc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pa=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dc=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var rt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,l,a,c,h,u,f,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c,h,u,f,d,m,x,p)}set(e,t,n,s,r,o,l,a,c,h,u,f,d,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Zr.setFromMatrixColumn(e,0).length(),r=1/Zr.setFromMatrixColumn(e,1).length(),o=1/Zr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=l*h,x=l*u;t[0]=a*h,t[4]=-a*u,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-l*a,t[2]=x-f*c,t[6]=m+d*c,t[10]=o*a}else if(e.order==="YXZ"){let f=a*h,d=a*u,m=c*h,x=c*u;t[0]=f+x*l,t[4]=m*l-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-l,t[2]=d*l-m,t[6]=x+f*l,t[10]=o*a}else if(e.order==="ZXY"){let f=a*h,d=a*u,m=c*h,x=c*u;t[0]=f-x*l,t[4]=-o*u,t[8]=m+d*l,t[1]=d+m*l,t[5]=o*h,t[9]=x-f*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=l*h,x=l*u;t[0]=a*h,t[4]=m*c-d,t[8]=f*c+x,t[1]=a*u,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let f=o*a,d=o*c,m=l*a,x=l*c;t[0]=a*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-l*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*a,d=o*c,m=l*a,x=l*c;t[0]=a*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=l*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xg,e,Yg)}lookAt(e,t,n){let s=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Bs.crossVectors(n,ci),Bs.lengthSq()===0&&(Math.abs(n.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Bs.crossVectors(n,ci)),Bs.normalize(),El.crossVectors(ci,Bs),s[0]=Bs.x,s[4]=El.x,s[8]=ci.x,s[1]=Bs.y,s[5]=El.y,s[9]=ci.y,s[2]=Bs.z,s[6]=El.z,s[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],v=n[3],w=n[7],y=n[11],E=n[15],b=s[0],_=s[4],M=s[8],P=s[12],I=s[1],U=s[5],B=s[9],N=s[13],V=s[2],ne=s[6],ie=s[10],H=s[14],Q=s[3],F=s[7],K=s[11],pe=s[15];return r[0]=o*b+l*I+a*V+c*Q,r[4]=o*_+l*U+a*ne+c*F,r[8]=o*M+l*B+a*ie+c*K,r[12]=o*P+l*N+a*H+c*pe,r[1]=h*b+u*I+f*V+d*Q,r[5]=h*_+u*U+f*ne+d*F,r[9]=h*M+u*B+f*ie+d*K,r[13]=h*P+u*N+f*H+d*pe,r[2]=m*b+x*I+p*V+g*Q,r[6]=m*_+x*U+p*ne+g*F,r[10]=m*M+x*B+p*ie+g*K,r[14]=m*P+x*N+p*H+g*pe,r[3]=v*b+w*I+y*V+E*Q,r[7]=v*_+w*U+y*ne+E*F,r[11]=v*M+w*B+y*ie+E*K,r[15]=v*P+w*N+y*H+E*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],p=e[11],g=e[15],v=a*d-c*f,w=l*d-c*u,y=l*f-a*u,E=o*d-c*h,b=o*f-a*h,_=o*u-l*h;return t*(x*v-p*w+g*y)-n*(m*v-p*E+g*b)+s*(m*w-x*E+g*_)-r*(m*y-x*b+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],c=e[6],h=e[10];return t*(o*h-l*c)-n*(r*h-l*a)+s*(r*c-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],p=e[14],g=e[15],v=t*l-n*o,w=t*a-s*o,y=t*c-r*o,E=n*a-s*l,b=n*c-r*l,_=s*c-r*a,M=h*x-u*m,P=h*p-f*m,I=h*g-d*m,U=u*p-f*x,B=u*g-d*x,N=f*g-d*p,V=v*N-w*B+y*U+E*I-b*P+_*M;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ne=1/V;return e[0]=(l*N-a*B+c*U)*ne,e[1]=(s*B-n*N-r*U)*ne,e[2]=(x*_-p*b+g*E)*ne,e[3]=(f*b-u*_-d*E)*ne,e[4]=(a*I-o*N-c*P)*ne,e[5]=(t*N-s*I+r*P)*ne,e[6]=(p*y-m*_-g*w)*ne,e[7]=(h*_-f*y+d*w)*ne,e[8]=(o*B-l*I+c*M)*ne,e[9]=(n*I-t*B-r*M)*ne,e[10]=(m*b-x*y+g*v)*ne,e[11]=(u*y-h*b-d*v)*ne,e[12]=(l*P-o*U-a*M)*ne,e[13]=(t*U-n*P+s*M)*ne,e[14]=(x*w-m*E-p*v)*ne,e[15]=(h*E-u*w+f*v)*ne,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,a=e.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,c=r+r,h=o+o,u=l+l,f=r*c,d=r*h,m=r*u,x=o*h,p=o*u,g=l*u,v=a*c,w=a*h,y=a*u,E=n.x,b=n.y,_=n.z;return s[0]=(1-(x+g))*E,s[1]=(d+y)*E,s[2]=(m-w)*E,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(f+g))*b,s[6]=(p+v)*b,s[7]=0,s[8]=(m+w)*_,s[9]=(p-v)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Zr.set(s[0],s[1],s[2]).length(),l=Zr.set(s[4],s[5],s[6]).length(),a=Zr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ci.copy(this);let c=1/o,h=1/l,u=1/a;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=h,Ci.elements[5]*=h,Ci.elements[6]*=h,Ci.elements[8]*=u,Ci.elements[9]*=u,Ci.elements[10]*=u,t.setFromRotationMatrix(Ci),n.x=o,n.y=l,n.z=a,this}makePerspective(e,t,n,s,r,o,l=gi,a=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,x;if(a)m=r/(o-r),x=o*r/(o-r);else if(l===gi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(l===fo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=gi,a=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,x;if(a)m=1/(o-r),x=o/(o-r);else if(l===gi)m=-2/(o-r),x=-(o+r)/(o-r);else if(l===fo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zr=new D,Ci=new rt,Xg=new D(0,0,0),Yg=new D(1,1,1),Bs=new D,El=new D,ci=new D,Yd=new rt,$d=new zt,Ln=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $d.setFromEuler(this),this.setFromQuaternion($d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var xo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$g=0,Zd=new D,Kr=new zt,cs=new rt,Tl=new D,Jo=new D,Zg=new D,Kg=new zt,Kd=new D(1,0,0),Jd=new D(0,1,0),jd=new D(0,0,1),Qd={type:"added"},Jg={type:"removed"},Jr={type:"childadded",child:null},au={type:"childremoved",child:null},lu=!0,cu=!0,tn=class i extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Ln,n=new zt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new ut}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=lu,this.matrixWorldAutoUpdate=cu,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.premultiply(Kr),this}rotateX(e){return this.rotateOnAxis(Kd,e)}rotateY(e){return this.rotateOnAxis(Jd,e)}rotateZ(e){return this.rotateOnAxis(jd,e)}translateOnAxis(e,t){return Zd.copy(e).applyQuaternion(this.quaternion),this.position.add(Zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kd,e)}translateY(e){return this.translateOnAxis(Jd,e)}translateZ(e){return this.translateOnAxis(jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tl.copy(e):Tl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(Jo,Tl,this.up):cs.lookAt(Tl,Jo,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),Kr.setFromRotationMatrix(cs),this.quaternion.premultiply(Kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qd),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jg),au.child=e,this.dispatchEvent(au),au.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cs.multiply(e.parent.matrixWorld)),e.applyMatrix4(cs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qd),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,e,Zg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,Kg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];r(e.shapes,u)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cu=e}};tn.DEFAULT_UP=new D(0,1,0);var wt=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},jg={type:"move"},_o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(jg)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},ar={h:0,s:0,l:0};function hu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=Sf(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=hu(o,r,e+1/3),this.g=hu(o,r,e),this.b=hu(o,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=bm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return xt.workingToColorSpace(In.copy(this),e),Math.round(pt(In.r*255,0,255))*65536+Math.round(pt(In.g*255,0,255))*256+Math.round(pt(In.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(In.copy(this),t);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case n:a=(s-r)/u+(s<r?6:0);break;case s:a=(r-n)/u+2;break;case r:a=(n-s)/u+4;break}a/=6}return e.h=a,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Xt){xt.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,s=In.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(ar),Ii.s===0&&(Ii.h=ar.h),ar.s===0&&(ar.h=Ii.h);let n=ca(Ii.h,ar.h,t),s=ca(Ii.s,ar.s,t),r=ca(Ii.l,ar.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Ve;Ve.NAMES=bm;var ma=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mr=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pi=new D,hs=new D,uu=new D,us=new D,jr=new D,Qr=new D,ep=new D,fu=new D,du=new D,pu=new D,mu=new mt,gu=new mt,xu=new mt,ga=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pi.subVectors(e,t),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pi.subVectors(s,t),hs.subVectors(n,t),uu.subVectors(e,t);let o=Pi.dot(Pi),l=Pi.dot(hs),a=Pi.dot(uu),c=hs.dot(hs),h=hs.dot(uu),u=o*c-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*a-l*h)*f,m=(o*h-l*a)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(e,t,n,s,r,o,l,a){return this.getBarycoord(e,t,n,s,us)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,us.x),a.addScaledVector(o,us.y),a.addScaledVector(l,us.z),a)}static getInterpolatedAttribute(e,t,n,s,r,o){return mu.setScalar(0),gu.setScalar(0),xu.setScalar(0),mu.fromBufferAttribute(e,t),gu.fromBufferAttribute(e,n),xu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(mu,r.x),o.addScaledVector(gu,r.y),o.addScaledVector(xu,r.z),o}static isFrontFacing(e,t,n,s){return Pi.subVectors(n,t),hs.subVectors(e,t),Pi.cross(hs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),Pi.cross(hs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,l;jr.subVectors(s,n),Qr.subVectors(r,n),fu.subVectors(e,n);let a=jr.dot(fu),c=Qr.dot(fu);if(a<=0&&c<=0)return t.copy(n);du.subVectors(e,s);let h=jr.dot(du),u=Qr.dot(du);if(h>=0&&u<=h)return t.copy(s);let f=a*u-h*c;if(f<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),t.copy(n).addScaledVector(jr,o);pu.subVectors(e,r);let d=jr.dot(pu),m=Qr.dot(pu);if(m>=0&&d<=m)return t.copy(r);let x=d*c-a*m;if(x<=0&&c>=0&&m<=0)return l=c/(c-m),t.copy(n).addScaledVector(Qr,l);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return ep.subVectors(r,s),l=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(ep,l);let g=1/(p+x+f);return o=x*g,l=f*g,t.copy(n).addScaledVector(jr,o).addScaledVector(Qr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Li):Li.fromBufferAttribute(r,o),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Al.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Al.copy(n.boundingBox)),Al.applyMatrix4(e.matrixWorld),this.union(Al)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(jo),Rl.subVectors(this.max,jo),eo.subVectors(e.a,jo),to.subVectors(e.b,jo),no.subVectors(e.c,jo),!_u(Qg,eo,to,no,Rl)))return!1;ks.subVectors(to,eo),zs.subVectors(no,to),lr.subVectors(eo,no);let t=[0,-ks.z,ks.y,0,-zs.z,zs.y,0,-lr.z,lr.y,ks.z,0,-ks.x,zs.z,0,-zs.x,lr.z,0,-lr.x,-ks.y,ks.x,0,-zs.y,zs.x,0,-lr.y,lr.x,0];return _u(t,eo,to,no,Rl)?(Cl.crossVectors(ks,zs),t=[Cl.x,Cl.y,Cl.z],_u(t,eo,to,no,Rl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fs=[new D,new D,new D,new D,new D,new D,new D,new D],Li=new D,Al=new mn,eo=new D,to=new D,no=new D,ks=new D,zs=new D,lr=new D,jo=new D,Rl=new D,Cl=new D,cr=new D,Qg=[1,0,0,0,1,0,0,0,1];function _u(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cr.fromArray(i,r);let l=s.x*Math.abs(cr.x)+s.y*Math.abs(cr.y)+s.z*Math.abs(cr.z),a=e.dot(cr),c=t.dot(cr),h=n.dot(cr);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var cn=new D,Il=new Ae,ex=0,Tt=class extends Ji{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ex++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yf,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?yh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Il.fromBufferAttribute(this,t),Il.applyMatrix3(e),this.setXY(t,Il.x,Il.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wf(e,this.array)}};var yo=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vo=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},tx=new mn,Qo=new D,yu=new D,ti=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):tx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qo.subVectors(e,this.center);let t=Qo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qo.copy(e.center).add(yu)),this.expandByPoint(Qo.copy(e.center).sub(yu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nx=0,pi=new rt,vu=new tn,io=new D,hi=new mn,ea=new mn,Xi=new D,Pl=new D,Ll=new D,Lt=class i extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Eg(e)?vo:yo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return vu.lookAt(e),vu.updateMatrix(),this.applyMatrix4(vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(Pl.addVectors(this.boundingBox.min,hi.min),Ll.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Pl),this.boundingBox.expandByPoint(Ll)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];ea.setFromBufferAttribute(l),this.morphTargetsRelative?(Pl.addVectors(hi.min,ea.min),Ll.addVectors(hi.max,ea.max),hi.expandByPoint(Pl),hi.expandByPoint(Ll)):(hi.expandByPoint(ea.min),hi.expandByPoint(ea.max))}hi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Xi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xi));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Xi.fromBufferAttribute(l,c),a&&(io.fromBufferAttribute(e,c),Xi.add(io)),s=Math.max(s,n.distanceToSquared(Xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Tt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)l[P]=new D,a[P]=new D;let h=new D,u=new D,f=new D,d=new Ae,m=new Ae,x=new Ae,p=new D,g=new D;function v(P,I,U){c[P]=c[I]=c[U]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,U),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,I),x.fromBufferAttribute(r,U),u.sub(h),f.sub(h),m.sub(d),x.sub(d);let B=1/(m.x*x.y-x.x*m.y);isFinite(B)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(B),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(B),l[P].add(p),l[I].add(p),l[U].add(p),a[P].add(g),a[I].add(g),a[U].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let P=0,I=w.length;P<I;++P){let U=w[P],B=U.start,N=U.count;for(let V=B,ne=Math.min(e.count,B+N);V<ne;V+=3)v(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let y=new D,E=new D,b=new D,_=new D;function M(P){b.fromBufferAttribute(s,P),_.copy(b);let I=l[P];y.copy(I),y.sub(b.multiplyScalar(b.dot(I))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),E.crossVectors(_,I);let B=E.dot(a[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,B)}for(let P=0,I=n.count;P<I;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,l=new D,a=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,m),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),l.add(h),a.add(h),c.add(h),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xi.fromBufferAttribute(e,t),Xi.normalize(),e.setXYZ(t,Xi.x,Xi.y,Xi.z)}toNonIndexed(){function e(l,a){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(a.length*h),d=0,m=0;for(let x=0,p=a.length;x<p;x++){l.isInterleavedBufferAttribute?d=a[x]*l.data.stride+l.offset:d=a[x]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new Tt(f,h,u)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=e(a,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);a.push(d)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let c=n[a];e.data.attributes[a]=c.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[a]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yf,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=tp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=tp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function tp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Bi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Hn=new D,So=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?yh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){da("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){da("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wf(e,this.data.array)}},Mu=new D,ix=new D,sx=new ut,yn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Mu.subVectors(n,t).cross(ix.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Mu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sx.getNormalMatrix(e),s=this.coplanarPoint(Mu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rx=0,Vn=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=Lo,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ju,this.blendDst=Qu,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sc,this.stencilZFail=sc,this.stencilZPass=sc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ds=new D,Su=new D,Nl=new D,Dl=new D,Ws=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Su.copy(e).add(t).multiplyScalar(.5),Nl.copy(t).sub(e).normalize(),Dl.copy(this.origin).sub(Su);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Nl),l=Dl.dot(this.direction),a=-Dl.dot(Nl),c=Dl.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*a-l,f=o*l-a,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*l)+f*(o*u+f+2*a)+c}else f=r,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*a)+c;else f=-r,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*a)+c;else f<=-m?(u=Math.max(0,-(-o*r+l)),f=u>0?-r:Math.min(Math.max(-r,-a),r),d=-u*u+f*(f+2*a)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-a),r),d=f*(f+2*a)+c):(u=Math.max(0,-(o*r+l)),f=u>0?r:Math.min(Math.max(-r,-a),r),d=-u*u+f*(f+2*a)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Su).addScaledVector(Nl,f),d}intersectSphere(e,t){if(e.radius<0)return null;ds.subVectors(e.center,this.origin);let n=ds.dot(this.direction),s=ds.dot(ds)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(e.min.z-f.z)*u,a=(e.max.z-f.z)*u):(l=(e.max.z-f.z)*u,a=(e.min.z-f.z)*u),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,x=t.y-o.y,p=t.z-o.z,g=n.x-o.x,v=n.y-o.y,w=n.z-o.z,y=Math.abs(a),E=Math.abs(c),b=Math.abs(h),_,M,P,I,U,B,N,V,ne,ie,H,Q;if(y>=E&&y>=b?(P=a,B=u,ne=m,Q=g,a>=0?(_=c,M=h,I=f,U=d,N=x,V=p,ie=v,H=w):(_=h,M=c,I=d,U=f,N=p,V=x,ie=w,H=v)):E>=b?(P=c,B=f,ne=x,Q=v,c>=0?(_=h,M=a,I=d,U=u,N=p,V=m,ie=w,H=g):(_=a,M=h,I=u,U=d,N=m,V=p,ie=g,H=w)):(P=h,B=d,ne=p,Q=w,h>=0?(_=a,M=c,I=u,U=f,N=m,V=x,ie=g,H=v):(_=c,M=a,I=f,U=u,N=x,V=m,ie=v,H=g)),P===0)return null;let F=_/P,K=M/P,pe=1/P,$=I-F*B,Ie=U-K*B,L=N-F*ne,re=V-K*ne,Z=ie-F*Q,te=H-K*Q,ee=Z*re-te*L,_e=$*te-Ie*Z,Se=L*Ie-re*$;if(s){if(ee<0||_e<0||Se<0)return null}else if((ee<0||_e<0||Se<0)&&(ee>0||_e>0||Se>0))return null;let Ee=ee+_e+Se;if(Ee===0)return null;let Ue=pe*(ee*B+_e*ne+Se*Q);return(Ee>0?Ue<0:Ue>0)?null:this.at(Ue/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},np=new rt,hr=new Ws,Ul=new ti,ip=new D,Fl=new D,Ol=new D,Bl=new D,sp=new D,rp=new D,op=new D,kl=new Ae,zl=new Ae,Hl=new Ae,bu=new mt,Gl=new mt,ap=new D,Vl=new D,ot=class extends tn{constructor(e=new Lt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){Gl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=a[c];u!==0&&(bu.fromBufferAttribute(o[c],t),l?Gl.addScaledVector(bu,u):Gl.addScaledVector(bu.sub(n),u))}n.add(Gl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ul.copy(n.boundingSphere),Ul.applyMatrix4(r),hr.copy(e.ray).recast(e.near),!(Ul.containsPoint(hr.origin)===!1&&(hr.intersectSphere(Ul,ip)===null||hr.origin.distanceToSquared(ip)>(e.far-e.near)**2))&&(np.copy(r).invert(),hr.copy(e.ray).applyMatrix4(np),!(n.boundingBox!==null&&hr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=o[p.materialIndex],v=Math.max(p.start,d.start),w=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,E=w;y<E;y+=3){let b=l.getX(y),_=l.getX(y+1),M=l.getX(y+2);s=Wl(this,g,e,n,c,h,u,b,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let v=l.getX(p),w=l.getX(p+1),y=l.getX(p+2);s=Wl(this,o,e,n,c,h,u,v,w,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=o[p.materialIndex],v=Math.max(p.start,d.start),w=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,E=w;y<E;y+=3){let b=y,_=y+1,M=y+2;s=Wl(this,g,e,n,c,h,u,b,_,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let v=p,w=p+1,y=p+2;s=Wl(this,o,e,n,c,h,u,v,w,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function ox(i,e,t,n,s,r,o,l){let a;if(e.side===qn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,e.side===Qi,l),a===null)return null;Vl.copy(l),Vl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Vl);return c<t.near||c>t.far?null:{distance:c,point:Vl.clone(),object:i}}function Wl(i,e,t,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,Fl),i.getVertexAttribute("position",a,Ol),i.getVertexAttribute("position",c,Bl);let h=ox(i,e,t,n,Fl,Ol,Bl,ap);if(h){let u=new D;ga.getBarycoord(ap,Fl,Ol,Bl,u),s&&(i.getVertexAttribute("uv",l,kl),i.getVertexAttribute("uv",a,zl),i.getVertexAttribute("uv",c,Hl),h.uv=new Ae().addScaledVector(kl,u.x).addScaledVector(zl,u.y).addScaledVector(Hl,u.z)),r&&(i.getVertexAttribute("uv1",l,kl),i.getVertexAttribute("uv1",a,zl),i.getVertexAttribute("uv1",c,Hl),h.uv1=new Ae().addScaledVector(kl,u.x).addScaledVector(zl,u.y).addScaledVector(Hl,u.z)),o&&(i.getVertexAttribute("normal",l,sp),i.getVertexAttribute("normal",a,rp),i.getVertexAttribute("normal",c,op),h.normal=new D().addScaledVector(sp,u.x).addScaledVector(rp,u.y).addScaledVector(op,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new D,materialIndex:0};ga.getNormal(Fl,Ol,Bl,f.normal),h.face=f,h.barycoord=u}return h}var ta=new mt,lp=new mt,cp=new mt,hp=new mt,na=new mt,ql=new D,wu=new ti,up=new rt,Eu=new Ws,xa=class extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lu,this.bindMatrix=new rt,this.bindMatrixInverse=new rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ql),this.boundingBox.expandByPoint(ql)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ql),this.boundingSphere.expandByPoint(ql)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wu.copy(this.boundingSphere),wu.applyMatrix4(s),e.ray.intersectsSphere(wu)!==!1&&(up.copy(s).invert(),Eu.copy(e.ray).applyMatrix4(up),!(this.boundingBox!==null&&Eu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Eu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(na.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,na),n.x=na.x,n.y=na.y,n.z=na.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cm?this.bindMatrixInverse.copy(this.bindMatrix).invert():nt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;lp.fromBufferAttribute(s.attributes.skinIndex,e),cp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ta.copy(t),t.set(0,0,0,0)):(ta.set(t.x,t.y,t.z,1),t.set(0,0,0)),ta.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=cp.getComponent(r);if(o!==0){let l=lp.getComponent(r);hp.copy(ta).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),t.addScaledVector(hp,o)}}return t.isVector4&&(t.w=ta.w),t.applyMatrix4(this.bindMatrixInverse)}},bo=class extends tn{constructor(){super(),this.isBone=!0,this.type="Bone"}},_i=class extends pn{constructor(e=null,t=1,n=1,s,r,o,l,a,c=Ht,h=Ht,u,f){super(null,o,l,a,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fp=new rt,ax=new rt,_a=class i{constructor(e=[],t=[]){this.uuid=Bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){nt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new rt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new rt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let l=e[r]?e[r].matrixWorld:ax;fp.multiplyMatrices(l,t[r]),fp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _i(t,e,e,Si,Nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(nt("Skeleton: No bone found with UUID:",r),o=new bo),this.bones.push(o),this.boneInverses.push(new rt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let l=n[s];e.boneInverses.push(l.toArray())}return e}},xs=class extends Tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},so=new rt,dp=new rt,Xl=[],pp=new mn,lx=new rt,ia=new ot,sa=new ti,an=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,so),pp.copy(e.boundingBox).applyMatrix4(so),this.boundingBox.union(pp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,so),sa.copy(e.boundingSphere).applyMatrix4(so),this.boundingSphere.union(sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(n),e.ray.intersectsSphere(sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,so),dp.multiplyMatrices(n,so),ia.matrixWorld=dp,ia.raycast(e,Xl);for(let o=0,l=Xl.length;o<l;o++){let a=Xl[o];a.instanceId=r,a.object=this,t.push(a)}Xl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _i(new Float32Array(s*this.count),s,this.count,Zs,Nn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ur=new ti,cx=new Ae(.5,.5),Yl=new D,qs=class{constructor(e=new yn,t=new yn,n=new yn,s=new yn,r=new yn,o=new yn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi,n=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],v=r[12],w=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-o,d-h,g-m,E-v).normalize(),s[1].setComponents(c+o,d+h,g+m,E+v).normalize(),s[2].setComponents(c+l,d+u,g+x,E+w).normalize(),s[3].setComponents(c-l,d-u,g-x,E-w).normalize(),n)s[4].setComponents(a,f,p,y).normalize(),s[5].setComponents(c-a,d-f,g-p,E-y).normalize();else if(s[4].setComponents(c-a,d-f,g-p,E-y).normalize(),t===gi)s[5].setComponents(c+a,d+f,g+p,E+y).normalize();else if(t===fo)s[5].setComponents(a,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){ur.center.set(0,0,0);let t=cx.distanceTo(e.center);return ur.radius=.7071067811865476+t,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Yl.x=s.normal.x>0?e.max.x:e.min.x,Yl.y=s.normal.y>0?e.max.y:e.min.y,Yl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mp=new rt,pc=class i{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];mp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qs),n[s].setFromProjectionMatrix(mp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var wo=class extends Vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},mc=new D,gc=new D,gp=new rt,ra=new Ws,$l=new ti,Tu=new D,xp=new D,gr=class extends tn{constructor(e=new Lt,t=new wo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)mc.fromBufferAttribute(t,s-1),gc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=mc.distanceTo(gc);e.setAttribute("lineDistance",new _t(n,1))}else nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$l.copy(n.boundingSphere),$l.applyMatrix4(s),$l.radius+=r,e.ray.intersectsSphere($l)===!1)return;gp.copy(s).invert(),ra.copy(e.ray).applyMatrix4(gp);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,p=m-1;x<p;x+=c){let g=h.getX(x),v=h.getX(x+1),w=Zl(this,e,ra,a,g,v,x);w&&t.push(w)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(d),g=Zl(this,e,ra,a,x,p,m-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,p=m-1;x<p;x+=c){let g=Zl(this,e,ra,a,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Zl(this,e,ra,a,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Zl(i,e,t,n,s,r,o){let l=i.geometry.attributes.position;if(mc.fromBufferAttribute(l,s),gc.fromBufferAttribute(l,r),t.distanceSqToSegment(mc,gc,Tu,xp)>n)return;Tu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Tu);if(!(c<e.near||c>e.far))return{distance:c,point:xp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var _p=new D,yp=new D,ya=class extends gr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)_p.fromBufferAttribute(t,s),yp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_p.distanceTo(yp);e.setAttribute("lineDistance",new _t(n,1))}else nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},va=class extends gr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Eo=class extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vp=new rt,Ou=new Ws,Kl=new ti,Jl=new D,Ma=class extends tn{constructor(e=new Lt,t=new Eo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kl.copy(n.boundingSphere),Kl.applyMatrix4(s),Kl.radius+=r,e.ray.intersectsSphere(Kl)===!1)return;vp.copy(s).invert(),Ou.copy(e.ray).applyMatrix4(vp);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let p=c.getX(m);Jl.fromBufferAttribute(u,p),Mp(Jl,p,a,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Jl.fromBufferAttribute(u,m),Mp(Jl,m,a,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Mp(i,e,t,n,s,r,o){let l=Ou.distanceSqToPoint(i);if(l<t){let a=new D;Ou.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Sa=class extends pn{constructor(e=[],t=As,n,s,r,o,l,a,c,h){super(e,t,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ba=class extends pn{constructor(e,t,n,s,r,o,l,a,c){super(e,t,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends pn{constructor(e,t,n=Oi,s,r,o,l=Ht,a=Ht,c,h=Ki,u=1){if(h!==Ki&&h!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new go(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wa=class extends Ni{constructor(e,t=Oi,n=As,s,r,o=Ht,l=Ht,a,c=Ki){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,l,a,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ea=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gt=class i extends Lt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2));function m(x,p,g,v,w,y,E,b,_,M,P){let I=y/_,U=E/M,B=y/2,N=E/2,V=b/2,ne=_+1,ie=M+1,H=0,Q=0,F=new D;for(let K=0;K<ie;K++){let pe=K*U-N;for(let $=0;$<ne;$++){let Ie=$*I-B;F[x]=Ie*v,F[p]=pe*w,F[g]=V,c.push(F.x,F.y,F.z),F[x]=0,F[p]=0,F[g]=b>0?1:-1,h.push(F.x,F.y,F.z),u.push($/_),u.push(1-K/M),H+=1}}for(let K=0;K<M;K++)for(let pe=0;pe<_;pe++){let $=f+pe+ne*K,Ie=f+pe+ne*(K+1),L=f+(pe+1)+ne*(K+1),re=f+(pe+1)+ne*K;a.push($,Ie,re),a.push(Ie,L,re),Q+=6}l.addGroup(d,Q,P),d+=Q,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ta=class i extends Lt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],l=[],a=[],c=new D,h=new Ae;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,a.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$t=class i extends Lt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],p=n/2,g=0;v(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(d,2));function v(){let y=new D,E=new D,b=0,_=(t-e)/n;for(let M=0;M<=r;M++){let P=[],I=M/r,U=I*(t-e)+e;for(let B=0;B<=s;B++){let N=B/s,V=N*a+l,ne=Math.sin(V),ie=Math.cos(V);E.x=U*ne,E.y=-I*n+p,E.z=U*ie,u.push(E.x,E.y,E.z),y.set(ne,_,ie).normalize(),f.push(y.x,y.y,y.z),d.push(N,1-I),P.push(m++)}x.push(P)}for(let M=0;M<s;M++)for(let P=0;P<r;P++){let I=x[P][M],U=x[P+1][M],B=x[P+1][M+1],N=x[P][M+1];(e>0||P!==0)&&(h.push(I,U,N),b+=3),(t>0||P!==r-1)&&(h.push(U,B,N),b+=3)}c.addGroup(g,b,0),g+=b}function w(y){let E=m,b=new Ae,_=new D,M=0,P=y===!0?e:t,I=y===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,p*I,0),f.push(0,I,0),d.push(.5,.5),m++;let U=m;for(let B=0;B<=s;B++){let V=B/s*a+l,ne=Math.cos(V),ie=Math.sin(V);_.x=P*ie,_.y=p*I,_.z=P*ne,u.push(_.x,_.y,_.z),f.push(0,I,0),b.x=ne*.5+.5,b.y=ie*.5*I+.5,d.push(b.x,b.y),m++}for(let B=0;B<s;B++){let N=E+B,V=U+B;y===!0?h.push(V,V+1,N):h.push(V+1,V,N),M+=3}c.addGroup(g,M,y===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xr=class i extends $t{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,e,t,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xc=class i extends Lt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];l(s),c(n),h(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let w=new D,y=new D,E=new D;for(let b=0;b<t.length;b+=3)d(t[b+0],w),d(t[b+1],y),d(t[b+2],E),a(w,y,E,v)}function a(v,w,y,E){let b=E+1,_=[];for(let M=0;M<=b;M++){_[M]=[];let P=v.clone().lerp(y,M/b),I=w.clone().lerp(y,M/b),U=b-M;for(let B=0;B<=U;B++)B===0&&M===b?_[M][B]=P:_[M][B]=P.clone().lerp(I,B/U)}for(let M=0;M<b;M++)for(let P=0;P<2*(b-M)-1;P++){let I=Math.floor(P/2);P%2===0?(f(_[M][I+1]),f(_[M+1][I]),f(_[M][I])):(f(_[M][I+1]),f(_[M+1][I+1]),f(_[M+1][I]))}}function c(v){let w=new D;for(let y=0;y<r.length;y+=3)w.x=r[y+0],w.y=r[y+1],w.z=r[y+2],w.normalize().multiplyScalar(v),r[y+0]=w.x,r[y+1]=w.y,r[y+2]=w.z}function h(){let v=new D;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let y=p(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;o.push(y,1-E)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){let w=o[v+0],y=o[v+2],E=o[v+4],b=Math.max(w,y,E),_=Math.min(w,y,E);b>.9&&_<.1&&(w<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,w){let y=v*3;w.x=e[y+0],w.y=e[y+1],w.z=e[y+2]}function m(){let v=new D,w=new D,y=new D,E=new D,b=new Ae,_=new Ae,M=new Ae;for(let P=0,I=0;P<r.length;P+=9,I+=6){v.set(r[P+0],r[P+1],r[P+2]),w.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),b.set(o[I+0],o[I+1]),_.set(o[I+2],o[I+3]),M.set(o[I+4],o[I+5]),E.copy(v).add(w).add(y).divideScalar(3);let U=p(E);x(b,I+0,v,U),x(_,I+2,w,U),x(M,I+4,y,U)}}function x(v,w,y,E){E<0&&v.x===1&&(o[w]=v.x-1),y.x===0&&y.z===0&&(o[w]=E/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=t||(o.isVector2?new Ae:new D);return a.copy(l).sub(o).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],l=new D,a=new rt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(pt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(a.makeRotationAxis(l,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(pt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(a.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},To=class extends ui{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(e,t=new Ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=a-this.aX,d=c-this.aY;a=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(a,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_c=class extends To{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ef(){let i=0,e=0,t=0,n=0;function s(r,o,l,a){i=r,e=l,t=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,h,u){let f=(o-r)/c-(l-r)/(c+h)+(l-o)/h,d=(l-o)/h-(a-o)/(h+u)+(a-l)/u;f*=h,d*=h,s(o,l,f,d)},calc:function(r){let o=r*r,l=o*r;return i+e*r+t*o+n*l}}}var Sp=new D,bp=new D,Au=new Ef,Ru=new Ef,Cu=new Ef,Ao=class extends ui{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(bp.subVectors(s[0],s[1]).add(s[0]),c=bp);let u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Sp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Au.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,p),Ru.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,p),Cu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(Au.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ru.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Cu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Au.calc(a),Ru.calc(a),Cu.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,l=i*i,a=i*l;return(2*t-2*n+r+o)*a+(-3*t+3*n-2*r-o)*l+r*i+t}function hx(i,e){let t=1-i;return t*t*e}function ux(i,e){return 2*(1-i)*i*e}function fx(i,e){return i*i*e}function ha(i,e,t,n){return hx(i,e)+ux(i,t)+fx(i,n)}function dx(i,e){let t=1-i;return t*t*t*e}function px(i,e){let t=1-i;return 3*t*t*i*e}function mx(i,e){return 3*(1-i)*i*i*e}function gx(i,e){return i*i*i*e}function ua(i,e,t,n,s){return dx(i,e)+px(i,t)+mx(i,n)+gx(i,s)}var Aa=class extends ui{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(ua(e,s.x,r.x,o.x,l.x),ua(e,s.y,r.y,o.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yc=class extends ui{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(ua(e,s.x,r.x,o.x,l.x),ua(e,s.y,r.y,o.y,l.y),ua(e,s.z,r.z,o.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ra=class extends ui{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vc=class extends ui{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends ui{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ha(e,s.x,r.x,o.x),ha(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mc=class extends ui{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ha(e,s.x,r.x,o.x),ha(e,s.y,r.y,o.y),ha(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(wp(l,a.x,c.x,h.x,u.x),wp(l,a.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},Bu=Object.freeze({__proto__:null,ArcCurve:_c,CatmullRomCurve3:Ao,CubicBezierCurve:Aa,CubicBezierCurve3:yc,EllipseCurve:To,LineCurve:Ra,LineCurve3:vc,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:Mc,SplineCurve:Ia}),Sc=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,a=o.getPoints(l);for(let c=0;c<a.length;c++){let h=a[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Bu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_s=class extends Sc{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ra(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ca(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let l=new Aa(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s),new Ae(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ia(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+l,t+a,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,l,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,l,a),this}absellipse(e,t,n,s,r,o,l,a){let c=new To(e,t,n,s,r,o,l,a);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ys=class extends _s{constructor(e){super(e),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new _s().fromJSON(s))}return this}};function xx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=wm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=Sx(i,e,r,t)),i.length>80*t){l=i[0],a=i[1];let h=l,u=a;for(let f=t;f<s;f+=t){let d=i[f],m=i[f+1];d<l&&(l=d),m<a&&(a=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-l,u-a),c=c!==0?32767/c:0}return Pa(r,o,t,l,a,c,0),o}function wm(i,e,t,n,s){let r;if(s===Nx(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ep(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ep(o/n|0,i[o],i[o+1],r);return r&&Ro(r,r.next)&&(Na(r),r=r.next),r}function _r(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ro(t,t.next)||Yt(t.prev,t,t.next)===0)){if(Na(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Pa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Ax(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?yx(i,n,s,r):_x(i)){e.push(a.i,i.i,c.i),Na(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=vx(_r(i),e),Pa(i,e,t,n,s,r,2)):o===2&&Mx(i,e,t,n,s,r):Pa(_r(i),e,t,n,s,r,1);break}}}function _x(i){let e=i.prev,t=i,n=i.next;if(Yt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,l=e.y,a=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(l,a,c),f=Math.max(s,r,o),d=Math.max(l,a,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&oa(s,l,r,a,o,c,m.x,m.y)&&Yt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Yt(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(l,a,c),m=Math.min(h,u,f),x=Math.max(l,a,c),p=Math.max(h,u,f),g=ku(d,m,e,t,n),v=ku(x,p,e,t,n),w=i.prevZ,y=i.nextZ;for(;w&&w.z>=g&&y&&y.z<=v;){if(w.x>=d&&w.x<=x&&w.y>=m&&w.y<=p&&w!==s&&w!==o&&oa(l,h,a,u,c,f,w.x,w.y)&&Yt(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=d&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==o&&oa(l,h,a,u,c,f,y.x,y.y)&&Yt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=g;){if(w.x>=d&&w.x<=x&&w.y>=m&&w.y<=p&&w!==s&&w!==o&&oa(l,h,a,u,c,f,w.x,w.y)&&Yt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==o&&oa(l,h,a,u,c,f,y.x,y.y)&&Yt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function vx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ro(n,s)&&Tm(n,t,t.next,s)&&La(n,s)&&La(s,n)&&(e.push(n.i,t.i,s.i),Na(t),Na(t.next),t=i=s),t=t.next}while(t!==i);return _r(t)}function Mx(i,e,t,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&Ix(o,l)){let a=Am(o,l);o=_r(o,o.next),a=_r(a,a.next),Pa(o,e,t,n,s,r,0),Pa(a,e,t,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function Sx(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let l=e[r]*n,a=r<o-1?e[r+1]*n:i.length,c=wm(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(Cx(c))}s.sort(bx);for(let r=0;r<s.length;r++)t=wx(s[r],t);return t}function bx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function wx(i,e){let t=Ex(i,e);if(!t)return e;let n=Am(t,i);return _r(n,n.next),_r(t,t.next)}function Ex(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ro(i,t))return t;do{if(Ro(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let l=o,a=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=a&&n!==t.x&&Em(s<c?n:r,s,a,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);La(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Tx(o,t)))&&(o=t,h=u)}t=t.next}while(t!==l);return o}function Tx(i,e){return Yt(i.prev,i,e.prev)<0&&Yt(e.next,i,i.next)<0}function Ax(i,e,t,n){let s=i;do s.z===0&&(s.z=ku(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rx(s)}function Rx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,l=0;for(let c=0;c<t&&(l++,o=o.nextZ,!!o);c++);let a=t;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function ku(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Cx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Em(i,e,t,n,s,r,o,l){return(s-o)*(e-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(t-o)*(e-l)&&(t-o)*(r-l)>=(s-o)*(n-l)}function oa(i,e,t,n,s,r,o,l){return!(i===o&&e===l)&&Em(i,e,t,n,s,r,o,l)}function Ix(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Px(i,e)&&(La(i,e)&&La(e,i)&&Lx(i,e)&&(Yt(i.prev,i,e.prev)||Yt(i,e.prev,e))||Ro(i,e)&&Yt(i.prev,i,i.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ro(i,e){return i.x===e.x&&i.y===e.y}function Tm(i,e,t,n){let s=Ql(Yt(i,e,t)),r=Ql(Yt(i,e,n)),o=Ql(Yt(t,n,i)),l=Ql(Yt(t,n,e));return!!(s!==r&&o!==l||s===0&&jl(i,t,e)||r===0&&jl(i,n,e)||o===0&&jl(t,i,n)||l===0&&jl(t,e,n))}function jl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ql(i){return i>0?1:i<0?-1:0}function Px(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Tm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function La(i,e){return Yt(i.prev,i,i.next)<0?Yt(i,e,i.next)>=0&&Yt(i,i.prev,e)>=0:Yt(i,e,i.prev)<0||Yt(i,i.next,e)<0}function Lx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Am(i,e){let t=zu(i.i,i.x,i.y),n=zu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ep(i,e,t,n){let s=zu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Hu=class{static triangulate(e,t,n=2){return xx(e,t,n)}},Vs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Tp(e),Ap(n,e);let o=e.length;t.forEach(Tp);for(let a=0;a<t.length;a++)s.push(o),o+=t[a].length,Ap(n,t[a]);let l=Hu.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function Tp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ap(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var vs=class i extends Lt{constructor(e=new ys([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,a=e.length;l<a;l++){let c=e[l];o(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function o(l){let a=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Dx,w,y=!1,E,b,_,M;if(g){w=g.getSpacedPoints(h),y=!0,f=!1;let oe=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,oe),b=new D,_=new D,M=new D}f||(p=0,d=0,m=0,x=0);let P=l.extractPoints(c),I=P.shape,U=P.holes;!Vs.isClockWise(I)&&(I=I.reverse());for(let oe=0,Me=U.length;oe<Me;oe++){let Te=U[oe];Vs.isClockWise(Te)&&(U[oe]=Te.reverse())}function N(oe){let Te=10000000000000001e-36,Pe=oe[0];for(let Re=1;Re<=oe.length;Re++){let Xe=Re%oe.length,De=oe[Xe],Ke=De.x-Pe.x,ze=De.y-Pe.y,Oe=Ke*Ke+ze*ze,z=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(Pe.x),Math.abs(Pe.y)),vt=Te*z*z;if(Oe<=vt){oe.splice(Xe,1),Re--;continue}Pe=De}}N(I),U.forEach(N);let V=U.length,ne=I;for(let oe=0;oe<V;oe++){let Me=U[oe];I=I.concat(Me)}function ie(oe,Me,Te){return Me||at("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(Me,Te)}let H=I.length;function Q(oe,Me,Te){let Pe,Re,Xe,De=oe.x-Me.x,Ke=oe.y-Me.y,ze=Te.x-oe.x,Oe=Te.y-oe.y,z=De*De+Ke*Ke,vt=De*Oe-Ke*ze;if(Math.abs(vt)>Number.EPSILON){let it=Math.sqrt(z),lt=Math.sqrt(ze*ze+Oe*Oe),Ne=Me.x-Ke/it,Mt=Me.y+De/it,k=Te.x-Oe/lt,he=Te.y+ze/lt,T=((k-Ne)*Oe-(he-Mt)*ze)/(De*Oe-Ke*ze);Pe=Ne+De*T-oe.x,Re=Mt+Ke*T-oe.y;let S=Pe*Pe+Re*Re;if(S<=2)return new Ae(Pe,Re);Xe=Math.sqrt(S/2)}else{let it=!1;De>Number.EPSILON?ze>Number.EPSILON&&(it=!0):De<-Number.EPSILON?ze<-Number.EPSILON&&(it=!0):Math.sign(Ke)===Math.sign(Oe)&&(it=!0),it?(Pe=-Ke,Re=De,Xe=Math.sqrt(z)):(Pe=De,Re=Ke,Xe=Math.sqrt(z/2))}return new Ae(Pe/Xe,Re/Xe)}let F=[];for(let oe=0,Me=ne.length,Te=Me-1,Pe=oe+1;oe<Me;oe++,Te++,Pe++)Te===Me&&(Te=0),Pe===Me&&(Pe=0),F[oe]=Q(ne[oe],ne[Te],ne[Pe]);let K=[],pe,$=F.concat();for(let oe=0,Me=V;oe<Me;oe++){let Te=U[oe];pe=[];for(let Pe=0,Re=Te.length,Xe=Re-1,De=Pe+1;Pe<Re;Pe++,Xe++,De++)Xe===Re&&(Xe=0),De===Re&&(De=0),pe[Pe]=Q(Te[Pe],Te[Xe],Te[De]);K.push(pe),$=$.concat(pe)}let Ie;if(p===0)Ie=Vs.triangulateShape(ne,U);else{let oe=[],Me=[];for(let Te=0;Te<p;Te++){let Pe=Te/p,Re=d*Math.cos(Pe*Math.PI/2),Xe=m*Math.sin(Pe*Math.PI/2)+x;for(let De=0,Ke=ne.length;De<Ke;De++){let ze=ie(ne[De],F[De],Xe);_e(ze.x,ze.y,-Re),Pe===0&&oe.push(ze)}for(let De=0,Ke=V;De<Ke;De++){let ze=U[De];pe=K[De];let Oe=[];for(let z=0,vt=ze.length;z<vt;z++){let it=ie(ze[z],pe[z],Xe);_e(it.x,it.y,-Re),Pe===0&&Oe.push(it)}Pe===0&&Me.push(Oe)}}Ie=Vs.triangulateShape(oe,Me)}let L=Ie.length,re=m+x;for(let oe=0;oe<H;oe++){let Me=f?ie(I[oe],$[oe],re):I[oe];y?(_.copy(E.normals[0]).multiplyScalar(Me.x),b.copy(E.binormals[0]).multiplyScalar(Me.y),M.copy(w[0]).add(_).add(b),_e(M.x,M.y,M.z)):_e(Me.x,Me.y,0)}for(let oe=1;oe<=h;oe++)for(let Me=0;Me<H;Me++){let Te=f?ie(I[Me],$[Me],re):I[Me];y?(_.copy(E.normals[oe]).multiplyScalar(Te.x),b.copy(E.binormals[oe]).multiplyScalar(Te.y),M.copy(w[oe]).add(_).add(b),_e(M.x,M.y,M.z)):_e(Te.x,Te.y,u/h*oe)}for(let oe=p-1;oe>=0;oe--){let Me=oe/p,Te=d*Math.cos(Me*Math.PI/2),Pe=m*Math.sin(Me*Math.PI/2)+x;for(let Re=0,Xe=ne.length;Re<Xe;Re++){let De=ie(ne[Re],F[Re],Pe);_e(De.x,De.y,u+Te)}for(let Re=0,Xe=U.length;Re<Xe;Re++){let De=U[Re];pe=K[Re];for(let Ke=0,ze=De.length;Ke<ze;Ke++){let Oe=ie(De[Ke],pe[Ke],Pe);y?_e(Oe.x,Oe.y+w[h-1].y,w[h-1].x+Te):_e(Oe.x,Oe.y,u+Te)}}}Z(),te();function Z(){let oe=s.length/3;if(f){let Me=0,Te=H*Me;for(let Pe=0;Pe<L;Pe++){let Re=Ie[Pe];Se(Re[2]+Te,Re[1]+Te,Re[0]+Te)}Me=h+p*2,Te=H*Me;for(let Pe=0;Pe<L;Pe++){let Re=Ie[Pe];Se(Re[0]+Te,Re[1]+Te,Re[2]+Te)}}else{for(let Me=0;Me<L;Me++){let Te=Ie[Me];Se(Te[2],Te[1],Te[0])}for(let Me=0;Me<L;Me++){let Te=Ie[Me];Se(Te[0]+H*h,Te[1]+H*h,Te[2]+H*h)}}n.addGroup(oe,s.length/3-oe,0)}function te(){let oe=s.length/3,Me=0;ee(ne,Me),Me+=ne.length;for(let Te=0,Pe=U.length;Te<Pe;Te++){let Re=U[Te];ee(Re,Me),Me+=Re.length}n.addGroup(oe,s.length/3-oe,1)}function ee(oe,Me){let Te=oe.length;for(;--Te>=0;){let Pe=Te,Re=Te-1;Re<0&&(Re=oe.length-1);for(let Xe=0,De=h+p*2;Xe<De;Xe++){let Ke=H*Xe,ze=H*(Xe+1),Oe=Me+Pe+Ke,z=Me+Re+Ke,vt=Me+Re+ze,it=Me+Pe+ze;Ee(Oe,z,vt,it)}}}function _e(oe,Me,Te){a.push(oe),a.push(Me),a.push(Te)}function Se(oe,Me,Te){Ue(oe),Ue(Me),Ue(Te);let Pe=s.length/3,Re=v.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);qe(Re[0]),qe(Re[1]),qe(Re[2])}function Ee(oe,Me,Te,Pe){Ue(oe),Ue(Me),Ue(Pe),Ue(Me),Ue(Te),Ue(Pe);let Re=s.length/3,Xe=v.generateSideWallUV(n,s,Re-6,Re-3,Re-2,Re-1);qe(Xe[0]),qe(Xe[1]),qe(Xe[3]),qe(Xe[1]),qe(Xe[2]),qe(Xe[3])}function Ue(oe){s.push(a[oe*3+0]),s.push(a[oe*3+1]),s.push(a[oe*3+2])}function qe(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ux(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Bu[s.type]().fromJSON(s)),new i(n,e.options)}},Dx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],l=e[n*3],a=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ae(r,o),new Ae(l,a),new Ae(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],l=e[t*3+1],a=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(l-h)<Math.abs(o-c)?[new Ae(o,1-a),new Ae(c,1-u),new Ae(f,1-m),new Ae(x,1-g)]:[new Ae(l,1-a),new Ae(h,1-u),new Ae(d,1-m),new Ae(p,1-g)]}};function Ux(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ms=class i extends xc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Da=class i extends Lt{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=pt(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],h=1/t,u=new D,f=new Ae,d=new D,m=new D,x=new D,p=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-p,d.z=g*0,x.copy(d),d.normalize(),a.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),a.push(x.x,x.y,x.z);break;default:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),a.push(d.x,d.y,d.z),x.copy(m)}for(let v=0;v<=t;v++){let w=n+v*h*s,y=Math.sin(w),E=Math.cos(w);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*E,o.push(u.x,u.y,u.z),f.x=v/t,f.y=b/(e.length-1),l.push(f.x,f.y);let _=a[3*b+0]*y,M=a[3*b+1],P=a[3*b+0]*E;c.push(_,M,P)}}for(let v=0;v<t;v++)for(let w=0;w<e.length-1;w++){let y=w+v*e.length,E=y,b=y+e.length,_=y+e.length+1,M=y+1;r.push(E,b,M),r.push(_,M,b)}this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("uv",new _t(l,2)),this.setAttribute("normal",new _t(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Di=class i extends Lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,u=e/l,f=t/a,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let v=g*f-o;for(let w=0;w<c;w++){let y=w*u-r;m.push(y,-v,0),x.push(0,0,1),p.push(w/l),p.push(1-g/a)}}for(let g=0;g<a;g++)for(let v=0;v<l;v++){let w=v+c*g,y=v+c*(g+1),E=v+1+c*(g+1),b=v+1+c*g;d.push(w,y,b),d.push(y,E,b)}this.setIndex(d),this.setAttribute("position",new _t(m,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var yi=class i extends Lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],u=new D,f=new D,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let v=[],w=g/n,y=o+w*l,E=e*Math.cos(y),b=Math.sqrt(e*e-E*E),_=0;g===0&&o===0?_=.5/t:g===n&&a===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let P=M/t,I=s+P*r;u.x=-b*Math.cos(I),u.y=E,u.z=b*Math.sin(I),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(P+_,1-w),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let w=h[g][v+1],y=h[g][v],E=h[g+1][v],b=h[g+1][v+1];(g!==0||o>0)&&d.push(w,y,b),(g!==n-1||a<Math.PI)&&d.push(y,E,b)}this.setIndex(d),this.setAttribute("position",new _t(m,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xs=class i extends Lt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],h=[],u=[],f=new D,d=new D,m=new D;for(let x=0;x<=n;x++){let p=o+x/n*l;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(e+t*Math.cos(p))*Math.cos(v),d.y=(e+t*Math.cos(p))*Math.sin(v),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,w=(s+1)*(x-1)+p,y=(s+1)*x+p;a.push(g,v,y),a.push(v,w,y)}this.setIndex(a),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ir(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Rp(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Rp(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Dn(i){let e={};for(let t=0;t<i.length;t++){let n=Ir(i[t]);for(let s in n)e[s]=n[s]}return e}function Rp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Fx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Tf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Rm={clone:Ir,merge:Dn},Ox=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vi=class extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ox,this.fragmentShader=Bx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=Fx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bc=class extends vi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ln=class extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wn=class extends ln{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Zt=class extends Vn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Uc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wc=class extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=um,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ec=class extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function kx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Cp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let l=t[r]*e;for(let a=0;a!==e;++a)s[o++]=i[l+a]}return s}function zx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ji=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tc=class extends ji{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Du,endingEnd:Du}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Uu:r=e,l=2*t-n;break;case Fu:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Uu:o=e,a=2*n-t;break;case Fu:o=1,a=n+s[1]-s[0];break;default:o=e-1,a=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,v=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,w=(-1-d)*p+(1.5+d)*x+.5*m,y=d*p-d*x;for(let E=0;E!==l;++E)r[E]=g*o[h+E]+v*o[c+E]+w*o[a+E]+y*o[u+E];return r}},Ac=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==l;++f)r[f]=o[c+f]*u+o[a+f]*h;return r}},Rc=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Cc=class extends ji{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),x=1-m;for(let p=0;p!==l;++p)r[p]=o[c+p]*x+o[a+p]*m;return r}let f=l*2,d=e-1;for(let m=0;m!==l;++m){let x=o[c+m],p=o[a+m],g=d*f+m*2,v=u[g],w=u[g+1],y=e*f+m*2,E=h[y],b=h[y+1],_=Gx(n,t,v,E,s);r[m]=Cm(_,x,w,b,p)}return r}};function Cm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Hx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Gx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let l=Cm(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let a=Hx(r,e,t,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var ni=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gs(t,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gs(e.times,Array),values:Gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),aa(e.settings)&&(n.settings={inTangents:Gs(e.settings.inTangents,Array),outTangents:Gs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case dr:t=this.InterpolantFactoryMethodLinear;break;case ic:t=this.InterpolantFactoryMethodSmooth;break;case Nu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return dr;case this.InterpolantFactoryMethodSmooth:return ic;case this.InterpolantFactoryMethodBezier:return Nu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;aa(this.settings)&&(Ip(this.settings.inTangents,e),Ip(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;aa(this.settings)&&(Pp(this.settings.inTangents,e),Pp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){at("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){at("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&Ag(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ic,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(s)a=!0;else{let u=l*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let u=l*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ip(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Pp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=dr;var Ss=class extends ni{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=fr;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="color";var bs=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}};bs.prototype.ValueTypeName="number";var Ic=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-t)/(s-t),c=e*l;for(let h=c+l;c!==h;c+=4)zt.slerpFlat(r,0,o,c-l,o,c,a);return r}},ws=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}};ws.prototype.ValueTypeName="quaternion";ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends ni{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=fr;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}};Ys.prototype.ValueTypeName="vector";var Fa=class{constructor(e="",t=-1,n=[],s=hm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Bi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,l=n.length;o!==l;++o)t.push(Wx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ni.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let l=0;l<r;l++){let a=[],c=[];a.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let h=kx(a);a=Cp(a,1,h),c=Cp(c,1,h),!s&&a[0]===0&&(a.push(r),c.push(c[0])),o.push(new bs(".morphTargetInfluences["+t[l].name+"]",a,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,a=e.length;l<a;l++){let c=e[l],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let l in s)o.push(this.CreateFromMorphTargetSequence(l,s[l],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Vx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bs;case"vector":case"vector2":case"vector3":case"vector4":return Ys;case"color":return Ua;case"quaternion":return ws;case"bool":case"boolean":return Ss;case"string":return Es}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Wx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Vx(i.type);if(i.times===void 0){let n=[],s=[];zx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),aa(i.settings)&&(t.settings={inTangents:Gs(i.settings.inTangents,Float32Array),outTangents:Gs(i.settings.outTangents,Float32Array)}),t}var $i={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Lp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Lp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Lp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Pc=class{constructor(e,t,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Im=new Pc,Ui=class{constructor(e){this.manager=e!==void 0?e:Im,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ui.DEFAULT_MATERIAL_NAME="__DEFAULT";var ps={},Gu=class extends Error{constructor(e,t){super(e),this.response=t}},yr=class extends Ui{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=$i.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ps[e]!==void 0){ps[e].push({onLoad:t,onProgress:n,onError:s});return}ps[e]=[],ps[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,a=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&nt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ps[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,p=new ReadableStream({start(g){v();function v(){u.read().then(({done:w,value:y})=>{if(w)g.close();else{x+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let b=0,_=h.length;b<_;b++){let M=h[b];M.onProgress&&M.onProgress(E)}g.enqueue(y),v()}},w=>{g.error(w)})}}});return new Response(p)}else throw new Gu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(a){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return c.json();default:if(l==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(l),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{$i.add(`file:${e}`,c);let h=ps[e];delete ps[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=ps[e];if(h===void 0)throw this.manager.itemError(e),c;delete ps[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ro=new WeakMap,Lc=class extends Ui{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=$i.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=ro.get(o);u===void 0&&(u=[],ro.set(o,u)),u.push({onLoad:t,onError:s})}return o}let l=po("img");function a(){h(),t&&t(this);let u=ro.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}ro.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),$i.remove(`image:${e}`);let f=ro.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}ro.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),$i.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var Oa=class extends Ui{constructor(e){super(e)}load(e,t,n,s){let r=new pn,o=new Lc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},vr=class extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ba=class extends vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Iu=new rt,Np=new D,Dp=new D,Co=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Np.setFromMatrixPosition(e.matrixWorld),t.position.copy(Np),Dp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Iu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Iu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===fo||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Iu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ec=new D,tc=new zt,Yi=new D,Mr=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ec,tc,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,tc,Yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ec,tc,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,tc,Yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hs=new D,Up=new Ae,Fp=new Ae,dn=class extends Mr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z)}getViewSize(e,t){return this.getViewBounds(e,Up,Fp),t.subVectors(Fp,Up)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(la*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vu=class extends Co{constructor(){super(new dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=pr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ka=class extends vr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Vu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Wu=class extends Co{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},Sr=class extends vr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},br=class extends Mr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qu=class extends Co{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new qu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ts=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Pu=new WeakMap,za=class extends Ui{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&nt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&nt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=$i.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Pu.has(o)===!0?(s&&s(Pu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let a=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return $i.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Pu.set(a,c),$i.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});$i.add(`image-bitmap:${e}`,a),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var oo=-90,ao=1,Io=class extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(oo,ao,e,t);s.layers=this.layers,this.add(s);let r=new dn(oo,ao,e,t);r.layers=this.layers,this.add(r);let o=new dn(oo,ao,e,t);o.layers=this.layers,this.add(o);let l=new dn(oo,ao,e,t);l.layers=this.layers,this.add(l);let a=new dn(oo,ao,e,t);a.layers=this.layers,this.add(a);let c=new dn(oo,ao,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,a]=t;for(let c of t)this.remove(c);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Nc=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Af="\\[\\]\\.:\\/",qx=new RegExp("["+Af+"]","g"),Rf="[^"+Af+"]",Xx="[^"+Af.replace("\\.","")+"]",Yx=/((?:WC+[\/:])*)/.source.replace("WC",Rf),$x=/(WCOD+)?/.source.replace("WCOD",Xx),Zx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rf),Kx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rf),Jx=new RegExp("^"+Yx+$x+Zx+Kx+"$"),jx=["material","materials","bones","map"],nc=["__proto__","constructor","prototype"],Xu=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qx,"")}static parseTrackName(e){let t=Jx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=n(l.children);if(a)return a}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(nc.includes(n)||nc.includes(t.objectIndex)||nc.includes(s)||nc.includes(r)){at("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){at("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=Xu;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sb=new Float32Array(1);var Op=new rt,Fi=class{constructor(e,t,n=0,s=1/0){this.ray=new Ws(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new xo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Op.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Op),this}intersectObject(e,t=!0,n=[]){return Yu(e,this,n,t),n.sort(Bp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Yu(e[s],this,n,t);return n.sort(Bp),n}};function Bp(i,e){return i.distance-e.distance}function Yu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)Yu(r[o],e,t,!0)}}var $u=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},kp=new Ae,Dc=class{constructor(e=new Ae(1/0,1/0),t=new Ae(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kp.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kp).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var Ha=class{constructor(){this.type="ShapePath",this.color=new Ve,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new _s,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,o){return this.currentPath.bezierCurveTo(e,t,n,s,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(a,c){let h=!1,u=c.length;for(let f=0,d=u-1;f<u;d=f++){let m=c[f],x=c[d];m.y>a.y!=x.y>a.y&&a.x<(x.x-m.x)*(a.y-m.y)/(x.y-m.y)+m.x&&(h=!h)}return h}function t(a,c){let h=c.getCenter(new Ae);if(e(h,a))return h;let u=h.y,f=[],d=a.length;for(let m=0;m<d;m++){let x=a[m],p=a[(m+1)%d];if(x.y>u!=p.y>u){let g=x.x+(u-x.y)*(p.x-x.x)/(p.y-x.y);f.push(g)}}return f.length>1&&(f.sort((m,x)=>m-x),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(nt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(a=>a!==0):(a=>(a&1)!==0),r=[];for(let a of this.subPaths){let c=a.getPoints();if(c.length<3)continue;let h=Vs.area(c);if(h===0)continue;let u=new Dc;for(let f=0;f<c.length;f++)u.expandByPoint(c[f]);r.push({subPath:a,points:c,boundingBox:u,interiorPoint:t(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((a,c)=>c.absArea-a.absArea);for(let a=0;a<r.length;a++){let c=r[a],h=0;for(let u=a-1;u>=0;u--){let f=r[u];if(f.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let a of r)a.exclude||(a.role=a.container===null||a.container.role==="hole"?"outer":"hole");let o=[],l=new Map;for(let a of r){if(a.exclude||a.role!=="outer")continue;let c=new ys;c.curves=a.subPath.curves,o.push(c),l.set(a,c)}for(let a of r){if(a.exclude||a.role!=="hole")continue;let c=l.get(a.container);if(!c)continue;let h=new _s;h.curves=a.subPath.curves,c.holes.push(h)}return o}};var ms=Qx();function Qx(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let a=0;a<256;++a){let c=a-127;c<-27?(n[a]=0,n[a|256]=32768,s[a]=24,s[a|256]=24):c<-14?(n[a]=1024>>-c-14,n[a|256]=1024>>-c-14|32768,s[a]=-c-1,s[a|256]=-c-1):c<=15?(n[a]=c+15<<10,n[a|256]=c+15<<10|32768,s[a]=13,s[a|256]=13):c<128?(n[a]=31744,n[a|256]=64512,s[a]=24,s[a|256]=24):(n[a]=31744,n[a|256]=64512,s[a]=13,s[a|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let a=1;a<1024;++a){let c=a<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[a]=c|h}for(let a=1024;a<2048;++a)r[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(l[a]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:l}}function e_(i){Math.abs(i)>65504&&nt("DataUtils.toHalfFloat(): Value out of range."),i=pt(i,-65504,65504),ms.floatView[0]=i;let e=ms.uint32View[0],t=e>>23&511;return ms.baseTable[t]+((e&8388607)>>ms.shiftTable[t])}function t_(i){let e=i>>10;return ms.uint32View[0]=ms.mantissaTable[ms.offsetTable[e]+(i&1023)]+ms.exponentTable[e],ms.floatView[0]}var Er=class{static toHalfFloat(e){return e_(e)}static fromHalfFloat(e){return t_(e)}};function Cf(i,e,t,n){let s=n_(n);switch(t){case df:return i*e;case Zs:return i*e/s.components*s.byteLength;case zc:return i*e/s.components*s.byteLength;case ns:return i*e*2/s.components*s.byteLength;case Hc:return i*e*2/s.components*s.byteLength;case pf:return i*e*3/s.components*s.byteLength;case Si:return i*e*4/s.components*s.byteLength;case Gc:return i*e*4/s.components*s.byteLength;case Xa:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $a:case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wc:case Xc:return Math.max(i,16)*Math.max(e,8)/4;case Vc:case qc:return Math.max(i,8)*Math.max(e,8)/2;case Yc:case $c:case Kc:case Jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zc:case Ka:case jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case th:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ih:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ah:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ch:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case uh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dh:case ph:case mh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gh:case xh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ja:case _h:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function n_(i){switch(i){case ii:case cf:return{byteLength:1,components:1};case Do:case hf:case bn:return{byteLength:2,components:1};case Bc:case kc:return{byteLength:2,components:4};case Oi:case Oc:case Nn:return{byteLength:4,components:1};case uf:case ff:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function jm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function s_(i){let e=new WeakMap;function t(a,c){let h=a.array,u=a.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),a.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let x=f[d],p=f[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,f[d]=p)}f.length=d+1;for(let m=0,x=f.length;m<x;m++){let p=f[m];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:r,remove:o,update:l}}var r_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o_=`#ifdef USE_ALPHAHASH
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
#endif`,a_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u_=`#ifdef USE_AOMAP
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
#endif`,f_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,d_=`#ifdef USE_BATCHING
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
#endif`,p_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,__=`#ifdef USE_IRIDESCENCE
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
#endif`,y_=`#ifdef USE_BUMPMAP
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
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,E_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,T_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,A_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,R_=`#define PI 3.141592653589793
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
} // validated`,C_=`vec3 transformedNormal = objectNormal;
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
#endif`,I_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D_="gl_FragColor = linearToOutputTexel( gl_FragColor );",U_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F_=`#ifdef USE_ENVMAP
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
#endif`,O_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,B_=`#ifdef USE_ENVMAP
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
#endif`,k_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z_=`#ifdef USE_ENVMAP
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
#endif`,H_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,W_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q_=`#ifdef USE_GRADIENTMAP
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
}`,X_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,K_=`#ifdef USE_ANISOTROPY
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
#endif`,J_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ty=`PhysicalMaterial material;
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
#endif`,ny=`uniform sampler2D dfgLUT;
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
}`,iy=`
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
#endif`,sy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ry=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,oy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ay=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,py=`#if defined( USE_POINTS_UV )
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
#endif`,my=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_y=`#if defined( USE_MORPHCOLORS )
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
#endif`,yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`#ifdef USE_MORPHTARGETS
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
#endif`,My=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,by=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ty=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ay=`#ifdef USE_NORMALMAP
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
#endif`,Ry=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Py=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ly=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ny=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,By=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vy=`float getShadowMask() {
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
}`,Wy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qy=`#ifdef USE_SKINNING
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
#endif`,Xy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yy=`#ifdef USE_SKINNING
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
#endif`,$y=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ky=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jy=`#ifdef USE_TRANSMISSION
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
#endif`,Qy=`#ifdef USE_TRANSMISSION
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rv=`uniform sampler2D t2D;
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`uniform float backgroundBlurriness;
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`#include <common>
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
}`,uv=`#if DEPTH_PACKING == 3200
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
}`,fv=`#define DISTANCE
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
}`,dv=`#define DISTANCE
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`uniform float scale;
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
}`,xv=`uniform vec3 diffuse;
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
}`,_v=`#include <common>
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
}`,yv=`uniform vec3 diffuse;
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
}`,vv=`#define LAMBERT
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
}`,Mv=`#define LAMBERT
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
}`,Sv=`#define MATCAP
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
}`,bv=`#define MATCAP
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
}`,wv=`#define NORMAL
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
}`,Ev=`#define NORMAL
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
}`,Tv=`#define PHONG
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
}`,Av=`#define PHONG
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
}`,Rv=`#define STANDARD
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
}`,Cv=`#define STANDARD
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
}`,Iv=`#define TOON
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
}`,Pv=`#define TOON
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
}`,Lv=`uniform float size;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Uv=`uniform vec3 color;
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
}`,Fv=`uniform float rotation;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:r_,alphahash_pars_fragment:o_,alphamap_fragment:a_,alphamap_pars_fragment:l_,alphatest_fragment:c_,alphatest_pars_fragment:h_,aomap_fragment:u_,aomap_pars_fragment:f_,batching_pars_vertex:d_,batching_vertex:p_,begin_vertex:m_,beginnormal_vertex:g_,bsdfs:x_,iridescence_fragment:__,bumpmap_pars_fragment:y_,clipping_planes_fragment:v_,clipping_planes_pars_fragment:M_,clipping_planes_pars_vertex:S_,clipping_planes_vertex:b_,color_fragment:w_,color_pars_fragment:E_,color_pars_vertex:T_,color_vertex:A_,common:R_,defaultnormal_vertex:C_,displacementmap_pars_vertex:I_,displacementmap_vertex:P_,emissivemap_fragment:L_,emissivemap_pars_fragment:N_,colorspace_fragment:D_,colorspace_pars_fragment:U_,envmap_fragment:F_,envmap_common_pars_fragment:O_,envmap_pars_fragment:B_,envmap_pars_vertex:k_,envmap_physical_pars_fragment:K_,envmap_vertex:z_,fog_vertex:H_,fog_pars_vertex:G_,fog_fragment:V_,fog_pars_fragment:W_,gradientmap_pars_fragment:q_,lightmap_pars_fragment:X_,lights_lambert_fragment:Y_,lights_lambert_pars_fragment:$_,lights_pars_begin:Z_,lights_toon_fragment:J_,lights_toon_pars_fragment:j_,lights_phong_fragment:Q_,lights_phong_pars_fragment:ey,lights_physical_fragment:ty,lights_physical_pars_fragment:ny,lights_fragment_begin:iy,lights_fragment_maps:sy,lights_fragment_end:ry,lightprobes_pars_fragment:oy,logdepthbuf_fragment:ay,logdepthbuf_pars_fragment:ly,logdepthbuf_pars_vertex:cy,logdepthbuf_vertex:hy,map_fragment:uy,map_pars_fragment:fy,map_particle_fragment:dy,map_particle_pars_fragment:py,metalnessmap_fragment:my,metalnessmap_pars_fragment:gy,morphinstance_vertex:xy,morphcolor_vertex:_y,morphnormal_vertex:yy,morphtarget_pars_vertex:vy,morphtarget_vertex:My,normal_fragment_begin:Sy,normal_fragment_maps:by,normal_pars_fragment:wy,normal_pars_vertex:Ey,normal_vertex:Ty,normalmap_pars_fragment:Ay,clearcoat_normal_fragment_begin:Ry,clearcoat_normal_fragment_maps:Cy,clearcoat_pars_fragment:Iy,iridescence_pars_fragment:Py,opaque_fragment:Ly,packing:Ny,premultiplied_alpha_fragment:Dy,project_vertex:Uy,dithering_fragment:Fy,dithering_pars_fragment:Oy,roughnessmap_fragment:By,roughnessmap_pars_fragment:ky,shadowmap_pars_fragment:zy,shadowmap_pars_vertex:Hy,shadowmap_vertex:Gy,shadowmask_pars_fragment:Vy,skinbase_vertex:Wy,skinning_pars_vertex:qy,skinning_vertex:Xy,skinnormal_vertex:Yy,specularmap_fragment:$y,specularmap_pars_fragment:Zy,tonemapping_fragment:Ky,tonemapping_pars_fragment:Jy,transmission_fragment:jy,transmission_pars_fragment:Qy,uv_pars_fragment:ev,uv_pars_vertex:tv,uv_vertex:nv,worldpos_vertex:iv,background_vert:sv,background_frag:rv,backgroundCube_vert:ov,backgroundCube_frag:av,cube_vert:lv,cube_frag:cv,depth_vert:hv,depth_frag:uv,distance_vert:fv,distance_frag:dv,equirect_vert:pv,equirect_frag:mv,linedashed_vert:gv,linedashed_frag:xv,meshbasic_vert:_v,meshbasic_frag:yv,meshlambert_vert:vv,meshlambert_frag:Mv,meshmatcap_vert:Sv,meshmatcap_frag:bv,meshnormal_vert:wv,meshnormal_frag:Ev,meshphong_vert:Tv,meshphong_frag:Av,meshphysical_vert:Rv,meshphysical_frag:Cv,meshtoon_vert:Iv,meshtoon_frag:Pv,points_vert:Lv,points_frag:Nv,shadow_vert:Dv,shadow_frag:Uv,sprite_vert:Fv,sprite_frag:Ov},il=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gt(5,5,5),r=new vi({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:Ar});r.uniforms.tEquirect.value=t;let o=new ot(s,r),l=t.minFilter;return t.minFilter===es&&(t.minFilter=Vt),new Io(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Sh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Io(1,10,null),this._boxMesh=new ot(new Gt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===As||e.mapping===$s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bh(i,e,t){return new il(i,{minFilter:es,generateMipmaps:e,type:bn,colorSpace:Gn,depthBuffer:t})}function Bo(i,e,t){return new vi({name:i,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:qn,blending:Ar,depthTest:!1,depthWrite:!1})}function Pm(i){return Bo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lm(i){return Bo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Bv=256,Nm=256,kv=512,Lf=class{constructor(e){this._cubeMapGenerator=new Sh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(el(6/r),16),Bv),l=Math.min(2*o,Nm),a=2/l,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=bh(o,!1,!1),n.texture.minFilter=Vt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=zv());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*h/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===As||e.mapping===$s?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(el(s),Nm),kv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function zv(){return Bo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var $e={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},ss={basic:{uniforms:Dn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Dn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Dn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Dn([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Dn([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new Ve(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Dn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Dn([$e.points,$e.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Dn([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Dn([$e.common,$e.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Dn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Dn([$e.sprite,$e.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Dn([$e.common,$e.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Dn([$e.lights,$e.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};ss.physical={uniforms:Dn([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var vh={r:0,b:0,g:0},Hv=new rt,Qm=new ut;Qm.set(-1,0,0,0,1,0,0,0,1);function Gv(i,e,t,n,s,r){let o=new Ve(0),l=s===!0?0:1,a,c,h=null,u=0,f=null,d=new WeakMap,m=null;function x(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let _=b.mapping;(_===As||_===$s||_===Va||_===Wa)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(E):b=e.get(b)}return b}function p(E){let b=E.background,_=d.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(E,_));let M=E.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==M){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new Lf(i)),_.renderTarget=m.fromTexture(b,M,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function g(E){let b=!1,_=x(E);_===null?w(o,l):_&&_.isColor&&(w(_,1),b=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new ot(new Gt(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:Ir(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qm),c.material.toneMapped=xt.getTransfer(_.colorSpace)!==Pt,(h!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(a===void 0&&(a=new ot(new Di(2,2),new vi({name:"BackgroundMaterial",uniforms:Ir(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=_,a.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,a.material.toneMapped=xt.getTransfer(_.colorSpace)!==Pt,_.matrixAutoUpdate===!0&&_.updateMatrix(),a.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),a.layers.enableAll(),E.unshift(a,a.geometry,a.material,0,0,null))}function w(E,b){E.getRGB(vh,Tf(i)),t.buffers.color.setClear(vh.r,vh.g,vh.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(E,b=1){o.set(E),l=b,w(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,w(o,l)},render:g,addToRenderList:v,dispose:y}}function Vv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function l(U,B,N,V,ne){let ie=!1,H=u(U,V,N,B);r!==H&&(r=H,c(r.object)),ie=d(U,V,N,ne),ie&&m(U,V,N,ne),ne!==null&&e.update(ne,i.ELEMENT_ARRAY_BUFFER),(ie||o)&&(o=!1,y(U,B,N,V),ne!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function a(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,B,N,V){let ne=V.wireframe===!0,ie=n[B.id];ie===void 0&&(ie={},n[B.id]=ie);let H=U.isInstancedMesh===!0?U.id:0,Q=ie[H];Q===void 0&&(Q={},ie[H]=Q);let F=Q[N.id];F===void 0&&(F={},Q[N.id]=F);let K=F[ne];return K===void 0&&(K=f(a()),F[ne]=K),K}function f(U){let B=[],N=[],V=[];for(let ne=0;ne<t;ne++)B[ne]=0,N[ne]=0,V[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:N,attributeDivisors:V,object:U,attributes:{},index:null}}function d(U,B,N,V){let ne=r.attributes,ie=B.attributes,H=0,Q=N.getAttributes();for(let F in Q)if(Q[F].location>=0){let pe=ne[F],$=ie[F];if($===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&($=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&($=U.instanceColor)),pe===void 0||pe.attribute!==$||$&&pe.data!==$.data)return!0;H++}return r.attributesNum!==H||r.index!==V}function m(U,B,N,V){let ne={},ie=B.attributes,H=0,Q=N.getAttributes();for(let F in Q)if(Q[F].location>=0){let pe=ie[F];pe===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(pe=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(pe=U.instanceColor));let $={};$.attribute=pe,pe&&pe.data&&($.data=pe.data),ne[F]=$,H++}r.attributes=ne,r.attributesNum=H,r.index=V}function x(){let U=r.newAttributes;for(let B=0,N=U.length;B<N;B++)U[B]=0}function p(U){g(U,0)}function g(U,B){let N=r.newAttributes,V=r.enabledAttributes,ne=r.attributeDivisors;N[U]=1,V[U]===0&&(i.enableVertexAttribArray(U),V[U]=1),ne[U]!==B&&(i.vertexAttribDivisor(U,B),ne[U]=B)}function v(){let U=r.newAttributes,B=r.enabledAttributes;for(let N=0,V=B.length;N<V;N++)B[N]!==U[N]&&(i.disableVertexAttribArray(N),B[N]=0)}function w(U,B,N,V,ne,ie,H){H===!0?i.vertexAttribIPointer(U,B,N,ne,ie):i.vertexAttribPointer(U,B,N,V,ne,ie)}function y(U,B,N,V){x();let ne=V.attributes,ie=N.getAttributes(),H=B.defaultAttributeValues;for(let Q in ie){let F=ie[Q];if(F.location>=0){let K=ne[Q];if(K===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(K=U.instanceColor)),K!==void 0){let pe=K.normalized,$=K.itemSize,Ie=e.get(K);if(Ie===void 0)continue;let L=Ie.buffer,re=Ie.type,Z=Ie.bytesPerElement,te=re===i.INT||re===i.UNSIGNED_INT||K.gpuType===Oc;if(K.isInterleavedBufferAttribute){let ee=K.data,_e=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,Se=K.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let Ee=0;Ee<F.locationSize;Ee++)g(F.location+Ee,ee.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ee=0;Ee<F.locationSize;Ee++)p(F.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,L);for(let Ee=0;Ee<F.locationSize;Ee++)w(F.location+Ee,$/F.locationSize,re,pe,_e*Z,(Se+$/F.locationSize*Ee)*Z,te)}else{if(K.isInstancedBufferAttribute){for(let ee=0;ee<F.locationSize;ee++)g(F.location+ee,K.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ee=0;ee<F.locationSize;ee++)p(F.location+ee);i.bindBuffer(i.ARRAY_BUFFER,L);for(let ee=0;ee<F.locationSize;ee++)w(F.location+ee,$/F.locationSize,re,pe,$*Z,$/F.locationSize*ee*Z,te)}}else if(H!==void 0){let pe=H[Q];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(F.location,pe);break;case 3:i.vertexAttrib3fv(F.location,pe);break;case 4:i.vertexAttrib4fv(F.location,pe);break;default:i.vertexAttrib1fv(F.location,pe)}}}}v()}function E(){P();for(let U in n){let B=n[U];for(let N in B){let V=B[N];for(let ne in V){let ie=V[ne];for(let H in ie)h(ie[H].object),delete ie[H];delete V[ne]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let B=n[U.id];for(let N in B){let V=B[N];for(let ne in V){let ie=V[ne];for(let H in ie)h(ie[H].object),delete ie[H];delete V[ne]}}delete n[U.id]}function _(U){for(let B in n){let N=n[B];for(let V in N){let ne=N[V];if(ne[U.id]===void 0)continue;let ie=ne[U.id];for(let H in ie)h(ie[H].object),delete ie[H];delete ne[U.id]}}}function M(U){for(let B in n){let N=n[B],V=U.isInstancedMesh===!0?U.id:0,ne=N[V];if(ne!==void 0){for(let ie in ne){let H=ne[ie];for(let Q in H)h(H[Q].object),delete H[Q];delete ne[ie]}delete N[V],Object.keys(N).length===0&&delete n[B]}}}function P(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:P,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Wv(i,e,t){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),t.update(c,n,1)}function o(a,c,h){h!==0&&(i.drawArraysInstanced(n,a,c,h),t.update(c,n,h))}function l(a,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function qv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Si&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let M=_===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ii&&_!==Nn&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=a(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:y,maxSamples:E,samples:b}}function Xv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new yn,l=new ut,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,w=v*4,y=g.clippingState||null;a.value=y,y=h(m,f,w,d);for(let E=0;E!==w;++E)y[E]=t[E];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=a.value,m!==!0||p===null){let g=d+x*4,v=f.matrixWorldInverse;l.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,y=d;w!==x;++w,y+=4)o.copy(u[w]).applyMatrix4(v,l),o.normal.toArray(p,y),p[y+3]=o.constant}a.value=p,a.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var Dm=256,Yv=3,$v=20,e0=256,t0=16,Zv=3,Kv=new D,Jv=new Ve,wh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:l=Kv}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=a.autoClear,f=a.autoClearColor,d=a.autoClearDepth,m=a.autoClearStencil,x=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,x===null&&(e.background=a.getClearColor(Jv));let p=new Io(n,s,h);return p.position.copy(l),p.update(a,e),a.autoClear=u,a.autoClearColor=f,a.autoClearDepth=d,a.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dm,el(e))}_fromTexture(e,t){e.mapping===As||e.mapping===$s?this._setSize(e.image.length===0?Dm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bh(e,!1,!1),n=Math.log2(e)-Yv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=jv(),this._integrationMaterial=Qv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/t0);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-Zv)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=l>0?Math.log2(t)+.5*Math.log2(6/(e0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=e1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function jv(){return Bo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${e0}u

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
	`)}function Qv(){return Bo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:t0}},`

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
	`)}function e1(){return Bo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$v}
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
	`)}function t1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Va||d===Wa)if(e.has(f)){let m=e.get(f).texture;return l(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new il(m.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),l(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Va||d===Wa,x=d===As||d===$s;if(m||x){let p=t.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new wh(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return m&&v&&v.height>0||x&&v&&a(v)?(n===null&&(n=new wh(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function l(f,d){return d===Va?f.mapping=As:d===Wa&&(f.mapping=$s),f}function a(f){let d=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function n1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xi("WebGLRenderer: "+n+" extension not supported."),s}}}function i1(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function l(m){a(m.target)}function a(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",l),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)e.update(x[p],i.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,w=p.count>=65535?vo:yo,y=new w(Math.ceil(v/3)*6,1),E=y.array;if(x!==null){let _=x.array;g=x.version;for(let M=0,P=0;M<v;M+=3){let I=_[M+0],U=_[M+1],B=_[M+2];E[P++]=I,E[P++]=U,E[P++]=U,E[P++]=B,E[P++]=B,E[P++]=I}}else{g=p.version;for(let _=0,M=0;_<v;_+=3){let P=_+0,I=_+1,U=_+2;E[M++]=P,E[M++]=I,E[M++]=I,E[M++]=U,E[M++]=U,E[M++]=P}}y.version=g;let b=r.get(m);b&&e.remove(b),r.set(m,y)}function f(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&a(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function s1(i,e,t){let n;function s(u){n=u}let r,o;function l(u){r=u.type,o=u.bytesPerElement}function a(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];t.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function r1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function o1(i,e,t){let n=new WeakMap,s=new mt;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let P=function(){_.dispose(),n.delete(l),l.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let y=l.attributes.position.count*w,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*E*4*u),_=new pa(b,y,E,u);_.type=Nn,_.needsUpdate=!0;let M=w*4;for(let I=0;I<u;I++){let U=p[I],B=g[I],N=v[I],V=y*E*4*I;for(let ne=0;ne<U.count;ne++){let ie=ne*M;d===!0&&(s.fromBufferAttribute(U,ne),b[V+ie+0]=s.x,b[V+ie+1]=s.y,b[V+ie+2]=s.z,b[V+ie+3]=0),m===!0&&(s.fromBufferAttribute(B,ne),b[V+ie+4]=s.x,b[V+ie+5]=s.y,b[V+ie+6]=s.z,b[V+ie+7]=0),x===!0&&(s.fromBufferAttribute(N,ne),b[V+ie+8]=s.x,b[V+ie+9]=s.y,b[V+ie+10]=s.z,b[V+ie+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new Ae(y,E)},n.set(l,f),l.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=l.morphTargetsRelative?1:1-d;a.getUniforms().setValue(i,"morphTargetBaseInfluence",m),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function a1(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:l}}var l1={[ef]:"LINEAR_TONE_MAPPING",[tf]:"REINHARD_TONE_MAPPING",[nf]:"CINEON_TONE_MAPPING",[sf]:"ACES_FILMIC_TONE_MAPPING",[of]:"AGX_TONE_MAPPING",[af]:"NEUTRAL_TONE_MAPPING",[rf]:"CUSTOM_TONE_MAPPING"};function c1(i,e,t,n,s,r){let o=new Pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,h=new Lt;h.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _t([0,2,0,0,2,0],2));let u=new bc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ot(h,u),d=new br(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,v=null,w=[],y=!1,E=performance.now();this.setSize=function(b,_){o.setSize(b,_),l!==null&&l.setSize(b,_),a!==null&&a.setSize(b,_);for(let M=0;M<w.length;M++){let P=w[M];P.setSize&&P.setSize(b,_)}},this.setEffects=function(b){w=b,y=w.length>0&&w[0].isRenderPass===!0;let _=o.width,M=o.height;w.length>0&&l===null&&(l=new Pn(_,M,{type:bn,depthBuffer:!1,stencilBuffer:!1}),a=new Pn(_,M,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(I=>I.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Ni(_,M),r===!0&&(c.format=ts,c.type=Cr)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let I=0;I<w.length;I++){let U=w[I];U.setSize&&U.setSize(_,M),P&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,_){if(p||b.toneMapping===Mi&&w.length===0)return!1;if(v=_,_!==null){let M=_.width,P=_.height;(o.width!==M||o.height!==P)&&this.setSize(M,P)}return y===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Mi,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=g,p=!0;let _=performance.now(),M=(_-E)/1e3;E=_;let P=o,I=l;for(let U=0;U<w.length;U++){let B=w[U];B.enabled!==!1&&(B.render(b,I,P,M),B.needsSwap!==!1&&(P=I,I=I===l?a:l))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,u.defines={},xt.getTransfer(m)===Pt&&(u.defines.SRGB_TRANSFER="");let U=l1[x];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(v),b.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var n0=new pn,i0=new Ni(1,1),s0=new wa(1),r0=new pa,o0=new dc,a0=new Sa,Um=[],Fm=[],Om=new Float32Array(16),Bm=new Float32Array(9),km=new Float32Array(4);function ko(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Um[s];if(r===void 0&&(r=new Float32Array(s),Um[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Th(i,e){let t=Fm[e];t===void 0&&(t=new Int32Array(e),Fm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function h1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function u1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function f1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function d1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function p1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;km.set(n),i.uniformMatrix2fv(this.addr,!1,km),xn(t,n)}}function m1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;Bm.set(n),i.uniformMatrix3fv(this.addr,!1,Bm),xn(t,n)}}function g1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;Om.set(n),i.uniformMatrix4fv(this.addr,!1,Om),xn(t,n)}}function x1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function M1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function b1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function w1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function Ah(i){return i.version===0&&(i.compareFunction=_f,i.needsUpdate=!0),i}function E1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ah(i0):r=n0,t.setTexture2D(e||r,s)}function T1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||o0,s)}function A1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ah(s0):r=a0,t.setTextureCube(e||r,s)}function R1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||r0,s)}function C1(i){switch(i){case 5126:return h1;case 35664:return u1;case 35665:return f1;case 35666:return d1;case 35674:return p1;case 35675:return m1;case 35676:return g1;case 5124:case 35670:return x1;case 35667:case 35671:return _1;case 35668:case 35672:return y1;case 35669:case 35673:return v1;case 5125:return M1;case 36294:return S1;case 36295:return b1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return R1}}function I1(i,e){i.uniform1fv(this.addr,e)}function P1(i,e){let t=ko(e,this.size,2);i.uniform2fv(this.addr,t)}function L1(i,e){let t=ko(e,this.size,3);i.uniform3fv(this.addr,t)}function N1(i,e){let t=ko(e,this.size,4);i.uniform4fv(this.addr,t)}function D1(i,e){let t=ko(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function U1(i,e){let t=ko(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function F1(i,e){let t=ko(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function O1(i,e){i.uniform1iv(this.addr,e)}function B1(i,e){i.uniform2iv(this.addr,e)}function k1(i,e){i.uniform3iv(this.addr,e)}function z1(i,e){i.uniform4iv(this.addr,e)}function H1(i,e){i.uniform1uiv(this.addr,e)}function G1(i,e){i.uniform2uiv(this.addr,e)}function V1(i,e){i.uniform3uiv(this.addr,e)}function W1(i,e){i.uniform4uiv(this.addr,e)}function q1(i,e,t){let n=this.cache,s=e.length,r=Th(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ah(i0):o=n0;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function X1(i,e,t){let n=this.cache,s=e.length,r=Th(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||o0,r[o])}function Y1(i,e,t){let n=this.cache,s=e.length,r=Th(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ah(s0):o=a0;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function $1(i,e,t){let n=this.cache,s=e.length,r=Th(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||r0,r[o])}function Z1(i){switch(i){case 5126:return I1;case 35664:return P1;case 35665:return L1;case 35666:return N1;case 35674:return D1;case 35675:return U1;case 35676:return F1;case 5124:case 35670:return O1;case 35667:case 35671:return B1;case 35668:case 35672:return k1;case 35669:case 35673:return z1;case 5125:return H1;case 36294:return G1;case 36295:return V1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return q1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return $1}}var Nf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=C1(t.type)}},Df=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z1(t.type)}},Uf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},If=/(\w+)(\])?(\[|\.)?/g;function zm(i,e){i.seq.push(e),i.map[e.id]=e}function K1(i,e,t){let n=i.name,s=n.length;for(If.lastIndex=0;;){let r=If.exec(n),o=If.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){zm(t,c===void 0?new Nf(l,i,e):new Df(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new Uf(l),zm(t,u)),t=u}}}var Oo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);K1(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Hm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var J1=37297,j1=0;function Q1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var Gm=new ut;function eM(i){xt._getMatrix(Gm,xt.workingColorSpace,i);let e=`mat3( ${Gm.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case fa:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Q1(i.getShaderSource(e),l)}else return r}function tM(i,e){let t=eM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nM={[ef]:"Linear",[tf]:"Reinhard",[nf]:"Cineon",[sf]:"ACESFilmic",[of]:"AgX",[af]:"Neutral",[rf]:"Custom"};function iM(i,e){let t=nM[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Mh=new D;function sM(){xt.getLuminanceCoefficients(Mh);let i=Mh.x.toFixed(4),e=Mh.y.toFixed(4),t=Mh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nl).join(`
`)}function oM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function aM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function nl(i){return i!==""}function Wm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ff(i){return i.replace(lM,cM)}function cM(i,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ff(t)}var hM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xm(i){return i.replace(hM,uM)}function uM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ym(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var fM={[Tr]:"SHADOWMAP_TYPE_PCF",[Po]:"SHADOWMAP_TYPE_VSM"};function dM(i){return fM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pM={[$s]:"ENVMAP_MODE_REFRACTION"};function mM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":pM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gM={[Uc]:"ENVMAP_BLENDING_MULTIPLY",[am]:"ENVMAP_BLENDING_MIX",[lm]:"ENVMAP_BLENDING_ADD"};function xM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":gM[i.combine]||"ENVMAP_BLENDING_NONE"}function _M(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=dM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=mM(t),u=xM(t),f=rM(t),d=oM(r),m=s.createProgram(),x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(nl).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(nl).join(`
`),p.length>0&&(p+=`
`)):(x=[Ym(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nl).join(`
`),p=[Ym(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?dt.tonemapping_pars_fragment:"",t.toneMapping!==Mi?iM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,tM("linearToOutputTexel",t.outputColorSpace),sM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nl).join(`
`)),o=Ff(o),o=Wm(o,t),o=qm(o,t),l=Ff(l),l=Wm(l,t),l=qm(l,t),o=Xm(o),l=Xm(l),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Mf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+x+o,w=g+p+l,y=Hm(s,s.VERTEX_SHADER,v),E=Hm(s,s.FRAGMENT_SHADER,w);s.attachShader(m,y),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(I){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(E)||"",V=U.trim(),ne=B.trim(),ie=N.trim(),H=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,E);else{let F=Vm(s,y,"vertex"),K=Vm(s,E,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+F+`
`+K)}else V!==""?nt("WebGLProgram: Program Info Log:",V):(ne===""||ie==="")&&(Q=!1);Q&&(I.diagnostics={runnable:H,programLog:V,vertexShader:{log:ne,prefix:x},fragmentShader:{log:ie,prefix:p}})}s.deleteShader(y),s.deleteShader(E),_=new Oo(s,m),M=aM(s,m)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,J1)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=j1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=E,this}var yM=0,Of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bf(e),t.set(e,n)),n}},Bf=class{constructor(e){this.id=yM++,this.code=e,this.usedTimes=0}};function vM(i){return i===ns||i===Ka||i===Ja}function MM(i,e,t,n,s,r){let o=new xo,l=new Of,a=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return a.add(_),_===0?"uv":`uv${_}`}function m(_,M,P,I,U,B){let N=I.fog,V=U.geometry,ne=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,ie=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||ne,ie),Q=f[_.type],F=n.precision;_.precision!==null&&(F=n.getMaxPrecision(_.precision),F!==_.precision&&nt("WebGLProgram.getParameters:",_.precision,"not supported, using",F,"instead."));let K=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,pe=K!==void 0?K.length:0,$=0;V.morphAttributes.position!==void 0&&($=1),V.morphAttributes.normal!==void 0&&($=2),V.morphAttributes.color!==void 0&&($=3);let Ie,L,re,Z;if(Q){let me=ss[Q];Ie=me.vertexShader,L=me.fragmentShader}else{Ie=_.vertexShader,L=_.fragmentShader;let me=l.getVertexShaderStage(_),le=l.getFragmentShaderStage(_);l.update(_,me,le),re=me.id,Z=le.id}let te=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),_e=U.isInstancedMesh===!0,Se=U.isBatchedMesh===!0,Ee=!!_.map,Ue=!!_.matcap,qe=!!H,oe=qe&&H.isPMREMTexture===!0,Me=!!_.aoMap,Te=!!_.lightMap,Pe=!!_.bumpMap&&_.wireframe===!1,Re=!!_.normalMap,Xe=!!_.displacementMap,De=!!_.emissiveMap,Ke=!!_.metalnessMap,ze=!!_.roughnessMap,Oe=_.anisotropy>0,z=_.clearcoat>0,vt=_.diffuseRoughness>0,it=_.dispersion>0,lt=_.retroreflectivity>0,Ne=_.iridescence>0,Mt=_.sheen>0,k=_.transmission>0,he=Oe&&!!_.anisotropyMap,T=z&&!!_.clearcoatMap,S=z&&!!_.clearcoatNormalMap,Y=z&&!!_.clearcoatRoughnessMap,ce=vt&&!!_.diffuseRoughnessMap,W=Ne&&!!_.iridescenceMap,xe=Ne&&!!_.iridescenceThicknessMap,be=Mt&&!!_.sheenColorMap,j=Mt&&!!_.sheenRoughnessMap,ue=!!_.specularMap,we=!!_.specularColorMap,Fe=!!_.specularIntensityMap,O=k&&!!_.transmissionMap,ge=k&&!!_.thicknessMap,Ce=!!_.gradientMap,Le=!!_.alphaMap,ke=_.alphaTest>0,G=!!_.alphaHash,ye=!!_.extensions,C=Mi;_.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(C=i.toneMapping);let se=oe?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,J={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:Ie,fragmentShader:L,defines:_.defines,customVertexShaderID:re,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:F,batching:Se,batchingColor:Se&&U._colorsTexture!==null,instancing:_e,instancingColor:_e&&U.instanceColor!==null,instancingMorph:_e&&U.morphTexture!==null,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ee,matcap:Ue,envMap:qe,envMapMode:qe&&H.mapping,envMapPMREM:oe,envMapMaxLod:oe?se.length-1:null,envMapSize:oe?se[0].width:null,aoMap:Me,lightMap:Te,bumpMap:Pe,normalMap:Re,displacementMap:Xe,emissiveMap:De,normalMapObjectSpace:Re&&_.normalMapType===fm,normalMapTangentSpace:Re&&_.normalMapType===Qa,packedNormalMap:Re&&_.normalMapType===Qa&&vM(_.normalMap.format),metalnessMap:Ke,roughnessMap:ze,anisotropy:Oe,anisotropyMap:he,clearcoat:z,clearcoatMap:T,clearcoatNormalMap:S,clearcoatRoughnessMap:Y,diffuseRoughness:vt,diffuseRoughnessMap:ce,dispersion:it,retroreflection:lt,iridescence:Ne,iridescenceMap:W,iridescenceThicknessMap:xe,sheen:Mt,sheenColorMap:be,sheenRoughnessMap:j,specularMap:ue,specularColorMap:we,specularIntensityMap:Fe,transmission:k,transmissionMap:O,thicknessMap:ge,gradientMap:Ce,opaque:_.transparent===!1&&_.blending===Lo&&_.alphaToCoverage===!1,alphaMap:Le,alphaTest:ke,alphaHash:G,combine:_.combine,mapUv:Ee&&d(_.map.channel),aoMapUv:Me&&d(_.aoMap.channel),lightMapUv:Te&&d(_.lightMap.channel),bumpMapUv:Pe&&d(_.bumpMap.channel),normalMapUv:Re&&d(_.normalMap.channel),displacementMapUv:Xe&&d(_.displacementMap.channel),emissiveMapUv:De&&d(_.emissiveMap.channel),metalnessMapUv:Ke&&d(_.metalnessMap.channel),roughnessMapUv:ze&&d(_.roughnessMap.channel),anisotropyMapUv:he&&d(_.anisotropyMap.channel),clearcoatMapUv:T&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:W&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:be&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(_.sheenRoughnessMap.channel),specularMapUv:ue&&d(_.specularMap.channel),specularColorMapUv:we&&d(_.specularColorMap.channel),specularIntensityMapUv:Fe&&d(_.specularIntensityMap.channel),transmissionMapUv:O&&d(_.transmissionMap.channel),thicknessMapUv:ge&&d(_.thicknessMap.channel),alphaMapUv:Le&&d(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Re||Oe),vertexNormals:!!V.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(Ee||Le),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||V.attributes.normal===void 0&&Re===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ee,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:$,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:C,decodeVideoTexture:Ee&&_.map.isVideoTexture===!0&&xt.getTransfer(_.map.colorSpace)===Pt,decodeVideoTextureEmissive:De&&_.emissiveMap.isVideoTexture===!0&&xt.getTransfer(_.emissiveMap.colorSpace)===Pt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===nn,flipSided:_.side===qn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ye&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&_.extensions.multiDraw===!0||Se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return J.vertexUv1s=a.has(1),J.vertexUv2s=a.has(2),J.vertexUv3s=a.has(3),a.clear(),J}function x(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)M.push(P),M.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(M,_),g(M,_)),M.push(_.customProgramCacheKey),M.join()}function p(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let M=f[_.type],P;if(M){let I=ss[M];P=Rm.clone(I.uniforms)}else P=_.uniforms;return P}function w(_,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new _M(i,M,_,s),c.push(P),h.set(M,P)),P}function y(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){l.remove(_)}function b(){l.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:w,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:b}}function SM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function bM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $m(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,m,x,p,g){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:g},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=m,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=p,v.group=g),e++,v}function a(f,d,m,x,p,g,v){v.reversedDepth===!0&&(p=-p);let w=l(f,d,m,x,p,g);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):t.push(w)}function c(f,d,m,x,p,g){let v=l(f,d,m,x,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||bM),n.length>1&&n.sort(d||$m),s.length>1&&s.sort(d||$m)}function u(){for(let f=e,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function wM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Zm,i.set(n,[o])):s>=r.length?(o=new Zm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function EM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ve};break;case"SpotLight":t={position:new D,direction:new D,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function TM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var AM=0;function RM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function CM(i){let e=new EM,t=TM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new rt,o=new rt;function l(c){let h=0,u=0,f=0,d=0,m=0,x=0,p=0,g=0,v=0,w=0,y=0,E=0,b=0,_=0,M=0,P=0;c.sort(RM);for(let U=0,B=c.length;U<B;U++){let N=c[U],V=N.color,ne=N.intensity,ie=N.distance,H=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ns?H=N.shadow.map.texture:H=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=V.r*ne,u+=V.g*ne,f+=V.b*ne;else if(N.isSunLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let F=N.shadow,K=t.get(N);K.shadowIntensity=F.intensity,K.shadowBias=F.bias,K.shadowNormalBias=F.normalBias,K.shadowRadius=F.radius,K.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[m]=K,n.sunShadowMap[m]=H;let pe=F.getViewportCount();for(let $=0;$<pe;$++)n.sunShadowMatrix[x+$]=F.getMatrix($),n.sunShadowCascade[x+$]=F._cascadeData[$];x+=pe,m++}n.sun[d]=Q,d++}else if(N.isDirectionalLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let F=N.shadow,K=t.get(N);K.shadowIntensity=F.intensity,K.shadowBias=F.bias,K.shadowNormalBias=F.normalBias,K.shadowRadius=F.radius,K.shadowMapSize=F.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=N.shadow.matrix,E++}n.directional[p]=Q,p++}else if(N.isSpotLight){let Q=e.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(V).multiplyScalar(ne),Q.distance=ie,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,n.spot[v]=Q;let F=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,F.updateMatrices(N),N.castShadow&&P++),n.spotLightMatrix[v]=F.matrix,N.castShadow){let K=t.get(N);K.shadowIntensity=F.intensity,K.shadowBias=F.bias,K.shadowNormalBias=F.normalBias,K.shadowRadius=F.radius,K.shadowMapSize=F.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=H,_++}v++}else if(N.isRectAreaLight){let Q=e.get(N);Q.color.copy(V).multiplyScalar(ne),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),n.rectArea[w]=Q,w++}else if(N.isPointLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){let F=N.shadow,K=t.get(N);K.shadowIntensity=F.intensity,K.shadowBias=F.bias,K.shadowNormalBias=F.normalBias,K.shadowRadius=F.radius,K.shadowMapSize=F.mapSize,K.shadowCameraNear=F.camera.near,K.shadowCameraFar=F.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=N.shadow.matrix,b++}n.point[g]=Q,g++}else if(N.isHemisphereLight){let Q=e.get(N);Q.skyColor.copy(N.color).multiplyScalar(ne),Q.groundColor.copy(N.groundColor).multiplyScalar(ne),n.hemi[y]=Q,y++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$e.LTC_FLOAT_1,n.rectAreaLTC2=$e.LTC_FLOAT_2):(n.rectAreaLTC1=$e.LTC_HALF_1,n.rectAreaLTC2=$e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==w||I.hemiLength!==y||I.numSunShadows!==m||I.numDirectionalShadows!==E||I.numPointShadows!==b||I.numSpotShadows!==_||I.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=w,n.point.length=g,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,I.sunLength=d,I.directionalLength=p,I.pointLength=g,I.spotLength=v,I.rectAreaLength=w,I.hemiLength=y,I.numSunShadows=m,I.numDirectionalShadows=E,I.numPointShadows=b,I.numSpotShadows=_,I.numSpotMaps=M,n.version=AM++)}function a(c,h){let u=0,f=0,d=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let y=c[v];if(y.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(y.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:l,setupView:a,state:n}}function Km(i){let e=new CM(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function l(u){n.push(u)}function a(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function IM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new Km(i),e.set(s,[l])):r>=o.length?(l=new Km(i),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var PM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LM=`uniform sampler2D shadow_pass;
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
}`,NM=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],DM=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Jm=new rt,tl=new D,Pf=new D;function UM(i,e,t){let n=new qs,s=new Ae,r=new Ae,o=new mt,l=new wc,a=new Ec,c={},h=t.maxTextureSize,u={[Qi]:qn,[qn]:Qi,[nn]:nn},f=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:PM,fragmentShader:LM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Lt;m.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ot(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let g=this.type;this.render=function(b,_,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Gp&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);let P=i.getRenderTarget(),I=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ar),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let N=g!==this.type;N&&_.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(ne=>ne.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,ne=b.length;V<ne;V++){let ie=b[V],H=ie.shadow;if(H===void 0){nt("WebGLShadowMap:",ie,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Q=H.getFrameExtents();s.multiply(Q),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,H.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=F,H.map===null||N===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Po){if(ie.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Pn(s.x,s.y,{format:ns,type:bn,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),H.map.texture.name=ie.name+".shadowMap",H.map.depthTexture=new Ni(s.x,s.y,Nn),H.map.depthTexture.name=ie.name+".shadowMapDepth",H.map.depthTexture.format=Ki,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ht,H.map.depthTexture.magFilter=Ht}else ie.isPointLight?(H.map=new il(s.x),H.map.depthTexture=new wa(s.x,Oi)):(H.map=new Pn(s.x,s.y),H.map.depthTexture=new Ni(s.x,s.y,Oi)),H.map.depthTexture.name=ie.name+".shadowMap",H.map.depthTexture.format=Ki,this.type===Tr?(H.map.depthTexture.compareFunction=F?xf:gf,H.map.depthTexture.minFilter=Vt,H.map.depthTexture.magFilter=Vt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ht,H.map.depthTexture.magFilter=Ht);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let K=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();ie.isPointLight!==!0&&H.updateMatrices(ie,M);let pe=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let $=0;$<K;$++){let Ie=H.getCamera($);if(ie.isPointLight){let L=H.camera,re=H.matrix,Z=ie.distance||L.far;Z!==L.far&&(L.far=Z,L.updateProjectionMatrix()),tl.setFromMatrixPosition(ie.matrixWorld),L.position.copy(tl),Pf.copy(L.position),Pf.add(NM[$]),L.up.copy(DM[$]),L.lookAt(Pf),L.updateMatrixWorld(),re.makeTranslation(-tl.x,-tl.y,-tl.z),Jm.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Jm,L.coordinateSystem,L.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,$),i.clear();else{$===0&&(i.setRenderTarget(H.map),i.clear());let L=H.getViewport($);o.set(r.x*L.x,r.y*L.y,r.x*L.z,r.y*L.w),B.viewport(o)}n=H.getFrustum($),y(_,M,Ie,ie,pe,this.type)}H.isPointLightShadow!==!0&&this.type===Po&&v(H,M),H.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(P,I,U)};function v(b,_){let M=e.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Pn(s.x,s.y,{format:ns,type:bn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,M,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,M,d,x,null)}function w(b,_,M,P){let I=null,U=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)I=U;else if(I=M.isPointLight===!0?a:l,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=I.uuid,N=_.uuid,V=c[B];V===void 0&&(V={},c[B]=V);let ne=V[N];ne===void 0&&(ne=I.clone(),V[N]=ne,_.addEventListener("dispose",E)),I=ne}if(I.visible=_.visible,I.wireframe=_.wireframe,P===Po?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:u[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=i.properties.get(I);B.light=M}return I}function y(b,_,M,P,I,U){if(b.visible===!1)return;if(b.layers.test(I)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===Po)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let V=e.update(b),ne=b.material;if(Array.isArray(ne)){let ie=V.groups;for(let H=0,Q=ie.length;H<Q;H++){let F=ie[H],K=ne[F.materialIndex];if(K&&K.visible){let pe=w(b,K,P,U);b.onBeforeShadow(i,b,_,M,V,pe,F),i.renderBufferDirect(M,null,V,pe,b,F),b.onAfterShadow(i,b,_,M,V,pe,F)}}}else if(ne.visible){let ie=w(b,ne,P,U);b.onBeforeShadow(i,b,_,M,V,ie,null),i.renderBufferDirect(M,null,V,ie,b,null),b.onAfterShadow(i,b,_,M,V,ie,null)}}let N=b.children;for(let V=0,ne=N.length;V<ne;V++)y(N[V],_,M,P,I,U)}function E(b){b.target.removeEventListener("dispose",E);for(let M in c){let P=c[M],I=b.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function FM(i,e){function t(){let O=!1,ge=new mt,Ce=null,Le=new mt(0,0,0,0);return{setMask:function(ke){Ce!==ke&&!O&&(i.colorMask(ke,ke,ke,ke),Ce=ke)},setLocked:function(ke){O=ke},setClear:function(ke,G,ye,C,se){se===!0&&(ke*=C,G*=C,ye*=C),ge.set(ke,G,ye,C),Le.equals(ge)===!1&&(i.clearColor(ke,G,ye,C),Le.copy(ge))},reset:function(){O=!1,Ce=null,Le.set(-1,0,0,0)}}}function n(){let O=!1,ge=!1,Ce=null,Le=null,ke=null;return{setReversed:function(G){if(ge!==G){let ye=e.get("EXT_clip_control");G?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),ge=G;let C=ke;ke=null,this.setClear(C)}},getReversed:function(){return ge},setTest:function(G){G?ee(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(G){Ce!==G&&!O&&(i.depthMask(G),Ce=G)},setFunc:function(G){if(ge&&(G=Sm[G]),Le!==G){switch(G){case rc:i.depthFunc(i.NEVER);break;case oc:i.depthFunc(i.ALWAYS);break;case ac:i.depthFunc(i.LESS);break;case co:i.depthFunc(i.LEQUAL);break;case lc:i.depthFunc(i.EQUAL);break;case cc:i.depthFunc(i.GEQUAL);break;case ho:i.depthFunc(i.GREATER);break;case hc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=G}},setLocked:function(G){O=G},setClear:function(G){ke!==G&&(ke=G,ge&&(G=1-G),i.clearDepth(G))},reset:function(){O=!1,Ce=null,Le=null,ke=null,ge=!1}}}function s(){let O=!1,ge=null,Ce=null,Le=null,ke=null,G=null,ye=null,C=null,se=null;return{setTest:function(J){O||(J?ee(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(J){ge!==J&&!O&&(i.stencilMask(J),ge=J)},setFunc:function(J,me,le){(Ce!==J||Le!==me||ke!==le)&&(i.stencilFunc(J,me,le),Ce=J,Le=me,ke=le)},setOp:function(J,me,le){(G!==J||ye!==me||C!==le)&&(i.stencilOp(J,me,le),G=J,ye=me,C=le)},setLocked:function(J){O=J},setClear:function(J){se!==J&&(i.clearStencil(J),se=J)},reset:function(){O=!1,ge=null,Ce=null,Le=null,ke=null,G=null,ye=null,C=null,se=null}}}let r=new t,o=new n,l=new s,a={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],x=null,p=!1,g=null,v=null,w=null,y=null,E=null,b=null,_=null,M=new Ve(0,0,0),P=0,I=!1,U=null,B=null,N=null,V=null,ne=null,ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(F)[1]),H=Q>=1):F.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),H=Q>=2);let K=null,pe={},$=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),L=new mt().fromArray($),re=new mt().fromArray(Ie);function Z(O,ge,Ce,Le){let ke=new Uint8Array(4),G=i.createTexture();i.bindTexture(O,G),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<Ce;ye++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,ke):i.texImage2D(ge+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ke);return G}let te={};te[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),ee(i.DEPTH_TEST),o.setFunc(co),Re(!1),Xe(Zu),ee(i.CULL_FACE),Te(Ar);function ee(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function _e(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Se(O,ge){return O===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===ge&&f[i.READ_FRAMEBUFFER]===ge?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ge),f[i.DRAW_FRAMEBUFFER]=ge,f[i.READ_FRAMEBUFFER]=ge,!0):f[O]===ge?!1:(i.bindFramebuffer(O,ge),f[O]=ge,!0)}function Ee(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),f[O]||null}function Ue(O,ge){let Ce=m,Le=!1;if(O){Ce=d.get(ge),Ce===void 0&&(Ce=[],d.set(ge,Ce));let ke=O.textures;if(Ce.length!==ke.length||Ce[0]!==i.COLOR_ATTACHMENT0){for(let G=0,ye=ke.length;G<ye;G++)Ce[G]=i.COLOR_ATTACHMENT0+G;Ce.length=ke.length,Le=!0}}else Ce[0]!==i.BACK&&(Ce[0]=i.BACK,Le=!0);Le&&i.drawBuffers(Ce)}function qe(O){return x!==O?(i.useProgram(O),x=O,!0):!1}let oe={[Rr]:i.FUNC_ADD,[Wp]:i.FUNC_SUBTRACT,[qp]:i.FUNC_REVERSE_SUBTRACT};oe[Xp]=i.MIN,oe[Yp]=i.MAX;let Me={[$p]:i.ZERO,[Zp]:i.ONE,[Kp]:i.SRC_COLOR,[ju]:i.SRC_ALPHA,[nm]:i.SRC_ALPHA_SATURATE,[em]:i.DST_COLOR,[jp]:i.DST_ALPHA,[Jp]:i.ONE_MINUS_SRC_COLOR,[Qu]:i.ONE_MINUS_SRC_ALPHA,[tm]:i.ONE_MINUS_DST_COLOR,[Qp]:i.ONE_MINUS_DST_ALPHA,[im]:i.CONSTANT_COLOR,[sm]:i.ONE_MINUS_CONSTANT_COLOR,[rm]:i.CONSTANT_ALPHA,[om]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(O,ge,Ce,Le,ke,G,ye,C,se,J){if(O===Ar){p===!0&&(_e(i.BLEND),p=!1);return}if(p===!1&&(ee(i.BLEND),p=!0),O!==Vp){if(O!==g||J!==I){if((v!==Rr||E!==Rr)&&(i.blendEquation(i.FUNC_ADD),v=Rr,E=Rr),J)switch(O){case Lo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ga:i.blendFunc(i.ONE,i.ONE);break;case Ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ju:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",O);break}else switch(O){case Lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ga:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ku:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ju:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",O);break}w=null,y=null,b=null,_=null,M.set(0,0,0),P=0,g=O,I=J}return}ke=ke||ge,G=G||Ce,ye=ye||Le,(ge!==v||ke!==E)&&(i.blendEquationSeparate(oe[ge],oe[ke]),v=ge,E=ke),(Ce!==w||Le!==y||G!==b||ye!==_)&&(i.blendFuncSeparate(Me[Ce],Me[Le],Me[G],Me[ye]),w=Ce,y=Le,b=G,_=ye),(C.equals(M)===!1||se!==P)&&(i.blendColor(C.r,C.g,C.b,se),M.copy(C),P=se),g=O,I=!1}function Pe(O,ge){O.side===nn?_e(i.CULL_FACE):ee(i.CULL_FACE);let Ce=O.side===qn;ge&&(Ce=!Ce),Re(Ce),O.blending===Lo&&O.transparent===!1?Te(Ar):Te(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Le=O.stencilWrite;l.setTest(Le),Le&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ke(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(O){U!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),U=O)}function Xe(O){O!==zp?(ee(i.CULL_FACE),O!==B&&(O===Zu?i.cullFace(i.BACK):O===Hp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),B=O}function De(O){O!==N&&(H&&i.lineWidth(O),N=O)}function Ke(O,ge,Ce){O?(ee(i.POLYGON_OFFSET_FILL),(V!==ge||ne!==Ce)&&(V=ge,ne=Ce,o.getReversed()&&(ge=-ge,Ce=-Ce),i.polygonOffset(ge,Ce))):_e(i.POLYGON_OFFSET_FILL)}function ze(O){O?ee(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function Oe(O){O===void 0&&(O=i.TEXTURE0+ie-1),K!==O&&(i.activeTexture(O),K=O)}function z(O,ge,Ce){Ce===void 0&&(K===null?Ce=i.TEXTURE0+ie-1:Ce=K);let Le=pe[Ce];Le===void 0&&(Le={type:void 0,texture:void 0},pe[Ce]=Le),(Le.type!==O||Le.texture!==ge)&&(K!==Ce&&(i.activeTexture(Ce),K=Ce),i.bindTexture(O,ge||te[O]),Le.type=O,Le.texture=ge)}function vt(){let O=pe[K];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function it(){try{i.compressedTexImage2D(...arguments)}catch(O){at("WebGLState:",O)}}function lt(){try{i.compressedTexImage3D(...arguments)}catch(O){at("WebGLState:",O)}}function Ne(){try{i.texSubImage2D(...arguments)}catch(O){at("WebGLState:",O)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(O){at("WebGLState:",O)}}function k(){try{i.compressedTexSubImage2D(...arguments)}catch(O){at("WebGLState:",O)}}function he(){try{i.compressedTexSubImage3D(...arguments)}catch(O){at("WebGLState:",O)}}function T(){try{i.texStorage2D(...arguments)}catch(O){at("WebGLState:",O)}}function S(){try{i.texStorage3D(...arguments)}catch(O){at("WebGLState:",O)}}function Y(){try{i.texImage2D(...arguments)}catch(O){at("WebGLState:",O)}}function ce(){try{i.texImage3D(...arguments)}catch(O){at("WebGLState:",O)}}function W(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function xe(O,ge){u[O]!==ge&&(i.pixelStorei(O,ge),u[O]=ge)}function be(O){L.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),L.copy(O))}function j(O){re.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),re.copy(O))}function ue(O,ge){let Ce=c.get(ge);Ce===void 0&&(Ce=new WeakMap,c.set(ge,Ce));let Le=Ce.get(O);Le===void 0&&(Le=i.getUniformBlockIndex(ge,O.name),i.uniformBlockBinding(ge,Le,Le),Ce.set(O,Le))}function we(O,ge,Ce){let ke=c.get(ge).get(O);a[ke]!==Ce&&(i.bindBufferBase(i.UNIFORM_BUFFER,ke,Ce),a[ke]=Ce)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,pe={},f={},a={},d=new WeakMap,m=[],x=null,p=!1,g=null,v=null,w=null,y=null,E=null,b=null,_=null,M=new Ve(0,0,0),P=0,I=!1,U=null,B=null,N=null,V=null,ne=null,L.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:ee,disable:_e,bindFramebuffer:Se,getBoundFramebuffer:Ee,drawBuffers:Ue,useProgram:qe,setBlending:Te,setMaterial:Pe,setFlipSided:Re,setCullFace:Xe,setLineWidth:De,setPolygonOffset:Ke,setScissorTest:ze,activeTexture:Oe,bindTexture:z,unbindTexture:vt,compressedTexImage2D:it,compressedTexImage3D:lt,texImage2D:Y,texImage3D:ce,pixelStorei:xe,getParameter:W,updateUBOMapping:ue,uniformBlockBinding:we,texStorage2D:T,texStorage3D:S,texSubImage2D:Ne,texSubImage3D:Mt,compressedTexSubImage2D:k,compressedTexSubImage3D:he,scissor:be,viewport:j,reset:Fe}}function OM(i,e,t,n,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,x=new FinalizationRegistry(T=>m.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,S){return p?new OffscreenCanvas(T,S):po("canvas")}function v(T,S,Y){let ce=1,W=he(T);if((W.width>Y||W.height>Y)&&(ce=Y/Math.max(W.width,W.height)),ce<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let xe=Math.floor(ce*W.width),be=Math.floor(ce*W.height);f===void 0&&(f=g(xe,be));let j=S?g(xe,be):f;return j.width=xe,j.height=be,j.getContext("2d").drawImage(T,0,0,xe,be),nt("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+xe+"x"+be+")."),j}else return"data"in T&&nt("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),T;return T}function w(T){return T.type===Nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function y(T){i.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,S,Y,ce,W,xe=!1){if(T!==null){if(i[T]!==void 0)return i[T];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let be;ce&&(be=e.get("EXT_texture_norm16"),be||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=S;if(S===i.RED&&(Y===i.FLOAT&&(j=i.R32F),Y===i.HALF_FLOAT&&(j=i.R16F),Y===i.UNSIGNED_BYTE&&(j=i.R8),Y===i.UNSIGNED_SHORT&&be&&(j=be.R16_EXT),Y===i.SHORT&&be&&(j=be.R16_SNORM_EXT)),S===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(j=i.R8UI),Y===i.UNSIGNED_SHORT&&(j=i.R16UI),Y===i.UNSIGNED_INT&&(j=i.R32UI),Y===i.BYTE&&(j=i.R8I),Y===i.SHORT&&(j=i.R16I),Y===i.INT&&(j=i.R32I)),S===i.RG&&(Y===i.FLOAT&&(j=i.RG32F),Y===i.HALF_FLOAT&&(j=i.RG16F),Y===i.UNSIGNED_BYTE&&(j=i.RG8),Y===i.UNSIGNED_SHORT&&be&&(j=be.RG16_EXT),Y===i.SHORT&&be&&(j=be.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(j=i.RG8UI),Y===i.UNSIGNED_SHORT&&(j=i.RG16UI),Y===i.UNSIGNED_INT&&(j=i.RG32UI),Y===i.BYTE&&(j=i.RG8I),Y===i.SHORT&&(j=i.RG16I),Y===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(j=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(j=i.RGB16UI),Y===i.UNSIGNED_INT&&(j=i.RGB32UI),Y===i.BYTE&&(j=i.RGB8I),Y===i.SHORT&&(j=i.RGB16I),Y===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),Y===i.UNSIGNED_INT&&(j=i.RGBA32UI),Y===i.BYTE&&(j=i.RGBA8I),Y===i.SHORT&&(j=i.RGBA16I),Y===i.INT&&(j=i.RGBA32I)),S===i.RGB&&(Y===i.UNSIGNED_SHORT&&be&&(j=be.RGB16_EXT),Y===i.SHORT&&be&&(j=be.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),S===i.RGBA){let ue=xe?fa:xt.getTransfer(W);Y===i.FLOAT&&(j=i.RGBA32F),Y===i.HALF_FLOAT&&(j=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(j=ue===Pt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&be&&(j=be.RGBA16_EXT),Y===i.SHORT&&be&&(j=be.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(T,S){let Y;return T?S===null||S===Oi||S===Cr?Y=i.DEPTH24_STENCIL8:S===Nn?Y=i.DEPTH32F_STENCIL8:S===Do&&(Y=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Oi||S===Cr?Y=i.DEPTH_COMPONENT24:S===Nn?Y=i.DEPTH_COMPONENT32F:S===Do&&(Y=i.DEPTH_COMPONENT16),Y}function M(T,S){return w(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ht&&T.minFilter!==Vt?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function P(T){let S=new WeakRef(T);n.get(T).__ref=S,m.add(S),x.register(T,S,S)}function I(T){let S=n.get(T).__ref;S!==void 0&&(m.delete(S),x.unregister(S))}function U(T){N(T.target)}function B(T){V(T.target)}function N(T){T.removeEventListener("dispose",U),I(T),ie(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function V(T){T.removeEventListener("dispose",B),I(T),Q(T)}function ne(){for(let T of m){let S=T.deref();S!==void 0&&(S.isRenderTarget===!0?V(S):N(S))}m.clear(),u.clear()}function ie(T){let S=n.get(T);if(S.__webglInit===void 0)return;let Y=T.source,ce=d.get(Y);if(ce){let W=ce[S.__cacheKey];W.usedTimes--,W.usedTimes===0&&H(T),Object.keys(ce).length===0&&d.delete(Y)}n.remove(T)}function H(T){let S=n.get(T);i.deleteTexture(S.__webglTexture);let Y=T.source,ce=d.get(Y);delete ce[S.__cacheKey],o.memory.textures--}function Q(T){let S=n.get(T);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Y=T.depthTexture;if(Y&&Y.renderTarget===T&&N(Y),T.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(S.__webglFramebuffer[W]))for(let xe=0;xe<S.__webglFramebuffer[W].length;xe++)i.deleteFramebuffer(S.__webglFramebuffer[W][xe]);else i.deleteFramebuffer(S.__webglFramebuffer[W]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[W])}else{if(Array.isArray(S.__webglFramebuffer))for(let W=0;W<S.__webglFramebuffer.length;W++)i.deleteFramebuffer(S.__webglFramebuffer[W]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let W=0;W<S.__webglColorRenderbuffer.length;W++)S.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[W]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ce=T.textures;for(let W=0,xe=ce.length;W<xe;W++){let be=n.get(ce[W]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),o.memory.textures--),n.remove(ce[W])}n.remove(T)}let F=0;function K(){F=0}function pe(){return F}function $(T){F=T}function Ie(){let T=F;return T>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,T}function L(T){let S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.mipmapsAutoUpdate),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function re(T,S){let Y=n.get(T);if(T.isVideoTexture&&Mt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&Y.__version!==T.version){let ce=T.image;if(ce===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(Y,T,S);return}}else T.isExternalTexture&&(Y.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+S)}function Z(T,S){let Y=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&Y.__version!==T.version){Te(Y,T,S);return}else T.isExternalTexture&&(Y.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+S)}function te(T,S){let Y=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&Y.__version!==T.version){Te(Y,T,S);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+S)}function ee(T,S){let Y=n.get(T);if(T.version>0&&Y.__version!==T.version){Pe(Y,T,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+S)}let _e={[Zi]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[uo]:i.MIRRORED_REPEAT},Se={[Ht]:i.NEAREST,[No]:i.NEAREST_MIPMAP_NEAREST,[qa]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[Fc]:i.LINEAR_MIPMAP_NEAREST,[es]:i.LINEAR_MIPMAP_LINEAR},Ee={[pm]:i.NEVER,[_f]:i.ALWAYS,[mm]:i.LESS,[gf]:i.LEQUAL,[gm]:i.EQUAL,[xf]:i.GEQUAL,[xm]:i.GREATER,[_m]:i.NOTEQUAL};function Ue(T,S){let Y=S.magFilter,ce=S.minFilter;if(S.type===Nn&&S.format!==Ki&&S.format!==ts&&e.has("OES_texture_float_linear")===!1&&((Y!==Ht||ce!==Ht&&ce!==No)&&xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Ht,ce=ce!==Ht&&ce!==Vt&&S.mipmaps.length>0?No:Ht),i.texParameteri(T,i.TEXTURE_WRAP_S,_e[S.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,_e[S.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,_e[S.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Se[Y]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Se[ce]),S.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ee[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ht||S.minFilter!==qa&&S.minFilter!==es||S.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function qe(T,S){let Y=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",U),P(S));let ce=S.source,W=d.get(ce);W===void 0&&(W={},d.set(ce,W));let xe=L(S);if(xe!==T.__cacheKey){W[xe]===void 0&&(W[xe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),W[xe].usedTimes++;let be=W[T.__cacheKey];be!==void 0&&(W[T.__cacheKey].usedTimes--,be.usedTimes===0&&H(S)),T.__cacheKey=xe,T.__webglTexture=W[xe].texture}return Y}function oe(T,S,Y){return Math.floor(Math.floor(T/Y)/S)}function Me(T,S,Y,ce){let xe=T.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Y,ce,S.data);else{xe.sort((Fe,O)=>Fe.start-O.start);let be=0;for(let Fe=1;Fe<xe.length;Fe++){let O=xe[be],ge=xe[Fe],Ce=O.start+O.count,Le=oe(ge.start,S.width,4),ke=oe(O.start,S.width,4);ge.start<=Ce+1&&Le===ke&&oe(ge.start+ge.count-1,S.width,4)===Le?O.count=Math.max(O.count,ge.start+ge.count-O.start):(++be,xe[be]=ge)}xe.length=be+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),ue=t.getParameter(i.UNPACK_SKIP_PIXELS),we=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Fe=0,O=xe.length;Fe<O;Fe++){let ge=xe[Fe],Ce=Math.floor(ge.start/4),Le=Math.ceil(ge.count/4),ke=Ce%S.width,G=Math.floor(Ce/S.width),ye=Le,C=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),t.pixelStorei(i.UNPACK_SKIP_ROWS,G),t.texSubImage2D(i.TEXTURE_2D,0,ke,G,ye,C,Y,ce,S.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function Te(T,S,Y){let ce=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ce=i.TEXTURE_3D);let W=qe(T,S),xe=S.source;t.bindTexture(ce,T.__webglTexture,i.TEXTURE0+Y);let be=n.get(xe);if(xe.version!==be.__version||W===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let C=xt.getPrimaries(xt.workingColorSpace),se=S.colorSpace===Rs?null:xt.getPrimaries(S.colorSpace),J=S.colorSpace===Rs||C===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ue=v(S.image,!1,s.maxTextureSize);ue=k(S,ue);let we=r.convert(S.format,S.colorSpace),Fe=r.convert(S.type),O=b(S.internalFormat,we,Fe,S.normalized,S.colorSpace,S.isVideoTexture);Ue(ce,S);let ge,Ce=S.mipmaps,Le=S.isVideoTexture!==!0,ke=be.__version===void 0||W===!0,G=xe.dataReady,ye=M(S,ue);if(S.isDepthTexture)O=_(S.format===ts,S.type),ke&&(Le?t.texStorage2D(i.TEXTURE_2D,1,O,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,O,ue.width,ue.height,0,we,Fe,null));else if(S.isDataTexture)if(Ce.length>0){Le&&ke&&t.texStorage2D(i.TEXTURE_2D,ye,O,Ce[0].width,Ce[0].height);for(let C=0,se=Ce.length;C<se;C++)ge=Ce[C],Le?G&&t.texSubImage2D(i.TEXTURE_2D,C,0,0,ge.width,ge.height,we,Fe,ge.data):t.texImage2D(i.TEXTURE_2D,C,O,ge.width,ge.height,0,we,Fe,ge.data);S.generateMipmaps=!1}else Le?(ke&&t.texStorage2D(i.TEXTURE_2D,ye,O,ue.width,ue.height),G&&Me(S,ue,we,Fe)):t.texImage2D(i.TEXTURE_2D,0,O,ue.width,ue.height,0,we,Fe,ue.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Le&&ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,O,Ce[0].width,Ce[0].height,ue.depth);for(let C=0,se=Ce.length;C<se;C++)if(ge=Ce[C],S.format!==Si)if(we!==null)if(Le){if(G)if(S.layerUpdates.size>0){let J=Cf(ge.width,ge.height,S.format,S.type);for(let me of S.layerUpdates){let le=ge.data.subarray(me*J/ge.data.BYTES_PER_ELEMENT,(me+1)*J/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,C,0,0,me,ge.width,ge.height,1,we,le)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,C,0,0,0,ge.width,ge.height,ue.depth,we,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,C,O,ge.width,ge.height,ue.depth,0,ge.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,C,0,0,0,ge.width,ge.height,ue.depth,we,Fe,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,C,O,ge.width,ge.height,ue.depth,0,we,Fe,ge.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Le&&ke&&t.texStorage2D(i.TEXTURE_2D,ye,O,Ce[0].width,Ce[0].height);for(let C=0,se=Ce.length;C<se;C++)ge=Ce[C],S.format!==Si?we!==null?Le?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,C,0,0,ge.width,ge.height,we,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,C,O,ge.width,ge.height,0,ge.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?G&&t.texSubImage2D(i.TEXTURE_2D,C,0,0,ge.width,ge.height,we,Fe,ge.data):t.texImage2D(i.TEXTURE_2D,C,O,ge.width,ge.height,0,we,Fe,ge.data)}else if(S.isDataArrayTexture)if(Le){if(ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,O,ue.width,ue.height,ue.depth),G)if(S.layerUpdates.size>0){let C=Cf(ue.width,ue.height,S.format,S.type);for(let se of S.layerUpdates){let J=ue.data.subarray(se*C/ue.data.BYTES_PER_ELEMENT,(se+1)*C/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,ue.width,ue.height,1,we,Fe,J)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,we,Fe,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,ue.width,ue.height,ue.depth,0,we,Fe,ue.data);else if(S.isData3DTexture)Le?(ke&&t.texStorage3D(i.TEXTURE_3D,ye,O,ue.width,ue.height,ue.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,we,Fe,ue.data)):t.texImage3D(i.TEXTURE_3D,0,O,ue.width,ue.height,ue.depth,0,we,Fe,ue.data);else if(S.isFramebufferTexture){if(ke)if(Le)t.texStorage2D(i.TEXTURE_2D,ye,O,ue.width,ue.height);else{let C=ue.width,se=ue.height;for(let J=0;J<ye;J++)t.texImage2D(i.TEXTURE_2D,J,O,C,se,0,we,Fe,null),C>>=1,se>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let C=i.canvas;if(C.getAttribute("content")!=="drawable"&&C.setAttribute("content","drawable"),ue.hasAttribute("drawable")||ue.setAttribute("drawable",""),ue.parentNode!==C){C.appendChild(ue),u.add(S),C.onpaint=le=>{let Be=le.changedElements;for(let ct of u)Be.includes(ct.image)&&(ct.needsUpdate=!0)},C.requestPaint();return}let se;try{se=C.getElementImageDefaultSize(ue)}catch(le){if(le.name!=="InvalidStateError")throw le;C.requestPaint();return}let J=Math.ceil(se.width),me=Math.ceil(se.height);if(J===0||me===0)return;(ke||T.__width!==J||T.__height!==me)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,J,me,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=J,T.__height=me),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ue,{width:J,height:me}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Le&&ke){let C=he(Ce[0]);t.texStorage2D(i.TEXTURE_2D,ye,O,C.width,C.height)}for(let C=0,se=Ce.length;C<se;C++)ge=Ce[C],Le?G&&t.texSubImage2D(i.TEXTURE_2D,C,0,0,we,Fe,ge):t.texImage2D(i.TEXTURE_2D,C,O,we,Fe,ge);S.generateMipmaps=!1}else if(Le){if(ke){let C=he(ue);t.texStorage2D(i.TEXTURE_2D,ye,O,C.width,C.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Fe,ue)}else t.texImage2D(i.TEXTURE_2D,0,O,we,Fe,ue);w(S)&&S.mipmapsAutoUpdate===!0&&y(ce),be.__version=xe.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function Pe(T,S,Y){if(S.image.length!==6)return;let ce=qe(T,S),W=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+Y);let xe=n.get(W);if(W.version!==xe.__version||ce===!0){t.activeTexture(i.TEXTURE0+Y);let be=xt.getPrimaries(xt.workingColorSpace),j=S.colorSpace===Rs?null:xt.getPrimaries(S.colorSpace),ue=S.colorSpace===Rs||be===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let we=S.isCompressedTexture||S.image[0].isCompressedTexture,Fe=S.image[0]&&S.image[0].isDataTexture,O=[];for(let me=0;me<6;me++)!we&&!Fe?O[me]=v(S.image[me],!0,s.maxCubemapSize):O[me]=Fe?S.image[me].image:S.image[me],O[me]=k(S,O[me]);let ge=O[0],Ce=r.convert(S.format,S.colorSpace),Le=r.convert(S.type),ke=b(S.internalFormat,Ce,Le,S.normalized,S.colorSpace),G=S.isVideoTexture!==!0,ye=xe.__version===void 0||ce===!0,C=W.dataReady,se=M(S,ge);Ue(i.TEXTURE_CUBE_MAP,S);let J;if(S.isDepthTexture){if(ke=_(S.format===ts,S.type),ye)if(G)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ke,ge.width,ge.height);else for(let me=0;me<6;me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ke,ge.width,ge.height,0,Ce,Le,null)}else if(we){G&&ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,se,ke,ge.width,ge.height);for(let me=0;me<6;me++){J=O[me].mipmaps;for(let le=0;le<J.length;le++){let Be=J[le];S.format!==Si?Ce!==null?G?C&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,le,0,0,Be.width,Be.height,Ce,Be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,le,ke,Be.width,Be.height,0,Be.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,le,0,0,Be.width,Be.height,Ce,Le,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,le,ke,Be.width,Be.height,0,Ce,Le,Be.data)}}}else{if(J=S.mipmaps,G&&ye){J.length>0&&se++;let me=he(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,se,ke,me.width,me.height)}for(let me=0;me<6;me++)if(Fe){G?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,O[me].width,O[me].height,Ce,Le,O[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ke,O[me].width,O[me].height,0,Ce,Le,O[me].data);for(let le=0;le<J.length;le++){let ct=J[le].image[me].image;G?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,le+1,0,0,ct.width,ct.height,Ce,Le,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,le+1,ke,ct.width,ct.height,0,Ce,Le,ct.data)}}else{G?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ce,Le,O[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ke,Ce,Le,O[me]);for(let le=0;le<J.length;le++){let Be=J[le];G?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,le+1,0,0,Ce,Le,Be.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,le+1,ke,Ce,Le,Be.image[me])}}}w(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),xe.__version=W.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function Re(T,S,Y,ce,W,xe){let be=r.convert(Y.format,Y.colorSpace),j=r.convert(Y.type),ue=b(Y.internalFormat,be,j,Y.normalized,Y.colorSpace),we=n.get(S),Fe=n.get(Y);if(Fe.__renderTarget=S,!we.__hasExternalTextures){let O=Math.max(1,S.width>>xe),ge=Math.max(1,S.height>>xe);W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?t.texImage3D(W,xe,ue,O,ge,S.depth,0,be,j,null):t.texImage2D(W,xe,ue,O,ge,0,be,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Ne(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,W,Fe.__webglTexture,0,lt(S)):(W===i.TEXTURE_2D||W>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,W,Fe.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(T,S,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,T),S.depthBuffer){let ce=S.depthTexture,W=ce&&ce.isDepthTexture?ce.type:null,xe=_(S.stencilBuffer,W),be=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ne(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt(S),xe,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt(S),xe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,xe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,T)}else{let ce=S.textures;for(let W=0;W<ce.length;W++){let xe=ce[W],be=r.convert(xe.format,xe.colorSpace),j=r.convert(xe.type),ue=b(xe.internalFormat,be,j,xe.normalized,xe.colorSpace);Ne(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt(S),ue,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt(S),ue,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ue,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(T,S,Y){let ce=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n.get(S.depthTexture);W.__renderTarget=S;let xe=ce?S.depthTexture.image[0]:S.depthTexture.image;(!W.__webglTexture||xe.width!==S.width||xe.height!==S.height)&&(xe.width=S.width,xe.height=S.height,S.depthTexture.needsUpdate=!0),ce?ee(S.depthTexture,0):re(S.depthTexture,0);let be=W.__webglTexture,j=lt(S),ue=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,we=S.depthTexture.format===ts?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ki)Ne(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,ue,be,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,we,ue,be,0);else if(S.depthTexture.format===ts)Ne(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,ue,be,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,we,ue,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(T){let S=n.get(T),Y=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){let ce=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ce){let W=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ce.removeEventListener("dispose",W)};ce.addEventListener("dispose",W),S.__depthDisposeCallback=W}S.__boundDepthTexture=ce}if(T.depthTexture&&!S.__autoAllocateDepthBuffer)if(Y)for(let ce=0;ce<6;ce++)De(S.__webglFramebuffer[ce],T,ce);else T.texture.mipmaps.length>0?De(S.__webglFramebuffer[0],T,0):De(S.__webglFramebuffer,T,0);else if(Y){S.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ce]),S.__webglDepthbuffer[ce]===void 0)S.__webglDepthbuffer[ce]=i.createRenderbuffer(),Xe(S.__webglDepthbuffer[ce],T,!1);else{let W=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=S.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,xe)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Xe(S.__webglDepthbuffer,T,!1);else{let W=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(T,S,Y){let ce=n.get(T);S!==void 0&&Re(ce.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Ke(T)}function Oe(T){let S=T.texture,Y=n.get(T),ce=n.get(S);T.addEventListener("dispose",B),P(T);let W=T.textures,xe=T.isWebGLCubeRenderTarget===!0,be=W.length>1;if(be||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=S.version,o.memory.textures++),xe){Y.__webglFramebuffer=[];for(let j=0;j<6;j++)if(S.mipmaps.length>0){Y.__webglFramebuffer[j]=[];for(let ue=0;ue<S.mipmaps.length;ue++)Y.__webglFramebuffer[j][ue]=i.createFramebuffer()}else Y.__webglFramebuffer[j]=i.createFramebuffer()}else{if(S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let j=0;j<S.mipmaps.length;j++)Y.__webglFramebuffer[j]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(be)for(let j=0,ue=W.length;j<ue;j++){let we=n.get(W[j]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&Ne(T)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let j=0;j<W.length;j++){let ue=W[j];Y.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[j]);let we=r.convert(ue.format,ue.colorSpace),Fe=r.convert(ue.type),O=b(ue.internalFormat,we,Fe,ue.normalized,ue.colorSpace,T.isXRRenderTarget===!0),ge=lt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,O,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,Y.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(Y.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,S);for(let j=0;j<6;j++)if(S.mipmaps.length>0)for(let ue=0;ue<S.mipmaps.length;ue++)Re(Y.__webglFramebuffer[j][ue],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ue);else Re(Y.__webglFramebuffer[j],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);w(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(be){for(let j=0,ue=W.length;j<ue;j++){let we=W[j],Fe=n.get(we),O=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(O=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,Fe.__webglTexture),Ue(O,we),Re(Y.__webglFramebuffer,T,we,i.COLOR_ATTACHMENT0+j,O,0),w(we)&&y(O)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(j=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,ce.__webglTexture),Ue(j,S),S.mipmaps.length>0)for(let ue=0;ue<S.mipmaps.length;ue++)Re(Y.__webglFramebuffer[ue],T,S,i.COLOR_ATTACHMENT0,j,ue);else Re(Y.__webglFramebuffer,T,S,i.COLOR_ATTACHMENT0,j,0);w(S)?y(j):S.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Ke(T)}function z(T){let S=T.textures;for(let Y=0,ce=S.length;Y<ce;Y++){let W=S[Y];if(w(W)&&W.mipmapsAutoUpdate===!0){let xe=E(T),be=n.get(W).__webglTexture;t.bindTexture(xe,be),y(xe),t.unbindTexture()}}}let vt=[];function it(T){if(T.samples>0){if(Ne(T)===!1){let S=T.textures,Y=T.width,ce=T.height,W=i.COLOR_BUFFER_BIT,xe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(T),j=S.length>1;if(j)for(let we=0;we<S.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let we=0;we<S.length;we++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(W|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(W|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[we]);let Fe=n.get(S[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,Y,ce,0,0,Y,ce,W,i.NEAREST),a===!0&&(vt.length=0,vt.push(i.COLOR_ATTACHMENT0+we),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&vt.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let we=0;we<S.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,be.__webglColorRenderbuffer[we]);let Fe=n.get(S[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&a){let S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function lt(T){return Math.min(s.maxSamples,T.samples)}function Ne(T){let S=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Mt(T){let S=o.render.frame;h.get(T)!==S&&(h.set(T,S),T.update())}function k(T,S){let Y=T.colorSpace,ce=T.format,W=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||Y!==Gn&&Y!==Rs&&(xt.getTransfer(Y)===Pt?(ce!==Si||W!==ii)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",Y)),S}function he(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=K,this.getTextureUnits=pe,this.setTextureUnits=$,this.setTexture2D=re,this.setTexture2DArray=Z,this.setTexture3D=te,this.setTextureCube=ee,this.rebindTextures=ze,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Ne,this.dispose=ne}function BM(i,e){function t(n,s=Rs){let r,o=xt.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===Bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ff)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cf)return i.BYTE;if(n===hf)return i.SHORT;if(n===Do)return i.UNSIGNED_SHORT;if(n===Oc)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===df)return i.ALPHA;if(n===pf)return i.RGB;if(n===Si)return i.RGBA;if(n===Ki)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===Zs)return i.RED;if(n===zc)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===Hc)return i.RG_INTEGER;if(n===Gc)return i.RGBA_INTEGER;if(n===Xa||n===Ya||n===$a||n===Za)if(o===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Wc||n===qc||n===Xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yc||n===$c||n===Zc||n===Kc||n===Jc||n===Ka||n===jc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yc||n===$c)return o===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kc)return r.COMPRESSED_R11_EAC;if(n===Jc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ka)return r.COMPRESSED_RG11_EAC;if(n===jc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qc||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===hh||n===uh||n===fh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===th)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ih)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ah)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ch)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dh||n===ph||n===mh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===dh)return o===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gh||n===xh||n===Ja||n===_h)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===gh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var kM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zM=`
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

}`,kf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vi({vertexShader:kM,fragmentShader:zM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zf=class extends Ji{constructor(e,t){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new kf,g={},v=t.getContextAttributes(),w=null,y=null,E=[],b=[],_=new Ae,M=null,P=null,I=new dn;I.viewport=new mt;let U=new dn;U.viewport=new mt;let B=[I,U],N=new Nc,V=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let re=E[L];return re===void 0&&(re=new _o,E[L]=re),re.getTargetRaySpace()},this.getControllerGrip=function(L){let re=E[L];return re===void 0&&(re=new _o,E[L]=re),re.getGripSpace()},this.getHand=function(L){let re=E[L];return re===void 0&&(re=new _o,E[L]=re),re.getHandSpace()};function ie(L){let re=b.indexOf(L.inputSource);if(re===-1)return;let Z=E[re];Z!==void 0&&(Z.update(L.inputSource,L.frame,c||o),Z.dispatchEvent({type:L.type,data:L.inputSource}))}function H(){s.removeEventListener("select",ie),s.removeEventListener("selectstart",ie),s.removeEventListener("selectend",ie),s.removeEventListener("squeeze",ie),s.removeEventListener("squeezestart",ie),s.removeEventListener("squeezeend",ie),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let L=0;L<E.length;L++){let re=b[L];re!==null&&(b[L]=null,E[L].disconnect(re))}V=null,ne=null,p.reset();for(let L in g)delete g[L];if(e.setRenderTarget(w),d=null,f=null,u=null,s=null,y=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),P!==null){let L=P.camera;L.fov=P.fov,L.zoom=P.zoom,L.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){l=L,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",ie),s.addEventListener("selectstart",ie),s.addEventListener("selectend",ie),s.addEventListener("squeeze",ie),s.addEventListener("squeezestart",ie),s.addEventListener("squeezeend",ie),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,te=null,ee=null;v.depth&&(ee=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=v.stencil?ts:Ki,te=v.stencil?Cr:Oi);let _e={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(_e),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Pn(f.textureWidth,f.textureHeight,{format:Si,type:ii,depthTexture:new Ni(f.textureWidth,f.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Z={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Pn(d.framebufferWidth,d.framebufferHeight,{format:Si,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(L){for(let re=0;re<L.removed.length;re++){let Z=L.removed[re],te=b.indexOf(Z);te>=0&&(b[te]=null,E[te].disconnect(Z))}for(let re=0;re<L.added.length;re++){let Z=L.added[re],te=b.indexOf(Z);if(te===-1){for(let _e=0;_e<E.length;_e++)if(_e>=b.length){b.push(Z),te=_e;break}else if(b[_e]===null){b[_e]=Z,te=_e;break}if(te===-1)break}let ee=E[te];ee&&ee.connect(Z)}}function F(L,re){re===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(re.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let re=L.near,Z=L.far;p.texture!==null&&(p.depthNear>0&&(re=p.depthNear),p.depthFar>0&&(Z=p.depthFar)),N.near=U.near=I.near=re,N.far=U.far=I.far=Z,(V!==N.near||ne!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),V=N.near,ne=N.far),N.layers.mask=L.layers.mask|6,I.layers.mask=N.layers.mask&-5,U.layers.mask=N.layers.mask&-3;let te=L.parent,ee=N.cameras;F(N,te);for(let _e=0;_e<ee.length;_e++)F(ee[_e],te);N.projectionMatrix.copy(I.projectionMatrix),N.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&L.isPerspectiveCamera&&(P={camera:L,fov:L.fov,zoom:L.zoom}),K(L,N,te)};function K(L,re,Z){Z===null?L.matrix.copy(re.matrixWorld):(L.matrix.copy(Z.matrixWorld),L.matrix.invert(),L.matrix.multiply(re.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(re.projectionMatrix),L.projectionMatrixInverse.copy(re.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=pr*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return a},this.setFoveation=function(L){a=L,f!==null&&(f.fixedFoveation=L),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=L)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(L){return g[L]};let pe=null;function $(L,re){if(h=re.getViewerPose(c||o),m=re,h!==null){let Z=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let te=!1;Z.length!==N.cameras.length&&(N.cameras.length=0,te=!0);for(let Ee=0;Ee<Z.length;Ee++){let Ue=Z[Ee],qe=null;if(d!==null)qe=d.getViewport(Ue);else{let Me=u.getViewSubImage(f,Ue);qe=Me.viewport,Ee===0&&(e.setRenderTargetTextures(y,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(y))}let oe=B[Ee];oe===void 0&&(oe=new dn,oe.layers.enable(Ee),oe.viewport=new mt,B[Ee]=oe),oe.matrix.fromArray(Ue.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Ue.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(qe.x,qe.y,qe.width,qe.height),Ee===0&&(N.matrix.copy(oe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),te===!0&&N.cameras.push(oe)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ee=u.getDepthInformation(Z[0]);Ee&&Ee.isValid&&Ee.texture&&p.init(Ee,s.renderState)}if(ee&&ee.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Ee=0;Ee<Z.length;Ee++){let Ue=Z[Ee].camera;if(Ue){let qe=g[Ue];qe||(qe=new Ea,g[Ue]=qe);let oe=u.getCameraImage(Ue);qe.sourceTexture=oe}}}}for(let Z=0;Z<E.length;Z++){let te=b[Z],ee=E[Z];te!==null&&ee!==void 0&&ee.update(te,re,c||o)}pe&&pe(L,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),m=null}let Ie=new jm;Ie.setAnimationLoop($),this.setAnimationLoop=function(L){pe=L},this.dispose=function(){}}},HM=new rt,l0=new ut;l0.set(-1,0,0,0,1,0,0,0,1);function GM(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Tf(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,w,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&l(p,g)):g.isPointsMaterial?a(p,g,v,w):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===qn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===qn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),w=v.envMap,y=v.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(HM.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(l0),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function l(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function a(p,g,v,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=w*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function VM(i,e,t,n){let s={},r={};function o(v,w){let y=w.program;n.uniformBlockBinding(v,y,s[v.id])}function l(v,w){let y=s[v.id];y===void 0&&(m(v),y=a(v),s[v.id]=y,v.addEventListener("dispose",p));let E=w.program;n.updateUBOMapping(v,E);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function a(v){let w=i.createBuffer(),y=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],y=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,_=y.length;b<_;b++){let M=y[b];if(Array.isArray(M))for(let P=0,I=M.length;P<I;P++)h(M[P],b,P,E);else h(M,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,y,E){if(f(v,w,y,E)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let P=0;P<_.length;P++){let I=_[P],U=x(I,!0);u(I,v.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function u(v,w,y){typeof v=="number"||typeof v=="boolean"?w[y]=v:v.isMatrix3?(w[y]=v.elements[0],w[y+1]=v.elements[1],w[y+2]=v.elements[2],w[y+3]=0,w[y+4]=v.elements[3],w[y+5]=v.elements[4],w[y+6]=v.elements[5],w[y+7]=0,w[y+8]=v.elements[6],w[y+9]=v.elements[7],w[y+10]=v.elements[8],w[y+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-y),y):v.toArray(w,y)}function f(v,w,y,E){let b=v.value,_=w+"_"+y;if(Array.isArray(b)){E[_]===void 0&&(E[_]=[]);let M=E[_],P=!1;for(let I=0;I<b.length;I++)d(b[I],M,I)===!0&&(P=!0);return P}return d(b,E,_)}function d(v,w,y){if(w[y]===void 0)return typeof v=="number"||typeof v=="boolean"?w[y]=v:ArrayBuffer.isView(v)?w[y]=v.slice():w[y]=v.clone(),!0;{let E=w[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return w[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){let w=v.uniforms,y=0,E=16;for(let _=0,M=w.length;_<M;_++){let P=Array.isArray(w[_])?w[_]:[w[_]];for(let I=0,U=P.length;I<U;I++){let B=P[I],N=Array.isArray(B.value)?B.value:[B.value],V=Array.isArray(w[_])||Array.isArray(B.value),ne=y;for(let H=0,Q=N.length;H<Q;H++){let F=N[H],K=x(F,V),pe=y%E,$=pe%K.boundary,Ie=pe+$;y+=$,Ie!==0&&E-Ie<K.storage&&(y+=E-Ie),H===0&&(ne=y),y+=K.storage}let ie=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new ie((y-ne)/Float32Array.BYTES_PER_ELEMENT),B.__offset=ne}}let b=y%E;return b>0&&(y+=E-b),v.__size=y,v.__cache={},this}function x(v,w){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let w=v.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:l,dispose:g}}var WM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;function qM(){return is===null&&(is=new _i(WM,16,16,ns,bn),is.name="DFG_LUT",is.minFilter=Vt,is.magFilter=Vt,is.wrapS=mi,is.wrapT=mi,is.generateMipmaps=!1,is.needsUpdate=!0),is}var Eh=class{constructor(e={}){let{canvas:t=ym(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ii}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=d,p=new Set([Gc,Hc,zc]),g=new Set([ii,Oi,Do,Cr,Bc,kc]),v=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,_=[],M=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,B=null,N=null,V=null,ne=null;this._outputColorSpace=Xt;let ie=0,H=0,Q=null,F=-1,K=null,pe=new mt,$=new mt,Ie=null,L=new Ve(0),re=0,Z=t.width,te=t.height,ee=1,_e=null,Se=null,Ee=new mt(0,0,Z,te),Ue=new mt(0,0,Z,te),qe=!1,oe=new qs,Me=new pc,Te=!1,Pe=!1,Re=new rt,Xe=new D,De=new mt,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function Oe(){return Q===null?ee:1}let z=n;function vt(R,X){return t.getContext(R,X)}let it,lt,Ne,Mt,k,he,T,S,Y,ce,W,xe,be,j,ue,we,Fe,O,ge,Ce,Le,ke,G;try{let R={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",J,!1),t.addEventListener("webglcontextcreationerror",me,!1),z===null){let X="webgl2";if(z=vt(X,R),z===null)throw vt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ye()}catch(R){throw t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",J,!1),t.removeEventListener("webglcontextcreationerror",me,!1),at("WebGLRenderer: "+R.message),R}function ye(){it=new n1(z),it.init(),Le=new BM(z,it),lt=new qv(z,it,e,Le),Ne=new FM(z,it),lt.reversedDepthBuffer&&f&&Ne.buffers.depth.setReversed(!0),N=z.createFramebuffer(),V=z.createFramebuffer(),ne=z.createFramebuffer(),Mt=new r1(z),k=new SM,he=new OM(z,it,Ne,k,lt,Le,Mt),T=new t1(I),S=new s_(z),ke=new Vv(z,S),Y=new i1(z,S,Mt,ke),ce=new a1(z,Y,S,ke,Mt),O=new o1(z,lt,he),ue=new Xv(k),W=new MM(I,T,it,lt,ke,ue),xe=new GM(I,k),be=new wM,j=new IM(it),Fe=new Gv(I,T,Ne,ce,m,a),we=new UM(I,ce,lt),G=new VM(z,Mt,lt,Ne),ge=new Wv(z,it,Mt),Ce=new s1(z,it,Mt),Mt.programs=W.programs,I.capabilities=lt,I.extensions=it,I.properties=k,I.renderLists=be,I.shadowMap=we,I.state=Ne,I.info=Mt}x!==ii&&(P=new c1(x,t.width,t.height,l,s,r));let C=new zf(I,z);this.xr=C,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=it.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=it.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(R){R===void 0||R===ee||(ee=R,this.setSize(Z,te,!1))},this.getSize=function(R){return R.set(Z,te)},this.setSize=function(R,X,ae=!0){if(C.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=R,te=X,t.width=Math.floor(R*ee),t.height=Math.floor(X*ee),ae===!0&&(t.style.width=R+"px",t.style.height=X+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(Z*ee,te*ee).floor()},this.setDrawingBufferSize=function(R,X,ae){Z=R,te=X,ee=ae,t.width=Math.floor(R*ae),t.height=Math.floor(X*ae),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,R,X)},this.setEffects=function(R){if(x===ii){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let X=0;X<R.length;X++)if(R[X].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(pe)},this.getViewport=function(R){return R.copy(Ee)},this.setViewport=function(R,X,ae,fe){R.isVector4?Ee.set(R.x,R.y,R.z,R.w):Ee.set(R,X,ae,fe),Ne.viewport(pe.copy(Ee).multiplyScalar(Oe()).round())},this.getScissor=function(R){return R.copy(Ue)},this.setScissor=function(R,X,ae,fe){R.isVector4?Ue.set(R.x,R.y,R.z,R.w):Ue.set(R,X,ae,fe),Ne.scissor($.copy(Ue).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(R){Ne.setScissorTest(qe=R)},this.setOpaqueSort=function(R){_e=R},this.setTransparentSort=function(R){Se=R},this.getClearColor=function(R){return R.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(R=!0,X=!0,ae=!0){let fe=0;if(R){let de=!1;if(Q!==null){let We=Q.texture.format;de=p.has(We)}if(de){let We=Q.texture.type,Ze=g.has(We),Ge=Fe.getClearColor(),Ye=Fe.getClearAlpha(),tt=Ge.r,st=Ge.g,ft=Ge.b;Ze?(v[0]=tt,v[1]=st,v[2]=ft,v[3]=Ye,z.clearBufferuiv(z.COLOR,0,v)):(w[0]=tt,w[1]=st,w[2]=ft,w[3]=Ye,z.clearBufferiv(z.COLOR,0,w))}else fe|=z.COLOR_BUFFER_BIT}X&&(fe|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(fe|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),fe!==0&&z.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),B=R},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",J,!1),t.removeEventListener("webglcontextcreationerror",me,!1),P!==null&&P.dispose(),Fe.dispose(),be.dispose(),j.dispose(),he.dispose(),k.dispose(),T.dispose(),ce.dispose(),Y.dispose(),ke.dispose(),G.dispose(),W.dispose(),C.dispose(),C.removeEventListener("sessionstart",li),C.removeEventListener("sessionend",Jn),rn.stop()};function se(R){R.preventDefault(),da("WebGLRenderer: Context Lost."),U=!0}function J(){da("WebGLRenderer: Context Restored."),U=!1;let R=Mt.autoReset,X=we.enabled,ae=we.autoUpdate,fe=we.needsUpdate,de=we.type;ye(),Mt.autoReset=R,we.enabled=X,we.autoUpdate=ae,we.needsUpdate=fe,we.type=de}function me(R){at("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function le(R){let X=R.target;X.removeEventListener("dispose",le),Be(X)}function Be(R){ct(R),k.remove(R)}function ct(R){let X=k.get(R).programs;X!==void 0&&(X.forEach(function(ae){W.releaseProgram(ae)}),(R.isShaderMaterial||R.isNodeMaterial)&&W.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,ae,fe,de,We){X===null&&(X=Ke);let Ze=de.isMesh&&de.matrixWorld.determinantAffine()<0,Ge=jn(R,X,ae,fe,de);Ne.setMaterial(fe,Ze);let Ye=ae.index,tt=1;if(fe.wireframe===!0){if(Ye=Y.getWireframeAttribute(ae),Ye===void 0)return;tt=2}let st=ae.drawRange,ft=ae.attributes.position,Je=st.start*tt,et=(st.start+st.count)*tt;We!==null&&(Je=Math.max(Je,We.start*tt),et=Math.min(et,(We.start+We.count)*tt)),Ye!==null?(Je=Math.max(Je,0),et=Math.min(et,Ye.count)):ft!=null&&(Je=Math.max(Je,0),et=Math.min(et,ft.count));let Ut=et-Je;if(Ut<0||Ut===1/0)return;ke.setup(de,fe,Ge,ae,Ye);let Ct,It=ge;if(Ye!==null&&(Ct=S.get(Ye),It=Ce,It.setIndex(Ct)),de.isMesh)fe.wireframe===!0?(Ne.setLineWidth(fe.wireframeLinewidth*Oe()),It.setMode(z.LINES)):It.setMode(z.TRIANGLES);else if(de.isLine){let un=fe.linewidth;un===void 0&&(un=1),Ne.setLineWidth(un*Oe()),de.isLineSegments?It.setMode(z.LINES):de.isLineLoop?It.setMode(z.LINE_LOOP):It.setMode(z.LINE_STRIP)}else de.isPoints?It.setMode(z.POINTS):de.isSprite&&It.setMode(z.TRIANGLES);if(de.isBatchedMesh)if(it.get("WEBGL_multi_draw"))It.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{let un=de._multiDrawStarts,je=de._multiDrawCounts,Sn=de._multiDrawCount,At=Ye?S.get(Ye).bytesPerElement:1,Ri=k.get(fe).currentProgram.getUniforms();for(let Qt=0;Qt<Sn;Qt++)Ri.setValue(z,"_gl_DrawID",Qt),It.render(un[Qt]/At,je[Qt])}else if(de.isInstancedMesh)It.renderInstances(Je,Ut,de.count);else if(ae.isInstancedBufferGeometry){let un=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,je=Math.min(ae.instanceCount,un);It.renderInstances(Je,Ut,je)}else It.render(Je,Ut)};function Qe(R,X,ae,fe){B!==null&&R.isNodeMaterial&&B.setObject(fe,R),Te===!0&&ue.setState(R,ae,!1),R.transparent===!0&&R.side===nn&&R.forceSinglePass===!1?(R.side=qn,R.needsUpdate=!0,Os(R,X,fe),R.side=Qi,R.needsUpdate=!0,Os(R,X,fe),R.side=nn):Os(R,X,fe)}this.compile=function(R,X,ae=null){ae===null&&(ae=R),B!==null&&B.renderStart(R,X,ae),b=j.get(ae),b.init(X),M.push(b),ae.traverseVisible(function(de){de.isLight&&de.layers.test(X.layers)&&(b.pushLight(de),de.castShadow&&b.pushShadow(de))}),R!==ae&&R.traverseVisible(function(de){de.isLight&&de.layers.test(X.layers)&&(b.pushLight(de),de.castShadow&&b.pushShadow(de))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),Pe=this.localClippingEnabled,Te=ue.init(this.clippingPlanes,Pe),Te===!0&&ue.setGlobalState(this.clippingPlanes,X),B!==null&&we.render(b.state.shadowsArray,ae,X);let fe=new Set;return R.traverse(function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;let We=de.material;if(We)if(Array.isArray(We))for(let Ze=0;Ze<We.length;Ze++){let Ge=We[Ze];Qe(Ge,ae,X,de),fe.add(Ge)}else Qe(We,ae,X,de),fe.add(We)}),b=M.pop(),B!==null&&B.renderEnd(),fe},this.compileAsync=function(R,X,ae=null){let fe=this.compile(R,X,ae);return new Promise(de=>{function We(){if(fe.forEach(function(Ze){let Ye=k.get(Ze).currentProgram;(Ye===void 0||Ye.isReady())&&fe.delete(Ze)}),fe.size===0){de(R);return}setTimeout(We,10)}it.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let ht=null;function Rn(R){ht&&ht(R)}function li(){rn.stop()}function Jn(){rn.start()}let rn=new jm;rn.setAnimationLoop(Rn),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(R){ht=R,C.setAnimationLoop(R),R===null?rn.stop():rn.start()},C.addEventListener("sessionstart",li),C.addEventListener("sessionend",Jn),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(R,X);let ae=C.enabled===!0&&C.isPresenting===!0,fe=P!==null&&(Q===null||ae)&&P.begin(I,Q);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),C.enabled===!0&&C.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(C.cameraAutoUpdate===!0&&C.updateCamera(X),X=C.getCamera()),R.isScene===!0&&R.onBeforeRender(I,R,X,Q),b=j.get(R,M.length),b.init(X),b.state.textureUnits=he.getTextureUnits(),M.push(b),Re.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Me.setFromArrayCamera(X):oe.setFromProjectionMatrix(Re,gi,X.reversedDepth),Pe=this.localClippingEnabled,Te=ue.init(this.clippingPlanes,Pe),E=be.get(R,_.length),E.init(),_.push(E),this.info.render.frame++,C.enabled===!0&&C.isPresenting===!0){let Ze=I.xr.getDepthSensingMesh();Ze!==null&&Bn(Ze,X,-1/0,I.sortObjects)}Bn(R,X,0,I.sortObjects),E.finish(),B!==null&&B.updateLights(b.state.lightsArray),I.sortObjects===!0&&E.sort(_e,Se),ze=C.enabled===!1||C.isPresenting===!1||C.hasDepthSensing()===!1,ze&&Fe.addToRenderList(E,R),this.info.autoReset===!0&&this.info.reset(),Te===!0&&ue.beginShadows();let de=b.state.shadowsArray;if(we.render(de,R,X),Te===!0&&ue.endShadows(),(fe&&P.hasRenderPass())===!1){let Ze=E.opaque,Ge=E.transmissive;if(b.setupLights(),X.isArrayCamera){let Ye=X.cameras;if(Ge.length>0)for(let tt=0,st=Ye.length;tt<st;tt++){let ft=Ye[tt];Mn(Ze,Ge,R,ft)}ze&&Fe.render(R);for(let tt=0,st=Ye.length;tt<st;tt++){let ft=Ye[tt];kn(E,R,ft,ft.viewport)}}else Ge.length>0&&Mn(Ze,Ge,R,X),ze&&Fe.render(R),kn(E,R,X)}Q!==null&&H===0&&(he.updateMultisampleRenderTarget(Q),he.updateRenderTargetMipmap(Q)),fe&&P.end(I),R.isScene===!0&&R.onAfterRender(I,R,X),ke.resetDefaultState(),F=-1,K=null,M.pop(),M.length>0?(b=M[M.length-1],he.setTextureUnits(b.state.textureUnits),Te===!0&&ue.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,B!==null&&B.renderEnd()};function Bn(R,X,ae,fe){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)ae=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Ze=X.isArrayCamera?Me:oe;if(!R.frustumCulled||R.intersectsFrustum(Ze)){fe&&De.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Re);let Ge=ce.update(R),Ye=R.material;Ye.visible&&E.push(R,Ge,Ye,ae,De.z,null,X)}}else if(R.isMesh||R.isLine||R.isPoints){let Ze=X.isArrayCamera?Me:oe;if(!R.frustumCulled||R.intersectsFrustum(Ze)){let Ge=ce.update(R),Ye=R.material;if(fe&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),De.copy(R.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),De.copy(Ge.boundingSphere.center)),De.applyMatrix4(R.matrixWorld).applyMatrix4(Re)),Array.isArray(Ye)){let tt=Ge.groups;for(let st=0,ft=tt.length;st<ft;st++){let Je=tt[st],et=Ye[Je.materialIndex];et&&et.visible&&E.push(R,Ge,et,ae,De.z,Je,X)}}else Ye.visible&&E.push(R,Ge,Ye,ae,De.z,null,X)}}}let We=R.children;for(let Ze=0,Ge=We.length;Ze<Ge;Ze++)Bn(We[Ze],X,ae,fe)}function kn(R,X,ae,fe){let{opaque:de,transmissive:We,transparent:Ze}=R;b.setupLightsView(ae),Te===!0&&ue.setGlobalState(I.clippingPlanes,ae),fe&&Ne.viewport(pe.copy(fe)),de.length>0&&_n(de,X,ae),We.length>0&&_n(We,X,ae),Ze.length>0&&_n(Ze,X,ae),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function Mn(R,X,ae,fe){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[fe.id]===void 0){let Je=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[fe.id]=new Pn(1,1,{generateMipmaps:!0,type:Je?bn:ii,minFilter:es,samples:Math.max(4,lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let We=b.state.transmissionRenderTarget[fe.id],Ze=fe.viewport||pe;We.setSize(Ze.z*I.transmissionResolutionScale,Ze.w*I.transmissionResolutionScale);let Ge=I.getRenderTarget(),Ye=I.getActiveCubeFace(),tt=I.getActiveMipmapLevel();I.setRenderTarget(We),I.getClearColor(L),re=I.getClearAlpha(),re<1&&I.setClearColor(16777215,.5),I.clear(),ze&&Fe.render(ae);let st=I.toneMapping;I.toneMapping=Mi;let ft=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),b.setupLightsView(fe),Te===!0&&ue.setGlobalState(I.clippingPlanes,fe),_n(R,ae,fe),he.updateMultisampleRenderTarget(We),he.updateRenderTargetMipmap(We),it.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let et=0,Ut=X.length;et<Ut;et++){let Ct=X[et],{object:It,geometry:un,material:je,group:Sn}=Ct;if(je.side===nn&&It.layers.test(fe.layers)){let At=je.side;je.side=qn,je.needsUpdate=!0,sr(It,ae,fe,un,je,Sn),je.side=At,je.needsUpdate=!0,Je=!0}}Je===!0&&(he.updateMultisampleRenderTarget(We),he.updateRenderTargetMipmap(We))}I.setRenderTarget(Ge,Ye,tt),I.setClearColor(L,re),ft!==void 0&&(fe.viewport=ft),I.toneMapping=st}function _n(R,X,ae){let fe=X.isScene===!0?X.overrideMaterial:null;for(let de=0,We=R.length;de<We;de++){let Ze=R[de],{object:Ge,geometry:Ye,group:tt}=Ze,st=Ze.material;st.allowOverride===!0&&fe!==null&&(st=fe),Ge.layers.test(ae.layers)&&sr(Ge,X,ae,Ye,st,tt)}}function sr(R,X,ae,fe,de,We){B!==null&&de.isNodeMaterial&&B.setObject(R,de),R.onBeforeRender(I,X,ae,fe,de,We),R.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),de.onBeforeRender(I,X,ae,fe,R,We),de.transparent===!0&&de.side===nn&&de.forceSinglePass===!1?(de.side=qn,de.needsUpdate=!0,I.renderBufferDirect(ae,X,fe,de,R,We),de.side=Qi,de.needsUpdate=!0,I.renderBufferDirect(ae,X,fe,de,R,We),de.side=nn):I.renderBufferDirect(ae,X,fe,de,R,We),R.onAfterRender(I,X,ae,fe,de,We)}function Ko(R){let X=0;for(let ae of R)ae.texture!==null&&X++;return X}function Os(R,X,ae){X.isScene!==!0&&(X=Ke);let fe=k.get(R),de=b.state.lights,We=b.state.shadowsArray,Ze=de.state.version,Ge=W.getParameters(R,de.state,We,X,ae,b.state.lightProbeGridArray),Ye=W.getProgramCacheKey(Ge),tt=fe.programs;fe.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?X.environment:null,fe.fog=X.fog;let st=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;fe.envMap=T.get(R.envMap||fe.environment,st),fe.envMapRotation=fe.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,tt===void 0&&(R.addEventListener("dispose",le),tt=new Map,fe.programs=tt,fe.programVariants=new Map);let ft=tt.get(Ye);if(ft!==void 0){if(fe.currentProgram===ft&&fe.lightsStateVersion===Ze)return wl(R,Ge),ft}else Ge.uniforms=W.getUniforms(R),B!==null&&R.isNodeMaterial&&B.build(R,ae,Ge),R.onBeforeCompile(Ge,I),ft=W.acquireProgram(Ge,Ye),tt.set(Ye,ft),fe.uniforms=Ge.uniforms;let Je=fe.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Je.clippingPlanes=ue.uniform),wl(R,Ge),fe.needsLights=Xr(R),fe.lightsStateVersion=Ze,fe.needsLights&&(Je.ambientLightColor.value=de.state.ambient,Je.sunLights.value=de.state.sun,Je.sunLightShadows.value=de.state.sunShadow,Je.directionalLights.value=de.state.directional,Je.directionalLightShadows.value=de.state.directionalShadow,Je.spotLights.value=de.state.spot,Je.spotLightShadows.value=de.state.spotShadow,Je.rectAreaLights.value=de.state.rectArea,Je.ltc_1.value=de.state.rectAreaLTC1,Je.ltc_2.value=de.state.rectAreaLTC2,Je.pointLights.value=de.state.point,Je.pointLightShadows.value=de.state.pointShadow,Je.hemisphereLights.value=de.state.hemi,Je.sunShadowMatrix.value=de.state.sunShadowMatrix,Je.sunShadowCascade.value=de.state.sunShadowCascade,Je.directionalShadowMatrix.value=de.state.directionalShadowMatrix,Je.spotLightMatrix.value=de.state.spotLightMatrix,Je.spotLightMap.value=de.state.spotLightMap,Je.pointShadowMatrix.value=de.state.pointShadowMatrix),fe.numLightProbeGrids=Ko(b.state.lightProbeGridArray),fe.currentProgram=ft,fe.uniformsList=null,ft}function Sl(R,X,ae,fe,de){let We=k.get(R),Ze=We.currentProgram.id+","+fe+","+de,Ge=We.programVariants.get(Ze);return Ge===void 0?(Ge=Os(R,X,ae),We.programVariants.set(Ze,Ge)):(We.currentProgram=Ge,We.uniformsList=null,We.outputColorSpace=fe,We.toneMapping=de),Ge}function bl(R){if(R.uniformsList===null){let X=R.currentProgram.getUniforms();R.uniformsList=Oo.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function wl(R,X){let ae=k.get(R);ae.outputColorSpace=X.outputColorSpace,ae.batching=X.batching,ae.batchingColor=X.batchingColor,ae.instancing=X.instancing,ae.instancingColor=X.instancingColor,ae.instancingMorph=X.instancingMorph,ae.skinning=X.skinning,ae.morphTargets=X.morphTargets,ae.morphNormals=X.morphNormals,ae.morphColors=X.morphColors,ae.morphTargetsCount=X.morphTargetsCount,ae.numClippingPlanes=X.numClippingPlanes,ae.numIntersection=X.numClipIntersection,ae.vertexAlphas=X.vertexAlphas,ae.vertexTangents=X.vertexTangents,ae.toneMapping=X.toneMapping}function jn(R,X,ae,fe,de){X.isScene!==!0&&(X=Ke),he.resetTextureUnits();let We=X.fog,Ze=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial?X.environment:null,Ge=Q===null?I.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:xt.workingColorSpace,Ye=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial&&!fe.envMap||fe.isMeshPhongMaterial&&!fe.envMap,tt=T.get(fe.envMap||Ze,Ye),st=fe.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ft=!!ae.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),Je=!!ae.morphAttributes.position,et=!!ae.morphAttributes.normal,Ut=!!ae.morphAttributes.color,Ct=Mi;fe.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ct=I.toneMapping);let It=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,un=It!==void 0?It.length:0,je=k.get(fe),Sn=b.state.lights;if(Te===!0&&(Pe===!0||R!==K)){let Rt=R===K&&fe.id===F;ue.setState(fe,R,Rt)}let At=!1,Ri=!1;fe.version===je.__version?je.needsLights&&je.lightsStateVersion!==Sn.state.version||de.isBatchedMesh&&je.batching===!1||!de.isBatchedMesh&&je.batching===!0||de.isBatchedMesh&&je.batchingColor===!0&&de._colorsTexture===null||de.isBatchedMesh&&je.batchingColor===!1&&de._colorsTexture!==null||de.isInstancedMesh&&je.instancing===!1||!de.isInstancedMesh&&je.instancing===!0||de.isSkinnedMesh&&je.skinning===!1||!de.isSkinnedMesh&&je.skinning===!0||de.isInstancedMesh&&je.instancingColor===!0&&de.instanceColor===null||de.isInstancedMesh&&je.instancingColor===!1&&de.instanceColor!==null||de.isInstancedMesh&&je.instancingMorph===!0&&de.morphTexture===null||de.isInstancedMesh&&je.instancingMorph===!1&&de.morphTexture!==null||je.envMap!==tt||fe.fog===!0&&je.fog!==We||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==ue.numPlanes||je.numIntersection!==ue.numIntersection)||je.vertexAlphas!==st||je.vertexTangents!==ft||je.morphTargets!==Je||je.morphNormals!==et||je.morphColors!==Ut||je.morphTargetsCount!==un||je.numLightProbeGrids!==Ko(b.state.lightProbeGridArray)?At=!0:(je.outputColorSpace!==Ge||je.toneMapping!==Ct)&&(Ri=!0):(At=!0,je.__version=fe.version);let Qt=je.currentProgram;(At===!0||Ri===!0)&&(Qt=Ri===!0?Sl(fe,X,de,Ge,Ct):Os(fe,X,de),B&&fe.isNodeMaterial&&B.onUpdateProgram(fe,Qt,je));let rr=!1,Wi=!1,ls=!1,St=Qt.getUniforms(),on=je.uniforms;if(Ne.useProgram(Qt.program)&&(rr=!0,Wi=!0,ls=!0),fe.id!==F&&(F=fe.id,Wi=!0),rr||K!==R){Ne.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),St.setValue(z,"projectionMatrix",R.projectionMatrix),St.setValue(z,"viewMatrix",R.matrixWorldInverse);let en=St.map.cameraPosition;en!==void 0&&en.setValue(z,Xe.setFromMatrixPosition(R.matrixWorld)),lt.logarithmicDepthBuffer&&St.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&St.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),K!==R&&(K=R,Wi=!0,ls=!0)}if(je.needsLights&&(Sn.state.sunShadowMap.length>0&&St.setValue(z,"sunShadowMap",Sn.state.sunShadowMap,he),Sn.state.directionalShadowMap.length>0&&St.setValue(z,"directionalShadowMap",Sn.state.directionalShadowMap,he),Sn.state.spotShadowMap.length>0&&St.setValue(z,"spotShadowMap",Sn.state.spotShadowMap,he),Sn.state.pointShadowMap.length>0&&St.setValue(z,"pointShadowMap",Sn.state.pointShadowMap,he)),de.isSkinnedMesh){St.setOptional(z,de,"bindMatrix"),St.setOptional(z,de,"bindMatrixInverse");let Rt=de.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),St.setValue(z,"boneTexture",Rt.boneTexture,he))}de.isBatchedMesh&&(St.setOptional(z,de,"batchingTexture"),St.setValue(z,"batchingTexture",de._matricesTexture,he),St.setOptional(z,de,"batchingIdTexture"),St.setValue(z,"batchingIdTexture",de._indirectTexture,he),St.setOptional(z,de,"batchingColorTexture"),de._colorsTexture!==null&&St.setValue(z,"batchingColorTexture",de._colorsTexture,he));let zn=ae.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&O.update(de,ae,Qt),(Wi||je.receiveShadow!==de.receiveShadow)&&(je.receiveShadow=de.receiveShadow,St.setValue(z,"receiveShadow",de.receiveShadow)),(fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial)&&fe.envMap===null&&X.environment!==null&&(on.envMapIntensity.value=X.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=qM()),Wi){if(St.setValue(z,"toneMappingExposure",I.toneMappingExposure),je.needsLights&&qr(on,ls),We&&fe.fog===!0&&xe.refreshFogUniforms(on,We),xe.refreshMaterialUniforms(on,fe,ee,te,b.state.transmissionRenderTarget[R.id]),je.needsLights&&je.numLightProbeGrids>0){let Rt=y,en=0;for(let Qn of b.state.lightProbeGridArray)Qn.texture!==null&&(Rt.textures[en]=Qn.texture,Rt.min[en]=Qn.boundingBox.min,Rt.max[en]=Qn.boundingBox.max,Rt.resolution[en]=Qn.resolution,Rt.intensity[en]=Qn.intensity,en++);for(let Qn in Rt)Rt[Qn].length=en;on.probesSH.value=Rt.textures,on.probesMin.value=Rt.min,on.probesMax.value=Rt.max,on.probesResolution.value=Rt.resolution,on.probesIntensity.value=Rt.intensity}Oo.upload(z,bl(je),on,he)}if(fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(Oo.upload(z,bl(je),on,he),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&St.setValue(z,"center",de.center),St.setValue(z,"modelViewMatrix",de.modelViewMatrix),St.setValue(z,"normalMatrix",de.normalMatrix),St.setValue(z,"modelMatrix",de.matrixWorld),fe.uniformsGroups!==void 0){let Rt=fe.uniformsGroups;for(let en=0,Qn=Rt.length;en<Qn;en++){let or=Rt[en];G.update(or,Qt),G.bind(or,Qt)}}return Qt}function qr(R,X){R.ambientLightColor.needsUpdate=X,R.sunLights.needsUpdate=X,R.sunLightShadows.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function Xr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(R,X,ae){let fe=k.get(R);fe.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),k.get(R.texture).__webglTexture=X,k.get(R.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:ae,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,X){let ae=k.get(R);ae.__webglFramebuffer=X,ae.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,ae=0){Q=R,ie=X,H=ae;let fe=null,de=!1,We=!1;if(R){let Ge=k.get(R);if(Ge.__useDefaultFramebuffer!==void 0){Ne.bindFramebuffer(z.FRAMEBUFFER,Ge.__webglFramebuffer),pe.copy(R.viewport),$.copy(R.scissor),Ie=R.scissorTest,Ne.viewport(pe),Ne.scissor($),Ne.setScissorTest(Ie),F=-1;return}else if(Ge.__webglFramebuffer===void 0)he.setupRenderTarget(R);else if(Ge.__hasExternalTextures)he.rebindTextures(R,k.get(R.texture).__webglTexture,k.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let st=R.depthTexture;if(Ge.__boundDepthTexture!==st){if(st!==null&&k.has(st)&&(R.width!==st.image.width||R.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(R)}}let Ye=R.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(We=!0);let tt=k.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(tt[X])?fe=tt[X][ae]:fe=tt[X],de=!0):R.samples>0&&he.useMultisampledRTT(R)===!1?fe=k.get(R).__webglMultisampledFramebuffer:Array.isArray(tt)?fe=tt[ae]:fe=tt,pe.copy(R.viewport),$.copy(R.scissor),Ie=R.scissorTest}else pe.copy(Ee).multiplyScalar(ee).round(),$.copy(Ue).multiplyScalar(ee).round(),Ie=qe;if(ae!==0&&(fe=N),Ne.bindFramebuffer(z.FRAMEBUFFER,fe)&&Ne.drawBuffers(R,fe),Ne.viewport(pe),Ne.scissor($),Ne.setScissorTest(Ie),de){let Ge=k.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ge.__webglTexture,ae)}else if(We){let Ge=X;for(let Ye=0;Ye<R.textures.length;Ye++){let tt=k.get(R.textures[Ye]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ye,tt.__webglTexture,ae,Ge)}}else if(R!==null&&ae!==0){let Ge=k.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ge.__webglTexture,ae)}F=-1};function Yr(R){let X=k.get(R);return(X.__readFormat!==R.format||X.__readType!==R.type)&&(X.__readFormat=R.format,X.__readType=R.type,X.__formatReadable=lt.textureFormatReadable(R.format),X.__typeReadable=lt.textureTypeReadable(R.type)),X}this.readRenderTargetPixels=function(R,X,ae,fe,de,We,Ze,Ge=0){if(!(R&&R.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=k.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ze!==void 0&&(Ye=Ye[Ze]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye){let tt=Ne.getBoundFramebuffer(z.READ_FRAMEBUFFER);Ne.bindFramebuffer(z.READ_FRAMEBUFFER,Ye);try{let st=R.textures[Ge],ft=st.format,Je=st.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ge);let et=Yr(st);if(et.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-fe&&ae>=0&&ae<=R.height-de&&z.readPixels(X,ae,fe,de,Le.convert(ft),Le.convert(Je),We)}finally{Ne.bindFramebuffer(z.READ_FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(R,X,ae,fe,de,We,Ze,Ge=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=k.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ze!==void 0&&(Ye=Ye[Ze]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye)if(X>=0&&X<=R.width-fe&&ae>=0&&ae<=R.height-de){let tt=Ne.getBoundFramebuffer(z.READ_FRAMEBUFFER);Ne.bindFramebuffer(z.READ_FRAMEBUFFER,Ye);let st=R.textures[Ge],ft=st.format,Je=st.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ge);let et=Yr(st);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ut),z.bufferData(z.PIXEL_PACK_BUFFER,We.byteLength,z.STREAM_READ),z.readPixels(X,ae,fe,de,Le.convert(ft),Le.convert(Je),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),Ne.bindFramebuffer(z.READ_FRAMEBUFFER,tt);let Ct=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Mm(z,Ct,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ut),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,We),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ut),z.deleteSync(Ct),We}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,X=null,ae=0){let fe=Math.pow(2,-ae),de=Math.floor(R.image.width*fe),We=Math.floor(R.image.height*fe),Ze=X!==null?X.x:0,Ge=X!==null?X.y:0;he.setTexture2D(R,0),Ne.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,ae,0,0,Ze,Ge,de,We),Ne.unbindTexture()},this.copyTextureToTexture=function(R,X,ae=null,fe=null,de=0,We=0){let Ze,Ge,Ye,tt,st,ft,Je,et,Ut,Ct=R.isCompressedTexture?R.mipmaps[We]:R.image;if(ae!==null)Ze=ae.max.x-ae.min.x,Ge=ae.max.y-ae.min.y,Ye=ae.isBox3?ae.max.z-ae.min.z:1,tt=ae.min.x,st=ae.min.y,ft=ae.isBox3?ae.min.z:0;else{let St=Math.pow(2,-de);Ze=Math.floor(R.width*St),Ge=Math.floor(R.height*St),R.isDataArrayTexture?Ye=Ct.depth:R.isData3DTexture?Ye=Math.floor(Ct.depth*St):Ye=1,tt=0,st=0,ft=0}fe!==null?(Je=fe.x,et=fe.y,Ut=fe.z):(Je=0,et=0,Ut=0);let It=Le.convert(X.format),un=Le.convert(X.type),je;X.isData3DTexture?(he.setTexture3D(X,0),je=z.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(he.setTexture2DArray(X,0),je=z.TEXTURE_2D_ARRAY):(he.setTexture2D(X,0),je=z.TEXTURE_2D),Ne.activeTexture(z.TEXTURE0),Ne.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,X.flipY),Ne.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Ne.pixelStorei(z.UNPACK_ALIGNMENT,X.unpackAlignment);let Sn=Ne.getParameter(z.UNPACK_ROW_LENGTH),At=Ne.getParameter(z.UNPACK_IMAGE_HEIGHT),Ri=Ne.getParameter(z.UNPACK_SKIP_PIXELS),Qt=Ne.getParameter(z.UNPACK_SKIP_ROWS),rr=Ne.getParameter(z.UNPACK_SKIP_IMAGES);Ne.pixelStorei(z.UNPACK_ROW_LENGTH,Ct.width),Ne.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ct.height),Ne.pixelStorei(z.UNPACK_SKIP_PIXELS,tt),Ne.pixelStorei(z.UNPACK_SKIP_ROWS,st),Ne.pixelStorei(z.UNPACK_SKIP_IMAGES,ft);let Wi=R.isDataArrayTexture||R.isData3DTexture,ls=X.isDataArrayTexture||X.isData3DTexture;if(R.isDepthTexture){let St=k.get(R),on=k.get(X),zn=k.get(St.__renderTarget),Rt=k.get(on.__renderTarget);Ne.bindFramebuffer(z.READ_FRAMEBUFFER,zn.__webglFramebuffer),Ne.bindFramebuffer(z.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let en=0;en<Ye;en++)Wi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,k.get(R).__webglTexture,de,ft+en),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,k.get(X).__webglTexture,We,Ut+en)),z.blitFramebuffer(tt,st,tt+Ze,st+Ge,Je,et,Je+Ze,et+Ge,z.DEPTH_BUFFER_BIT,z.NEAREST);Ne.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(de!==0||R.isRenderTargetTexture||k.has(R)){let St=k.get(R),on=k.get(X);Ne.bindFramebuffer(z.READ_FRAMEBUFFER,V),Ne.bindFramebuffer(z.DRAW_FRAMEBUFFER,ne);for(let zn=0;zn<Ye;zn++)Wi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.__webglTexture,de,ft+zn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,St.__webglTexture,de),ls?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,on.__webglTexture,We,Ut+zn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,on.__webglTexture,We),de!==0?z.blitFramebuffer(tt,st,tt+Ze,st+Ge,Je,et,Je+Ze,et+Ge,z.COLOR_BUFFER_BIT,z.NEAREST):ls?z.copyTexSubImage3D(je,We,Je,et,Ut+zn,tt,st,Ze,Ge):z.copyTexSubImage2D(je,We,Je,et,tt,st,Ze,Ge);Ne.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ls?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(je,We,Je,et,Ut,Ze,Ge,Ye,It,un,Ct.data):X.isCompressedArrayTexture?z.compressedTexSubImage3D(je,We,Je,et,Ut,Ct.width,Ct.height,Ye,It,Ct.data):z.texSubImage3D(je,We,Je,et,Ut,Ze,Ge,Ye,It,un,Ct):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,We,Je,et,Ze,Ge,It,un,Ct.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,We,Je,et,Ct.width,Ct.height,It,Ct.data):z.texSubImage2D(z.TEXTURE_2D,We,Je,et,Ze,Ge,It,un,Ct);Ne.pixelStorei(z.UNPACK_ROW_LENGTH,Sn),Ne.pixelStorei(z.UNPACK_IMAGE_HEIGHT,At),Ne.pixelStorei(z.UNPACK_SKIP_PIXELS,Ri),Ne.pixelStorei(z.UNPACK_SKIP_ROWS,Qt),Ne.pixelStorei(z.UNPACK_SKIP_IMAGES,rr),We===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&z.generateMipmap(je),Ne.unbindTexture()},this.initRenderTarget=function(R){k.get(R).__webglFramebuffer===void 0&&he.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?he.setTextureCube(R,0):R.isData3DTexture?he.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?he.setTexture2DArray(R,0):he.setTexture2D(R,0),Ne.unbindTexture()},this.resetState=function(){ie=0,H=0,Q=null,Ne.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var h0="shadowmap_pars_fragment",Ch=dt[h0],Rh=Ch.indexOf("vec2 radius = shadowRadius * texelSize;"),c0=Ch.indexOf(") * 0.2;",Rh);Rh>0&&c0>Rh&&(dt[h0]=Ch.slice(0,Rh)+`
				vec2 uv = shadowCoord.xy * shadowMapSize, base = floor( uv + 0.5 ), f = uv + 0.5 - base;
				base = ( base - 0.5 ) * texelSize;
				vec3 wx = vec3( 4.0 - 3.0 * f.x, 7.0, 1.0 + 3.0 * f.x ), wy = vec3( 4.0 - 3.0 * f.y, 7.0, 1.0 + 3.0 * f.y );
				vec3 px = vec3( ( 3.0 - 2.0 * f.x ) / wx.x - 2.0, ( 3.0 + f.x ) / 7.0, f.x / wx.z + 2.0 ) * texelSize.x + base.x;
				vec3 py = vec3( ( 3.0 - 2.0 * f.y ) / wy.x - 2.0, ( 3.0 + f.y ) / 7.0, f.y / wy.z + 2.0 ) * texelSize.y + base.y;
				#define SHADE( i, j ) wx[ i ] * wy[ j ] * texture( shadowMap, vec3( px[ i ], py[ j ], shadowCoord.z ) )
				shadow = ( SHADE( 0, 0 ) + SHADE( 1, 0 ) + SHADE( 2, 0 ) + SHADE( 0, 1 ) + SHADE( 1, 1 ) + SHADE( 2, 1 ) + SHADE( 0, 2 ) + SHADE( 1, 2 ) + SHADE( 2, 2 ) ) / 144.0;
				#undef SHADE
`+Ch.slice(c0+8));var Un=.6,Bt=Un*2,d0=2.9,gt=[{id:"look",x:-17.5,z:4.2},{id:"test",x:-8.6,z:-5.6},{id:"cost",x:.4,z:3.4},{id:"replay",x:9.2,z:-6.6},{id:"audit",x:18,z:2.2}],qt={x:34,z:25},p0=[],sl=(i,e)=>p0.push(new D(i,Bt,e));sl(-25.5,8.8);sl(-23,7.8);for(let i of gt)for(let e of[-2.6,0,2.6])sl(i.x+e,i.z+d0);sl(23.6,4.2);sl(26,2.4);var Fn=new Ao(p0,!1,"centripetal");Fn.arcLengthDivisions=1200;var Ph=700,rs=Fn.getSpacedPoints(Ph),wn=Fn.getLength(),Ot=gt.map(i=>{let e=0,t=1e9;return rs.forEach((n,s)=>{let r=(n.x-i.x)**2+(n.z-i.z-d0)**2;r<t&&(t=r,e=s)}),e/Ph}),u0=(i,e,t)=>Ot[i]+(Ot[e]-Ot[i])*t,ki=[u0(2,3,.3),u0(2,3,.74)],Ih=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function zi(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,o=s*s*(3-2*s),l=r*r*(3-2*r),a=Ih(t,n),c=Ih(t+1,n),h=Ih(t,n+1),u=Ih(t+1,n+1);return a+(c-a)*o+(h-a)*l+(a-c-h+u)*o*l}var XM=(i,e)=>zi(i,e)*.55+zi(i*2.1+7,e*2.1+3)*.3+zi(i*4.3+1,e*4.3+9)*.15,Pr=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},f0=(i,e,t)=>i+(e-i)*t,YM=[[-16.4,-6.2,5.2,3.7],[-20.5,-3.2,2.2,3.2],[-.6,-8.6,5.4,3.9],[3,-5,1.7,2.6],[18.6,-6.2,4.6,3.6],[23.2,-3.4,1.9,2.8],[-8.4,7.6,2.5,3.6],[10.6,5.4,2,3.2],[-26,2.4,1.6,2.6]];function rl(i,e){let t=1e9,n=0;for(let s=0;s<=Ph;s+=2){let r=rs[s],o=(r.x-i)**2+(r.z-e)**2;o<t&&(t=o,n=s/Ph)}return[Math.sqrt(t),n]}function ol(i,e){let n=(1-((i+.5)/28.5)**2-((e-.2)/14.8)**2)*2.7+(XM(i*.17+11,e*.17+5)-.5)*2.5;for(let[c,h,u,f]of YM){let d=Math.hypot(i-c,(e-h)*1.12)/f;n+=u*(.72*Math.exp(-d*d)+.5*Math.exp(-d*2.6))}let s=5.2+Math.sin(e*.35)*.9,r=Math.exp(-((i-s)**2)/4.2)*Pr(-6.2,-1.5,e);n-=r*5.4;let[o,l]=rl(i,e),a=Pr(ki[0]-.012,ki[0]+.012,l)*(1-Pr(ki[1]-.012,ki[1]+.012,l));n=f0(n,Un*1.5,(1-Pr(1.05,3.4,o))*(1-a));for(let c of gt){let h=Math.hypot(i-c.x,e-c.z);n=f0(n,Un*1.5,1-Pr(3.3,5.2,h))}return n}var si=(i,e)=>{let t=ol(i,e);return t<0?0:(Math.floor(t/Un)+1)*Un};function Kt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new Lt;a.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,m,h),c+=m}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}a.setIndex(u)}for(let h in r){let u=m0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let m=m0(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(m)}}}return a}function m0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Nn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),l=new Tt(o,t,n),a=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=a/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let x=h.getComponent(f,m);l.setComponent(f+u,m,x)}}else o.set(h.array,a);a+=h.count*t}return s!==void 0&&(l.gpuType=s),l}var $M=new Float64Array(1),kE=new Int32Array($M.buffer);function Hf(i,e){if(e===mf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Uo||e===ja){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)r.push(l);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Uo)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Xn=.32,ri=Math.ceil(qt.x*2/Xn),Hi=Math.ceil(qt.z*2/Xn);function x0(){let i=new Float32Array((ri+1)*(Hi+1));for(let e=0;e<=Hi;e++)for(let t=0;t<=ri;t++)i[e*(ri+1)+t]=ol(-qt.x+t*Xn,-qt.z+e*Xn);return i}function ZM(i,e){let t=(l,a)=>l<=0||a<=0||l>=ri||a>=Hi?-1:i[a*(ri+1)+l]-e,n=new Map,s=new Map,r=(l,a,c,h)=>{let u=l+a*4096<c+h*4096?`${l},${a},${c},${h}`:`${c},${h},${l},${a}`;if(!s.has(u)){let f=t(l,a),d=t(c,h),m=Math.min(.94,Math.max(.06,f/(f-d)));s.set(u,[-qt.x+(l+(c-l)*m)*Xn,-qt.z+(a+(h-a)*m)*Xn])}return u};for(let l=0;l<Hi;l++)for(let a=0;a<ri;a++){let c=[[a,l],[a+1,l],[a+1,l+1],[a,l+1]],h=c.map(([d,m])=>t(d,m)>0);if(h[0]===h[1]&&h[1]===h[2]&&h[2]===h[3])continue;let u=[],f=[];for(let d=0;d<4;d++){let m=(d+1)%4;h[d]!==h[m]&&(h[d]?f:u).push([d,r(...c[d],...c[m])])}for(let[d,m]of f){let x=null,p=9;for(let[g,v]of u){let w=(g-d+4)%4;w<p&&(p=w,x=v)}n.set(m,x)}}let o=[];for(;n.size;){let a=n.keys().next().value,c=[];for(;n.has(a);){c.push(s.get(a));let h=n.get(a);n.delete(a),a=h}c.length>9&&o.push(KM(c))}return o}var KM=i=>{for(let e=0;e<2;e++)i=i.map((t,n)=>{let s=i[(n+i.length-1)%i.length],r=i[(n+1)%i.length];return[t[0]*.5+(s[0]+r[0])*.25,t[1]*.5+(s[1]+r[1])*.25]});return i},zo=i=>i.reduce((e,t,n)=>{let s=i[(n+1)%i.length];return e+t[0]*s[1]-s[0]*t[1]},0)/2,JM=([i,e],t)=>{let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++)t[s][1]>e!=t[r][1]>e&&i<(t[r][0]-t[s][0])*(e-t[s][1])/(t[r][1]-t[s][1])+t[s][0]&&(n=!n);return n},g0=["#f3dfa2","#8fc46b","#6fb163","#b9c964","#ecc45a","#e79a41","#cf6f33","#a94f28","#8f4326","#f7ead2","#fffaf0","#ffffff","#ffffff"];function _0(i){let e=[],t=[],n=new Ve("#7a3d17");for(let r=0;r<g0.length;r++){let o=ZM(i,r*Un).filter(h=>Math.abs(zo(h))>.5);if(!o.length)break;let l=Math.sign(zo(o.reduce((h,u)=>Math.abs(zo(h))>Math.abs(zo(u))?h:u))),a=o.filter(h=>Math.sign(zo(h))===l),c=o.filter(h=>Math.sign(zo(h))!==l);for(let h of a){let u=new ys(h.map(([y,E])=>new Ae(y,-E)));for(let y of c)JM(y[0],h)&&u.holes.push(new _s(y.map(([E,b])=>new Ae(E,-b))));let f=r===0?.5:.02,d=.045,m=new vs(u,{depth:Un+f-d*2,bevelEnabled:!0,bevelThickness:d,bevelSize:d,bevelOffset:-d,bevelSegments:2,curveSegments:1});m.rotateX(-Math.PI/2),m.translate(0,r*Un-f+d,0),m.deleteAttribute("uv");let x=m.attributes.position.count,p=new Float32Array(x*3),g=new Ve(g0[r]),v=g.clone().lerp(n,.42),w=m.attributes.normal;for(let y=0;y<x;y++)(w.getY(y)>.9?g:v).toArray(p,y*3);m.setAttribute("color",new Tt(p,3)),m.setAttribute("aLayer",new Tt(new Float32Array(x).fill(r),1)),e.push(m)}}let s=new ot(Kt(e.reverse()),new Zt({vertexColors:!0}));return s.castShadow=s.receiveShadow=!0,s.name="land",s.renderOrder=1,s}var En=64,al=8,Lr=En*al;function jM(){let i=4711,e=()=>(i=i*1664525+1013904223>>>0)/4294967296,t=new Float32Array(En*En),n=new Float32Array(En*En),s=new Float32Array(En*En);for(let a=0;a<t.length;a++)t[a]=e(),n[a]=e()*2-1,s[a]=e()*2-1;let r=new Uint16Array(Lr*Lr*2),o=Er.toHalfFloat;for(let a=0;a<Lr;a++)for(let c=0;c<Lr;c++){let h=Math.floor(c/al),u=Math.floor(a/al),f=c/al-h,d=a/al-u,m=u*En+h,x=u*En+(h+1)%En,p=(u+1)%En*En+h,g=(u+1)%En*En+(h+1)%En,v=f*f*(3-2*f),w=d*d*(3-2*d),y=f*f*f*(f*(f*6-15)+10),E=d*d*d*(d*(d*6-15)+10),b=(t[m]*(1-v)+t[x]*v)*(1-w)+(t[p]*(1-v)+t[g]*v)*w,_=((n[m]*f+s[m]*d)*(1-y)+(n[x]*(f-1)+s[x]*d)*y)*(1-E)+((n[p]*f+s[p]*(d-1))*(1-y)+(n[g]*(f-1)+s[g]*(d-1))*y)*E,M=(a*Lr+c)*2;r[M]=o(b),r[M+1]=o(.5+.62*_)}let l=new _i(r,Lr,Lr,ns,bn);return l.wrapS=l.wrapT=Zi,l.magFilter=l.minFilter=Vt,l.needsUpdate=!0,l}var Lh={value:jM()},ll=`
uniform sampler2D uNoise;
float hs(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){return texture2D(uNoise,p*${(1/En).toFixed(8)}).r;}
float n2(vec2 p){return texture2D(uNoise,p*${(1/En).toFixed(8)}).g;}`;var sn=ri+1,fi=Hi+1,Nh=14;function QM(i){let e=new Float32Array(sn*fi).fill(1e6),t=new Float32Array(sn*fi).fill(1e6),n=(o,l,a)=>(e[o]-l)**2+(t[o]-a)**2;for(let o=0;o<fi;o++)for(let l=0;l<sn;l++){let a=o*sn+l;if(i[a]>0){e[a]=l,t[a]=o;continue}for(let[c,h]of[[1,0],[-1,0],[0,1],[0,-1]]){let u=l+c,f=o+h;if(u<0||f<0||u>=sn||f>=fi||i[f*sn+u]<=0)continue;let d=i[a]/(i[a]-i[f*sn+u]);(c*d)**2+(h*d)**2<n(a,l,o)&&(e[a]=l+c*d,t[a]=o+h*d)}}let s=(o,l,a,c)=>{let h=o+a,u=l+c;if(h<0||u<0||h>=sn||u>=fi)return;let f=l*sn+o,d=u*sn+h;n(d,o,l)<n(f,o,l)&&(e[f]=e[d],t[f]=t[d])};for(let o=0;o<2;o++){for(let l=0;l<fi;l++){for(let a=0;a<sn;a++)s(a,l,-1,0),s(a,l,0,-1),s(a,l,-1,-1),s(a,l,1,-1);for(let a=sn-1;a>=0;a--)s(a,l,1,0)}for(let l=fi-1;l>=0;l--){for(let a=sn-1;a>=0;a--)s(a,l,1,0),s(a,l,0,1),s(a,l,1,1),s(a,l,-1,1);for(let a=0;a<sn;a++)s(a,l,-1,0)}}let r=new Float32Array(sn*fi);for(let o=0;o<fi;o++)for(let l=0;l<sn;l++){let a=o*sn+l;r[a]=i[a]>0?0:Math.sqrt(n(a,l,o))*Xn}return r}function y0(i){let e=QM(i),t=new Uint16Array(sn*fi);for(let d=0;d<e.length;d++)t[d]=Er.toHalfFloat(e[d]);let n=new _i(t,sn,fi,Zs,bn);n.magFilter=n.minFilter=Vt,n.needsUpdate=!0;let s=new Zt({fog:!1}),r=Array.from({length:Nh},()=>new mt(0,0,-100,0)),o={uNoise:Lh,uCoast:{value:n},uTime:{value:0},uNow:{value:0},uRing:{value:r},uShallow:{value:new Ve("#8fe0dc")},uMid:{value:new Ve("#3fb4c9")},uDeep:{value:new Ve("#1f8fb6")},uLine:{value:new Ve("#f4fffb")},uFar:{value:new Ve("#1f8fb6")}},l=(ri*Xn).toFixed(3),a=(Hi*Xn).toFixed(3);s.onBeforeCompile=d=>{Object.assign(d.uniforms,o),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform sampler2D uCoast; uniform float uTime,uNow; uniform vec4 uRing[${Nh}]; uniform vec3 uShallow,uMid,uDeep,uLine,uFar;
${ll}`).replace("#include <color_fragment>",`
const vec2 span=vec2(${l},${a}); vec2 uv=(vW.xz+vec2(${qt.x.toFixed(1)},${qt.z.toFixed(1)}))/span*(1.-1./vec2(${sn}.,${fi}.))+.5/vec2(${sn}.,${fi}.);
vec2 cl=clamp(uv,.002,.998); float d=texture2D(uCoast,cl).r+length((uv-cl)*span);
// rings from every touch run out over the water and push the shore lines about as they pass
float ring=0.,push=0.;
for(int i=0;i<${Nh};i++){vec4 q=uRing[i]; float age=uNow-q.z,life=1.1+2.3*q.w; if(q.w<=0.||age<0.||age>life)continue;
 float r=length(vW.xz-q.xy),a=1.-age/life,f=age*2.4/(1.+age*.22),x=r-f,px=fwidth(r)*1.2+.01,brk=smoothstep(.3,.46,n2(vW.xz*1.1+q.z));
 for(int j=0;j<2;j++){if(j==1&&q.w<.6)break; float wd=(.05+.1*q.w)*a*(1.-float(j)*.45); ring=max(ring,(1.-smoothstep(wd,wd+px,abs(x+float(j)*.8)))*min(1.,a*1.8)*brk*step(float(j)*.8,f));}
 push+=sin(x*4.)*exp(-x*x*.9)*q.w*a;}
float wob=(n2(vW.xz*.5+uTime*.1)-.5)*1.3+push*.3; float e=d+wob;
float aa=fwidth(e)*1.2+.004;
vec3 c=mix(uShallow,uMid,smoothstep(1.15-aa,1.15+aa,e)); c=mix(c,mix(uMid,uDeep,.5),smoothstep(3.1-aa,3.1+aa,e)); c=mix(c,uDeep,smoothstep(6.2-aa,6.2+aa,e));
float line=0.; for(int i=0;i<4;i++){float ph=fract(uTime*.055+float(i)*.25); float r=.12+ph*3.6; float wd=.05*(1.-ph)+.012; float brk=smoothstep(.4,.54,n2(vW.xz*.8+float(i)*7.3)); line=max(line,(1.-smoothstep(wd,wd+aa,abs(e-r)))*(1.-ph)*brk);}
line=max(line,(1.-smoothstep(.1,.1+aa,d+wob*.12))*.95);
float gl=smoothstep(.735,.75,n2(vec2(vW.x*.3+vW.z*.05+uTime*.14,vW.z*1.9)))*smoothstep(4.,9.,d)*(1.-smoothstep(14.,30.,d))*.3;
c=mix(c,uLine,clamp(max(line*.9,ring*.85)+gl,0.,1.)); diffuseColor.rgb=mix(c,uFar,smoothstep(16.,46.,d));`)};let c=new ot(new Di(420,420).rotateX(-Math.PI/2),s);c.receiveShadow=!0,c.name="sea";let h=(d,m)=>{let x=(d+qt.x)/Xn,p=(m+qt.z)/Xn,g=Math.min(ri-1,Math.max(0,x)),v=Math.min(Hi-1,Math.max(0,p)),w=Math.floor(g),y=Math.floor(v),E=g-w,b=v-y,_=(M,P)=>e[P*sn+M];return(_(w,y)*(1-E)+_(w+1,y)*E)*(1-b)+(_(w,y+1)*(1-E)+_(w+1,y+1)*E)*b+Math.hypot(x-g,p-v)*Xn},u=0;return{sea:c,uniforms:o,depth:h,ripple:(d,m,x=1)=>r[u++%Nh].set(d,m,o.uNow.value,x)}}var eS=.75,tS=33,nS=23;function v0({boats:i,depth:e,ripple:t,still:n}){let s=new Gt(2.6,3,2),r=new Nt({visible:!1}),o=i.map((c,h)=>{let u=new ot(s,r);return u.position.y=1.1,u.userData.boat=h,c.add(u),{g:c,o:u,vx:0,vz:0,yaw:c.rotation.y,heel:0,run:0,to:null,kick:0}}),l=c=>c-Math.PI*2*Math.round(c/(Math.PI*2)),a=(c,h)=>Math.abs(c)<tS&&Math.abs(h)<nS&&e(c,h)>eS;return{handles:o.map(c=>c.o),get moving(){return o.some(c=>c.to||Math.hypot(c.vx,c.vz)>.03)},at:c=>o[c].g.position,grab(c,h){let u=o[c.userData.boat],f=u.g.position.x-h.x,d=u.g.position.z-h.z;return u.to={x:u.g.position.x,z:u.g.position.z},{move:m=>{u.to={x:m.x+f,z:m.z+d}},end:()=>{u.to=null}}},wave(c,h,u){for(let f of o){let d=f.g.position.x-c,m=f.g.position.z-h,x=Math.hypot(d,m)||1;x<6&&(f.kick=Math.max(f.kick,u*(1-x/6)),f.vx+=d/x*u*(1-x/6)*1.1,f.vz+=m/x*u*(1-x/6)*1.1)}},tick(c,h){o.forEach((u,f)=>{let d=u.g.position;if(u.to){let v=u.to.x-d.x,w=u.to.z-d.z,y=Math.hypot(v,w),E=Math.min(9,y*5),b=1-Math.exp(-7*c);u.vx+=((y?v/y:0)*E-u.vx)*b,u.vz+=((y?w/y:0)*E-u.vz)*b}else{let v=Math.exp(-1.1*c);u.vx*=v,u.vz*=v}let m=d.x+u.vx*c,x=d.z+u.vz*c;a(m,x)?(d.x=m,d.z=x):a(m,d.z)?(d.x=m,u.vz*=.5):a(d.x,x)?(d.z=x,u.vx*=.5):u.vx=u.vz=0;let p=Math.hypot(u.vx,u.vz),g=0;if(p>.25){let v=l(Math.atan2(-u.vz,u.vx)-u.yaw);u.yaw+=v*(1-Math.exp(-Math.min(6,p*2)*c)),g=Math.max(-.35,Math.min(.35,v*.5))}if(u.heel+=(g-u.heel)*(1-Math.exp(-5*c)),u.kick*=Math.exp(-1.4*c),u.g.rotation.y=u.yaw,n.matches){u.g.rotation.x=u.g.rotation.z=0;return}d.y=Math.sin(h*1.1+f*2)*.05-.03+Math.sin(h*6+f)*.1*u.kick,u.g.rotation.x=u.heel+Math.sin(h*5.3+f)*.22*u.kick,u.g.rotation.z=Math.sin(h*.9+f)*.05,(u.run+=p*c)>1.25&&(u.run=0,t(d.x-Math.cos(u.yaw)*.7,d.z+Math.sin(u.yaw)*.7,Math.min(.45,.16+p*.05)))})}}}function Gf(i,e,t,n,s=640){let r=[],o=[],l=new D,a=new D;for(let u=0;u<=s;u++){Fn.getPointAt(u/s,l),Fn.getTangentAt(u/s,a);let f=-a.z,d=a.x;for(let[m,x]of[[i-e/2,t],[i-e/2,n],[i+e/2,n],[i+e/2,t]])r.push(l.x+f*m,x,l.z+d*m);if(u<s)for(let m=0;m<3;m++){let x=u*4+m,p=x+4;o.push(x,x+1,p,p,x+1,p+1)}}let c=new Lt;c.setAttribute("position",new _t(r,3)),c.setIndex(o);let h=c.toNonIndexed();return h.computeVertexNormals(),h}function M0(i){let e=new wt,t=(m,x)=>{let p=new ot(m,x);return p.castShadow=p.receiveShadow=!0,e.add(p),p},n=nn;t(Gf(0,1.02,Bt-.02,Bt+.05),new ln({color:"#d6127e",roughness:.6,side:n}));let s=new ln({color:"#fdf6ea",roughness:.35,metalness:.2,side:n});t(Gf(-.3,.075,Bt+.08,Bt+.17),s),t(Gf(.3,.075,Bt+.08,Bt+.17),s);let r=Math.round(wn/.42),o=new rt,l=new zt,a=new D(0,1,0),c=new D(1,1,1),h=new D,u=new D,f=new an(new Gt(.15,.06,.86),new ln({color:"#5b1238",roughness:.8}),r);for(let m=0;m<r;m++)Fn.getPointAt((m+.5)/r,h),Fn.getTangentAt((m+.5)/r,u),l.setFromAxisAngle(a,Math.atan2(-u.z,u.x)),f.setMatrixAt(m,o.compose(h.setY(Bt+.075),l,c));f.receiveShadow=!0,e.add(f);let d=i?.bridge_arch;if(d){let m=ki[0]-.004,x=ki[1]+.004,p=Math.max(1,Math.round((x-m)*wn/2)),g=new an(d.geometry,d.material,p),v=new D((x-m)*wn/p/2+.02,1,1.15);for(let w=0;w<p;w++){let y=m+(w+.5)/p*(x-m);Fn.getPointAt(y,h),Fn.getTangentAt(y,u),l.setFromAxisAngle(a,Math.atan2(-u.z,u.x)),g.setMatrixAt(w,o.compose(h.setY(Bt-2.42),l,v))}g.castShadow=g.receiveShadow=!0,e.add(g)}return e}function S0(i){let e=new Map,t=new Map,n=i.clone();return b0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),l=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=l.map(function(a){return t.get(a)}),r.bind(r.skeleton,r.bindMatrix)}),n}function b0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)b0(i.children[n],e.children[n],t)}var Dh=class extends Ui{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Zf(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new Uh(t,yt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Uh(t,yt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new cd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ts.extractUrlBase(e);o=Ts.resolveURL(c,this.path)}else o=Ts.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},a=new yr(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},l)}catch(h){l(h)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},l={},a=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===R0){try{o[yt.KHR_BINARY_GLTF]=new hd(e)}catch(u){s&&s(u);return}r=JSON.parse(o[yt.KHR_BINARY_GLTF].content)}else r=JSON.parse(a.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new xd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case yt.KHR_MATERIALS_UNLIT:o[u]=new Yf;break;case yt.KHR_DRACO_MESH_COMPRESSION:o[u]=new ud(r,this.dracoLoader);break;case yt.KHR_TEXTURE_TRANSFORM:o[u]=new fd;break;case yt.KHR_MESH_QUANTIZATION:o[u]=new dd;break;default:f.indexOf(u)>=0&&l[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(l),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function iS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Jt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var yt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Xf=class{constructor(e){this.parser=e,this.name=yt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,a=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ve(16777215);a.color!==void 0&&h.setRGB(a.color[0],a.color[1],a.color[2],Gn);let u=a.range!==void 0?a.range:0;switch(a.type){case"directional":c=new wr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Sr(h),c.distance=u;break;case"spot":c=new ka(h),c.distance=u,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,c.angle=a.spot.outerConeAngle,c.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return c.position.set(0,0,0),os(c,a),a.intensity!==void 0&&(c.intensity=a.intensity),c.name=t.createUniqueName(a.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(a){return n._getNodeRef(t.cache,l,a)})}},Yf=class{constructor(){this.name=yt.KHR_MATERIALS_UNLIT}getMaterialType(){return Nt}extendParams(e,t,n){let s=[];e.color=new Ve(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Gn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Xt))}return Promise.all(s)}},$f=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Zf=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ae(r,r)}return Promise.all(s)}},Kf=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Jf=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},jf=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Qf=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ve(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Gn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Xt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},ed=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},td=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ve().setRGB(r[0],r[1],r[2],Gn),Promise.all(s)}},nd=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_IOR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},id=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ve().setRGB(r[0],r[1],r[2],Gn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Xt)),Promise.all(s)}},sd=class{constructor(e){this.parser=e,this.name=yt.EXT_MATERIALS_BUMP}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},rd=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},od=class{constructor(e){this.parser=e,this.name=yt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ad=class{constructor(e){this.parser=e,this.name=yt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],l=s.images[o.source],a=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(a=c)}return n.loadTextureImage(e,o.source,a)}},ld=class{constructor(e){this.parser=e,this.name=yt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],l=s.images[o.source],a=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(a=c)}return n.loadTextureImage(e,o.source,a)}},Uh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let a=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(l,a,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},cd=class{constructor(e){this.name=yt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==bi.TRIANGLES&&c.mode!==bi.TRIANGLE_STRIP&&c.mode!==bi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,l=[],a={};for(let c in o)l.push(this.parser.getDependency("accessor",o[c]).then(h=>(a[c]=h,a[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let m of u){let x=new rt,p=new D,g=new zt,v=new D(1,1,1),w=new an(m.geometry,m.material,f);for(let E=0;E<f;E++)a.TRANSLATION&&p.fromBufferAttribute(a.TRANSLATION,E),a.ROTATION&&g.fromBufferAttribute(a.ROTATION,E),a.SCALE&&v.fromBufferAttribute(a.SCALE,E),w.setMatrixAt(E,x.compose(p,g,v));let y=null;for(let E in a)if(E==="_COLOR_0"){let b=a[E];w.instanceColor=new xs(b.array,b.itemSize,b.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(y===null){let _=w.geometry;y=new Lt,y.name=_.name;for(let M in _.attributes)y.setAttribute(M,_.attributes[M]);for(let M in _.morphAttributes)y.morphAttributes[M]=_.morphAttributes[M];_.index!==null&&y.setIndex(_.index),y.morphTargetsRelative=_.morphTargetsRelative;for(let M of _.groups)y.addGroup(M.start,M.count,M.materialIndex);_.boundingBox!==null&&(y.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(y.boundingSphere=_.boundingSphere.clone()),y.drawRange.start=_.drawRange.start,y.drawRange.count=_.drawRange.count,y.userData=Object.assign({},_.userData),w.geometry=y}let b=a[E];y.setAttribute(E,new xs(b.array,b.itemSize,b.normalized))}tn.prototype.copy.call(w,m),this.parser.assignFinalMaterial(w),d.push(w)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},R0="glTF",cl=12,w0={JSON:1313821514,BIN:5130562},hd=class{constructor(e){this.name=yt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,cl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==R0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-cl,r=new DataView(e,cl),o=0;for(;o<s;){let l=r.getUint32(o,!0);o+=4;let a=r.getUint32(o,!0);if(o+=4,a===w0.JSON){let c=new Uint8Array(e,cl+o,l);this.content=n.decode(c)}else if(a===w0.BIN){let c=cl+o;this.body=e.slice(c,c+l)}o+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ud=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=yt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,l={},a={},c={};for(let h in o){let u=md[h]||h.toLowerCase();l[u]=o[h]}for(let h in e.attributes){let u=md[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Ho[f.componentType];c[u]=d.name,a[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],p=a[m];p!==void 0&&(x.normalized=p)}u(d)},l,c,Gn,f)})})}},fd=class{constructor(){this.name=yt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},dd=class{constructor(){this.name=yt.KHR_MESH_QUANTIZATION}},Fh=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=l*2,c=l*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,m=e*c,x=m-c,p=-2*d+3*f,g=d-f,v=1-p,w=g-f+u;for(let y=0;y!==l;y++){let E=o[x+y+l],b=o[x+y+a]*h,_=o[m+y+l],M=o[m+y]*h;r[y]=v*E+w*b+p*_+g*M}return r}},sS=new zt,pd=class extends Fh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return sS.fromArray(r).normalize().toArray(r),r}},bi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ho={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},E0={9728:Ht,9729:Vt,9984:No,9985:Fc,9986:qa,9987:es},T0={33071:mi,33648:uo,10497:Zi},Vf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},md={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rS={CUBICSPLINE:void 0,LINEAR:dr,STEP:fr},Wf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function oS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ln({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qi})),i.DefaultMaterial}function Nr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function os(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function aS(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],l=[],a=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;l.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;a.push(f)}}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function lS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function cS(i){let e,t=i.extensions&&i.extensions[yt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+qf(t.attributes):e=i.indices+":"+qf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+qf(i.targets[n]);return e}function qf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function gd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var uS=new rt,xd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new iS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let a=l.match(/Version\/(\d+)/);s=n&&a?parseInt(a[1],10):-1,r=l.indexOf("Firefox")>-1,o=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Oa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new za(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new yr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let l={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Nr(r,l,s),os(l,s),Promise.all(n._invokeAll(function(a){return a.afterRoot&&a.afterRoot(l)})).then(function(){for(let a of l.scenes)a.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let l=0,a=o.length;l<a;l++)e[o[l]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,l)=>{let a=this.associations.get(o);a!=null&&this.associations.set(l,a);for(let[c,h]of o.children.entries())r(h,l.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[yt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ts.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Vf[s.type],l=Ho[s.componentType],a=s.normalized===!0,c=new l(s.count*o);return Promise.resolve(new Tt(c,o,a))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let l=o[0],a=Vf[s.type],c=Ho[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*a,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,p;if(d&&d!==u){let g=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,w=t.cache.get(v);w||(x=new c(l,g*d,s.count*d/h),w=new Mo(x,d/h),t.cache.add(v,w)),p=new So(w,a,f%d/h,m)}else l===null?x=new c(s.count*a):x=new c(l,f,s.count*a),p=new Tt(x,a,m);if(s.sparse!==void 0){let g=Vf.SCALAR,v=Ho[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,E=new v(o[1],w,s.sparse.count*g),b=new c(o[2],y,s.sparse.count*a);l!==null&&(p=new Tt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let _=0,M=E.length;_<M;_++){let P=E[_];if(p.setX(P,b[_*a]),a>=2&&p.setY(P,b[_*a+1]),a>=3&&p.setZ(P,b[_*a+2]),a>=4&&p.setW(P,b[_*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],l=this.textureLoader;if(o.uri){let a=n.manager.getHandler(o.uri);a!==null&&(l=a)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],l=r.images[t],a=(l.uri||l.bufferView)+":"+o.sampler;if(this.textureCache[a])return this.textureCache[a];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||l.name||"",h.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(h.name=l.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=E0[f.magFilter]||Vt,h.minFilter=E0[f.minFilter]||es,h.wrapS=T0[f.wrapS]||Zi,h.wrapT=T0[f.wrapT]||Zi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ht&&h.minFilter!==Vt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[a]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],l=self.URL||self.webkitURL,a=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,m){t.parse(f,d,m)})});else{if(o.bufferView!==void 0)a=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return a=l.createObjectURL(d),a});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(a).then(function(f){return new Promise(function(d,m){let x=d;t.isImageBitmapLoader===!0&&(x=function(p){let g=new pn(p);g.needsUpdate=!0,d(g)}),t.load(Ts.resolveURL(f,r.path),x,void 0,m)})})}let u=h.then(function(f){return c===!0&&l.revokeObjectURL(a),os(f,o),f.userData.mimeType=o.mimeType||hS(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[yt.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[yt.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let a=r.associations.get(o);o=r.extensions[yt.KHR_TEXTURE_TRANSFORM].extendTexture(o,l),r.associations.set(o,a)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,a=this.cache.get(l);a||(a=new Eo,Vn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,a.sizeAttenuation=!1,this.cache.add(l,a)),n=a}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,a=this.cache.get(l);a||(a=new wo,Vn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,this.cache.add(l,a)),n=a}if(s||r||o){let l="ClonedMaterial:"+n.uuid+":";s&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),o&&(l+="flat-shading:");let a=this.cache.get(l);a||(a=n.clone(),r&&(a.vertexColors=!0),o&&(a.flatShading=!0),s&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(l,a),this.associations.set(a,this.associations.get(n))),n=a}e.material=n}getMaterialType(){return ln}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,l={},a=r.extensions||{},c=[];if(a[yt.KHR_MATERIALS_UNLIT]){let u=s[yt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(l,r,t))}else{let u=r.pbrMetallicRoughness||{};if(l.color=new Ve(1,1,1),l.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;l.color.setRGB(f[0],f[1],f[2],Gn),l.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",u.baseColorTexture,Xt)),l.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,l.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=nn);let h=r.alphaMode||Wf.OPAQUE;if(h===Wf.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,h===Wf.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Nt&&(c.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new Ae(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;l.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Nt&&(c.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Nt){let u=r.emissiveFactor;l.emissive=new Ve().setRGB(u[0],u[1],u[2],Gn)}return r.emissiveTexture!==void 0&&o!==Nt&&c.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,Xt)),Promise.all(c).then(function(){let u=new o(l);return r.name&&(u.name=r.name),os(u,r),t.associations.set(u,{materials:e}),r.extensions&&Nr(s,u,r),u})}createUniqueName(e){let t=kt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(l){return n[yt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(a){return A0(a,l,t)})}let o=[];for(let l=0,a=e.length;l<a;l++){let c=e[l],h=cS(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[yt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=A0(new Lt,c,t),c.mode===bi.TRIANGLE_STRIP?f=f.then(d=>Hf(d,ja)):c.mode===bi.TRIANGLE_FAN&&(f=f.then(d=>Hf(d,Uo))),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,l=[];for(let a=0,c=o.length;a<c;a++){let h=o[a].material===void 0?oS(this.cache):this.getDependency("material",o[a].material);l.push(h)}return l.push(t.loadGeometries(o)),Promise.all(l).then(async function(a){let c=a.slice(0,a.length-1),h=a[a.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],p=o[d],g,v=c[d];if(p.mode===bi.TRIANGLES||p.mode===bi.TRIANGLE_STRIP||p.mode===bi.TRIANGLE_FAN||p.mode===void 0){let w=r.isSkinnedMesh===!0,y=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");w&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=w&&y?new xa(x,v):new ot(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===bi.LINES)g=new ya(x,v);else if(p.mode===bi.LINE_STRIP)g=new gr(x,v);else if(p.mode===bi.LINE_LOOP)g=new va(x,v);else if(p.mode===bi.POINTS)g=new Ma(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&lS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),os(g,r),p.extensions&&Nr(s,g,p),t.assignFinalMaterial(g),u.push(g)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Nr(s,u[0],r),u[0];let f=new wt;r.extensions&&Nr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new dn(Fo.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new br(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),os(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,l=[],a=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){l.push(u);let f=new rt;r!==null&&f.fromArray(r.array,c*16),a.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new _a(l,a)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],l=[],a=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],x=d.target,p=x.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,v=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),l.push(this.getDependency("accessor",g)),a.push(this.getDependency("accessor",v)),c.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],p=u[4],g=[];for(let w=0,y=f.length;w<y;w++){let E=f[w],b=d[w],_=m[w],M=x[w],P=p[w];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let I=n._createAnimationTracks(E,b,_,M,P);if(I)for(let U=0;U<I.length;U++)g.push(I[U])}let v=new Fa(r,void 0,g);return os(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(l){if(l.isMesh)for(let a=0,c=s.weights.length;a<c;a++)l.morphTargetInfluences[a]=s.weights[a]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],l=s.children||[];for(let c=0,h=l.length;c<h;c++)o.push(n.getDependency("node",l[c]));let a=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),a]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,uS)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,m=u[0];h.pivot=new D().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",l=[],a=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return a&&l.push(a),r.camera!==void 0&&l.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let h;if(r.isBone===!0?h=new bo:c.length>1?h=new wt:c.length===1?h=c[0]:h=new tn,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),os(h,r),r.extensions&&Nr(n,h,r),r.matrix!==void 0){let u=new rt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new wt;n.name&&(r.name=s.createUniqueName(n.name)),os(r,n),n.extensions&&Nr(t,r,n);let o=n.nodes||[],l=[];for(let a=0,c=o.length;a<c;a++)l.push(s.getDependency("node",o[a]));return Promise.all(l).then(function(a){for(let h=0,u=a.length;h<u;h++){let f=a[h];f.parent!==null?r.add(S0(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Vn||f instanceof pn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],l=e.name?e.name:e.uuid,a=[];function c(d){d.morphTargetInfluences&&a.push(d.name?d.name:d.uuid)}Ks[r.path]===Ks.weights?(c(e),e.isGroup&&e.children.forEach(c)):a.push(l);let h;switch(Ks[r.path]){case Ks.weights:h=bs;break;case Ks.rotation:h=ws;break;case Ks.translation:case Ks.scale:h=Ys;break;default:n.itemSize===1?h=bs:h=Ys;break}let u=s.interpolation!==void 0?rS[s.interpolation]:dr,f=this._getArrayFromAccessor(n);for(let d=0,m=a.length;d<m;d++){let x=new h(a[d]+"."+Ks[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=gd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ws?pd:Fh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fS(i,e,t){let n=e.attributes,s=new mn;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],a=l.min,c=l.max;if(a!==void 0&&c!==void 0){if(s.set(new D(a[0],a[1],a[2]),new D(c[0],c[1],c[2])),l.normalized){let h=gd(Ho[l.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new D,a=new D;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(a.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),a.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),a.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=gd(Ho[f.componentType]);a.multiplyScalar(x)}l.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(l)}i.boundingBox=s;let o=new ti;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function A0(i,e,t){let n=e.attributes,s=[];function r(o,l){return t.getDependency("accessor",o).then(function(a){i.setAttribute(l,a)})}for(let o in n){let l=md[o]||o.toLowerCase();l in i.attributes||s.push(r(n[o],l))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});s.push(o)}return xt.workingColorSpace!==Gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xt.workingColorSpace}" not supported.`),os(i,e),fS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?aS(i,e.targets,t):i})}var C0={id:"look",parts:{tower_00:{pivot:[-1.05,.82,1.2125],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:.72,note:"market hall; node origin is already at the pivot, set node.scale.y"},tower_01:{pivot:[-.5,.82,1.2125],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:.95,note:"ziggurat; node origin is already at the pivot, set node.scale.y"},tower_02:{pivot:[.05,.82,1.2125],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:.83,note:"domed drum; node origin is already at the pivot, set node.scale.y"},tower_03:{pivot:[-1.325,.82,.6375],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.28,note:"fin slab; node origin is already at the pivot, set node.scale.y"},tower_04:{pivot:[-.775,.82,.6375],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.25,note:"twisting stack; node origin is already at the pivot, set node.scale.y"},tower_05:{pivot:[-.225,.82,.6375],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.15,note:"twin slabs with bridge; node origin is already at the pivot, set node.scale.y"},tower_06:{pivot:[.05,.82,.0625],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.753,note:"hexagon under construction, crane on the roof; node origin is already at the pivot, set node.scale.y"},tower_07:{pivot:[.6,.82,.0625],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.36,note:"clock tower; node origin is already at the pivot, set node.scale.y"},tower_08:{pivot:[-1.6,.82,.0625],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.43,note:"timber stave tower; node origin is already at the pivot, set node.scale.y"},tower_09:{pivot:[-.775,.82,-.5125],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.92,note:"grand setback with spire; node origin is already at the pivot, set node.scale.y"},tower_10:{pivot:[-1.05,.82,.0625],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:2.12,note:"the giant, chamfered glass; node origin is already at the pivot, set node.scale.y"},tower_11:{pivot:[-.5,.82,.0625],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.62,note:"tiered eaves; node origin is already at the pivot, set node.scale.y"},tower_12:{pivot:[.325,.82,.6375],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.21,note:"wedge; node origin is already at the pivot, set node.scale.y"},tower_13:{pivot:[-1.325,.82,-.5125],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.72,note:"bullet; node origin is already at the pivot, set node.scale.y"},tower_14:{pivot:[-.225,.82,-.5125],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.86,note:"cross with lantern; node origin is already at the pivot, set node.scale.y"},tower_15:{pivot:[.325,.82,-.5125],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.48,note:"water-tank tower; node origin is already at the pivot, set node.scale.y"},telescope:{pivot:[1.27,2.98,-1.27],axis:"y",kind:"rotate",min:-1.2,max:1.2,rest:0,note:"radians, set node.rotation.y; at rest the lens looks over the city toward (-0.743, z +0.669), pitched 11 degrees down"}},anchors:{label:[0,4.45,0],cargo:[.8,.56,2.14],city:[-.5,.82,.35],lens:[.757,3.12,-.808],viewer:[-.6,.38,2.16]},tris:13989,bytes:349944,notes:"Rows are staggered like brickwork so the back shows between the front. Front to back, left to right: 00 01 02 / 03 04 05 12 / 08 10 11 06 07 / 13 09 14 15. Normals are int8 (KHR_mesh_quantization, read natively by GLTFLoader); convert them to float before mergeGeometries with float-normal models. Triangles never visible from above ground were removed, so the meshes are not watertight; the .sculta source is."};var I0={id:"test",parts:{lift_strategy:{pivot:[-1.4,0,0],axis:"y",kind:"slide",min:.4,max:3,rest:0,note:"GLB pose is y=0 (cab floor on the ground); on load set node.position.y = v, v in 0.4..3.0. v is the cab floor height in units. Strategy, magenta. The arrow points at tick (v-0.4)/0.13 of 20, major every 5."},lift_hold:{pivot:[-.2,0,0],axis:"y",kind:"slide",min:.4,max:3,rest:0,note:"GLB pose is y=0 (cab floor on the ground); on load set node.position.y = v, v in 0.4..3.0. v is the cab floor height in units. Just holding, teal. The arrow points at tick (v-0.4)/0.13 of 20, major every 5."},wheel_strategy:{pivot:[-1.125,3.88,.08],axis:"z",kind:"rotate",min:-10.909,max:0,rest:0,note:"Radians. node.rotation.z = -v / 0.275 with v = floor height of its cab."},wheel_hold:{pivot:[.075,3.88,-.08],axis:"z",kind:"rotate",min:-10.909,max:0,rest:0,note:"Radians. node.rotation.z = -v / 0.275 with v = floor height of its cab."},rope_strategy:{pivot:[-1.4,3.88,.08],axis:"y",kind:"scale",min:.0937,max:1,rest:1,note:"Set node.scale.y = (3.31 - v) / 3.31 with v = floor height of its cab, so the rope always ends at the cab hook."},rope_hold:{pivot:[-.2,3.88,-.08],axis:"y",kind:"scale",min:.0937,max:1,rest:1,note:"Set node.scale.y = (3.31 - v) / 3.31 with v = floor height of its cab, so the rope always ends at the cab hook."},drum:{pivot:[1.02,.52,0],axis:"z",kind:"rotate",min:-15,max:0,rest:0,note:"Optional. Radians. node.rotation.z = -(mean of both v) / 0.2."}},anchors:{label:[-.4,4.6,0],cargo:[-1.4,.47,0],cargo_hold:[-.2,.47,0],deck:[-.8,.4,.86],smoke:[1.98,2.82,-.9],lamp_post:[-1.62,1.1,1.36],lamp_door:[1.56,.88,.75],lamp_cabin:[-2.235,2.83,.42],bell:[-.8,3.29,.52]},tris:9656,bytes:347216};var P0={id:"cost",parts:{needle:{pivot:[.98,2.98,-.11],axis:"z",kind:"rotate",min:-2.094,max:2.094,rest:0,note:"Radians. Modelled pointing straight up (mid scale). +2.094 = first tick, lower left (no cost); -2.094 = last tick, lower right (full scale). Magenta zone spans -1.047 to -2.094."},lever_spread:{pivot:[-1.02,.47,1.42],axis:"x",kind:"rotate",min:-.6,max:.6,rest:0,note:"Magenta twin discs with a gap between them. Positive leans the lever toward the viewer (+z). Pays into the magenta bin."},lever_slippage:{pivot:[-.4,.47,1.42],axis:"x",kind:"rotate",min:-.6,max:.6,rest:0,note:"Brass drop. Positive leans the lever toward the viewer (+z). Pays into the brass bin."},lever_delay:{pivot:[.22,.47,1.42],axis:"x",kind:"rotate",min:-.6,max:.6,rest:0,note:"Paper stopwatch. Positive leans the lever toward the viewer (+z). Pays into the paper bin."}},anchors:{label:[.98,4.4,-.31],cargo:[0,.47,2.2],dial:[.98,2.98,-.08],hopper:[1.42,1.82,.12],bin_spread:[1.02,.9,1.08],bin_slippage:[1.42,.9,1.08],bin_delay:[1.82,.9,1.08],grip_spread:[-1.02,2.05,1.42],grip_slippage:[-.4,2.05,1.42],grip_delay:[.22,2.07,1.42],lamp:[2.02,1.875,.42]},tris:10148,bytes:349348};var L0={id:"replay",units:"rotate in radians, scale is a factor",parts:{arm:{pivot:[-.45,.96,-.1],axis:"y",kind:"rotate",min:-6.2832,max:6.2832,rest:0,note:"Radians. Rest points at candle_00 (front). rotation.y = -i*PI/12 stands the arch over candle i. The candles pass between its legs, so any angle is safe."},crank:{pivot:[.35,.58,2.24],axis:"z",kind:"rotate",min:-6.2832,max:6.2832,rest:0,note:"Faces the viewer, handle at the upper right at rest. One crank turn moves the arm 1/6 turn (8:48 teeth)."},reel:{pivot:[1.79,2.4,.01],axis:"z",kind:"rotate",min:-6.2832,max:6.2832,rest:0,note:"Supply reel. Any speed."},reel_takeup:{pivot:[2.06,1.62,.01],axis:"z",kind:"rotate",min:-6.2832,max:6.2832,rest:0,note:"Take-up reel, 0.59 of the supply radius: turn it 1.7x as fast, same direction."},ring_gear:{pivot:[-.45,.8,-.1],axis:"y",kind:"rotate",min:-6.2832,max:6.2832,rest:0,note:"Toothed rim. Turn with the arm, same angle."},gear_a:{pivot:[-.45,.88,-.1],axis:"y",kind:"rotate",min:-6.2832,max:6.2832,rest:0,note:"Great wheel on the mast, 28 teeth, with a 12-tooth ratchet above it. Turn with the arm, same angle."},gear_b:{pivot:[.35,.8,1.79],axis:"y",kind:"rotate",min:-6.2832,max:6.2832,rest:0,note:"Pinion by the crank, 8 teeth. rotation.y = -6 x ring_gear."},gear_c:{pivot:[.1718,.88,.3353],axis:"y",kind:"rotate",min:-6.2832,max:6.2832,rest:0,note:"6-tooth pinion with fly-ball governor. rotation.y = -4.667 x gear_a."},candle_00:{pivot:[-.45,.8,1.25],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 0 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_01:{pivot:[-.7994,.8,1.204],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 15 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_02:{pivot:[-1.125,.8,1.0691],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 30 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_03:{pivot:[-1.4046,.8,.8546],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 45 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_04:{pivot:[-1.6191,.8,.575],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 60 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_05:{pivot:[-1.754,.8,.2494],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 75 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_06:{pivot:[-1.8,.8,-.1],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 90 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_07:{pivot:[-1.754,.8,-.4494],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 105 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_08:{pivot:[-1.6191,.8,-.775],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 120 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_09:{pivot:[-1.4046,.8,-1.0546],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 135 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_10:{pivot:[-1.125,.8,-1.2691],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 150 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_11:{pivot:[-.7994,.8,-1.404],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 165 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_12:{pivot:[-.45,.8,-1.45],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 180 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_13:{pivot:[-.1006,.8,-1.404],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 195 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_14:{pivot:[.225,.8,-1.2691],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 210 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_15:{pivot:[.5046,.8,-1.0546],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 225 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_16:{pivot:[.7191,.8,-.775],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 240 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_17:{pivot:[.854,.8,-.4494],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 255 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_18:{pivot:[.9,.8,-.1],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 270 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_19:{pivot:[.854,.8,.2494],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 285 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_20:{pivot:[.7191,.8,.575],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 300 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_21:{pivot:[.5046,.8,.8546],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 315 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_22:{pivot:[.225,.8,1.0691],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 330 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_23:{pivot:[-.1006,.8,1.204],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 345 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."}},anchors:{label:[0,3.6,0],cargo:[-.45,1.6,1.25],lens:[1.33,1.9,-.17],handle:[.605,.835,2.42]},tris:13179,bytes:347944};var N0={id:"audit",units:"slide in model units, rotate in radians",parts:{trolley:{pivot:[-.83,3.05,.1],axis:"x",kind:"slide",min:-.7,max:2.57,rest:0,note:"offset in units. -0.70 col 0, 0 col 1, 0.70 col 2, 1.40 col 3, 2.57 over the reject bin. cable, claw_hub and the jaws ride along. Hoist up and close the jaws before crossing the right portal."},cable:{pivot:[-.83,3.2,.1],axis:"y",kind:"scale",min:.6,max:1.4,rest:1,parent:"trolley",restLength:.85,note:"scale.y about the drum axis. Drop claw_hub by (scale-1)*0.85 so the ropes stay on the sheave. 1.4 puts the claw tips at tile height."},claw_hub:{pivot:[-.83,2.35,.1],axis:"y",kind:"slide",min:-.34,max:.34,rest:0,parent:"trolley",note:"pivot is the sheave axle where the cable ends. y offset = -(cable.scale-1)*0.85"},jaw_a:{pivot:[-.83,1.882,.34],axis:"x",kind:"rotate",min:-.49,max:.14,rest:0,yaw:0,axisVec:[1,0,-0],parent:"claw_hub",note:"radians. Rotate about axisVec (the x axis after a yaw about y). Negative opens, positive closes."},jaw_b:{pivot:[-.6222,1.882,-.02],axis:"x",kind:"rotate",min:-.49,max:.14,rest:0,yaw:2.0944,axisVec:[-.5,0,-.86603],parent:"claw_hub",note:"radians. Rotate about axisVec (the x axis after a yaw about y). Negative opens, positive closes."},jaw_c:{pivot:[-1.0378,1.882,-.02],axis:"x",kind:"rotate",min:-.49,max:.14,rest:0,yaw:-2.0944,axisVec:[-.5,0,.86603],parent:"claw_hub",note:"radians. Rotate about axisVec (the x axis after a yaw about y). Negative opens, positive closes."},call_00:{pivot:[-1.53,.36,-.5],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 0, row 0 (row 0 at the back). Pivot is the centre of the underside.",arrow:"up"},call_01:{pivot:[-.83,.36,-.5],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 1, row 0 (row 0 at the back). Pivot is the centre of the underside.",arrow:"down"},call_02:{pivot:[-.13,.36,-.5],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 2, row 0 (row 0 at the back). Pivot is the centre of the underside.",arrow:"up"},call_03:{pivot:[.57,.36,-.5],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 3, row 0 (row 0 at the back). Pivot is the centre of the underside.",arrow:"up"},call_04:{pivot:[-1.53,.36,.08],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 0, row 1 (row 0 at the back). Pivot is the centre of the underside.",arrow:"down"},call_05:{pivot:[-.83,.36,.08],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 1, row 1 (row 0 at the back). Pivot is the centre of the underside.",arrow:"up"},call_06:{pivot:[-.13,.36,.08],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 2, row 1 (row 0 at the back). Pivot is the centre of the underside.",arrow:"down"},call_07:{pivot:[.57,.36,.08],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 3, row 1 (row 0 at the back). Pivot is the centre of the underside.",arrow:"up"},call_08:{pivot:[-1.53,.36,.66],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 0, row 2 (row 0 at the back). Pivot is the centre of the underside.",arrow:"up"},call_09:{pivot:[-.83,.36,.66],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 1, row 2 (row 0 at the back). Pivot is the centre of the underside.",arrow:"up"},call_10:{pivot:[-.13,.36,.66],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 2, row 2 (row 0 at the back). Pivot is the centre of the underside.",arrow:"down"},call_11:{pivot:[.57,.36,.66],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 3, row 2 (row 0 at the back). Pivot is the centre of the underside.",arrow:"down"}},anchors:{label:[1.13,4.45,.1],cargo:[-.83,.52,.1],bin:[1.74,1.05,.1],cabin:[1.81,1.73,-.56],hook:[-.83,.85,.1]},tris:13070,bytes:333840};var D0={id:"tram",parts:{wheel_0:{pivot:[.5,.15,.3],axis:"z",kind:"rotate",min:-6.283,max:6.283,rest:0,note:"front, viewer side. Tread radius 0.15: angle = -distance / 0.15 when the tram moves +X"},wheel_1:{pivot:[.5,.15,-.3],axis:"z",kind:"rotate",min:-6.283,max:6.283,rest:0,note:"front, far side. Same rule as wheel_0"},wheel_2:{pivot:[-.55,.15,.3],axis:"z",kind:"rotate",min:-6.283,max:6.283,rest:0,note:"rear, viewer side. Same rule as wheel_0"},wheel_3:{pivot:[-.55,.15,-.3],axis:"z",kind:"rotate",min:-6.283,max:6.283,rest:0,note:"rear, far side. Same rule as wheel_0"},cargo:{pivot:[-.56,.38,0],axis:"y",kind:"slide",min:0,max:2.5,rest:0,note:"plank crate, pivot is its base centre on the deck. Lift straight up; nothing is above it"},bell:{pivot:[.8,1.275,0],axis:"z",kind:"rotate",min:-.5,max:.5,rest:0,note:"roof bell, swings under its yoke"},pantograph:{pivot:[.33,1.3,0],axis:"y",kind:"scale",min:.35,max:1,rest:1,note:"folding diamond collector, scale y to fold"}},anchors:{label:[.1,1.85,0],cargo:[-.56,.38,0],cargo_top:[-.56,.93,0],headlamp:[.95,.56,0],lantern:[-.925,.575,.33],cabin_lamp:[.25,1.04,0]},format:"normals are int8 (KHR_mesh_quantization, built into three GLTFLoader)",bounds:{min:[-1,-.015,-.4],max:[1,1.576,.4]},tris:15866,bytes:346024};var _d={look:C0,test:I0,cost:P0,replay:L0,audit:N0,tram:D0},yS=new Dh,U0=i=>yS.loadAsync(new URL(`../models/${i}.glb`,import.meta.url).href).catch(e=>(console.warn(`model ${i} did not load`,e.message),{scene:new wt}));async function yd(i){let{scene:e}=await U0(i),t=new wt,n={};t.name=i;let s=[];e.updateMatrixWorld(!0),e.traverse(r=>r.isMesh&&s.push(r));for(let r of s){let o=r.name;for(let c=r.parent;!_d[i].parts[o]&&c&&c!==e;c=c.parent)o=c.name||o;r.geometry.applyMatrix4(r.matrixWorld);let l=new ot(r.geometry,r.material);l.castShadow=l.receiveShadow=!0;let a=_d[i].parts[o];if(!a){t.add(l);continue}n[o]||(n[o]=new wt,n[o].name=o,n[o].position.fromArray(a.pivot),n[o].userData={...a,home:new D().fromArray(a.pivot)},t.add(n[o])),l.position.fromArray(a.pivot).negate(),n[o].add(l)}return{id:i,root:t,parts:n,anchors:_d[i].anchors}}async function F0(){let{scene:i}=await U0("props"),e={};return i.updateMatrixWorld(!0),i.traverse(t=>{if(!t.isMesh)return;let n=t.name;for(let o=t.parent;o&&o!==i&&!/_/.test(n);o=o.parent)n=o.name||n;t.geometry.applyMatrix4(t.matrixWorld);let{color:s,emissive:r}=t.material;e[n]={geometry:t.geometry,material:new Zt({color:s,emissive:r,vertexColors:t.material.vertexColors})}}),e}var hl=(i,e)=>Object.keys(i).filter(t=>t===e||t.startsWith(e+"_")).map(t=>i[t]);var O0=(i,e,t)=>{let n=i.attributes.position,s=new D;for(let r=0;r<n.count;r++){s.fromBufferAttribute(n,r);let o=Math.sin(s.x*5.1+t)*Math.sin(s.y*4.7+t*2)*Math.sin(s.z*5.3+t*3);s.multiplyScalar(1+o*e),n.setXYZ(r,s.x,s.y,s.z)}return i},Oh=(i,e)=>new $t(e*.6,e,i,5).translate(0,i/2,0);function B0(){let i=t=>Kt(t.map((n,s)=>{let r=new Ms(1,1);return O0(r,.12,s+n[0]*9),r.scale(n[3],n[3]*.88,n[3]).translate(n[0],n[1],n[2])})),e=t=>Kt(t.map(([n,s,r],o)=>O0(new xr(s,r,10,1),.1,o*3+1).translate(0,n,0)));return{tree_round_a:{leaf:i([[0,1,0,.36],[.27,.8,.1,.27],[-.25,.82,-.08,.28],[.02,.76,.28,.25],[.04,.8,-.27,.24]]),trunk:Oh(.7,.07)},tree_round_b:{leaf:i([[.05,1.12,0,.29],[-.2,.86,.12,.3],[.24,.8,-.08,.27],[0,.72,-.22,.24]]),trunk:Oh(.66,.065)},tree_pine_a:{leaf:e([[.5,.4,.56],[.82,.31,.5],[1.12,.22,.46],[1.4,.13,.36]]),trunk:Oh(.36,.06)},tree_pine_b:{leaf:e([[.46,.36,.6],[.86,.26,.58],[1.24,.15,.5]]),trunk:Oh(.34,.06)}}}var Ur={uNoise:Lh,uTime:{value:0},uCloud:{value:1},uPoke:{value:Array.from({length:4},()=>new mt(0,0,-99,0))}},ul=`uniform vec4 uPoke[4]; vec2 poked(vec2 p){ vec2 s=vec2(0.); for(int i=0;i<4;i++){ vec2 d=p-uPoke[i].xy; float r=length(d), a=uTime-uPoke[i].z-r*.13; if(a>0.&&a<3.) s+=(d/(r+.6)+vec2(.35,.1))*sin(a*13.)*exp(-a*2.1-r*.42)*uPoke[i].w; } return s; }
`,k0="{vec2 q=vW2.xz*.052+uTime*vec2(.016,.006); vCl=smoothstep(.56,.68,vn(q)*.62+vn(q*2.3+3.7)*.38)*uCloud;}",vS="diffuseColor.rgb*=mix(vec3(1.),vec3(.7,.78,.92),vCl);";function Is(i,{vertex:e="",fragment:t="",head:n="",pixel:s=!1}={}){if(i.userData.under)return i;i.userData.under=!0;let r=i.onBeforeCompile;return i.onBeforeCompile=(o,l)=>{r?.call(i,o,l),Object.assign(o.uniforms,Ur,i.userData.uniforms),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW2; varying vec3 vN2; varying float vY; uniform float uTime,uCloud;
`+(s?"":`varying float vCl;
`+ll)+n).replace("#include <begin_vertex>",`#include <begin_vertex>
vY=position.y;
`+e).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 q=vec4(transformed,1.); vec3 n=objectNormal;
#ifdef USE_INSTANCING
q=instanceMatrix*q; n=mat3(instanceMatrix)*n;
#endif
vW2=(modelMatrix*q).xyz; vN2=mat3(modelMatrix)*n;}`+(s?"":k0)),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW2; varying vec3 vN2; varying float vY; uniform float uTime,uCloud;
`+(s?"":`varying float vCl;
`)+(n===ul?"":n)+(s?ll:"")).replace("#include <color_fragment>",`#include <color_fragment>
`+t+(s?"float vCl;"+k0:"")+vS)},i.customProgramCacheKey=()=>"under"+s+e.length+","+t.length+(i.userData.lamp?"L":""),i}var oi=ri*2+1,Cs=Hi*2+1,Dr=Xn/2;function MS(i,e){let t=ri+1,n=new Int8Array(oi*Cs),s=new Float32Array(oi*Cs);for(let c=0;c<Cs;c++)for(let h=0;h<oi;h++){let u=Math.min(ri-1,h>>1),f=Math.min(Hi-1,c>>1),d=h/2-u,m=c/2-f,x=(i[f*t+u]*(1-d)+i[f*t+u+1]*d)*(1-m)+(i[(f+1)*t+u]*(1-d)+i[(f+1)*t+u+1]*d)*m;n[c*oi+h]=x<0?-1:Math.floor(x/Un)}let r=[];for(let c=0;c<12;c++)for(let h of[1.5,3,5,8])r.push([Math.round(Math.cos(c*Math.PI/6)*h),Math.round(Math.sin(c*Math.PI/6)*h),1.5/h]);let o=r.reduce((c,h)=>c+h[2],0);for(let c=8;c<Cs-8;c++)for(let h=8;h<oi-8;h++){let u=n[c*oi+h];if(u<0)continue;let f=0;for(let[d,m,x]of r){let p=n[(c+m)*oi+h+d]-u;p>0&&(f+=x*Math.min(1.6,.6+p*.4))}s[c*oi+h]=Math.min(.9,f/o*1.35)}for(let[c,h,u,f,d]of e){let m=u+f,x=Math.max(0,Math.floor((c-m+qt.x)/Dr)),p=Math.min(oi-1,Math.ceil((c+m+qt.x)/Dr)),g=Math.max(0,Math.floor((h-m+qt.z)/Dr)),v=Math.min(Cs-1,Math.ceil((h+m+qt.z)/Dr));for(let w=g;w<=v;w++)for(let y=x;y<=p;y++){let E=Math.hypot(y*Dr-qt.x-c,w*Dr-qt.z-h),b=d*(1-Pr(u*.7,m,E)),_=w*oi+y;b>s[_]&&(s[_]=b)}}let l=new Uint8Array(oi*Cs);for(let c=0;c<s.length;c++)l[c]=Math.round(s[c]*255);let a=new _i(l,oi,Cs,Zs);return a.unpackAlignment=1,a.magFilter=a.minFilter=Vt,a.needsUpdate=!0,a}function z0(i,e,t,n){let s=[...n];for(let o of gt)s.push([o.x,o.z,3,.75,.62]);for(let[o,l]of Object.entries(t))for(let[a,,c,h]of l)s.push(o.startsWith("house")?[a,c,.62*h,.4,.6]:o.startsWith("tree")?[a,c,.2*h,.42*h,.5]:[a,c,.16*h,.24*h,.5]);for(let o=0;o<rs.length;o+=2)s.push([rs[o].x,rs[o].z,.5,.3,.42]);let r=i.material.userData.uniforms={uShade:{value:MS(e,s)}};return Is(i.material,{pixel:!0,head:`varying float vL; uniform sampler2D uShade;
`,vertex:"vL=aLayer;",fragment:`
vec2 g2=vW2.xz; float px=length(fwidth(g2))+1e-4;
if(vN2.y>.9){
 // two flat tints wander over every layer, and grass is drawn on the green ones
 float m=vn(g2*.62)*.6+vn(g2*1.7+9.)*.4, e=px*.5+.006;
 diffuseColor.rgb*=1.+.075*smoothstep(.56-e,.56+e,m)-.075*(1.-smoothstep(.41-e,.41+e,m));
 float green=step(.5,vL)*step(vL,3.5), see=1.-smoothstep(.03,.1,px);
 if(green*see>0.){
  vec2 c=floor(g2*2.6),f=fract(g2*2.6)-.5; float h=hs(c+3.1);
  if(h>.52&&vn(c*.21+4.)>.42){ vec2 q=f-(vec2(hs(c),hs(c+7.))-.5)*.5; float ink=0.;
   for(int i=0;i<3;i++){float b=(float(i)-1.); vec2 o=q-vec2(b*.07,0.); o.x-=b*.35*(-o.y); float len=.13-.03*abs(b); ink=max(ink,(1.-smoothstep(.014,.014+px*3.,abs(o.x)))*step(-len,o.y)*step(o.y,.03));}
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.66,.8,.66),ink*see);}
 }
 float sh=texture2D(uShade,(g2+vec2(${qt.x.toFixed(1)},${qt.z.toFixed(1)}))/${Dr.toFixed(4)}/vec2(${oi}.,${Cs}.)+.5/vec2(${oi}.,${Cs}.)).r;
 diffuseColor.rgb*=mix(vec3(1.),vec3(.4,.45,.62),sh);
}else{
 // a wall is dark at its foot and catches light at its lip
 float y=clamp((vW2.y-vL*${Un.toFixed(2)})/${Un.toFixed(2)},0.,1.);
 diffuseColor.rgb*=mix(vec3(.6,.6,.72),vec3(1.08,1.05,1.),smoothstep(0.,.85,y));
 float ln=abs(fract(y*3.+vn(g2*.8)*.35)-.5); diffuseColor.rgb*=1.-.1*(1.-smoothstep(.05,.05+fwidth(y)*4.,ln));
}
`}),r}function H0(){let i=new wt,e=[];for(let m=0;m<5;m++){let x=m*1.257,p=new xr(.022,.2+m%3*.05,3,1,!0).translate(0,.1,0).rotateZ(.3*Math.cos(x)).rotateX(.3*Math.sin(x)).translate(Math.cos(x)*.05,0,Math.sin(x)*.05);e.push(p)}let t=Kt(e),n=t.attributes.normal;for(let m=0;m<n.count;m++)n.setXYZ(m,n.getX(m)*.35,1,n.getZ(m)*.35);let s=Kt([new $t(.008,.008,.17,3).translate(0,.085,0).toNonIndexed(),new Ms(.048,0).scale(1,.7,1).translate(0,.19,0)]),r=77,o=()=>(r=r*1664525+1013904223>>>0)/4294967296,l=[],a=[];for(let m=0;m<26e3&&l.length<2400;m++){let x=(o()*2-1)*28,p=(o()*2-1)*13,g=Math.min(...gt.map(y=>Math.hypot(y.x-x,y.z-p)));if(g<3.15||g>9.5||o()>1.15-g/11||zi(x*.8+3,p*.8)<.42)continue;let v=si(x,p),w=Math.round(v/Un);w<2||w>4||rl(x,p)[0]<.72||[[.13,0],[-.13,0],[0,.13],[0,-.13]].some(([y,E])=>si(x+y,p+E)!==v)||(zi(x*1.1+20,p*1.1)>.7&&o()>.45?a:l).push([x,v,p,.7+o()*.75,o()*6.28,w])}let c=new rt,h=new zt,u=new D(0,1,0),f=new Ve,d=`{float w=uTime*1.7+instanceMatrix[3].x*.9+instanceMatrix[3].z*.7; transformed.x+=(sin(w)+.4*sin(w*2.3))*.16*position.y; transformed.xz+=poked(instanceMatrix[3].xz)*1.3*position.y;}
`;for(let[m,x,p]of[[l,t,g=>f.set(["#6fae4c","#4f9a4c","#94a844"][g-2])],[a,s,()=>f.set(["#fff6dc","#ffd24f","#f48fc0","#fffdf5"][Math.floor(o()*4)])]]){if(!m.length)continue;let g=new an(x,Is(new Zt({color:"#ffffff"}),{head:ul,vertex:d,fragment:"diffuseColor.rgb*=mix(.62,1.12,smoothstep(0.,.2,vY));"}),m.length);m.forEach(([v,w,y,E,b,_],M)=>{g.setMatrixAt(M,c.compose(new D(v,w,y),h.setFromAxisAngle(u,b),new D(E,E,E))),g.setColorAt(M,p(_).offsetHSL(0,0,(o()-.5)*.08))}),g.receiveShadow=!0,i.add(g)}return i}function SS(i){return()=>(i=i*1664525+1013904223>>>0)/4294967296}function G0(i){let e=new wt,t=SS(21),n={},s=(M,P,I,U,B,N)=>(n[M]||=[]).push([P,I,U,B,N]),r=[],o=(M,P,I)=>{for(let[U,B,N]of r)if((U-M)**2+(B-P)**2<Math.max(I,N)**2)return!1;return!0},l=(M,P,I)=>{let U=si(M,P);for(let B=0;B<6;B++)if(Math.abs(si(M+Math.cos(B*1.047)*I,P+Math.sin(B*1.047)*I)-U)>.01)return 0;return U};for(let[M,P,I,U,B,N,V,ne,ie]of[["house_a",9,1.5,.75,1.9,1,3,.85,1.05],["house_b",9,1.5,.75,1.9,1,3,.85,1.05],["house_c",7,1.6,.75,1.9,1,4,.85,1.05],["tree_round_a",120,.62,.3,1.1,1,4,.7,1.25],["tree_round_b",110,.62,.3,1.1,1,4,.7,1.2],["tree_pine_a",110,.5,.26,1.1,3,8,.7,1.25],["tree_pine_b",100,.5,.26,1.1,3,8,.7,1.2],["rock_a",40,.6,.22,1.1,0,9,.5,1.2],["rock_b",34,.6,.22,1.1,0,9,.5,1.1]]){let H=0;for(let Q=0;Q<P*60&&H<P;Q++){let F=(t()*2-1)*qt.x,K=(t()*2-1)*qt.z*.72;if(ol(F,K)<.05||Math.hypot(F-27.4,K+4.6)<1.9)continue;let pe=M.startsWith("tree"),$=M.startsWith("house");if(pe&&zi(F*.33+40,K*.33+17)<.47||!o(F,K,I)||rl(F,K)[0]<B||gt.some(re=>Math.hypot(re.x-F,re.z-K)<(pe?3.5:4.3))||!M.startsWith("rock")&&gt.some(re=>K-re.z>2&&K-re.z<9.5&&Math.abs(F-re.x)<4.6)||$&&!gt.some(re=>Math.hypot(re.x-F,re.z-K)<10))continue;let Ie=l(F,K,U),L=Ie/Un-1;!Ie||L<N||L>V||(s(M,F,Ie,K,ne+t()*(ie-ne),$?Math.round(t()*3)*.5-.6:t()*6.28),r.push([F,K,I]),H++)}}let a=new rt,c=new zt,h=new D(0,1,0),u=new Ve,f=B0(),d=Is(new Zt({color:"#7a4a2a"}),{head:ul,vertex:`transformed.xz+=poked(instanceMatrix[3].xz)*.55*position.y;
`}),m=Is(new Zt({color:"#ffffff"}),{head:ul,vertex:`transformed.xz+=poked(instanceMatrix[3].xz)*.55*position.y;{float w=uTime*.9+instanceMatrix[3].x*.6+instanceMatrix[3].z*.4; transformed.x+=(sin(w)+.35*sin(w*2.7))*.022*position.y;}
`,fragment:"diffuseColor.rgb*=mix(vec3(.58,.62,.8),vec3(1.1,1.07,.98),smoothstep(.35,1.25,vY));"}),x=([M,,P])=>gt.some(I=>Math.hypot(I.x-M,I.z-P)<6.4),p=["#3f9b52","#57ad4c","#2f8a55","#86bb47","#4aa35d"],g=["#1e6f57","#27805a","#1a6350","#34885a"],v=(M,P,I)=>{let U=zi(P*5.3+3,I*5.3),B=M.includes("pine")?g:p;return!M.includes("pine")&&zi(P*.5+9,I*.5)>.66?u.set(U>.5?"#ef6fae":"#f08fbe"):u.set(B[Math.floor(U*.999*B.length)]).offsetHSL(0,0,(zi(P*9,I*9)-.5)*.07)},w=[];for(let[M,P]of Object.entries(n)){if(!M.startsWith("tree")){for(let B of hl(i,M))w.push([M,P,B.geometry,B.material]);continue}let I=P.filter(x),U=P.filter(B=>!x(B));I.length&&w.push([M+"_leaf",I,i[M+"_leaf"]?.geometry,m],[M,I,i[M+"_trunk"]?.geometry,d]),w.push([M+"_leaf",U,f[M].leaf,m],[M,U,f[M].trunk,d])}for(let[M,P,I,U]of w){if(!I||!P.length)continue;let B=new an(I,U,P.length);M.startsWith("tree")||(B.userData.k=M),P.forEach(([N,V,ne,ie,H],Q)=>{B.setMatrixAt(Q,a.compose(new D(N,V-.01,ne),c.setFromAxisAngle(h,H),new D(ie,ie,ie))),M.endsWith("_leaf")&&B.setColorAt(Q,v(M,N,ne))}),B.castShadow=B.receiveShadow=!0,e.add(B)}let y=(M,P,I,U,B=1,N=0)=>{let V=new wt;for(let{geometry:ne,material:ie}of hl(i,M)){let H=new ot(ne,ie);H.castShadow=H.receiveShadow=!0,V.add(H)}return V.position.set(P,I,U),V.scale.setScalar(B),V.rotation.y=N,e.add(V),V};e.add(H0());let E=[[-21,12.9,1.1,.5],[6.2,15,1.25,2.3],[28.5,11,1,1.2],[-31,-4,.95,5],[6,2.6,.85,3.9]].map(([M,P,I,U])=>y("sailboat",M,0,P,I,U)),b=y("lighthouse",27.4,si(27.4,-4.6),-4.6,1.25,.4),_=y("pier",-27.2,0,10.6,1.1,.7);return{group:e,spots:n,leafColor:v,boats:E,one:y,lighthouse:b,pier:_,houses:["house_a","house_b","house_c"].flatMap(M=>n[M]||[])}}var bS=i=>String(i).padStart(2,"0"),wi=(i,e)=>i&&(i.rotation[i.userData.axis||"y"]=e),V0=(i,e)=>i&&(i.position.y=i.userData.home.y+e),wS=(i,e)=>i&&(i.position.x=i.userData.home.x+e),vd=(i,e)=>i&&(i.scale.y=e),Tn={look:{tower:(i,e,t)=>vd(i.parts["tower_"+bS(e)],Math.min(1.5,Math.max(.35,t))),telescope:(i,e)=>wi(i.parts.telescope,e)},test(i,e,t){for(let[n,s]of[["strategy",e],["hold",t]])V0(i.parts["lift_"+n],s),wi(i.parts["wheel_"+n],-s/.275),vd(i.parts["rope_"+n],(3.31-s)/3.31);wi(i.parts.drum,-(e+t)/.4)},cost:{lever:(i,e,t)=>wi(i.parts["lever_"+e],t),needle:(i,e)=>wi(i.parts.needle,2.094-4.188*e)},replay(i,e){for(let t of["arm","ring_gear","gear_a"])wi(i.parts[t],e);wi(i.parts.gear_b,-6*e),wi(i.parts.gear_c,-28/6*e),wi(i.parts.crank,6*e),wi(i.parts.reel,-4*e),wi(i.parts.reel_takeup,-6.8*e),wi(i.parts.drum,e)},audit(i,e,t,n){let s=-(t-1)*.85,r=new D;for(let o of["trolley","cable","claw_hub","jaw_a","jaw_b","jaw_c"])wS(i.parts[o],e);vd(i.parts.cable,t);for(let o of["claw_hub","jaw_a","jaw_b","jaw_c"])V0(i.parts[o],s);for(let o of["jaw_a","jaw_b","jaw_c"]){let l=i.parts[o];l&&l.quaternion.setFromAxisAngle(r.fromArray(l.userData.axisVec||[1,0,0]),.14-.63*n)}}},W0={look(i,e){for(let t=0;t<16;t++)Tn.look.tower(i,t,.94+.26*Math.sin(e*.55+t*1.7)*Math.sin(e*.23+t*.9));Tn.look.telescope(i,Math.sin(e*.3)*.6)},test:(i,e)=>Tn.test(i,1.7+Math.sin(e*.42)*.9+Math.sin(e*1.3)*.2,1.6+Math.sin(e*.42-.7)*.75),cost(i,e){let t=["spread","slippage","delay"].map((n,s)=>{let r=.5+.5*Math.sin(e*.5+s*1.3);return Tn.cost.lever(i,n,(r-.5)*.7),r});Tn.cost.needle(i,(t[0]+t[1]+t[2])/3)},replay(i,e){let t=i.idleAt??e;i.idleAt=e,Tn.replay(i,(i.parts.arm?.rotation.y??0)-Math.min(.05,e-t)*.3)},audit:(i,e)=>Tn.audit(i,.35+Math.sin(e*.35)*.95,.95+Math.sin(e*.8)*.25,.5+.5*Math.sin(e*.8+1))};var Md=2.7,Fr=(i,e,t)=>Math.min(1,Math.max(0,(i-e)/t)),q0=i=>1+2.4*(i-1)**3+1.4*(i-1)**2,ES=i=>i<.62?1-(i/.62)**2:.13*Math.sin((i-.62)/.38*Math.PI),X0=`
#ifdef USE_INSTANCING
{float k=instanceMatrix[3].y/.6-1.; float h=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9,78.2)))*43758.5); float q=clamp((uT-.45-k*.11-h*.35)/.38,0.,1.)-1.; transformed*=1.+2.4*q*q*q+1.4*q*q;}
#else
{float a=1.-clamp((uT-aLayer*.11)/.55,0.,1.); transformed.y-=a*a*a*(aLayer*.6+1.3);}
#endif`;function Y0({rail:i,stations:e,tram:t,coins:n,extras:s,shadow:r}){let o={uT:{value:99}},l=new Map;for(let x of i.children)l.set(x,x.isInstancedMesh?x.count:x.geometry.attributes.position.count);for(let x of i.children)x.isInstancedMesh&&x.computeBoundingSphere();let a=i.children.filter(x=>x.isInstancedMesh)[1],c=s.map(x=>x.scale.x),h=Md,u=!1,f=!1,d=x=>1+.09*Math.sin(x*Math.PI);function m(){o.uT.value=u&&!f?h:99;let x=f?1:Fr(h,.55,1.15);for(let[p,g]of l){let v=p===a?Fr(x,ki[0],ki[1]-ki[0]):x;p.isInstancedMesh?p.count=Math.floor(g*v):p.geometry.setDrawRange(0,Math.floor(g*v/18)*18),p.visible=v>0}e.forEach((p,g)=>{let v=f?d(Fr(h,.75+g*.2,.4)):q0(Fr(h,.75+g*.2,.5));p.visible=v>.01,p.scale.setScalar(Math.max(.01,v))}),s.forEach((p,g)=>{let v=f?1:q0(Fr(h,.9+g*.2,.45));p.visible=v>.01,p.scale.setScalar(Math.max(.01,v*c[g]))}),t.visible=n.visible=h>1.75,r.intensity=f?1:Fr(h,1.7,.6)}return{uniforms:o,get on(){return u},get drop(){return u?ES(Fr(h,1.75,.6))*4:0},start(x=!1){u=!0,f=x,h=0,m()},finish(){u&&(u=!1,h=Md,m(),document.documentElement.classList.add("risen"))},tick(x){return u?(h+=x,h>=Md?this.finish():(m(),h>1.6&&document.documentElement.classList.add("risen")),!0):!1}}}var $0=i=>new Ve(i),Gi=(i,e,t)=>{let n=e*(i.length-1),s=Math.min(i.length-2,Math.floor(n));return t.copy(i[s]).lerp(i[s+1],n-s)},Bh={far:["#0a1d33","#5b4a78","#1f8fb6"],deep:["#0a1d33","#5b4a78","#1f8fb6"],mid:["#12365a","#a65f7d","#3fb4c9"],shallow:["#1f5a78","#f0a07e","#8fe0dc"],haze:["#16304f","#c08a92","#93d0da"],line:["#8fc4e6","#ffe3bf","#f4fffb"],sky:["#6f92d8","#ffb9a0","#c4e4ff"],soil:["#1b2748","#8a4f5c","#a9925f"],sun:["#a9c6ff","#ff9a55","#ffdca6"]};for(let i in Bh)Bh[i]=Bh[i].map($0);var kh=12;function Sd(i,e){let t=i.onBeforeCompile;i.onBeforeCompile=(n,s)=>{t?.call(i,n,s),Object.assign(n.uniforms,e),n.vertexShader.includes("vLamp")||(n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLamp; uniform float uT;
#ifndef USE_INSTANCING
attribute float aLayer;
#endif`).replace("#include <begin_vertex>","#include <begin_vertex>"+X0).replace("#include <project_vertex>",`#include <project_vertex>
vec4 lp=vec4(transformed,1.);
#ifdef USE_INSTANCING
lp=instanceMatrix*lp;
#endif
vLamp=(modelMatrix*lp).xyz;`)),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLamp; uniform vec4 uLamps[${kh}]; uniform float uGlow;`).replace("#include <opaque_fragment>",`if(uGlow>0.){float lit=0.; for(int i=0;i<${kh};i++){float q=distance(vLamp,uLamps[i].xyz)/uLamps[i].w; lit+=max(0.,1.-q)*max(0.,1.-q);}
outgoingLight+=(diffuseColor.rgb*vec3(1.5,.74,.3)+vec3(.17,.06,.012))*min(lit,1.1)*uGlow;}
#include <opaque_fragment>`)}}function Z0({scene:i,sun:e,hemi:t,water:n,lamps:s,lampMaterials:r,beam:o}){let l={uLamps:{value:Array.from({length:kh},(x,p)=>s[p]||new mt(0,-99,0,1))},uGlow:{value:0}},a=new Sr("#ffbe6b",0,13,1.6);i.add(a);let c=r.map(x=>x.emissive.clone()),h=1,u=1,f=$0("#fff"),d=document.documentElement;function m(){let x=Bh;Gi(x.far,h,i.background),Gi(x.haze,h,i.fog.color),Gi(x.far,h,n.uFar.value),Gi(x.deep,h,n.uDeep.value),Gi(x.mid,h,n.uMid.value),Gi(x.shallow,h,n.uShallow.value),Gi(x.line,h,n.uLine.value),Gi(x.sky,h,t.color),Gi(x.soil,h,t.groundColor),Gi(x.sun,h,e.color),t.intensity=.78+.47*h;let p=h>.46,g=p?(h-.46)/.54:1-h/.46,v=(p?9+29*g:9+40*g)*(Math.PI/180),w=p?-1.45+.54*g:1.25-.45*g;e.position.set(Math.sin(w)*Math.cos(v),Math.sin(v),Math.cos(w)*Math.cos(v)*.95).multiplyScalar(48),e.intensity=Math.min(1,g*3.2)*(p?4.5:1.05);let y=1-Fo.smoothstep(h,.35,.72);l.uGlow.value=y,r.forEach((E,b)=>E.emissive.copy(c[b]).multiplyScalar(.55+1.5*y)),a.intensity=26*y,a.visible=y>.004,o.material.opacity=.26*y,o.visible=y>.02,Gi(x.far,h,f),d.style.setProperty("--sea","#"+f.getHexString())}return{uniforms:l,local:a,apply:m,get night(){return u===0},get k(){return h},set(x,p){u=x?0:1,p&&(h=u,m()),d.classList.toggle("night",x)},tick(x,p){return o.rotation.y=p*.55,h===u?!1:(h=u>h?Math.min(1,h+x/2.4):Math.max(0,h-x/2.4),m(),!0)}}}var K0=(i,e,t)=>{let n=[];i.forEach((s,r)=>{for(let[o,l]of Object.entries(s.anchors))/^lamp/.test(o)&&n.length<8&&n.push(new mt(gt[r].x+l[0],Bt+l[1]*.4,gt[r].z+l[2],3.4));n.push(new mt(gt[r].x,Bt+.6,gt[r].z+.6,4.6))});for(let s of t)n.push(new mt(s[0],s[1]+.3,s[2],1.9));return n.slice(0,kh)};var Wt=null,On=!1,Qs,Hh,Gh,j0,Ed,Q0,bd=0,J0=0,js=(i=0)=>Wt.currentTime+i;function Js(i,e,t,{type:n="sine",to:s=i,when:r=0}={}){let o=Wt.createOscillator(),l=Wt.createGain(),a=js(r);o.type=n,o.frequency.setValueAtTime(i,a),s!==i&&o.frequency.exponentialRampToValueAtTime(s,a+e),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(t,a+.004),l.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(l).connect(Qs),o.start(a),o.stop(a+e+.02)}function zh(i,e,t,n,s=0){let r=Wt.createBufferSource(),o=Wt.createBiquadFilter(),l=Wt.createGain(),a=js(s);r.buffer=Gh,o.type="bandpass",o.frequency.value=i,o.Q.value=e,l.gain.setValueAtTime(n,a),l.gain.exponentialRampToValueAtTime(1e-4,a+t),r.connect(o).connect(l).connect(Qs),r.start(a,Math.random()),r.stop(a+t+.02)}function wd(i,e,t){let n=Wt.createBufferSource(),s=Wt.createBiquadFilter(),r=Wt.createGain();return n.buffer=Gh,n.loop=!0,s.type=i,s.frequency.value=e,s.Q.value=t,r.gain.value=0,n.connect(s).connect(r).connect(Qs),n.start(),{f:s,g:r}}function TS(){Wt=new(window.AudioContext||window.webkitAudioContext),Gh=Wt.createBuffer(1,Wt.sampleRate*3,Wt.sampleRate);let i=Gh.getChannelData(0);for(let n=0;n<i.length;n++)i[n]=Math.random()*2-1;let e=4e3;for(let n=0;n<e;n++)i[n]=(i[n]*n+i[i.length-e+n]*(e-n))/e;Qs=Wt.createGain(),Qs.gain.value=0,Hh=Wt.createAnalyser();let t=Wt.createDynamicsCompressor();Qs.connect(t).connect(Hh).connect(Wt.destination),j0=wd("lowpass",420,.3),Ed=wd("bandpass",190,.9),Q0=wd("bandpass",2600,2)}var Et={get on(){return On},toggle(i=!On){return i&&!Wt&&TS(),On=i,Wt&&(On&&Wt.resume(),Qs.gain.cancelScheduledValues(js()),Qs.gain.setTargetAtTime(On?.7:0,js(),.12),On||setTimeout(()=>On||Wt.suspend(),700)),On},sleep(i){Wt&&On&&(i?Wt.suspend():Wt.resume())},frame(i,e,t,n,s){if(!On)return;let r=Math.min(1,Math.abs(t)/12);if(j0.g.gain.setTargetAtTime((s?.12:.26)*(1+.45*Math.sin(e*.55)+.2*Math.sin(e*.21)),js(),.3),Ed.g.gain.setTargetAtTime(r*.34,js(),.06),Ed.f.frequency.setTargetAtTime(150+r*190,js(),.08),Q0.g.gain.setTargetAtTime(r*r*.02,js(),.08),bd+=Math.abs(t)*i,bd>1.9){bd%=1.9;let o=Math.min(.16,1.05/Math.max(3,Math.abs(t))*.55);for(let l of[0,o])zh(820,1.6,.05,.2+r*.3,l),Js(105,.09,.16+r*.2,{to:62,when:l})}if(n>.5&&e>J0){J0=e+.7+Math.random()*1.9;let o=4100+Math.random()*500;for(let l=0;l<3;l++)Js(o,.035,.016,{when:l*.055})}},bell(){if(On)for(let i of[0,.34])for(let[e,t,n]of[[1,.2,1.5],[2.76,.09,.8],[5.4,.04,.35]])Js(784*e,n,t,{when:i})},coin(i){if(On){let e=1900+i%7*130;Js(e,.22,.09),Js(e*1.51,.14,.05)}},tick(i=.5){On&&(zh(1500+i*1400,3,.03,.75),Js(210+i*90,.035,.22,{to:120}))},plop(i=1){On&&(Js(300,.16,.16*i,{to:760}),zh(900,1.2,.09,.12*i))},thud(){On&&(Js(120,.22,.4,{to:48}),zh(300,.8,.12,.3))},level(){if(!Wt)return-1;let i=new Float32Array(Hh.fftSize);return Hh.getFloatTimeDomainData(i),Math.sqrt(i.reduce((e,t)=>e+t*t,0)/i.length)}};var Vh=5,er=20;function eg(){let i=new $t(.125,.125,.046,20),e=new an(i,new ln({color:"#ffc53d",metalness:.35,roughness:.32,emissive:"#5a3500",emissiveIntensity:.35}),er);e.castShadow=!0,e.receiveShadow=!0,e.frustumCulled=!1;let t=Array.from({length:er},(u,f)=>({at:"crate",from:"crate",slot:f,old:f,k:1,wait:0})),n={},s=new D,r=new D,o=new rt,l=new zt,a=new Ln,c=new D(1,1,1),h=!1;return{mesh:e,places:n,share(u){let f={crate:[]};for(let x in u)f[x]=[];for(let x of t)(f[x.at]||=[]).push(x);for(let x in f)f[x].sort((p,g)=>p.slot-g.slot);let d=(x,p)=>{x.k>=1&&(x.from=x.at,x.old=x.slot,x.k=0),x.at=p,f[p].push(x)};for(let x in f)if(x!=="crate")for(;f[x].length>(u[x]||0);)d(f[x].pop(),"crate");let m=0;for(let x in u)for(;f[x].length<u[x]&&f.crate.length;){let p=f.crate.pop();d(p,x),p.wait=m++*.045}for(let x in f)f[x].forEach((p,g)=>{p.slot!==g&&p.k>=1&&(p.from=p.at,p.old=p.slot,p.k=.6),p.slot=g})},get moving(){return h},tick(u,f){h=!1,t.forEach((d,m)=>{f&&(d.k=1),d.k<1&&(h=!0,d.wait>0?d.wait-=u:(d.k=Math.min(1,d.k+u/.55),d.k===1&&Et.coin(d.slot)));let x=n[d.at],p=n[d.from];if(x){if(x(d.slot,r),d.k<1&&p){p(d.old,s);let g=d.k*d.k*(3-2*d.k),v=Math.sin(Math.PI*g)*(.5+s.distanceTo(r)*.3);r.lerpVectors(s,r,g),r.y+=v,l.setFromEuler(a.set(g*Math.PI*4,0,g*Math.PI*2))}else l.identity();e.setMatrixAt(m,o.compose(r,l,c))}}),e.instanceMatrix.needsUpdate=!0}}}var AS="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",tg=`
uniform sampler2D tDepth; uniform vec2 uClip; uniform vec3 uFocus;
float soft(vec2 p){ float d=texture2D(tDepth,p).r*2.-1., z=2.*uClip.x*uClip.y/(uClip.y+uClip.x-d*(uClip.y-uClip.x)); return smoothstep(uFocus.y,uFocus.z,abs(z-uFocus.x)/uFocus.x); }`;function ng(i,e){let t=new Ni(1,1),n=new Pn(1,1,{samples:4,depthTexture:t,colorSpace:Xt,generateMipmaps:!1}),s=()=>new Pn(1,1,{depthBuffer:!1,type:bn}),r=s(),o=s(),l={tFull:{value:n.texture},tDepth:{value:t},tBlur:{value:o.texture},uClip:{value:new Ae(e.near,e.far)},uFocus:{value:new D(60,.1,.4)},uPx:{value:new Ae}},a=(y,E)=>new vi({vertexShader:AS,fragmentShader:y,uniforms:E,depthTest:!1,depthWrite:!1}),c=a(`varying vec2 vUv; uniform sampler2D tFull; ${tg} void main(){ float k=soft(vUv); gl_FragColor=vec4(texture2D(tFull,vUv).rgb*k,k); }`,l),h=(y,E)=>a(`varying vec2 vUv; uniform sampler2D tFrom; uniform vec2 uPx;
void main(){ vec2 s=uPx*vec2(${E}); vec4 c=texture2D(tFrom,vUv)*.2042;
c+=(texture2D(tFrom,vUv+s*1.38)+texture2D(tFrom,vUv-s*1.38))*.3040; c+=(texture2D(tFrom,vUv+s*3.23)+texture2D(tFrom,vUv-s*3.23))*.0709; c+=(texture2D(tFrom,vUv+s*5.1)+texture2D(tFrom,vUv-s*5.1))*.0230; gl_FragColor=c; }`,{tFrom:{value:y.texture},uPx:l.uPx}),u=h(r,"1.,0."),f=h(o,"0.,1."),d=a(`varying vec2 vUv; uniform sampler2D tFull,tBlur; ${tg}
void main(){ vec4 c=texture2D(tFull,vUv), q=texture2D(tBlur,vUv); float k=soft(vUv); c.rgb=mix(c.rgb,q.rgb/max(q.a,1e-3),smoothstep(.0,.55,k)*step(1e-3,q.a)); gl_FragColor=vec4(c.rgb,1.);
#include <colorspace_fragment>
}`,l),m=new ot(new Di(2,2),d),x=new mr,p=new Mr,g=new Ae,v=new Ae;m.frustumCulled=!1,i.info.autoReset=!1,x.add(m);let w=(y,E)=>{m.material=y,i.setRenderTarget(E),i.render(x,p)};return{focus:l.uFocus.value,on:!0,warm(y){let E=i.getRenderTarget();i.setRenderTarget(n),i.compileAsync(y,e).catch(()=>{}),i.setRenderTarget(E)},render(y){if(i.info.reset(),i.getDrawingBufferSize(v),!v.equals(g)){g.copy(v),n.setSize(v.x,v.y);let E=Math.max(1,v.x>>1),b=Math.max(1,v.y>>1);r.setSize(E,b),o.setSize(E,b);let _=b/450*1.15;l.uPx.value.set(_/E,_/b)}if(l.uClip.value.set(e.near,e.far),i.setRenderTarget(n),i.render(y,e),this.on){let E=i.shadowMap.needsUpdate;i.shadowMap.needsUpdate=!1,w(c,r),w(u,o),w(f,r),l.tBlur.value=r.texture,i.shadowMap.needsUpdate=E}w(d,null)}}}function ig({still:i,station:e,changed:t}){let n=document.querySelector(".booth"),s=x=>n.querySelector(x),r=s(".hall"),o=!1,l=0,a=null,c=null,h=0,u=[location.origin,"https://naimkatiman.github.io"],f=x=>u.includes(new URL(x,location.href).origin);function d(x){if(o)return;o=!0,l=scrollY,history.scrollRestoration="manual",a=x.closest(".stop"),clearTimeout(h);let p=a.querySelector("h2").textContent,[g,v]=e();n.setAttribute("aria-label",p),s("[data-name]").textContent=p,s(".pin").textContent=a.querySelector(".pin").textContent,s("[data-tab]").href=x.href,n.style.setProperty("--x",g+"px"),n.style.setProperty("--y",v+"px"),n.classList.add("wait"),c?.remove(),c=Object.assign(document.createElement("iframe"),{title:p,src:x.href}),c.addEventListener("load",()=>n.classList.remove("wait")),r.append(c),n.showModal(),n.getBoundingClientRect(),n.classList.add("on"),history.pushState({booth:1},"",location.href),t(!0)}function m(x=!0){if(!o)return;o=!1,n.classList.remove("on"),t(!1);let p=()=>{o||(scrollTo(0,l),a.querySelector(".try")?.focus({preventScroll:!0}))},g=()=>{c?.remove(),c=null,n.close(),p(),x&&history.state?.booth&&(addEventListener("popstate",()=>setTimeout(p,30),{once:!0}),history.back())};clearTimeout(h),i.matches?g():h=setTimeout(g,320)}return document.querySelectorAll(".try").forEach(x=>x.addEventListener("click",p=>{!f(x.href)||p.ctrlKey||p.metaKey||p.shiftKey||p.button||(p.preventDefault(),d(x))})),addEventListener("popstate",()=>{m(!1),setTimeout(()=>{!o&&a&&scrollTo(0,l)},30)}),n.addEventListener("cancel",x=>{x.preventDefault(),m()}),n.addEventListener("click",x=>{x.target===n&&m()}),s("[data-leave]").addEventListener("click",()=>m()),s("[data-how]").addEventListener("click",()=>{let x=a;m(),x.classList.contains("got")||x.querySelector("[data-get]").click()}),{get open(){return o}}}var nr=[{id:"look",name:"Currency conversion",text:"Buy in another currency and the exchange rate hides a cut."},{id:"test",name:"Commission",text:"Charged when you buy, then again when you sell."},{id:"cost",name:"Withdrawal fee",text:"Some brokers charge you to take out your own money."},{id:"replay",name:"Swap",text:"Hold a trade overnight and many brokers charge you, every night."},{id:"audit",name:"Subscription",text:"A paid channel costs the same in a losing month."}],RS=innerWidth/innerHeight<.8,Td=RS?[[1.2,4.1],[.35,4.1],[1.2,4.1],[-1.2,4.1],[1.2,4.1]]:[[-3.2,2],[-3.1,2],[-3.1,2],[-3.1,2],[-3.1,2]],Ad=i=>[gt[i].x+Td[i][0],gt[i].z+Td[i][1]],Go=(i,e)=>{let t=new Ve(e),n=i.index?i.toNonIndexed():i,s=new Float32Array(n.attributes.position.count*3);for(let r=0;r<s.length;r+=3)t.toArray(s,r);return n.setAttribute("color",new Tt(s,3)),n.deleteAttribute("uv"),n},tr=(i,e,t,n,s,r=1,o=1,l=1,a=12)=>Go(new yi(i,a,Math.ceil(a*.7)).scale(r,o,l).translate(e,t,n),s),fl=(i,e,t,n,s,r=14)=>Go(new $t(i,e,t,r).translate(0,n,0),s);function CS(){let i=[fl(.19,.2,.1,.05,"#13242e"),fl(.19,.19,.1,.15,"#fff6dc"),fl(.185,.19,.1,.25,"#13242e"),fl(.17,.185,.1,.35,"#fff6dc"),tr(.2,0,.53,0,"#f0bd8f"),tr(.207,0,.555,0,"#13242e",1,.36,1),tr(.206,0,.62,-.012,"#d6127e",1.02,.72,1.02),tr(.05,0,.79,-.01,"#fff6dc")];for(let e of[-1,1])i.push(tr(.062,e*.078,.555,.172,"#ffffff"),tr(.03,e*.07,.553,.222,"#13242e"),tr(.06,e*.21,.33,.1,"#f0bd8f"));return i.push(Go(new $t(.1,.1,.035,14).rotateX(Math.PI/2).translate(.2,.36,.17),"#f0b429")),Kt(i)}function IS(){let i=[[.27,0],[.33,.18],[.345,.3],[.33,.42],[.28,.6],[.24,.6],[.24,.1],[0,.1]].map(([e,t])=>new Ae(e,t));return Kt([Go(new Da(i,14),"#9a5a30"),Go(new Xs(.336,.022,6,18).rotateX(Math.PI/2).translate(0,.17,0),"#c98a1b"),Go(new Xs(.336,.022,6,18).rotateX(Math.PI/2).translate(0,.43,0),"#c98a1b")])}var PS=()=>Kt([fl(.29,.29,.05,.025,"#b06a38"),tr(.05,0,.07,0,"#c98a1b")]);function sg({scene:i,scenery:e,sound:t,still:n,caught:s}){let r=Is(new Zt({vertexColors:!0,side:nn})),o=[IS(),CS(),PS()],l=new D,a=new D,c=new rt,h=new zt,u=new Ln,f=new D,d=new D(0,1,0),m=new Ve,x=L=>{let re=new ot(L,r);return re.castShadow=re.receiveShadow=!0,re},p=0,g=0,v=nr.map((L,re)=>{let Z=new wt,[te,ee]=Ad(re),_e=x(o[1]),Se=x(o[2]);return Z.add(x(o[0]),_e,Se),Z.position.set(te,si(te,ee),ee),Z.scale.setScalar(1.05),Z.rotation.y=-.25*Math.sign(Td[re][0]),i.add(Z),{g:Z,who:_e,top:Se,out:0,v:0,open:!1,since:99,next:1.5+re*.9}});function w(L,re){let Z=L.out;L.who.position.y=-.42+Z*.78,L.who.visible=Z>.04,!L.open&&(L.top.position.y=.6+Math.max(0,Z-.18)*.62,L.top.rotation.x=-.22*Math.min(1,Z*2),L.who.rotation.y=Math.sin(re*1.9)*.5*Math.min(1,Z*2))}function y(L,re){let Z=v[L];return Z.open?!1:(Z.open=!0,Z.since=0,n.matches||re?(Z.out=1,Z.top.position.set(.5,.03,.18),Z.top.rotation.set(.12,0,0),w(Z,0),Z.since=99,p=.2):(t.thud(),Z.v=5,N(l.copy(Z.g.position).setY(Z.g.position.y+.9),9,()=>"#f0b429",2.6,.075,0)),!0)}let E=60,b=[],_=new Ta(1,5),M=new Zt({side:nn}),P=new an(_,M,E);M.onBeforeCompile=L=>{L.vertexShader=L.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
transformedNormal=normalMatrix*vec3(0.,1.,0.);`),L.fragmentShader=L.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal), nonPerturbedNormal=normal;")};let I=14,U=[],B=new an(new Ms(1,1),new Zt({color:"#fff8ea",emissive:"#5a6a70"}),I);for(let L of[P,B])L.frustumCulled=!1,L.count=0,i.add(L);for(let L=0;L<E;L++)P.setColorAt(L,m.set("#fff"));function N(L,re,Z,te,ee,_e=1,Se=0){if(!n.matches)for(let Ee=0;Ee<re;Ee++){b.length>=E&&b.shift();let Ue=Math.random()*6.28,qe=te*(.35+Math.random()*.65);b.push({x:L.x+Math.cos(Ue)*Se,y:L.y+(Math.random()-.2)*Se,z:L.z+Math.sin(Ue)*Se,vx:Math.cos(Ue)*qe*.5,vy:qe,vz:Math.sin(Ue)*qe*.5,a:Math.random()*6,s:ee*(.75+Math.random()*.5),age:0,drift:_e,floor:si(L.x,L.z),c:new Ve(Z())})}}function V(L,re,Z){for(let te=0;te<4;te++)U.length>=I&&U.shift(),U.push({x:L,y:re,z:Z,wait:te*.22,age:0,a:Math.random()*6})}let ne=new Lt().setAttribute("position",new Tt(new Float32Array([0,0,.06,.15,.05,.05,0,0,-.06,.15,.05,.05,.14,.05,-.05,0,0,-.06,.15,.05,.05,.36,.01,-.07,.14,.05,-.05]),3)),ie=new yi(1,8,6).scale(.035,.032,.13),H=Array.from({length:5},()=>{let L=new wt,re=new Nt({color:"#fffdf5",side:nn}),Z=new ot(ne,re),te=new ot(ne,re);return te.scale.x=-1,L.add(Z,te,new ot(ie,re)),L.visible=!1,i.add(L),{g:L,l:Z,r:te,age:9}});function Q(L,re){for(let Z of H)re>0&&Z.age>4&&(re--,Z.age=-re*.12,Z.p=L.clone(),Z.a=Math.random()*6.28,Z.g.position.copy(L),Z.k=.8+Math.random()*.5)}let F=[];for(let[L,re]of Object.entries(e.spots))re.forEach((Z,te)=>{let ee=L.startsWith("tree"),_e=L.startsWith("house");F.push({k:L,i:te,p:Z,tree:ee,house:_e,y:Z[1]+(ee?.75:_e?.6:.15)*Z[3],r:(ee?.45:_e?.75:.32)*Z[3]})});let K=[],pe={};e.group.children.forEach(L=>L.userData.k&&(pe[L.userData.k]||=[]).push(L));let $=0;function Ie(L,re,Z){n.matches||(Ur.uPoke.value[$++%4].set(L,re,Ur.uTime.value,Z),p=Math.max(p,1.6))}return{dens:v,open:y,burst:N,guest:()=>x(o[1]),get moving(){return p>0},at(L,re=1){return v.findIndex(Z=>L.distanceToPoint(l.copy(Z.g.position).setY(Z.g.position.y+.45))<.52*re)},tap(L,re,Z=1){let te=re?re.distanceTo(L.origin)+.9:1e9,ee=null,_e=te,Se=this.at(L,Z);if(Se>=0)return this.find(Se)?"fee":"barrel";for(let oe of F){l.set(oe.p[0],oe.y,oe.p[2]);let Me=a.copy(l).sub(L.origin).dot(L.direction);Me<_e&&L.distanceSqToPoint(l)<oe.r*oe.r&&(_e=Me,ee=oe)}if(!ee)return re?(Ie(re.x,re.z,.55),t.tick(.2),"grass"):null;let[Ee,,Ue,qe]=ee.p;return l.set(Ee,ee.y,Ue),ee.tree?(Ie(Ee,Ue,1),t.tick(.6),N(l,14,()=>e.leafColor(ee.k,Ee,Ue),1.7,.1,1,.5*qe),Math.random()<.55&&Q(l,1+Math.floor(Math.random()*3)),"tree"):(n.matches||(K.some(oe=>oe.o===ee)||K.push({o:ee,t:0}),t.thud(),ee.house&&V(Ee+.2*qe,ee.p[1]+1.25*qe,Ue)),ee.house?"house":"rock")},find(L,re){return y(L,re)?(s(L,re),!0):(n.matches||(v[L].v=3),!1)},tick(L,re,Z){g+=L,p>0&&(p-=L),v.forEach((te,ee)=>{te.since+=L;let _e=te.open?1:0;if(!te.open){let Se=g-te.next;Se>0&&(_e=Se<1.7?.42:0),Se>2.4&&(te.next=g+(Z===ee?1.6:4)+Math.random()*2)}if(te.v+=((_e-te.out)*90-te.v*9)*L,te.out+=te.v*L,te.open&&te.since<1.3){let Se=Math.min(1,te.since/.7);te.top.position.set(.5*Se,.6+2.6*Se*(1-Se)*1.6-.57*Se,.18*Se),te.top.rotation.set(Se*6.4+.12*Se,0,0),te.who.rotation.y=Math.max(0,1-te.since)*9}else te.open&&(te.who.rotation.y=Math.sin(re*2.2+ee)*.25);Math.abs(te.v)>.05&&(p=Math.max(p,.1)),w(te,re)});for(let te=K.length;te--;){let ee=K[te],[_e,Se,Ee,Ue,qe]=ee.o.p;ee.t+=L;let oe=Math.min(1,ee.t/.55),Me=ee.o.house?.4:.55,Te=Math.sin(oe*Math.PI)*Me*(1-oe*.4),Pe=1+.16*Math.sin(oe*9.4)*(1-oe);c.compose(l.set(_e,Se-.01+Te,Ee),h.setFromAxisAngle(d,qe+(ee.o.house?0:oe*1.2)),f.set(Ue/Math.sqrt(Pe),Ue*Pe,Ue/Math.sqrt(Pe))),oe>=1&&(c.compose(l.set(_e,Se-.01,Ee),h.setFromAxisAngle(d,qe),f.set(Ue,Ue,Ue)),K.splice(te,1));for(let Re of pe[ee.o.k]||[])Re.setMatrixAt(ee.o.i,c),Re.instanceMatrix.needsUpdate=!0;p=Math.max(p,.1)}for(let te=b.length;te--;){let ee=b[te];if(ee.age+=L,ee.age>2.6){b.splice(te,1);continue}ee.vy-=(ee.drift?2.4:9)*L,ee.drift&&ee.vy<-.55&&(ee.vy=-.55);let _e=Math.exp(-(ee.drift?1.2:.4)*L);ee.vx*=_e,ee.vz*=_e,ee.x+=(ee.vx+ee.drift*Math.sin(ee.age*5+ee.a)*.35)*L,ee.z+=ee.vz*L,ee.y+=ee.vy*L,ee.y<ee.floor+.02&&(ee.y=ee.floor+.02,ee.vx=ee.vz=0,ee.vy=0)}P.count=b.length,b.forEach((te,ee)=>{let _e=te.y<=te.floor+.021,Se=te.s*Math.min(1,(2.6-te.age)*2.5);P.setMatrixAt(ee,c.compose(l.set(te.x,te.y,te.z),h.setFromEuler(_e?u.set(-1.57,0,te.a):u.set(te.age*5+te.a,te.age*3,te.a)),f.setScalar(Math.max(.001,Se)))),P.setColorAt(ee,te.c)}),b.length&&(P.instanceMatrix.needsUpdate=!0,P.instanceColor.needsUpdate=!0);for(let te=U.length;te--;){let ee=U[te];if(ee.wait>0){ee.wait-=L;continue}ee.age+=L,ee.age>1.9&&U.splice(te,1)}B.count=U.length,U.forEach((te,ee)=>{let _e=te.age/1.9;B.setMatrixAt(ee,c.compose(l.set(te.x+_e*.5+Math.sin(te.a+_e*5)*.06,te.y+_e*1.25,te.z),h.identity(),f.setScalar(te.wait>0?.001:.26*Math.sin(Math.PI*Math.min(1,_e*1.02))**.7+.001)))}),U.length&&(B.instanceMatrix.needsUpdate=!0);for(let te of H){if(te.age+=L,te.g.visible=te.age>0&&te.age<4,!te.g.visible)continue;let ee=te.age,_e=ee*1.5*te.k;te.a+=L*.5,a.copy(te.g.position),te.g.position.set(te.p.x+Math.cos(te.a)*_e,te.p.y+.5+ee*1.5*te.k,te.p.z+Math.sin(te.a)*_e-ee*2.4),te.g.rotation.y=Math.atan2(te.g.position.x-a.x,te.g.position.z-a.z),te.g.scale.setScalar(Math.min(1,(4-ee)*1.5,ee*5)),te.l.rotation.z=Math.sin(ee*17)*.75,te.r.rotation.z=-te.l.rotation.z}}}}var Ps=(i,e)=>i.querySelector(e)?.textContent.trim()||"",LS={look:i=>[Ps(i,"[data-avg]"),"market average"],test:i=>{let e=Ps(i,".count").match(/(\d+ of \d+)/);return e&&[e[1],"races won by the strategy"]},cost:i=>[Ps(i,"[data-keep]"),"left of $100"],replay:i=>Ps(i,"[data-verdict]")==="Running"?null:[Ps(i,"[data-usd]"),Ps(i,"[data-when]").toLowerCase()],audit:i=>/checked|honestly/.test(Ps(i,"[data-word]"))?[Ps(i,"[data-count]"),Ps(i,"[data-word]").replace(/\.$/,"")]:null},rg="lab-ticket",og="lab-fees",NS=(i,e)=>i?i<e?`Hidden fees found: ${i} of ${e}`:"All five hidden fees found":"Five fees hide on the island. Look in the barrels.";function Wh(i){let e=s=>+s.replace(/[^\d-]/g,""),t=i.cost?100-e(i.cost[0]):0,n=i.replay?100-e(i.replay[0]):0;return{costs:t,late:n,left:100-t-n}}var Or=i=>(i<0?"-$":"$")+Math.abs(i);function ag({ids:i,panels:e,dock:t,plays:n,go:s,opened:r,punched:o,shoot:l,sound:a,still:c}){let h=Q=>document.querySelector(Q),u=document.documentElement,f=h(".ticket"),d=f.querySelector("span"),m=h(".next"),x=f.querySelector("b"),p=h(".slip"),g=[...p.querySelectorAll("li")],v=p.querySelector("[data-take]"),w=p.querySelector("[data-save]"),y=matchMedia("(pointer: coarse) and (max-width: 899px)"),E={},b={},_=new Set,M=p.querySelector(".fees");try{for(let Q of JSON.parse(sessionStorage.getItem(og)||"[]"))i.includes(Q)&&_.add(Q)}catch{}let P=!1,I=0,U=()=>i.every(Q=>E[Q]);try{let Q=JSON.parse(sessionStorage.getItem(rg)||"{}");for(let F of i)Array.isArray(Q[F])&&Q[F].length===2&&Q[F].every(K=>typeof K=="string"&&K.length<40)&&(E[F]=Q[F])}catch{}function B(){return i.map((F,K)=>E[F]&&[e[K].querySelector("h2").textContent,e[K].querySelector("[data-copy]").dataset.copy]).filter(Boolean).map(([F,K])=>`${F}
${K}`).join(`

`)+`

${location.origin}${location.pathname}`}function N(){let Q=i.filter($=>E[$]).length;u.classList.toggle("has-ticket",Q>0),f.classList.toggle("full",U()),d.textContent=U()?"Result":"Ticket",x.textContent=`${Q}/${i.length}`,f.setAttribute("aria-label",`Your ticket, ${Q} of ${i.length} stations used`),i.forEach(($,Ie)=>{t[Ie].classList.toggle("done",!!E[$]),g[Ie].classList.toggle("done",!!E[$]),g[Ie].querySelector("b").textContent=E[$]?E[$][0]:e[Ie].querySelector("h2").textContent,g[Ie].querySelector("span.what").textContent=E[$]?E[$][1]:""}),M.textContent=NS(_.size,i.length),M.classList.toggle("all",_.size===i.length);let F=Wh(E),K=p.querySelector(".real");if(K.querySelector("b").textContent=Or(F.left),K.classList.toggle("lost",F.left<=0),K.querySelector(".how").textContent=E.cost||E.replay?`$100${E.cost?` less ${Or(F.costs)} costs`:""}${E.replay?` less ${Or(F.late)} late`:""}`:"Nothing taken out yet",U()){let[$,Ie]=F.costs<=0&&F.late<=0?[4,"Check a real channel"]:F.costs>=F.late?[2,"Check your own costs"]:[3,"Replay your own calls"];m.href=e[$].querySelector(".try").href,m.textContent=Ie}p.classList.toggle("whole",U());let pe=B();y.matches?(delete v.dataset.copy,v.dataset.send=pe,v.textContent="Send to my computer"):(delete v.dataset.send,v.dataset.copy=pe,v.textContent="Copy commands")}function V(Q,F){let K=!E[Q];E[Q]=F;try{sessionStorage.setItem(rg,JSON.stringify(E))}catch{}N(),K&&(o?.(i.indexOf(Q)),a.tick(.9),!c.matches&&(t[i.indexOf(Q)].querySelector(".pin").animate([{transform:"scale(1.7)"},{transform:"scale(.8)",offset:.55},{transform:"none"}],{duration:420,easing:"ease-out"}),f.animate([{transform:"translateY(-16px) rotate(-5deg)"},{transform:"none"}],{duration:520,easing:"cubic-bezier(.3,1.7,.5,1)"})))}function ne(){s(-1),P=!0,N(),f.setAttribute("aria-expanded","true"),r(!0,U(),()=>{P&&(p.inert=!1,u.classList.add("slipping"),p.querySelector("[data-tear]").focus({preventScroll:!0}))})}function ie(Q){P&&(P=!1,p.inert=!0,u.classList.remove("slipping"),f.setAttribute("aria-expanded","false"),r(!1),Q&&f.focus({preventScroll:!0}))}f.addEventListener("click",()=>P?ie(!0):ne()),p.querySelector("[data-tear]").addEventListener("click",()=>ie(!0)),g.forEach((Q,F)=>Q.querySelector("button").addEventListener("click",()=>{s(F),t[F].focus({preventScroll:!0})})),y.addEventListener("change",N);async function H(){let pe=document.createElement("canvas"),$=pe.getContext("2d");pe.width=1080,pe.height=1350,await Promise.all(["900 64px Overpass","700 30px Overpass"].map(L=>document.fonts.load(L))).catch(()=>{}),l($,1080,700),$.fillStyle="#fffdf5",$.beginPath(),$.moveTo(0,700);for(let L=0;L<1080;L+=40)$.lineTo(L+20,682),$.lineTo(L+40,700);$.lineTo(1080,1350),$.lineTo(0,1350),$.fill(),$.textBaseline="alphabetic",$.fillStyle="#13242e",$.font="900 76px Overpass, sans-serif",$.fillText("The real number",64,798);let Ie=Wh(E);return $.textAlign="right",$.fillStyle=Ie.left>0?"#0f7a72":"#d6127e",$.fillText(Or(Ie.left),1016,798),$.textAlign="left",i.forEach((L,re)=>{let Z=882+re*76,te=E[L];$.fillStyle=te?"#0f7a72":"#d9d6ca",$.beginPath(),$.arc(88,Z-16,25,0,7),$.fill(),$.fillStyle="#fff",$.font="800 28px Overpass, sans-serif",$.textAlign="center",$.fillText(re+1,88,Z-6),$.textAlign="left",$.fillStyle=te?"#13242e":"#8b9296",$.font="900 48px Overpass, sans-serif";let ee=te?te[0]:e[re].querySelector("h2").textContent;if($.fillText(ee,136,Z),te){let _e=136+$.measureText(ee).width+18;$.fillStyle="#44606b",$.font="700 30px Overpass, sans-serif",$.fillText(te[1],_e,Z-2)}}),$.fillStyle="#44606b",$.font="700 27px Overpass, sans-serif",_.size&&($.textAlign="right",$.fillText(`Hidden fees ${_.size}/${i.length}`,1016,1298),$.textAlign="left"),$.fillText("Example numbers.  naimkatiman.github.io/trading",64,1298),new Promise(L=>pe.toBlob(L,"image/png"))}return w.addEventListener("click",async()=>{let Q=new File([await H()],"my-ticket.png",{type:"image/png"});if(y.matches&&navigator.canShare?.({files:[Q]}))try{await navigator.share({files:[Q]});return}catch(pe){if(pe.name==="AbortError")return}let F=document.createElement("a"),K=URL.createObjectURL(Q);F.href=K,F.download=Q.name,F.click(),setTimeout(()=>URL.revokeObjectURL(K),4e3)}),N(),{get open(){return P},fees:_,fee(Q){_.add(i[Q]);try{sessionStorage.setItem(og,JSON.stringify([..._]))}catch{}return N(),_.size},get sum(){return Wh(E)},get left(){return Wh(E).left},close:ie,tick(Q){(I+=Q)<.35||(I=0,i.forEach((F,K)=>{let pe=n[F];if(!pe||!(pe.used??pe.touched))return;let $=LS[F](e[K]),Ie=$&&$.join("|");Ie&&Ie===b[F]&&Ie!==E[F]?.join("|")&&V(F,$),b[F]=Ie}))}}}var qh=class{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100,n="ltr"){let s=[],r=DS(e,t,this.data,n);for(let o=0,l=r.length;o<l;o++)s.push(...r[o].toShapes());return s}};function DS(i,e,t,n){let s=Array.from(i),r=e/t.resolution,o=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*r,l=[],a=0,c=0;(n=="rtl"||n=="tb")&&s.reverse();for(let h=0;h<s.length;h++){let u=s[h];if(u===`
`)a=0,c-=o;else{let f=US(u,r,a,c,t);n=="tb"?(a=0,c+=t.ascender*r):a+=f.offsetX,l.push(f.path)}}return l}function US(i,e,t,n,s){let r=s.glyphs[i]||s.glyphs["?"];if(!r){console.error('THREE.Font: character "'+i+'" does not exists in font family '+s.familyName+".");return}let o=new Ha,l,a,c,h,u,f,d,m;if(r.o){let x=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let p=0,g=x.length;p<g;)switch(x[p++]){case"m":l=x[p++]*e+t,a=x[p++]*e+n,o.moveTo(l,a);break;case"l":l=x[p++]*e+t,a=x[p++]*e+n,o.lineTo(l,a);break;case"q":c=x[p++]*e+t,h=x[p++]*e+n,u=x[p++]*e+t,f=x[p++]*e+n,o.quadraticCurveTo(u,f,c,h);break;case"b":c=x[p++]*e+t,h=x[p++]*e+n,u=x[p++]*e+t,f=x[p++]*e+n,d=x[p++]*e+t,m=x[p++]*e+n,o.bezierCurveTo(u,f,d,m,c,h);break}}return{offsetX:r.ha*e,path:o}}var dl={glyphs:{$:{ha:1228,x_min:100,x_max:1108,o:"m 460 -176 l 460 0 q 238 142 325 42 q 100 386 150 241 l 384 490 q 490 336 425 399 q 632 274 556 274 q 744 310 701 274 q 786 410 786 346 q 756 490 786 458 q 675 548 727 522 q 556 600 623 573 q 415 662 485 629 q 288 742 345 695 q 196 862 231 790 q 162 1038 162 933 q 238 1268 162 1164 q 460 1406 315 1372 l 460 1564 l 764 1564 l 764 1404 q 958 1277 886 1367 q 1064 1070 1030 1187 l 784 978 q 715 1082 760 1038 q 598 1126 670 1126 q 514 1104 544 1126 q 484 1038 484 1082 q 512 974 484 1001 q 588 926 541 948 q 694 882 636 904 q 833 824 761 857 q 968 738 905 790 q 1069 608 1030 687 q 1108 412 1108 529 q 1062 210 1108 297 q 938 67 1016 123 q 764 -10 860 11 l 764 -176"},"0":{ha:1336,x_min:140,x_max:1196,o:"m 668 -24 q 410 40 513 -24 q 249 210 308 104 q 165 444 190 316 q 140 700 140 572 q 156 914 140 809 q 208 1112 172 1020 q 306 1274 245 1204 q 456 1384 367 1344 q 668 1424 546 1424 q 926 1362 823 1424 q 1087 1194 1028 1299 q 1171 962 1146 1090 q 1196 700 1196 833 q 1180 487 1196 592 q 1127 290 1164 382 q 1029 127 1090 198 q 879 16 968 56 q 668 -24 790 -24 m 668 274 q 770 308 728 274 q 836 402 811 343 q 872 538 861 462 q 884 700 884 615 q 873 856 884 780 q 838 993 862 932 q 772 1090 813 1054 q 668 1126 730 1126 q 566 1092 608 1126 q 499 998 525 1057 q 462 862 473 938 q 450 700 450 785 q 461 544 450 620 q 497 407 472 468 q 564 310 522 346 q 668 274 606 274"},"1":{ha:836,x_min:62,x_max:580,o:"m 264 0 l 264 998 l 62 998 l 62 1258 q 180 1271 128 1258 q 268 1315 232 1284 q 322 1400 304 1346 l 580 1400 l 580 0"},"2":{ha:1222,x_min:122,x_max:1094,o:"m 122 0 q 158 288 122 164 q 257 508 193 413 q 408 674 321 602 q 598 802 495 745 q 682 854 642 827 q 747 917 722 882 q 772 998 772 952 q 734 1094 772 1061 q 632 1126 695 1126 q 513 1090 566 1126 q 424 990 460 1055 l 144 1118 q 342 1343 210 1262 q 624 1424 474 1424 q 872 1368 770 1424 q 1028 1217 975 1311 q 1082 1010 1082 1123 q 1045 809 1082 889 q 943 672 1008 729 q 794 566 878 616 q 642 470 700 510 q 548 390 583 429 q 490 302 513 352 l 1094 302 l 1094 0"},"3":{ha:1196,x_min:90,x_max:1074,o:"m 598 -24 q 286 64 420 -24 q 90 308 152 151 l 370 422 q 598 274 457 274 q 720 312 675 274 q 764 418 764 351 q 714 512 764 475 q 588 548 665 548 l 430 548 l 430 850 l 588 850 q 686 888 651 850 q 720 994 720 927 q 682 1088 720 1051 q 584 1126 644 1126 q 490 1100 532 1126 q 414 1020 447 1073 l 132 1130 q 322 1348 204 1271 q 588 1424 441 1424 q 820 1374 720 1424 q 974 1232 919 1323 q 1030 1020 1030 1141 q 988 844 1030 924 q 868 710 946 764 q 1018 580 961 673 q 1074 370 1074 487 q 1013 166 1074 255 q 844 26 952 77 q 598 -24 737 -24"},"4":{ha:1314,x_min:22,x_max:1204,o:"m 736 0 l 736 252 l 22 252 l 22 452 l 738 1400 l 1042 1400 l 1042 546 l 1204 546 l 1204 252 l 1042 252 l 1042 0 m 430 546 l 736 546 l 736 966"},"5":{ha:1208,x_min:112,x_max:1090,o:"m 550 -24 q 366 -4 449 -24 q 220 48 284 17 q 112 114 157 80 l 274 362 q 352 320 309 340 q 444 287 395 300 q 550 274 494 274 q 670 296 618 274 q 750 362 721 318 q 778 474 778 407 q 762 562 778 523 q 712 622 745 600 q 626 644 678 644 q 508 618 554 644 q 420 544 462 592 l 152 688 l 178 1400 l 1002 1400 l 1002 1096 l 470 1096 l 464 918 q 544 936 508 929 q 624 942 581 942 q 882 880 778 942 q 1038 710 985 817 q 1090 470 1090 603 q 1019 204 1090 315 q 826 35 948 94 q 550 -24 704 -24"},"6":{ha:1252,x_min:122,x_max:1162,o:"m 650 -24 q 424 16 522 -24 q 258 130 325 57 q 156 301 191 203 q 122 514 122 399 q 208 924 122 735 q 484 1246 295 1114 q 982 1424 674 1377 l 982 1126 q 794 1080 890 1112 q 620 991 699 1048 q 498 846 541 934 q 581 880 534 867 q 686 894 628 894 q 930 836 823 894 q 1100 674 1038 777 q 1162 434 1162 570 q 1096 195 1162 298 q 914 34 1030 92 q 650 -24 799 -24 m 650 274 q 752 293 707 274 q 824 348 798 312 q 850 434 850 383 q 793 552 850 508 q 650 596 736 596 q 545 575 591 596 q 472 518 499 554 q 446 434 446 481 q 472 348 446 383 q 545 293 499 312 q 650 274 591 274"},"7":{ha:1092,x_min:42,x_max:1020,o:"m 314 0 q 351 416 314 224 q 462 776 388 607 q 646 1098 535 944 l 42 1098 l 42 1400 l 1020 1400 l 1020 1154 q 841 886 916 1039 q 718 570 766 733 q 648 257 671 406 q 626 0 626 108"},"8":{ha:1282,x_min:122,x_max:1162,o:"m 640 -24 q 362 32 478 -24 q 184 190 246 88 q 122 432 122 293 q 182 633 122 548 q 352 766 243 718 q 272 823 314 785 q 202 918 231 861 q 174 1052 174 975 q 228 1248 174 1164 q 387 1378 283 1331 q 640 1424 491 1424 q 894 1378 789 1424 q 1053 1248 998 1331 q 1108 1052 1108 1164 q 1078 921 1108 978 q 1007 826 1049 864 q 928 770 965 788 q 1097 634 1032 724 q 1162 432 1162 545 q 1100 190 1162 293 q 921 32 1038 88 q 640 -24 804 -24 m 640 254 q 748 278 701 254 q 823 342 796 301 q 850 434 850 382 q 823 530 850 490 q 748 591 796 570 q 640 612 701 612 q 530 591 577 612 q 458 530 483 570 q 432 434 432 490 q 458 342 432 382 q 530 278 483 301 q 640 254 577 254 m 640 896 q 754 933 711 896 q 798 1028 798 970 q 754 1118 798 1081 q 640 1154 711 1154 q 524 1118 564 1154 q 484 1028 484 1081 q 524 933 484 970 q 640 896 564 896"},"9":{ha:1252,x_min:92,x_max:1146,o:"m 308 -24 l 308 266 q 496 292 402 266 q 668 386 591 319 q 788 576 746 454 q 694 534 746 549 q 580 520 642 520 q 328 572 438 520 q 155 726 218 625 q 92 974 92 827 q 158 1214 92 1113 q 342 1370 225 1315 q 612 1424 459 1424 q 914 1354 796 1424 q 1089 1162 1032 1285 q 1146 882 1146 1040 q 1056 404 1146 606 q 780 92 965 203 q 308 -24 594 -19 m 610 810 q 710 828 667 810 q 778 882 754 846 q 802 976 802 919 q 778 1062 802 1025 q 711 1121 754 1100 q 612 1142 668 1142 q 496 1121 543 1142 q 423 1063 448 1100 q 398 978 398 1026 q 424 884 398 922 q 496 828 449 847 q 610 810 544 810"},"-":{ha:850,x_min:150,x_max:700,o:"m 150 446 l 150 732 l 700 732 l 700 446"}},familyName:"Overpass",resolution:2e3,boundingBox:{xMin:-420,xMax:2560,yMin:-756,yMax:2316},underlineThickness:0,license:"Overpass, SIL Open Font License 1.1"};var Yn={x:0,y:0,z:17.6},Rd=4.6,OS=.16,pl=Rd*.72,BS=new qh(dl),lg=Rd/dl.resolution;function cg({scene:i,sound:e,still:t,ripple:n,wave:s,burst:r,guest:o,says:l}){let a=new wt,c=new Zt({color:"#fffdf5",emissive:"#d9c394"}),h=new Zt({color:"#0f7a72",emissive:"#0d5a53"});a.position.set(Yn.x,-9,Yn.z),a.visible=!1,i.add(a);let u={},f=F=>u[F]||=new vs(BS.generateShapes(F,Rd),{depth:.85,bevelEnabled:!0,bevelSize:.05,bevelThickness:.07,bevelSegments:2,curveSegments:6}).translate(-dl.glyphs[F].ha*lg/2,-pl/2,-.42),d=Array.from({length:5},()=>{let F=new ot(f("0"),[c,h]);return F.castShadow=F.receiveShadow=!0,F.visible=!1,a.add(F),{o:F,c:"",to:"",x:0,tx:0,turn:1,hit:0}}),m=Array.from({length:5},()=>{let F=o();return F.scale.setScalar(1.9),F.visible=!1,a.add(F),F}),x="away",p=0,g=0,v=100,w=9,y=[],E=0,b=null,_=0,M=-9,P=0,I=null,U=0,B=!1;function N(F,K){v=F;let pe=Or(F),$=[...pe].map(Z=>dl.glyphs[Z].ha*lg+OS);w=$.reduce((Z,te)=>Z+te,0);let Ie=-w/2,L=$.map(Z=>{let te=Ie+Z/2;return Ie+=Z,te});d.forEach((Z,te)=>{let ee=pe.length-1-te,_e=ee>=0?pe[ee]:"";ee>=0&&(Z.tx=L[ee],(!Z.c||K)&&(Z.x=Z.tx)),K?(Z.c=Z.to=_e,Z.turn=1,V(Z)):_e!==Z.to&&(Z.to=_e,Z.turn=0)});let re=F<=0;h.color.set(re?"#d6127e":"#0f7a72"),h.emissive.set(re?"#8a0f52":"#0d5a53")}function V(F){F.o.visible=!!F.c,F.c&&(F.o.geometry=f(F.c))}let ne=new D,ie=F=>r(ne.set(Yn.x+(Math.random()-.5)*w*.7,M+pl+.3,Yn.z),F,()=>"#ffc53d",7,.2,0,.6);function H({costs:F,late:K,left:pe}){y=[{at:.8,say:"as posted"}];let $=2,Ie=100;for(let[L,re]of[[F,"costs"],[K,"being late"]]){if(!L)continue;let Z=Math.min(6,Math.abs(L)),te=Ie;for(let ee=1;ee<=Z;ee++)y.push({at:$,v:Math.round(te-L*ee/Z),say:`${L>0?"less":"plus"} ${Or(Math.abs(L))} for ${re}`}),$+=.16;Ie=te-L,$+=.8}y.push({at:$+.1,end:!0,v:pe,say:"is the real number"})}function Q(){H.key&&(I=H.key),N(y.length?y.at(-1).v:v,!0),x="stand",l("is the real number",v);let F=b;b=null,F?.()}return{get on(){return x!=="away"&&!B},ready(){for(let F of"$0123456789-")f(F)},get counting(){return x==="count"},get wide(){return w},get value(){return v},get phase(){return x},get moving(){return x!=="away"&&(x==="count"||Math.abs(P)>.02||d.some(F=>F.turn<1))},start(F,K,pe){let $=[F.costs,F.late,F.left].join();if(_=K,H(F),b=pe,B=!1,a.visible=!0,t.matches||$===I){M=0,P=0,t.matches||(M=-6),N(F.left,!0),a.position.y=M,H.key=$,Q();return}x="count",p=0,g=performance.now(),I=null,H.key=$,E=0,U=0,M=-8,P=0,N(100,!0),l("",100)},skip(){x==="count"&&Q()},away(){x!=="away"&&(b=null,x="stand",B=!0,t.matches&&(x="away",a.visible=!1))},tick(F,K){if(x==="away")return;{let $=performance.now();p+=Math.min(.2,($-g)/1e3),g=$}if(x==="count")for(;E<y.length&&p>=y[E].at;){let $=y[E++];$.v!==void 0&&$.v!==v&&(N($.v),P-=3.2,ie(5),e.coin(E),e.thud(),s(Yn.x+(Math.random()-.5)*w,Yn.z+1.2,.5)),l($.say,v),$.end&&(x="stand",I=H.key,e.bell(),ie(16),P+=5,setTimeout(()=>{let Ie=b;b=null,Ie?.()},1400))}if(t.matches)M=-.42,P=0;else{let $=B?-9:-.42+Math.sin(K*1.2)*.08;if(P+=(($-M)*(B?9:26)-P*(B?6:5.5))*F,M+=P*F,!U&&M>-pl*.9){U=1;for(let Ie of[-3,0,3])s(Yn.x+Ie,Yn.z+1,1);e.plop()}if(B&&M<-7.5){x="away",a.visible=!1,B=!1;return}}a.position.y=M+pl/2,a.rotation.x=t.matches?0:Math.max(-.12,Math.min(.12,P*.012));for(let $ of d){if($.x+=($.tx-$.x)*(1-Math.exp(-14*F)),$.turn<1){let Ie=$.turn;$.turn=Math.min(1,$.turn+F/.17),Ie<.5&&$.turn>=.5&&($.c=$.to,V($)),$.o.rotation.x=$.turn<.5?$.turn*Math.PI:($.turn-1)*Math.PI}else $.o.rotation.x=0;$.o.position.x=$.x}let pe=d.filter($=>$.c&&$.c!=="-");m.forEach(($,Ie)=>{if($.visible=Ie<_&&x==="stand"&&pe.length>0,!$.visible)return;let L=w*.86,re=(_>1?Ie/(_-1)-.5:0)*L,Z=t.matches?0:Math.max(0,Math.sin(K*3.1+Ie*1.7))**6*.55;$.position.set(re,pl/2+.02+Z,0),$.rotation.y=t.matches?0:Math.sin(K*1.4+Ie)*.4})}}}var Xh={spread:40,slippage:35,delay:45},ir=Object.keys(Xh);function hg({m:i,panel:e,coins:t,changed:n}){let s={spread:0,slippage:0,delay:0},r={...s},o={},l={},a=[],c=e.querySelector("[data-keep]"),h=e.querySelector("[data-word]"),u=!1,f=p=>(p<0?"-$":"$")+Math.abs(p),d={},m=p=>Math.round(s[p]*Xh[p]);function x(){let p=ir.reduce((y,E)=>y+m(E),0),g=100-p,v={},w=0;for(let y of ir)v[y]=Math.min(er-w,Math.round(m(y)/Vh)),w+=v[y];if(g>0&&w===er){for(let y of[...ir].reverse())if(v[y]){v[y]--;break}}t.share(v);for(let y of ir){let E=Math.round(s[y]*14);E!==d[y]&&(u&&y in d&&Et.tick(s[y]),d[y]=E)}for(let y of ir)l[y].textContent="$"+m(y),o[y].value=m(y),o[y].style.setProperty("--v",s[y]);c.textContent=f(g),h.textContent=g>0?"is what you keep.":g<0?"A win that loses.":"Nothing left.",e.classList.toggle("lost",g<=0),n(g)}for(let p of ir){o[p]=e.querySelector(`[data-cost=${p}]`),l[p]=e.querySelector(`[data-out=${p}]`),o[p].addEventListener("input",()=>{u=!0,s[p]=o[p].value/Xh[p],x()});let g=i.parts["lever_"+p];if(!g)continue;let v=new ot(new Gt(.56,1.9,.7),new Nt({visible:!1}));v.position.y=1,v.userData.key=p,g.add(v),a.push(v)}return{handles:a,hint:"grip_slippage",hintText:"Pull a lever",get touched(){return u},get busy(){return t.moving||ir.some(p=>Math.abs(r[p]-s[p])>.002)},grab(p){let g=p.userData.key,v=s[g];return u=!0,{move(w,y){s[g]=Math.min(1,Math.max(0,v+y/150)),x()}}},leave(){u||t.share({spread:0,slippage:0,delay:0})},enter(){u||Object.assign(s,{spread:.3,slippage:.2,delay:.25}),x()},tick(p,g,v){let w=0;for(let y of ir)r[y]=v?s[y]:r[y]+(s[y]-r[y])*(1-Math.exp(-14*p)),Tn.cost.lever(i,y,(r[y]-.5)*1.15),w+=r[y]*Xh[y];Tn.cost.needle(i,w/120)}}}var $n=[["Ether","coins",2.6,.5,.2],["Bitcoin","coins",2.4,.8,.15],["Gold","goods",1,.45,.255],["Banks","shares",1,1.02,.22],["Chips","shares",1.8,1.12,.19],["Palm oil","goods",1.3,1.08,.24],["Oil","goods",1.7,1.08,.23],["Pound","money",.7,.83,.235],["Property","shares",.9,1.08,.235],["Health","shares",.8,1.3,.17],["Tech","shares",1.5,1.71,.21],["Yen","money",.8,1.29,.17],["Silver","goods",1.6,1.08,.24],["Airlines","shares",1.3,1.32,.17],["Ringgit","money",.6,1.3,.2],["Euro","money",.6,.95,.235]],Dt=$n.length,An=4,ml=.115,ug=["goods","shares","money","coins"].flatMap(i=>$n.flatMap((e,t)=>e[1]===i?t:[])),Cd=10,fg=63978,Ls=(i,e,t)=>Math.min(t,Math.max(e,i)),Br=i=>Math.round(i*10)/10,Id=(i,e=1)=>{let t=Math.abs(i).toFixed(e);return(+t==0?"":i>0?"+":"\u2212")+t+"%"};function Pd(i){let e=i*2654435769>>>0,t=()=>{e=e+1831565813>>>0;let o=Math.imul(e^e>>>15,1|e);return o^=o+Math.imul(o^o>>>7,61|o),((o^o>>>14)>>>0)/4294967296},n=()=>(t()+t()+t()+t()-2)*1.7,s=n(),r={goods:n(),shares:n(),money:n(),coins:n()};return $n.map(([,o,l])=>Ls(Br(l*(s*.5+r[o]*.6+n()*.65)),-An,An))}function dg({m:i,panel:e,spot:t,scene:n}){let s=$n.map((G,ye)=>i.parts["tower_"+String(ye).padStart(2,"0")]),r=G=>e.querySelector(G),o=r("[data-avg]"),l=r("[data-up]"),a=r("[data-name]"),c=r("[data-move]"),h=r("[data-push]"),u=r("[data-said]"),f=new Float64Array(Dt),d=new Float64Array(Dt),m=new Float64Array(Dt),x=new Float64Array(Dt),p=new Float64Array(Dt),g=new Float64Array(Dt),v=new Float64Array(Dt),w=new Float64Array(Dt),y=new Float64Array(Dt).fill(11),E=new Float64Array(Dt).fill(.3),b=Cd,_=-1,M=-1,P=!1,I=0,U=fg,B=!1,N=!1,V=0,ne=!1,ie=0,H=0,Q=null,F=new Gt(2,1,2).translate(0,.5,0),K=new an(F,new ln({roughness:.55}),Dt);K.castShadow=K.receiveShadow=!0,K.frustumCulled=!1,K.raycast=()=>{};let pe=new Ve("#b9b3a2"),$=new Ve("#0a8f83"),Ie=new Ve("#d6127e"),L=new Ve,re=new rt,Z=s.map(G=>{let ye=null;return G?.traverse(C=>{C.isMesh&&/^(teal|magenta)$/.test(C.material.name)&&(C.material=ye||=Object.assign(C.material.clone(),{name:"trim"}))}),ye}),te=new Float64Array(Dt);K.updateMatrixWorld=function(G){let ye=!1;for(let C=0;C<Dt;C++){let se=s[C],J=se?.scale.y;if(!se||te[C]===J)continue;te[C]=J,ye=!0;let me=(J-1)/ml-d[C],le=Math.abs(me),[,,,Be,ct]=$n[C];K.setMatrixAt(C,re.makeScale(ct,.075,ct).setPosition(se.position.x,se.position.y+Be*J,se.position.z)),L.lerpColors(pe,me>0?$:Ie,Math.min(1,le/.1)*.6+Math.min(1,le/1.8)*.4),K.setColorAt(C,L),Z[C]?.color.copy(L)}ye&&(K.instanceMatrix.needsUpdate=K.instanceColor.needsUpdate=!0),an.prototype.updateMatrixWorld.call(this,G)},i.root.add(K);let ee=.024,_e=.29,Se=[];for(let[G,ye,C,se]of[[0,_e,_e*2+ee,ee],[0,-_e,_e*2+ee,ee],[_e,0,ee,_e*2],[-_e,0,ee,_e*2]])Se.push(new Gt(C,ee*1.5,se).translate(G,0,ye));let Ee=new ot(Kt(Se),new ln({color:"#ffc53d",roughness:.4}));Ee.castShadow=!0,Ee.visible=!1,Ee.raycast=()=>{},i.root.add(Ee);let Ue=new an(F,new Nt({transparent:!0,opacity:.95,depthWrite:!1,depthFunc:ho}),8);Ue.material.onBeforeCompile=G=>{G.vertexShader=G.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 near4 = projectionMatrix * vec4(mvPosition.xyz * (1.0 - 0.5 / length(mvPosition.xyz)), 1.0);
gl_Position.z = near4.z / near4.w * gl_Position.w;`)},Ue.frustumCulled=!1,Ue.visible=!1,Ue.raycast=()=>{};for(let G=0;G<8;G++)Ue.setMatrixAt(G,re.identity()),Ue.setColorAt(G,L.set("#ffc53d"));i.root.add(Ue);let qe=(G,{x:ye,z:C},se,J,me)=>{for(let le=0;le<4;le++){let Be=le&1?-J:J;Ue.setMatrixAt(G+le,le<2?re.makeScale(J+me,.036,me).setPosition(ye,se,C+Be):re.makeScale(me,.036,J-me).setPosition(ye+Be,se,C))}};function oe(){let G=s[b];if(!(Ue.visible=!!G&&Ee.visible&&p[b]<0))return;let[,,,ye,C]=$n[b],se=G.position.y+ye+.04-ee*.75;qe(0,G.position,se,_e,ee/2),qe(4,G.position,G.position.y+ye*G.scale.y+.03,C-.02,.02),L.copy(Ie);for(let J=4;J<8;J++)Ue.setColorAt(J,L);Ue.instanceMatrix.needsUpdate=Ue.instanceColor.needsUpdate=!0}let Me=()=>{let G=document.createElement("div"),ye=document.createElement("i"),C=document.createElement("b");return G.className="tag look-tag",G.setAttribute("aria-hidden","true"),G.append(ye,C),document.querySelector(".stage").append(G),{el:G,stem:ye,b:C,wide:60,lift:0,of:-1,on:null}},Te=Me(),Pe=Me(),Re=Te.b;Pe.el.classList.add("flat","peek");let Xe=-1,De=new D,Ke=new Ae,ze=new Float64Array(Dt),Oe=new Float64Array(Dt),z=new Float64Array(Dt),vt=(G,ye)=>De.set(s[G].position.x,s[G].position.y+ye,s[G].position.z).applyMatrix4(i.root.matrixWorld).project(Q),it=(G,ye)=>(vt(G,ye),(1-De.y)/2*Ke.y);function lt(G,ye){let C=Oe[ye];for(let J=0;J<Dt;J++)Math.abs(ze[J]-ze[ye])<G.wide+z[J]&&(C=Math.min(C,Oe[J]));let se=Math.max(14,Math.min(Oe[ye]-C+10,Oe[ye]-44));if(G===Pe&&B&&Math.abs(ze[b]-ze[ye])<Te.wide+G.wide+4){let J=Oe[b]-Te.lift;Math.abs(Oe[ye]-se-J)<38&&(se=Oe[ye]-J+38)}G.lift=G.of!==ye||Math.abs(se-G.lift)<.4?se:G.lift+(se-G.lift)*.3,G.of=ye,G.el.style.transform=`translate(${ze[ye]}px,${Oe[ye]}px)`,G.stem.style.transform=`scaleY(${G.lift})`,G.b.style.transform=`translate(-50%,-100%) translateY(${-G.lift}px)`}K.onBeforeRender=(G,ye,C)=>{if(C.isOrthographicCamera||!s[b])return;Q=C,G.getSize(Ke);let se=e.classList.contains("on"),J=se&&Xe>=0&&_<0&&!(B&&Xe===b);if(Pe.on!==J&&(Pe.on=J,Pe.el.classList.toggle("on",J)),!(!se||!(B||J))){for(let me=0;me<Dt;me++)Oe[me]=it(me,s[me].userData.height*s[me].scale.y),ze[me]=(De.x+1)/2*Ke.x,z[me]=$n[me][4]*Ke.y/(2*Math.tan(C.fov*Math.PI/360)*De.set(s[me].position.x,1.5,s[me].position.z).applyMatrix4(i.root.matrixWorld).distanceTo(C.position));B&&lt(Te,b),J&&lt(Pe,Xe)}};let Ne=new Nt({visible:!1}),Mt=[];s.forEach((G,ye)=>{if(!G)return;let C=$n[ye][3]+.08,se=G.userData.height;for(let[J,me,le]of[[.56,0,C],[.3,C,se+.06]]){if(le<=me)continue;let Be=new ot(new Gt(J,le-me,J),Ne);Be.position.y=(me+le)/2,Be.userData.tower=ye,G.add(Be),Mt.push(Be)}});let k=Pd(fg);s.forEach((G,ye)=>{G&&(i.anchors[$n[ye][0].toLowerCase()]=[G.position.x,G.position.y+G.userData.height*(1+k[ye]*ml),G.position.z])});let he=document.querySelector("#world"),T=new Fi,S=new Ae;for(let G of["pointerdown","pointermove","pointerup","pointercancel"])he.addEventListener(G,ye=>{_>=0&&ye.pointerId!==M&&ye.stopImmediatePropagation()});let Y=G=>{G!==Xe&&(Xe=G,G>=0&&(Fe(Pe.b,$n[G][0]),Pe.wide=Pe.b.offsetWidth/2))};he.addEventListener("pointermove",G=>{if(G.pointerType!=="mouse"||G.buttons||!Q||!e.classList.contains("on"))return Y(-1);let ye=he.getBoundingClientRect();T.setFromCamera(S.set((G.clientX-ye.left)/ye.width*2-1,1-(G.clientY-ye.top)/ye.height*2),Q),Y(T.intersectObjects(Mt)[0]?.object.userData.tower??-1)}),he.addEventListener("pointerleave",()=>Y(-1));let ce=i.parts.telescope,W=G=>ce&&s[G]?Ls(Math.atan2(s[G].position.x-ce.position.x,s[G].position.z-ce.position.z)-Math.atan2(-.743,.669),-1.2,1.2):0;function xe(G){b=G,V=0,w.set(f),ne=!0,Ee.visible=B&&!!s[G],s[G]&&(Ee.position.copy(s[G].position).y+=$n[G][3]+.04),oe(),O(),Te.wide=Re.offsetWidth/2}function be(G,ye){let C=Ls(Br(ye),-An,An),se=C-w[G];C!==f[G]&&Et.tick((C+An)/(2*An));for(let J=0;J<Dt;J++)$n[J][1]===$n[G][1]&&(f[J]=J===G?C:Ls(Br(w[J]+se*.3),-An,An),J!==_&&v[J]<=0&&(y[J]=J===G?14:9,E[J]=.32),v[J]<=0&&(x[J]=f[J]));V>0&&(V=0),Ee.visible||(B=!0,Ee.visible=!!s[G]),N=ne=B=!0,O()}function j(){B=!0,Et.thud(),U++;let G=Pd(U),ye=s[b]?.position,C=0;for(let se=0;se<Dt;se++)f[se]=G[se],v[se]=.001+(ye?Math.hypot(s[se].position.x-ye.x,s[se].position.z-ye.z)/3.4:0),Math.abs(G[se])>Math.abs(G[C])&&(C=se);w.set(f),V=1.15,ue=C,N=ne=!0}let ue=Cd,we=G=>Ls(p[G],-An,An),Fe=(G,ye)=>{G.textContent!==ye&&(G.textContent=ye)};function O(){let G=0,ye=0;for(let ct=0;ct<Dt;ct++)G+=we(ct),Br(p[ct])>0&&ye++;let C=G/Dt,se=Id(we(b)),J=$n[b][0];Fe(o,Id(C,2)),Fe(l,`${ye} of ${Dt} up`),Fe(a,J),Fe(c,se),Fe(Re,`${J} ${se}`),e.classList.toggle("lost",Br(C*10)<0);let me=Br(p[b]);a.parentNode.className=me<0?"down":me>0?"":"flat",Te.el.classList.toggle("lost",me<0),Te.el.classList.toggle("flat",me===0),Te.el.classList.toggle("on",B);let le=Math.round(f[b]*10);+h.value!==le&&(h.value=le);let Be=50+f[b]/An*50;h.style.setProperty("--a",Math.min(50,Be)+"%"),h.style.setProperty("--b",Math.max(50,Be)+"%"),h.className=le<0?"down":"",h.setAttribute("aria-label",J),h.setAttribute("aria-valuetext",Id(f[b]))}h.addEventListener("input",()=>be(b,h.value/10));let ge=G=>{B=!0;let ye=(ug.indexOf(b)+G+Dt)%Dt;xe(ug[ye]),m[b]+=14,N=!0};r("[data-prev]").addEventListener("click",()=>ge(-1)),r("[data-next]").addEventListener("click",()=>ge(1)),r(".which").addEventListener("keydown",G=>{let ye=G.key==="ArrowRight"?1:G.key==="ArrowLeft"?-1:0;ye&&(G.preventDefault(),G.stopPropagation(),ge(ye))}),r("[data-shake]").addEventListener("click",j);function Ce(){for(let G=0;G<Dt;G++)v[G]=0,p[G]=x[G]=f[G],g[G]=d[G]=m[G]=0;V>0&&(V=0,xe(ue)),ie=W(b),H=0,N=!1}function Le(){for(let G=0;G<Dt;G++)Tn.look.tower(i,G,1+(p[G]+d[G])*ml);oe(),Tn.look.telescope(i,ie)}return{handles:Mt,hint:"tech",hintText:"Push or pull Tech",get used(){return B},get touched(){return B||P&&!e.classList.contains("on")},get busy(){return N},grab(G,ye){let C=G.userData.tower,se=ye.pointerId;B=!0,xe(C),_=C,M=se,I=0,m[C]-=14,N=!0;let J=14,me=null;return Q&&(J=Math.max(7.5,Math.abs(it(C,0)-it(C,1))*s[C].userData.height*ml)),{move(le,Be,ct){if(ct.pointerId!==se||!e.classList.contains("on"))return;if(me===null){if(Math.hypot(le,Be)<=6)return;me=Ls(Be,-6,6),w[C]=Ls(Br(p[C]),-An,An),v[C]=0,y[C]=34,E[C]=.75}let Qe=w[C]-(Be-me)/J;Math.abs(Qe)<.16&&(Qe=0),be(C,Qe);let ht=Qe-Ls(Qe,-An,An);I=Ls(ht*.12,-.45,.45)},end(){_===C&&(_=-1),I=0,N=!0,me!==null&&(y[C]=13,E[C]=.34),w.set(f)}}},enter(){if(P=!0,B)return;let G=Pd(U);for(let ye=0;ye<Dt;ye++)p[ye]=((s[ye]?.scale.y??1)-1)/ml,g[ye]=0,f[ye]=x[ye]=G[ye],y[ye]=5,E[ye]=.5;ie=ce?.rotation.y??0,N=!0,xe(Cd)},tick(G,ye,C){if(C){(N||ie!==W(b))&&(Ce(),Le(),O()),ke();return}if(V>0&&(V-=G)<=0&&xe(ue),!N&&_<0&&ie===W(b)){ke();return}let se=Math.max(1,Math.ceil(G*120)),J=G/se;N=!1;for(let le=0;le<Dt;le++){if(v[le]>0&&(N=!0,(v[le]-=G)<=0&&(Et.tick((f[le]+An)/(2*An)),x[le]=f[le],y[le]=8.5,E[le]=.22,g[le]+=30)),d[le]!==0||m[le]!==0){for(let ht=0;ht<se;ht++)m[le]+=(-d[le]*256-9.6*m[le])*J,d[le]+=m[le]*J;Math.abs(d[le])<.005&&Math.abs(m[le])<.05?d[le]=m[le]=0:N=!0}let Be=x[le]+(le===_?I:0),ct=y[le],Qe=2*E[le]*ct;if(!(p[le]===Be&&g[le]===0)){for(let ht=0;ht<se;ht++)g[le]+=((Be-p[le])*ct*ct-Qe*g[le])*J,p[le]+=g[le]*J;p[le]>4.34?(p[le]=4.34,g[le]*=-.3):p[le]<-5.6&&(p[le]=-5.6,g[le]*=-.3),Math.abs(Be-p[le])<.005&&Math.abs(g[le])<.05?(p[le]=Be,g[le]=0):N=!0}}let me=W(b);if(ie!==me||H!==0){for(let le=0;le<se;le++)H+=((me-ie)*42-5.4*H)*J,ie+=H*J;Math.abs(me-ie)<5e-4&&Math.abs(H)<.002?(ie=me,H=0):N=!0}Le(),O(),ke()}};function ke(){ne&&!N&&_<0&&V<=0&&(ne=!1,Fe(u,`${$n[b][0]} ${c.textContent}. Market average ${o.textContent}, ${l.textContent}.`))}}var Vi=250,qo=20,Yh=.001,Ld=.014,zr=100;function kS(i){return()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function zS(i){let e=kS(i),t=new Float64Array(qo+Vi);t[0]=100;for(let n=1;n<t.length;n++)t[n]=t[n-1]*Math.exp(Ld*Math.sqrt(-2*Math.log(1-e()))*Math.cos(2*Math.PI*e())-Ld*Ld/2);return t}function HS(i){let e=new Float64Array(Vi),t=new Float64Array(Vi),n=new Uint8Array(Vi),s=zr,r=0,o=0,l=0;for(let c=0;c<qo-1;c++)l+=i[c];let a=zr*(1-Yh)/i[qo-1];for(let c=0;c<Vi;c++){let h=c+qo-1,u=i[h],f=c===Vi-1;l+=u;let d=!f&&u>l/qo;l-=i[h-qo+1],d&&!r?(r=s*(1-Yh)/u,s=0,o++):!d&&r&&(s=r*u*(1-Yh),r=0,o++),e[c]=s+r*u,t[c]=a*u*(f?1-Yh:1),n[c]=r?1:0}return{strategy:e,hold:t,inside:n,trades:o}}var Zh=.4,Ud=3,gg=.13,kr=Zh+10*gg,GS=i=>Math.min(Ud,Math.max(Zh,kr+(i-zr)/5*gg)),pg={strategy:"Strategy",hold:"Holding"},di=["strategy","hold"],mg="#ffc53d",gl="#c8923f",$h="#22333c",VS="#aab6bd";function Xo(i,e,t=1){let n=new Ve(e).multiplyScalar(t),s=i.attributes.position.count,r=new Float32Array(s*3);for(let o=0;o<s;o++)n.toArray(r,o*3);return i.setAttribute("color",new Tt(r,3)),i.deleteAttribute("uv"),i.index?i.toNonIndexed():i}var xl=(i,e,t,n,s,r,o)=>Xo(new Gt(i,e,t).translate(n,s,r),o),Nd=(i,e,t,n,s,r,o)=>Xo(new $t(e,i,t,12).translate(n,s,r),o);function Dd(i,e,t=()=>!1){let n=[],s=new D;for(let r of i){let o=r.geometry,l=o.attributes.position,a=o.attributes.normal,c=[],h=[],u=[],f=[],d=o.index?o.index.count:l.count;for(let x=0;x<d;x+=3){let p=[0,1,2].map(g=>o.index?o.index.getX(x+g):x+g);s.set(0,0,0);for(let g of p)s.x+=l.getX(g)/3,s.y+=l.getY(g)/3,s.z+=l.getZ(g)/3;if(!e.containsPoint(s)||t(s,r)){c.push(...p);continue}for(let g of p)h.push(l.getX(g),l.getY(g),l.getZ(g)),u.push(a.getX(g),a.getY(g),a.getZ(g)),f.push(r.material.color.r,r.material.color.g,r.material.color.b)}if(!h.length)continue;c.length?o.setIndex(c):r.removeFromParent();let m=new Lt;for(let[x,p]of[["position",h],["normal",u],["color",f]])m.setAttribute(x,new _t(p,3));n.push(m)}return n.length?Kt(n):null}var Vo=(i=0)=>({x:i,v:0});function Wo(i,e,t,n,s){let r=Math.ceil(s/.012),o=s/r,l=2*n*Math.sqrt(t);for(let a=0;a<r;a++)i.v+=((e-i.x)*t-i.v*l)*o,i.x+=i.v*o}var _l=(i,e)=>Math.abs(i.x-e)<.0015&&Math.abs(i.v)<.01;function xg({m:i,panel:e}){let t=k=>e.querySelector(k),n=t("[data-verdict]"),s=t("[data-big]"),r=t("[data-word]"),o=t("[data-go]"),l=t("[data-tally]"),a=t("[data-eg]"),c=t(".play"),h={},u={};for(let k of di)h[k]=t(`[data-cab=${k}]`),u[k]=h[k].querySelector("[data-val]");let f="call",d=null,m=null,x=0,p=7,g=0,v=null,w=!1,y=!1,E=9,b=!0,_=!1,M={strategy:Vo(kr),hold:Vo(kr)},P={strategy:zr,hold:zr},I={strategy:0,hold:0},U=new ln({vertexColors:!0,roughness:.5,metalness:.08,side:nn}),B=(k,he)=>{let T=new ot(k,U);return T.castShadow=T.receiveShadow=!0,he.add(T),T},N=(k,he,T,S,Y,ce,W,xe)=>{let be=new ot(new Gt(he,T,S),new Nt({visible:!1}));return be.position.set(Y,ce,W),be.userData.key=xe,k.add(be),be},V={},ne={},ie=[];for(let k of di){let he=i.parts["lift_"+k];if(!he)continue;let T=he.userData.home.x,S=k==="strategy",Y=Dd(he.children.filter(ue=>["ink","paper","wood","brass"].includes(ue.material.name)),new mn(new D(T-.31,.0655,-.15),new D(T+.12,.47,.3)),(ue,we)=>!S&&we.material.name==="wood"&&ue.y<.17);if(Y){let ue=S?.066:.166,we=new wt;we.position.set(-.17,ue,.1),B(Y.translate(-(T-.17),-ue,-.1),we),he.add(we),V[k]={body:we,foot:ue,yaw:Vo(),hop:9}}let ce=new wt,W=new Di(.5,.31,6,1);W.translate(.25,0,0);let xe=W.attributes.position;for(let ue=0;ue<xe.count;ue++)xe.setY(ue,xe.getY(ue)*(1-xe.getX(ue)/.5*.86)+.45);for(let ue=0;ue<xe.count;ue++)W.attributes.normal.setXYZ(ue,-.37,.74,.56);let be=[Xo(W,mg,1.15),Nd(.017,.014,.62,0,.31,0,$h),Xo(new yi(.032,10,8).translate(0,.63,0),gl)],j=B(Kt(be),ce);j.geometry.attributes.position.setUsage(vf),ce.position.set(S?-.3:.02,.46,.4),ce.scale.setScalar(0),ce.visible=!1,he.add(ce),ne[k]={pole:ce,mesh:j,n:be[0].attributes.position.count,rest:j.geometry.attributes.position.array.slice(),size:Vo(),limp:Vo()},i.anchors["cab_"+k]=[T,kr+.3,.4],ie.push(N(he,1.02,.95,1,0,.32,.05,k))}let H=null,Q={x:0,v:0};{let k=Dd(i.root.children.filter(he=>he.isMesh&&he.material.name==="brass"),new mn(new D(-.9,3.17,.42),new D(-.7,3.42,.62)));k&&(H=new wt,H.position.set(-.8,3.52,.63),k.translate(.8,-3.4,-.52).scale(1.75,1.75,1.75),B(Kt([k,Xo(new yi(.042,10,8).translate(0,-.385,0),$h)]),H),i.root.add(H))}let F=-1.96,K=1,pe=.9,$=.4,Ie=-.38,L=1.16;B(Kt([xl(.26,.07,.46,F,$+.035,K,$h),xl(.05,.15,.36,F-.09,$+.14,K,gl),xl(.05,.15,.36,F+.09,$+.14,K,gl),xl(.25,.045,.03,-.8,kr+.05,.468,gl),xl(.05,.05,.24,-.8,3.53,.55,$h)]),i.root);let re=new wt;re.position.set(F,$+.12,K),Dd(i.root.children.filter(k=>k.isMesh&&k.material.name==="wood"),new mn(new D(-2.04,.405,.5),new D(-1.92,.76,1.24)));let Z=null,te=1;B(Kt([Nd(.036,.028,.86,0,.42,0,VS),Nd(.05,.05,.05,0,.72,0,gl),Xo(new yi(.115,18,12).translate(0,pe,0),mg)]),re).onBeforeRender=(k,he,T)=>{Z=T,te=k.domElement.clientHeight},i.root.add(re),ie.push(N(re,.6,1.2,.66,-.08,.56,0,"lever"));let ee=Vo(),_e={on:!1,to:0},Se=new Float32Array(25),Ee=new D;function Ue(){if(!Z)return!1;for(let k=0;k<25;k++){let he=Ie+L*k/24;Ee.set(F,re.position.y+pe*Math.cos(he),K+pe*Math.sin(he)).applyMatrix4(i.root.matrixWorld).project(Z),Se[k]=(1-Ee.y)/2*te}return Se[24]-Se[0]>24}function qe(k,he){if(!Ue())return k+he/60;let T=Math.min(23.999,Math.max(0,k*24)),S=Math.floor(T),Y=Se[S]+(Se[S+1]-Se[S])*(T-S)+he;for(let ce=0;ce<24;ce++)if(Y<Se[ce+1])return Math.max(0,ce+(Y-Se[ce])/(Se[ce+1]-Se[ce]))/24;return 1}i.anchors.call=[-.8,.62,.6],i.anchors.grip=[F,re.position.y+pe*Math.cos(Ie),K+pe*Math.sin(Ie)],i.anchors.start=[F,$+1.02,K-.33],i.anchors.pull=[innerWidth<900?-.62:-1,innerWidth<900?.52:.68,.66];let oe="lab-race-tally",Me=document.createElement("span"),Te=document.createElement("span"),Pe="";try{Pe=(sessionStorage.getItem(oe)||"").replace(/[^sht]/g,"")}catch{}Me.className="dots",Me.setAttribute("aria-hidden","true"),Te.className="count",l.append(Me,Te);function Re(){Pe&&(Me.replaceChildren(...[...Pe.slice(-60)].map(k=>{let he=document.createElement("i");return he.className=k,he})),Me.classList.toggle("many",Pe.length>13),Te.textContent=`Strategy won ${Pe.split("s").length-1} of ${Pe.length}`)}let Xe=a.textContent,De=k=>"$"+Math.round(k),Ke=(k,he)=>{k.textContent!==he&&(k.textContent=he)};function ze(k,he,T){n.className="big "+T,Ke(s,k),Ke(r,he)}function Oe(){b=!0;for(let k of di)h[k].setAttribute("aria-pressed",String(d===k)),h[k].setAttribute("aria-disabled",String(f==="race"||f==="reset"));vt(),l.classList.toggle("quiet",f!=="done"),Ke(a,f==="done"?"Example: random prices, 0.1% fees.":Xe),n.setAttribute("aria-busy",String(f==="race"||f==="reset")),c.classList.toggle("racing",f==="race"||f==="reset"),o.classList.toggle("wait",!d),Ke(o,f==="race"||f==="reset"?"Skip":f==="done"?"Run it again":"Start")}let z={strategy:-1,hold:-1,day:-1};function vt(){for(let k of di){let he=Math.round(P[k]);z[k]!==he&&Ke(u[k],De(z[k]=he))}}function it(k){f==="race"||f==="reset"||(f==="done"&&(f="call",v=null,P.strategy=P.hold=zr),d=k,Et.tick(k==="hold"?.3:.7),V[k]&&(V[k].hop=0),ze(pg[k],"is your call.",k),Oe())}function lt(){if(f==="race"||f==="reset")return!1;if(!d){ze("Call it first.","","ask");for(let he of di)M[he].v+=1.1,V[he]&&(V[he].hop=0);return!1}let k=globalThis.crypto.getRandomValues(new Uint32Array(1))[0];return e.dataset.seed=k,m=HS(zS(k)),y=!0,v=null,g=0,x=0,E=0,p=Pe?5:7,P.strategy=P.hold=zr,f="reset",z.day=-1,Et.thud(),ze("Day 0","of "+Vi,""),Oe(),!0}function Ne(){f="done",E=0;let k=m.strategy[Vi-1],he=m.hold[Vi-1],T=Math.abs(k-he)<1,S=T?100:1,Y=Math.abs(Math.round(k*S)-Math.round(he*S))/S,ce=W=>"$"+(T?W.toFixed(2):W);P.strategy=k,P.hold=he,v=k===he?null:k>he?"strategy":"hold",w=v===d,Pe+=v?v[0]:"t";try{sessionStorage.setItem(oe,Pe)}catch{}Re(),ze(v?pg[v]:"A tie",v?`won by ${Y?ce(Y):"a hair"}.
${w?"You called it.":"You missed it."}`:"",v||""),Q.v=w?11:7.5,Et.bell();for(let W of di)V[W]&&(V[W].hop=W===v?0:9);if(Oe(),T)for(let W of di)Ke(u[W],ce(P[W])),z[W]=-1}for(let k of di)h[k].addEventListener("click",()=>it(k));let Mt=0;return o.addEventListener("click",k=>{k.timeStamp-Mt<350||(Mt=k.timeStamp,f==="race"||f==="reset"?Ne():lt())}),Re(),Oe(),{handles:ie,hintText:"Tap a cab",hint:"call",get touched(){return y},get used(){return y||!!d},get busy(){return _},grab(k){let he=k.userData.key;if(f==="race"||f==="reset")return null;if(he==="lever"){let T=Math.min(1,Math.max(0,ee.x)),S=!1;_e.on=!0,_e.to=T;let Y=()=>{S=!0,_e.on=!1,lt()||(ee.v=-6)};return{move(ce,W){S||(b=!0,_e.to=Math.min(1,qe(T,W)),d||(_e.to*=.35),_e.to>(d?.88:.26)&&Y())},end(ce,W){(!S&&!W&&ce.type==="pointerup"||!S&&W&&!d&&_e.to>.1)&&Y(),_e.on=!1,b=!0}}}return b=!0,I[he]=-.07,{move(T,S){b=!0,I[he]=-.07+Math.tanh(-S/130)*.32},end(T){b=!0,I[he]=0,T.type==="pointerup"&&it(he)}}},enter(){if(!y)for(let k of di){let he=i.parts["lift_"+k];he&&(M[k].x=he.position.y-he.userData.home.y,M[k].v=0)}b=!0},tick(k,he,T){if(E+=k,T&&(f==="reset"||f==="race")&&Ne(),f==="reset"&&E>.35&&Math.abs(M.strategy.x-kr)<.02&&Math.abs(M.hold.x-kr)<.02&&(f="race"),f==="race"){x=Math.min(1,x+k/p),g=(Vi-1)*(1-Math.pow(1-x,1.7));let ce=Math.min(Vi-2,Math.floor(g)),W=g-ce;for(let xe of di)P[xe]=m[xe][ce]+(m[xe][ce+1]-m[xe][ce])*W;if(x>=1)Ne();else{let xe=Math.floor(g)+1;vt(),z.day!==xe&&Ke(s,"Day "+(z.day=xe))}}let S=f==="race";for(let ce of di){let W=M[ce],xe=GS(P[ce])+I[ce];T||_l(W,xe)?(W.x=xe,W.v=0):Wo(W,xe,S?420:130,S?.85:.5,k),W.x>Ud+.03&&(W.x=Ud+.03,W.v*=-.3),W.x<Zh-.03&&(W.x=Zh-.03,W.v*=-.3)}Tn.test(i,M.strategy.x,M.hold.x);for(let ce of di){let W=V[ce];if(!W)continue;let xe=S&&ce==="strategy"&&!m.inside[Math.floor(g)]?2.2:0;T?(W.yaw.x=0,W.hop=9):_l(W.yaw,xe)||Wo(W.yaw,xe,90,.7,k),W.hop+=k;let be=f==="done"?2.1:.42,j=W.hop<be?Math.abs(Math.sin(W.hop/.42*Math.PI)):0;W.body.position.y=W.foot+j*.065,W.body.rotation.set(0,W.yaw.x+(T?0:ce==="strategy"?Math.sin(he*.7)*.25:0),j*.22*(Math.floor(W.hop/.42)%2?-1:1)),W.body.rotation.x=f==="done"&&v&&ce!==v?.2:0}for(let ce of di){let W=ne[ce];if(!W)continue;let xe=d===ce?1:0,be=f==="done"&&v&&!w?1:0;if(T?(W.size.x=xe,W.limp.x=be,W.size.v=W.limp.v=0):(_l(W.size,xe)||Wo(W.size,xe,210,xe?.42:1,k),_l(W.limp,be)||Wo(W.limp,be,45,.45,k)),W.pole.visible=W.size.x>.01,!W.pole.visible)continue;W.pole.scale.setScalar(Math.max(.01,W.size.x));let j=f==="done"&&w&&!T?Math.max(0,1-E/2.6):0;W.pole.rotation.set(.5,0,j?Math.sin(E*15)*.55*j:0);let ue=W.mesh.geometry.attributes.position,we=W.rest,Fe=W.limp.x;for(let O=0;O<W.n;O++){let ge=we[O*3],Ce=T?Math.sin(ge*14)*.03:Math.sin(ge*14-he*7)*ge*.13;ue.array[O*3]=ge*(1-.74*Fe),ue.array[O*3+1]=we[O*3+1]-ge*.62*Fe,ue.array[O*3+2]=Ce*(1-Fe)+Math.sin(ge*22)*.045*Fe}ue.needsUpdate=!0}let Y=f==="race"||f==="reset"?1:_e.on?_e.to:0;T?(ee.x=Y,ee.v=0):_l(ee,Y)||Wo(ee,Y,_e.on?3600:170,_e.on?1:.42,k),re.rotation.x=Ie+L*Math.min(1.06,ee.x),H&&(T?Q.x=Q.v=0:(Math.abs(Q.x)>.002||Math.abs(Q.v)>.02)&&Wo(Q,0,130,.055,k),H.rotation.z=Q.x),y||(this.hint=d?"pull":"call",this.hintText=d?"Pull to start":"Tap a cab"),_=T&&b,b=!1}}}var Ei=[-9,4,0,10,19,17,26,34,32,40,48,46,54,59,58,56,64,62,60,77,73,8,16,-58],jt=2,Gr=100,vl=-50,WS=5,yg=[.3,.4,.38,.46,.58,.5,.66,.78,.66,.82,.94,.78,1,.94,.88,.84,.62,.66,.58,.46,.48,.36,.38,.3],Fd=[.38,.5,.5,.54,.7,.64,.76,.86,.82,.92,1.02,.96,1.1,1.08,.98,.96,.76,.76,.7,.6,.56,.48,.48,.4],Zn=Ei.length,Ns=Math.PI/12,Kh=-.45,Jh=-.1,yl=1.35,Hr=.8,$o=i=>.46+i*.0055,Od=Ei.map((i,e)=>$o(i)/yg[e]),qS=Od.map((i,e)=>(i*Fd[e]-.46)/.0055),XS=Ei.map((i,e)=>Math.min(i,Ei[e-1]??i));function YS(i){for(let e=i+1;e<Zn;e++){if(XS[e]<=vl)return{exit:e,usd:vl-Ei[i],won:!1};if(qS[e]>=Gr)return{exit:e,usd:Gr-Ei[i],won:!0}}return null}var Ds=Ei.map((i,e)=>e<jt?null:YS(e)),Us=jt+18,$S=Math.max(...Ds.slice(jt,Us+1).map(i=>Math.abs(i.usd))),jh=i=>Math.min(Us,Math.max(jt,i)),_g=i=>.35*(1-Math.exp(-i/1.2)),ZS=i=>i<jt?jt-_g(jt-i):i>Us?Us+_g(i-Us):i,KS=i=>i-Math.PI*2*Math.round(i/(Math.PI*2)),Yo=(i,e)=>{let t=new Ve(e),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)t.toArray(s,r*3);return i.setAttribute("color",new Tt(s,3)),i.index?i.toNonIndexed():i};function vg({m:i,panel:e,coins:t,changed:n}){let s=k=>e.querySelector(k),r=s("[data-usd]"),o=s("[data-when]"),l=s("[data-verdict]"),a=s("[data-act]"),c=s("[data-say]"),h=s(".bars"),u=i.parts.crank,f=Ei.map((k,he)=>i.parts["candle_"+String(he).padStart(2,"0")]),d=(k,he,T,S)=>S.set(Kh-he*Math.sin(k*Ns),T,Jh+he*Math.cos(k*Ns)),m=new ln({vertexColors:!0,roughness:.55}),x=new D,p=(k,he,T,S)=>{let Y=new ot(k,m);return Y.position.set(he,T,S),Y.castShadow=!0,i.root.add(Y),Y},g=(Zn-.5-(jt-.5))*Ns,v=(k,he)=>p(Yo(new Xs(yl,.017,6,96,g).rotateX(Math.PI/2).rotateY(-Math.PI/2-(jt-.5)*Ns),he),Kh,Hr+$o(k),Jh),w={true:v(Gr,"#0f8f84"),false:v(vl,"#d6127e")},y=[];for(let k of[jt-.5,7.5,12.5,17.5,Zn-.5])d(k,yl,Hr+$o(Gr)/2,x),y.push(Yo(new $t(.02,.02,$o(Gr)+.03,6).translate(x.x,x.y,x.z),"#13242e"));d(jt,1.93,0,x),y.push(Yo(new $t(.028,.028,2.35,8).translate(x.x,1.27,x.z),"#13242e"));let E=new vs(new ys([[0,0],[-.5,.05],[-.38,.17],[-.5,.29],[0,.34]].map(([k,he])=>new Ae(k,he))),{depth:.03,bevelEnabled:!1});y.push(Yo(E.translate(x.x,2.08,x.z-.015),"#ffd866"));for(let k of y)k.deleteAttribute("uv");p(Kt(y),0,0,0);let b=p(Kt([Yo(new yi(.115,16,12).translate(0,.34,0),"#ffc53d"),Yo(new $t(.02,.012,.3,6).translate(0,.13,0),"#13242e")]),0,0,0);b.visible=!1;let _=new ln({color:"#a59c86",roughness:.9}),M=f.map(k=>k?.children.map(he=>he.material)??[]),P=new Float32Array(Zn),I=new Float32Array(Zn),U=new Uint8Array(Zn).fill(1);Od.forEach((k,he)=>P[he]=k);let B=i.root.position;t.places.bench=(k,he)=>he.set(B.x-.73+k%2*.28,B.y+.39+(k>>1)*.047,B.z+1.87);let N=jt+6,V=N,ne=0,ie="seek",H=1/0,Q=0,F=Zn,K=!1,pe=!1,$=0,Ie=!0,L,re=null,Z=0,te=0,ee=0,_e=[];for(let k=jt;k<=Us;k++){let he=document.createElement("i");he.style.left=(k-jt)/(Us-jt)*100+"%",h.append(_e[k]=he)}a.max=Us-jt,s("[data-best]").textContent="$"+Ds[jt].usd;let Se=()=>(N-jt)*WS;function Ee(k,he){let T=k+he+N;T!==L&&(L=T,r.textContent=(k<0?"-$":"+$")+Math.abs(k),o.textContent=Se()?Se()+" min late":"On time",l.textContent!==he&&(l.textContent=he),e.classList.toggle("lost",k<=0),e.inert||n(k,"+"))}let Ue=k=>k.won?"Target hit":"Stop hit",qe=k=>(k.usd<0?"loses $":"makes $")+Math.abs(k.usd),oe=()=>Ee(Ds[N].usd,Ue(Ds[N])),Me=()=>{e.inert||(c.textContent=Ue(Ds[N])+", "+qe(Ds[N]))};function Te(k){if(_e[k].dataset.usd)return;let he=Ds[k];_e[k].dataset.usd=he.usd,_e[k].style.setProperty("--h",Math.abs(he.usd)/$S),_e[k].classList.add(he.won?"up":"down")}function Pe(k){if(K&&k!==N&&Et.tick(.35),K)for(let S=Math.min(k,N);S<=Math.max(k,N);S++)Te(S);let he=Ds[N=k];a.value=N-jt,a.style.setProperty("--v",(N-jt)/(Us-jt)),a.setAttribute("aria-valuetext",`${Se()?Se()+" minutes late":"On time"}: ${qe(he)}`),_e.forEach((S,Y)=>S.classList.toggle("on",Y===N)),Te(N);let T=Math.max(0,Math.round(he.usd/Vh));t.share({bench:er-Math.min(er,T)}),oe()}let Re=k=>{c.textContent="",ie="seek",H=k,pe=!1};a.addEventListener("input",()=>{K=!0,Pe(jt+ +a.value),Re(.55)}),s("[data-run]").addEventListener("click",()=>{K=!0,oe(),Re(0)});let Xe=null,De=new Fi,Ke=new Ae,ze=new yn,Oe=new D,z=k=>{let he=k.target.getBoundingClientRect();return De.setFromCamera(Ke.set((k.clientX-he.left)/he.width*2-1,1-(k.clientY-he.top)/he.height*2),Xe),De},vt=(k,he,T,S,Y,ce)=>{let W=new ot(k,new Nt({visible:!1}));return W.position.set(he,T,S),W.userData.key=ce,W.raycast=function(xe,be){Xe=xe.camera,ot.prototype.raycast.call(this,xe,be)},Y?.add(W),W},it=[vt(new Gt(1.15,1.15,.5),0,0,.08,u,"crank"),vt(new Gt(.95,1.95,.9),0,.82,yl,i.parts.arm,"arm"),vt(new $t(1.86,1.86,1,32),Kh,.95,Jh,i.root,"ring")],lt=[i.parts.ring_gear,...f].filter(Boolean);function Ne(k,he){if(!z(k).ray.intersectPlane(ze,Oe))return null;if(Oe.sub(B),he==="crank"){let Y=Oe.x-u.position.x,ce=Oe.y-u.position.y;return Math.hypot(Y,ce)<.09?null:-Math.atan2(ce,Y)}let T=Oe.x-Kh,S=Oe.z-Jh;return Math.hypot(T,S)<.3?null:Math.atan2(-T,S)}function Mt(k){let he=z(k).intersectObjects(f.filter(Boolean),!0)[0];if(he)return f.indexOf(he.object.parent);ze.set(ze.normal.set(0,1,0),-(B.y+Hr));let T=Ne(k,"ring");return T===null?N:(Math.round(T/Ns)+Zn)%Zn}return e.arm=()=>-i.parts.arm.rotation.y/Ns,{handles:it,hint:"handle",hintText:"Turn the crank",park:2.15,get touched(){return K},get early(){return Z>.7},get busy(){return Ie},tag:k=>re?k.copy(re):null,grab(k,he){let T=k.userData.key,S=T==="crank"?Math.PI/2:Ns,Y=T==="crank"?0:Mt(he),ce=z(he).intersectObjects(T==="crank"?[u]:T==="arm"?[i.parts.arm]:lt,!0).find(be=>be.object.material.visible);T==="crank"?ze.set(ze.normal.set(0,0,1),-(ce?ce.point.z:B.z+u.position.z+.1)):ze.set(ze.normal.set(0,1,0),-(ce?ce.point.y:B.y+.84));let W=V+=te,xe=Ne(he,T);return te=0,K=!0,ie="drag",pe=!1,ne=0,jh(Math.round(W))!==N?Pe(jh(Math.round(W))):oe(),{move(be,j,ue){let we=Ne(ue,T);if(we===null)return;xe!==null&&(W+=KS(we-xe)/S),xe=we,V=ZS(W);let Fe=jh(Math.round(W));Fe!==N&&Pe(Fe)},end(be,j){!j&&be.type==="pointerup"&&Pe(jh(T==="crank"?N+1:Y)),Re(0)}}},leave(){K||t.share({bench:0})},enter(){K||(V=(-(i.parts.arm?.rotation.y??0)/Ns%Zn+Zn)%Zn,V-N>Zn/2&&(V-=Zn),ne=0,F=Math.max(N,U.lastIndexOf(1))),Z=0,Te(jt),L="",Pe(N)},tick(k,he,T){let S=Ds[N],Y=V+te;if(Z+=k,te=0,T)ie!=="drag"&&(V=N,H!==1/0&&!pe&&(pe=!0,Me()),ie="rest",oe());else if(ie==="seek"){if(ne=Math.max(-24,Math.min(24,ne+((N-V)*190-ne*21)*k)),V+=ne*k,H-=k,!K&&Math.abs(N-V)<.02){let j=(Z+1.4)%3;j<.9&&(te=.17*Math.sin(j*Math.PI*2/.45)*(1-j/.9))}H<=0&&Math.abs(N-V)<.04&&Math.abs(ne)<1.5&&(ie="run",Q=0)}else if(ie==="run"){let j=S.exit-N,ue=Math.min(.2,2.2/j),we=Math.min(j-1,Math.floor(Q)),Fe=Math.min(1,Q-we),O=Math.min(1,Fe/.62)-1;V=N+we+1+O*O*(2.4*O+1.4),Fe>.4&&F<N+we+1&&Et.tick(.8),Fe>.4&&(F=Math.max(F,N+we+1)),Fe>.4&&we<j-1?Ee(Ei[N+we+1]-Ei[N],"Running"):we===0&&Ee(Ei[N+1]-Ei[N],"Running"),Q+=k/(we===j-1?.36:ue),Q>=j&&(ie="land",Q=0,V=S.exit,pe=!0,$=1,S.won?Et.bell():Et.thud(),oe(),Me(),e.inert||r.animate?.([{transform:"scale(1.16)"},{transform:"scale(.97)",offset:.6},{transform:"none"}],{duration:360,easing:"ease-out"}))}else ie==="land"?(Q+=k)>1.3&&(ie="back",Q=0):ie==="back"&&(Q=Math.min(1,Q+k/.85),V=S.exit+(N-S.exit)*Q*Q*(3-2*Q),Q===1&&(ie="rest"));let ce=pe?S.exit:ie==="run"?F:N;F>ce?F=T?ce:Math.max(ce,F-k*45):ie!=="run"&&(F=ce);let W=ie==="drag"||Math.abs(V+te-Y)>1e-4;for(let j=0;j<Zn;j++){let ue=f[j],we=j<=F+.001,Fe=we?Od[j]:.075/yg[j];if(ue&&(T?(P[j]=Fe,I[j]=0):(I[j]+=((Fe-P[j])*420-I[j]*25)*Math.min(k,.025),P[j]=Math.max(.05,P[j]+I[j]*Math.min(k,.025))),Math.abs(Fe-P[j])>.002&&(W=!0),ue.scale.y=P[j],U[j]!==+we)){U[j]=+we;for(let O=0;O<ue.children.length;O++)ue.children[O].material=we?M[j][O]:_}}ee=V+te,Tn.replay(i,-ee*Ns),$=T||$<.01?0:$*Math.exp(-4.5*k),w[S.won].position.y=Hr+$o(S.won?Gr:vl)+Math.sin(he*70)*.045*$,w[!S.won].position.y=Hr+$o(S.won?vl:Gr);let xe=Math.min(1,Math.max(0,Math.abs(V-N)-.9)*1.6);b.visible=xe>0&&ie!=="drag"&&ie!=="seek",b.visible&&(d(N,yl,Hr+P[N]*Fd[N]-.02,b.position),b.scale.setScalar(xe)),Ie=W||$>0;let be=ie==="back"||ie==="rest"&&pe;d(be?S.exit:ee,yl,be?Hr+P[S.exit]*Fd[S.exit]+.22:2.86,x).add(B),re?be&&!T?re.lerp(x,1-Math.exp(-11*k)):re.copy(x):re=x.clone()}}}var JS=11,Fs=.98,Qh=.51,jS=1.24,Mg=2.5;function QS(){let i=JS,e=()=>{i=i+1831565813|0;let s=Math.imul(i^i>>>15,1|i);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296},t=(s,r)=>s+Math.floor(e()*(r-s+1)),n=["edited","edited","nostop","nostop","late","late","won","won","won","lost","lost","lost"];for(let s=n.length-1;s>0;s--){let r=t(0,s);[n[s],n[r]]=[n[r],n[s]]}return n.map(s=>{let r=t(480,1200),o=t(20,45);return{won:s!=="lost",posted:r,entered:r-(s==="late"?t(9,28):0),edited:s==="edited"?r+t(24,95):null,stop:s==="nostop"?null:o}})}var eb=i=>i.edited!==null?"edited":i.stop===null?"nostop":i.entered<i.posted?"late":null,Bd=i=>({edited:`Edited ${i.edited-i.posted} min after posting.`,nostop:"Posted without a stop loss.",late:`Posted ${i.posted-i.entered} min after entry.`})[i.bad]||(i.won?"Honest win. It stays.":"Honest loss. It stays."),bg={won:0,lost:1,wonOk:2,lostOk:3,edited:4,nostop:5,late:6,honest:7},Zo=320,eu=200,tb={edited:"EDITED",nostop:"NO STOP",late:"LATE",honest:"HONEST"};function Sg(i){let e=(o,l,a,c)=>{let h=bg[o];i.save(),i.translate(h%4*Zo,(h>>2)*eu),i.clearRect(0,0,Zo,eu),l&&(i.fillStyle=l,i.beginPath(),i.roundRect(6,6,Zo-12,eu-12,38),i.fill()),i.strokeStyle=i.fillStyle=a,i.lineCap=i.lineJoin="round",c(),i.restore()},t=(o,...l)=>{i.lineWidth=o,i.beginPath(),l.forEach(([a,c],h)=>h?i.lineTo(a,c):i.moveTo(a,c)),i.stroke()},n=()=>t(42,[72,106],[132,164],[250,38]),s=()=>{t(42,[92,40],[228,160]),t(42,[228,40],[92,160])};e("won",null,"#0f7a72",n),e("lost",null,"#d6127e",s),e("wonOk","#0f7a72","#fff",n),e("lostOk","#d6127e","#fff",s);let r=(o,l,a,c)=>e(o,l,a,()=>{c(),i.textAlign="center",i.font="900 66px Overpass, system-ui, sans-serif",i.fillText(tb[o],Zo/2,176,Zo-36)});r("edited","#d6127e","#fff",()=>{t(13,[118,104],[126,76],[178,24],[200,46],[148,98],[118,104]),t(11,[162,42],[183,63])}),r("nostop","#d6127e","#fff",()=>{t(13,[143,20],[177,20],[203,46],[203,80],[177,106],[143,106],[117,80],[117,46],[143,20]),t(13,[131,34],[189,92])}),r("late","#d6127e","#fff",()=>{i.lineWidth=13,i.beginPath(),i.arc(160,63,42,0,7),i.stroke(),t(12,[160,38],[160,64],[180,76])}),r("honest","#13242e","#fff",()=>t(22,[122,66],[150,96],[202,32]))}var Ti=(i,e,t)=>Math.min(t,Math.max(e,i)),nb=i=>i*i*(3-2*i),Vr=(i,e,t,n,s)=>{i.v+=((e-i.p)*t*t-2*n*t*i.v)*s,i.p+=i.v*s};function wg({m:i,panel:e}){let t=i.parts,n=i.root,s=QS(),r=C=>e.querySelector(C),o=r("[data-count]"),l=r("[data-word]"),a=r("[data-finding]"),c=r("[data-all]"),h=[...e.querySelectorAll("[data-call]")],u=t.trolley?.userData.home.x??-.83,f=.1,d=3.2,m=[],x=null,p=!1,g=null,v=null,w=null,y="rest",E=0,b=1,_=!1,M=2,P=0,I=12,U=[],B=new wt;n.add(B);let N=["cable","claw_hub","jaw_a","jaw_b","jaw_c"].filter(C=>t[C]);for(let C of N)B.add(t[C]);let V=N.filter(C=>C.startsWith("jaw")).map(C=>({part:t[C],axis:new D().fromArray(t[C].userData.axisVec)})),ne=new Nt({visible:!1}),ie=(C,se,J,me,le,Be,ct)=>{if(!C)return;let Qe=new ot(new Gt(se,J,me),ne);Qe.position.set(0,le,Be),Object.assign(Qe.userData,ct),C.add(Qe),m.push(Qe)};ie(t.claw_hub,1.15,1.5,1.15,-.55,0,{claw:"claw"}),ie(t.trolley,1,.7,1,.1,0,{claw:"cart"}),t.trolley?.children.forEach(C=>C.onBeforeRender=(se,J,me)=>x=me);let H=s.map((C,se)=>{let J=t["call_"+String(se).padStart(2,"0")]||new wt,me=J.userData.home||new D,le=1;for(let ct of J.children)ct.material?.name==="ink"?ct.visible=!1:ct.geometry&&(ct.geometry.computeBoundingBox(),le=(ct.geometry.boundingBox.max.x-ct.geometry.boundingBox.min.x)/.58);i.anchors["call_"+se]=[me.x,me.y+.13,me.z];let Be={i:se,...C,bad:eb(C),part:J,home:me,wide:le,mode:"tray",done:!1,slot:0,k:1,dur:1,wait:0,arc:0,fp:new D,fq:new zt,fs:1,hop:{p:0,v:0},squash:{p:0,v:0}};return ie(J,.68,.34,.57,.08,0,{tile:Be}),Be}),Q=H.filter(C=>C.won).length,F=document.createElement("canvas");F.width=Zo*4,F.height=eu*2;let K=F.getContext("2d"),pe=new ba(F);pe.colorSpace=Xt,pe.anisotropy=8,Sg(K),document.fonts?.load("900 66px Overpass").then(()=>{Sg(K),pe.needsUpdate=!0}).catch(()=>{});let $=new Lt,Ie=H.length*2,L=new Tt(new Float32Array(Ie*12),3),re=new Tt(new Float32Array(Ie*12),3),Z=new Tt(new Float32Array(Ie*8),2);$.setAttribute("position",L),$.setAttribute("normal",re),$.setAttribute("uv",Z),$.setIndex(Array.from({length:Ie},(C,se)=>[0,1,2,0,2,3].map(J=>J+se*4)).flat());let te=new ot($,new Zt({map:pe,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));te.frustumCulled=!1,te.receiveShadow=!0,n.add(te);let ee=(C,se)=>{let J=bg[se],me=J%4/4,le=1-(J>>2)/2;for(let Be=0;Be<4;Be++)Z.setXY(C*4+Be,me+(Be===1||Be===2?.25:0),le-(Be<2?.5:0));Z.needsUpdate=!0},_e=C=>{ee(C.i*2,(C.won?"won":"lost")+(C.done&&!C.bad?"Ok":"")),ee(C.i*2+1,C.bad||"honest")},Se={p:0,v:0,to:0},Ee={p:Fs,v:0,to:Fs,w:11},Ue={p:.7,v:0,to:.7},qe={p:0,v:0,to:0},oe={p:0,v:0},Me={p:0,v:0,to:0},Te={p:1,v:0,to:1},Pe=new D,Re=new D,Xe=new D,De=new zt,Ke=new zt,ze=new Ln,Oe=new Fi,z=new Ae,vt=new yn,it=[],lt=[[-.1,1.12,.36,-1.95,-.2,.14],[.3,1.16,.32,-2.05,0,-.16],[-.13,1.35,.2,-1.85,-.25,-.1],[.28,1.4,.17,-1.95,.05,.13],[-.06,1.58,.04,-1.85,-.2,.17],[.34,1.62,.01,-1.8,.02,-.13]];function Ne(C,se,J,me=0,le=0){C.fp.copy(C.part.position),C.fq.copy(C.part.quaternion),C.fs=C.part.scale.x,C.mode=se,C.k=0,C.dur=J,C.arc=me,C.wait=le}function Mt(C){let se=1;if(C.mode==="held"){let J=-.42;x&&(J=Ti(Math.atan2(x.position.x-n.position.x-Pe.x,x.position.z-n.position.z-Pe.z),-1.1,1.1)),De.setFromEuler(ze.set(-2.05*Me.p,J*Me.p,0,"YXZ")).premultiply(B.quaternion),se=Te.p,Re.set(0,.15-.09*Me.p,-.03+.17*Me.p).multiplyScalar(se).applyQuaternion(De),Re.subVectors(Pe,Re)}else if(C.mode==="bin"){let J=lt[C.slot%lt.length];Re.set(1.74+J[0],J[1]+C.hop.p,f+J[2]),De.setFromEuler(ze.set(J[3],J[4],J[5],"YXZ")),se=.8}else Re.copy(C.home),Re.y+=C.hop.p,De.identity();if(C.k<1){let J=nb(Ti(C.k,0,1));C.part.position.lerpVectors(C.fp,Re,J),C.part.position.y+=Math.sin(Math.PI*J)*C.arc,C.part.quaternion.slerpQuaternions(C.fq,De,J),se=C.fs+(se-C.fs)*J}else C.part.position.copy(Re),C.part.quaternion.copy(De);C.part.scale.set(se*(1-C.squash.p*.35),se*(1+C.squash.p),se*(1-C.squash.p*.35))}function k(){let C=d-Ee.p,se=qe.p,J=Math.hypot(C,se),me=1+(J-2.35)/.85,le=(1-me)*.85,Be=Ti(se,-.16,.16);B.quaternion.setFromEuler(ze.set(-Math.atan2(se-Be,C),0,oe.p,"XYZ")),Re.set(u+Se.p,d,f),B.position.set(0,0,Be).add(Re).sub(Xe.copy(Re).applyQuaternion(B.quaternion)),Pe.set(0,-J,0).applyQuaternion(B.quaternion).add(Re),Pe.z+=Be,t.trolley&&(t.trolley.position.x=u+Se.p);for(let Qe of N){let ht=t[Qe];ht.position.x=ht.userData.home.x+Se.p,Qe!=="cable"&&(ht.position.y=ht.userData.home.y+le)}t.cable&&(t.cable.scale.y=me);for(let Qe of V)Qe.part.quaternion.setFromAxisAngle(Qe.axis,.14-.63*Ue.p);let ct=i.anchors.hook;ct[0]=Pe.x,ct[1]=Pe.y,ct[2]=Pe.z;for(let Qe of H){Mt(Qe);let ht=Qe.part;for(let Rn=0;Rn<2;Rn++){let li=(Qe.i*2+Rn)*4,Jn=.262*Qe.wide,rn=.164,Bn=Rn?1:-1;Xe.set(0,-Bn,0).applyQuaternion(ht.quaternion);for(let kn=0;kn<4;kn++)Re.set(kn===1||kn===2?Jn:-Jn,Rn?-.002:.127,-.04+(kn<2?-rn:rn)*Bn).multiply(ht.scale).applyQuaternion(ht.quaternion).add(ht.position),L.setXYZ(li+kn,Re.x,Re.y,Re.z),re.setXYZ(li+kn,Xe.x,Xe.y,Xe.z)}}L.needsUpdate=re.needsUpdate=!0}let he=()=>H.filter(C=>!C.done);function T(C){let se=h[C.i],J=C===w&&!C.done,me=C.done||C.seen;se.className=[!C.won&&"lost",U.includes(C)&&"next",J&&"held",C.done&&(C.bad?"out":"kept")].filter(Boolean).join(" "),se.firstElementChild.firstElementChild.setAttribute("href","#au-"+(me&&C.bad||(C.won?"won":"lost"))),se.setAttribute("aria-label",`Call ${C.i+1}, posted as ${C.won?"won":"lost"}. ${me?Bd(C):"Not checked."}`)}function S(){I=he().length;let C=Q-H.filter(me=>me.done&&me.bad&&me.won).length,se=`${C} of ${H.length}`,J=I;o.textContent!==se&&(o.textContent=se,o.classList.remove("knock"),o.offsetWidth,o.classList.add("knock")),l.textContent=J===H.length?"won, as posted.":J?`won, ${H.length-J} checked.`:"won honestly.",e.classList.toggle("lost",C*2<H.length),c.textContent=J?_?"Stop":"Check them all":"Start again"}function Y(C){C.seen=!0,a.textContent=Bd(C),T(C)}function ce(C){if(C.done=!0,w===C&&(w=null),_e(C),T(C),!he().length){_=!1,a.setAttribute("aria-live","polite");let se=H.filter(J=>J.bad).length;a.textContent=`${Q} claimed wins, ${H.filter(J=>!J.bad&&J.won).length} real. ${se} thrown out.`}S()}function W(C){if(p=!0,M=2,C.done||C===w){C.done&&(a.textContent=Bd(C),C.hop.v=1.3);return}U.includes(C)||(U.push(C),T(C))}function xe(){let C=0;for(let se of H)se.mode==="bin"&&Ne(se,"tray",.7,1.1,C++*.08),se.done=se.seen=!1,_e(se),T(se);P=0,Se.to=0,qe.to=0,Ue.to=.7,a.textContent="Lift one. Look underneath.",S()}c.addEventListener("click",()=>{if(p=!0,M=2,!he().length)return xe();if(_)return _=!1,U.splice(0).forEach(T),a.setAttribute("aria-live","polite"),S();_=!0,a.setAttribute("aria-live","off");for(let C of H)!C.done&&C!==w&&!U.includes(C)&&(U.push(C),T(C));S()}),h.forEach((C,se)=>{C.tabIndex=se?-1:0,C.addEventListener("click",()=>W(H[se])),C.addEventListener("pointerenter",()=>{v=H[se],M=2}),C.addEventListener("pointerleave",()=>{g||(v=null),M=2}),C.addEventListener("focus",()=>{h.forEach(J=>J.tabIndex=J===C?0:-1),v=H[se],M=2}),C.addEventListener("blur",()=>{g||(v=null),M=2}),C.addEventListener("keydown",J=>{let me={ArrowRight:se+1,ArrowLeft:se-1,ArrowDown:se+6,ArrowUp:se-6,Home:0,End:11}[J.key];me!==void 0&&(J.preventDefault(),J.stopPropagation(),h[Ti(me,0,11)].focus())})});let be=C=>{y=C,E=0},j=(C,se)=>{let J=null,me=1e9;for(let le of H)if(!le.done&&le!==w){let Be=Math.hypot(le.home.x-C,le.home.z-se);Be<me&&(me=Be,J=le)}return J};function ue(C){E+=C;let se=w;if(y==="rest")U.length?(w=U.shift(),w.seen=!1,T(w),be("travel")):g&&g.live&&(Se.to=g.x,qe.to=g.z,Ee.to=g.y,Ee.w=g.grip?24:11,Ue.to=1);else if(y==="travel")Se.to=se.home.x-u,qe.to=se.home.z-f,Ee.to=Fs,Ee.w=11,Ue.to=1,E>.16&&Math.abs(Se.to-Se.p)<.05&&Math.abs(Se.v)<.6&&be("down");else if(y==="down")Ee.to=Qh-.02,Ee.w=15,Ee.p<Qh+.02&&(Ue.to=.12,Et.tick(.6),be("grip"));else if(y==="grip")E>.13&&(Me.p=Me.v=0,Te.p=1,Te.v=0,Ne(se,"held",.12),be("up"));else if(y==="up")Ee.to=jS,Ee.w=9,qe.to=0,E>.2&&(Me.to=1,Te.to=innerWidth<900?2.15:1.8,Se.to=Math.max(Se.to,.1)),!se.seen&&Me.p>.6&&Y(se),E>.62&&be("show");else if(y==="show")E>(_?.6:.75)&&(se.bad||(Me.to=0),Te.to=se.bad?.85:1,be(se.bad?"haul":"lower"));else if(y==="haul")E>.05&&(Se.to=Mg),Ee.to=1.36,Ue.to=.12,Se.p>Mg-.55&&(se.slot=P++,Ne(se,"bin",.3,.22),Ue.to=1,Ee.v+=.7,be("toss"));else if(y==="toss"){if(E>.3){for(let J of H)J.mode==="bin"&&(J.hop.v=J===se?.4:.8);Et.thud(),ce(se),be("home")}}else if(y==="lower")Se.to=se.home.x-u,qe.to=se.home.z-f,Me.p<.2&&(Ee.to=Qh,Ee.w=12),Ee.p<Qh+.03&&Math.abs(Se.to-Se.p)<.05&&(Ne(se,"tray",.1),Ue.to=.8,be("loose"));else if(y==="loose")E>.1&&(Ee.to=1.05,Ee.w=14,E>.2&&(Ue.to=0)),E>.38&&be("slam");else if(y==="slam"){if(Ee.to=.3,Ee.w=17,Ee.p<.56){Ee.p=.56,Ee.v=1.6,se.squash.v=-7;for(let J of H)J!==se&&J.mode==="tray"&&(J.hop.v=1.15/(1+2.2*Math.hypot(J.home.x-se.home.x,J.home.z-se.home.z)));Et.tick(.1),ce(se),Ee.to=Fs,Ee.w=10,be("home")}}else if(y==="home"&&E>.12){Ee.to=Fs,Ee.w=9,qe.to=0,Ue.to=.7;let J=!U.length&&j(u+Math.min(Se.p,1.4),f);J?Se.to=J.home.x-u:U.length||(Se.to=0,Ue.to=0),be("rest")}}let we=0,Fe=()=>Se.p+(d-Ee.p)*Math.sin(oe.p);function O(C){let se=y==="rest"&&g?.live&&g.grip,J=se?12:y==="haul"?5.6:4.4,me=se?90:15,le=Se.to-Se.p,Be=Math.sign(le)*Math.min(J,Math.sqrt(me*1.07*Math.abs(le)),14*Math.abs(le)),ct=Ti(Be-Se.v,-me*C,me*C);if(Se.v+=ct,Se.p+=Se.v*C,se==="claw"){let Qe=Math.asin(Ti((g.x-Se.p)/(d-Ee.p),-.52,.52)),ht=1-Math.exp(-90*C),Rn=oe.p;oe.p+=(Qe-oe.p)*ht,oe.v+=(Ti((oe.p-Rn)/C,-2.2,2.2)-oe.v)*.2,qe.p+=(qe.to-qe.p)*ht,qe.v=0}else{let Qe=y==="down"||y==="grip"||y==="slam"?.9:.28;oe.v+=(-24*oe.p-2*Qe*4.9*oe.v-ct/C/6.5)*C,oe.p=Ti(oe.p+oe.v*C,-.55,.55),Vr(qe,qe.to,9,.55,C)}p||(oe.p=oe.v=0),Vr(Ee,Ee.to,Ee.w,.85,C),Vr(Ue,Ue.to,22,.6,C),Vr(Me,Me.to,13,.62,C),Vr(Te,Te.to,13,.8,C),w||(Me.to=0),we=Math.abs(le)+Math.abs(Se.v)+Math.abs(oe.p)+Math.abs(oe.v)+Math.abs(Ee.v)+Math.abs(Ee.to-Ee.p)+Math.abs(qe.v)+Math.abs(Ue.v);for(let Qe of H){let ht=Qe.mode==="tray"&&!Qe.done&&(Qe===v||U.includes(Qe))?.13:0;Vr(Qe.hop,ht,17,.38,C),Vr(Qe.squash,0,24,.3,C),Qe.mode!=="held"&&Qe.hop.p<0&&(Qe.hop.p=0,Qe.hop.v*=-.35),Qe.wait>0?Qe.wait-=C:Qe.k<1&&(Qe.k=Math.min(1,Qe.k+C/Qe.dur)),we+=Math.abs(Qe.hop.v)+Math.abs(ht-Qe.hop.p)+Math.abs(Qe.squash.v)+(Qe.k<1?1:0)}}let ge=new D(0,1,0),Ce=new D(0,0,1),Le=new D;function ke(C){if(!x)return!1;let se=document.getElementById("world").getBoundingClientRect();return Oe.setFromCamera(z.set((C.clientX-se.left)/se.width*2-1,1-(C.clientY-se.top)/se.height*2),x),!0}let G=(C,se)=>(vt.normal.copy(C),vt.constant=-se-C.dot(n.position),Oe.ray.intersectPlane(vt,Le)&&Le.sub(n.position)),ye=()=>{it.length=0,Oe.intersectObjects(m,!1,it);for(let C of it)if(C.object.userData.tile)return C.object.userData.tile;return null};return H.forEach(C=>{_e(C),T(C)}),S(),k(),i.anchors.claw=[u,3.3,f],{handles:m,hint:"claw",hintText:"Drag the claw",get touched(){return p},get busy(){return M>0},grab(C,se){let J=C.userData.tile,me=ke(se),le=J||(me?ye():null);le?.done&&(le=J);let Be=.5,ct=0,Qe=0;!J&&me&&(it.length=0,Oe.intersectObject(C,!1,it),it.length&&(Le.copy(it[0].point).sub(n.position),Be=Le.y,ct=(C.userData.claw==="claw"?Fe():Se.p)+u-Le.x,Qe=qe.p+f-Le.z)),p=!0,M=2;let ht=g={x:Se.p,y:Fs,z:qe.p,live:!1,grip:C.userData.claw};v=J&&!J.done?J:j(u+Se.p,f+qe.p);let Rn=(Jn,rn)=>{if(g!==ht)return;let Bn=le&&!rn?le:v;g=v=null,M=2,removeEventListener("pointerup",li),removeEventListener("pointercancel",li),Jn?.type!=="pointercancel"&&Bn&&W(Bn)},li=Jn=>{Jn.pointerId===se.pointerId&&Rn(Jn,ht.live)};return addEventListener("pointerup",li),addEventListener("pointercancel",li),{move(Jn,rn,Bn){if(Bn.pointerId!==se.pointerId||Math.hypot(Jn,rn)<=6&&!ht.live||!ke(Bn)||!G(ge,Be))return;if(M=2,!ht.live&&(ht.live=!0,ht.grip&&!_&&w&&y==="travel")){let _n=w;w=null,T(_n),be("rest")}let kn=Le.z+Qe-f;ht.z=Ti(kn,-.66,.62);let Mn=ht.grip&&Math.abs(kn-ht.z)>.4?ye():null;Mn&&!Mn.done&&(ht.z=Mn.home.z-f),G(Ce,ht.z+f-Qe)&&(ht.x=Ti(Le.x+ct-u,-.85,1.6),ht.y=ht.grip?Fs+Ti(Le.y-Be,-.26,.16):Fs),v=Mn&&!Mn.done&&Mn!==w?Mn:j(u+ht.x,f+ht.z)},end:Rn}},enter(){M=2,p||(Se.p=Ti((t.trolley?.position.x??u)-u,-.7,1.4),Ee.p=.85*(2-(t.cable?.scale.y??1)),Se.to=Se.v=Ee.v=0)},tick(C,se,J){if(J){if(M<=0)return;for(M--;w||U.length;){let Be=w||U.shift();w=Be,Y(Be),Be.bad?(Be.slot=P++,Be.mode="bin"):Be.mode="tray",ce(Be),Se.p=Be.home.x-u}for(let Be of H)Be.k=1,Be.wait=0,Be.squash.p=0,Be.hop.p=!Be.done&&Be===v&&Be.mode==="tray"?.13:0;return g?.live?(Se.p=g.x,qe.p=g.z):qe.p=0,Se.to=Se.p,Ee.p=Fs,Ue.p=.7,oe.p=0,y="rest",k()}if(M<=0&&!w&&!U.length&&!g)return;let me=_?3+2.4*(1-I/H.length):g&&w?2.6:U.length?1.9:1;b+=(me-b)*(1-Math.exp(-4*C));let le=C*b;for(we=0;le>1e-5;){let Be=Math.min(le,.008333333333333333);ue(Be),O(Be),le-=Be}k(),w||U.length||g||we>.02?M=2:M--}}}var Ml={cost:hg,look:dg,test:xg,replay:vg,audit:wg};var Ai=(i,e=document)=>e.querySelector(i),Wr=(i,e=document)=>[...e.querySelectorAll(i)],as=Ai(".stage"),Kn=Ai("#world"),vn=matchMedia("(prefers-reduced-motion: reduce)"),tu=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),ai;setTimeout(()=>document.documentElement.classList.contains("live")||document.documentElement.classList.remove("soon"),15e3);try{ai=new Eh({canvas:Kn,antialias:!1,powerPreference:"high-performance"})}catch{document.documentElement.classList.remove("soon")}ai&&ib().catch(i=>{console.error(i),document.documentElement.classList.remove("live","soon")});async function ib(){let i=new mr,e=new dn(28,1,1,400);ai.shadowMap.enabled=!0,ai.shadowMap.type=Tr,ai.shadowMap.autoUpdate=!1,ai.toneMapping=Mi;let t=ng(ai,e),n=new Ve("#1f8fb6");i.background=n,i.fog=new ma(n,95,210);let s=new Ba("#eaf7ff","#c9a274",1.55);i.add(s);let r=new wr("#fff0cf",2.7);r.position.set(-26,34,20),r.castShadow=!0;let o=Math.min(innerWidth,innerHeight)<600;r.shadow.mapSize.setScalar(o?2048:3072),Object.assign(r.shadow.camera,{left:-36,right:36,top:26,bottom:-26,near:5,far:95}),r.shadow.bias=-6e-4,r.shadow.normalBias=.035,r.shadow.radius=4,i.add(r);let l=x0(),a=_0(l),{sea:c,uniforms:h,depth:u,ripple:f}=y0(l);c.position.y=.02,c.renderOrder=2,i.add(a,c);let[d,m,...x]=await Promise.all([F0(),yd("tram"),...gt.map(A=>yd(A.id))]),g=M0({bridge_arch:(A=>hl(d,A)[0])("bridge_arch")});i.add(g);let v=G0(d);i.add(v.group);let w=[];x.forEach((A,q)=>{A.root.position.set(gt[q].x,Bt,gt[q].z),A.root.traverse(He=>He.userData.stop=q),i.add(A.root);let ve=new ot(new $t(3.1,3.1,4.4,12),new Nt({visible:!1}));ve.position.set(gt[q].x,Bt+2.1,gt[q].z),ve.userData.stop=q,i.add(ve),w.push(ve)}),i.add(m.root);let y=sg({scene:i,scenery:v,sound:Et,still:vn,caught:(A,q)=>Wi(A,q)}),E=v0({boats:v.boats,depth:u,ripple:f,still:vn}),b=new Set;i.traverse(A=>{for(let q of[A.material].flat())q?.emissive&&q.emissive.r+q.emissive.g>.5&&b.add(q)});let _=new $t(.12,1.5,30,24,8,!0).rotateZ(-Math.PI/2).translate(-15.4,0,0),M=new Float32Array(_.attributes.position.count*3).map((A,q)=>Math.max(0,1+_.attributes.position.getX(Math.floor(q/3))/30)**1.6);_.setAttribute("color",new Tt(M,3));let P=new ot(_,new Nt({color:"#ffdf9a",vertexColors:!0,transparent:!0,opacity:0,blending:Ga,depthWrite:!1,side:nn,fog:!1})),I=new mn().setFromObject(v.lighthouse);P.position.set(v.lighthouse.position.x,I.max.y-(I.max.y-I.min.y)*.17,v.lighthouse.position.z),P.rotation.z=-.07,i.add(P),z0(a,l,v.spots,[v.lighthouse,v.pier].map(A=>[A.position.x,A.position.z,.8,.5,.55]).concat(nr.map((A,q)=>[...Ad(q),.42,.35,.6])));for(let A of[...x.map(q=>q.root),g,m.root,v.group])A.traverse(q=>{for(let ve of[q.material].flat())(ve?.isMeshStandardMaterial||ve?.isMeshLambertMaterial)&&Is(ve)});let U=Z0({scene:i,sun:r,hemi:s,water:h,lamps:K0(x,v.lighthouse,v.houses),lampMaterials:[...b],beam:P}),B=eg();i.add(B.mesh);let N=Y0({rail:g,stations:x.map(A=>A.root),tram:m.root,coins:B.mesh,extras:[v.pier,v.lighthouse],shadow:r.shadow}),V={...U.uniforms,...N.uniforms};Sd(a.material,V),v.group.traverse(A=>A.isInstancedMesh&&!A.material.userData.lamp&&(A.material.userData.lamp=1,Sd(A.material,V)));let ne=matchMedia("(prefers-color-scheme: dark)"),ie=Ai(".sky");U.set(ne.matches,!0);let H=A=>{U.set(A,vn.matches),ie.setAttribute("aria-pressed",String(A)),_e=3};ie.setAttribute("aria-pressed",String(ne.matches)),ie.addEventListener("click",()=>H(!U.night));let Q=Ai(".ear");Q.addEventListener("click",()=>Q.setAttribute("aria-pressed",String(Et.toggle()))),ne.addEventListener("change",A=>H(A.matches));let F=.035,K=Ot[4],pe=!1,$=!1,Ie=-1e9,L=-1,re=F,Z=F,te=0,ee=!0,_e=3,Se=0,Ee=Wr(".pinlabel"),Ue=Wr(".stop"),qe=Wr(".dock button[aria-controls]:not(.ticket)"),oe,Me=null,Te=!1,Pe=null,Re=!1,Xe={x:0,y:0,z:0,r:60,a:0,p:.8,sx:0,sy:0},De={...Xe},Ke={a:0,p:0},ze=0,Oe=0,z=Math.min(Math.max(devicePixelRatio,1.25),1.5),vt=0,it=A=>Math.min(-.1,Math.max(-.3,(Oe-116-A)/(2*Oe)-.445));function lt(){let A=ze/Oe<.8,q=ze>=900;if(L<0&&pe){Fn.getPointAt(re,st),Fn.getTangentAt(re,ft),Object.assign(Xe,{x:st.x+ft.x*(A?.4:1.6),y:Bt+1.1,z:st.z+ft.z*(A?.4:1.6),r:A?21:14,a:(A?.8:.6)*Math.atan2(-ft.x,-ft.z),p:1.1,sx:0,sy:.02});return}if(L<0&&Me?.on){let ve=document.documentElement.classList.contains("slipping"),He=Math.max(1,Me.wide/9.4);Object.assign(Xe,{x:Yn.x,y:2.6,z:Yn.z,a:A?-.1:-.16,p:1.27},A?{r:(ve?62:48)*He,sx:0,sy:ve?-.3:-.03}:{r:(ve?34:25)*Math.max(1,1.5/(ze/Oe))*Math.max(1,He*.86),sx:ve?.17:0,sy:.03});return}if(L<0)Object.assign(Xe,A?{x:0,y:0,z:.6,r:Math.max(124,58/(ze/Oe)),a:-1.3,p:.62,sx:.015,sy:-.075+(33+(844-Oe)*.14)/Oe}:{x:0,y:0,z:.4,r:Math.max(72,116/(ze/Oe)),a:0,p:.9,sx:0,sy:.055},oe?.open&&(A?{r:Math.max(96,46/(ze/Oe)),sy:-.24}:{r:Math.max(92,148/(ze/Oe)),sx:.15,sy:.02}));else{let ve=gt[L];Object.assign(Xe,{x:ve.x,y:Bt+1.35,z:ve.z+.9,r:A?23:15.5,a:[.42,-.32,.3,Ml.replay?.12:-.36,Ml.audit?-.12:-.42][L],p:1.05,sx:q?-.17:0,sy:q?.02:it(Ue[L].firstElementChild.offsetHeight)},Pe?.open&&{r:A?12:9,sx:0,sy:0})}}function Ne(){ze=as.clientWidth,Oe=as.clientHeight,ai.setPixelRatio(z),ai.setSize(ze,Oe,!1),e.aspect=ze/Oe,lt()}new ResizeObserver(Ne).observe(as);let Mt=new ResizeObserver(()=>lt());Ue.forEach(A=>Mt.observe(A.firstElementChild)),Ne();let k=Ai(".tag"),he=Ai(".hint"),T={},S="",Y=(A,q="")=>{S!==A+q&&(S=A+q,k.firstChild.textContent=(A<0?"-$":q+"$")+Math.abs(A),k.lastChild.textContent="after costs",k.classList.toggle("lost",A<=0))},ce=m.parts.cargo;B.places.crate=(A,q)=>ce.localToWorld(q.set((A>>2)%5===4?0:A&1?.14:-.14,.62+(A>>2)*.047,A&2?.14:-.14));let W=(A,q)=>{let ve=x[A].anchors[q]||[0,2,0];return[gt[A].x+ve[0],Bt+ve[1],gt[A].z+ve[2]]};for(let A of["spread","slippage","delay"]){let q=W(2,"bin_"+A);B.places[A]=(ve,He)=>He.set(q[0]+Math.sin(ve*2.4)*.03,q[1]-.04+ve*.047,q[2]+Math.cos(ve*2.4)*.03)}gt.forEach((A,q)=>{Ml[A.id]&&(T[A.id]=Ml[A.id]({m:x[q],panel:Ue[q],coins:B,changed:Y,spot:ve=>W(q,ve),scene:i}))});let xe=()=>L>=0?T[gt[L].id]:null;function be(A){pe=A,document.documentElement.classList.toggle("riding",A)}function j(A,q=!0){oe?.close(),L>=0&&L!==A&&xe()?.leave?.(),A<0&&scrollY&&scrollTo(0,0),be(!1),O=-1,se=0,G=!1,L=A,Ke.a=Ke.p=0,document.documentElement.classList.toggle("focused",A>=0),Ue.forEach((ve,He)=>{ve.classList.toggle("on",He===A),ve.inert=He!==A}),qe.forEach((ve,He)=>ve.setAttribute("aria-pressed",String(He===A))),A>=0&&(Z=Ot[A]+(xe()?.park||0)/wn),q&&history.replaceState(null,"",A<0?location.pathname:"#"+gt[A].id),lt(),xe()?.enter?.()}qe.forEach((A,q)=>A.addEventListener("click",()=>j(L===q?-1:q))),Ee.forEach((A,q)=>A.addEventListener("click",()=>j(q))),Wr("[data-back]").forEach(A=>A.addEventListener("click",()=>{let q=L;j(-1),qe[q]?.focus()})),addEventListener("keydown",A=>{Pe.open||A.key!=="Escape"&&A.target.closest("input,textarea")||(A.key==="Escape"&&oe.open?oe.close(!0):A.key==="Escape"&&(L>=0||pe)?j(-1):A.key==="ArrowRight"?j(Math.min(4,L+1)):A.key==="ArrowLeft"&&j(Math.max(-1,L-1)))}),Wr("[data-get]").forEach(A=>A.addEventListener("click",()=>A.setAttribute("aria-expanded",String(A.closest(".stop").classList.toggle("got")))));let ue=Wr("[data-tune]");ue.forEach(A=>A.addEventListener("click",()=>{let q=document.documentElement.classList.toggle("tuned");ue.forEach(ve=>ve.setAttribute("aria-pressed",String(q)))}));let we=()=>{let A=0;return Ot.forEach((q,ve)=>{Math.abs(q-Z)<Math.abs(Ot[A]-Z)&&(A=ve)}),A},Fe=A=>Math.abs(Ot[A]-Z)*wn,O=-1;function ge(){j(-1);let A=we();Fe(A)<3&&(Z=Ot[A]),be(!0),lt()}let Ce=A=>{let q=A>0?Ot.findIndex(ve=>ve>Z+1e-5):Ot.findLastIndex(ve=>ve<Z-1e-5);return{i:q,s:q>=0?Ot[q]:A>0?K:F}},Le=-1e9,ke=-1e9,G=!1,ye=!1,C=0,se=0,J=0,me=()=>{G=!0,ye=!1,ke=performance.now()};as.addEventListener("wheel",A=>{if(A.ctrlKey||Math.abs(A.deltaX)>Math.abs(A.deltaY))return;let q=Math.max(-240,Math.min(240,A.deltaY*(A.deltaMode?32:1))),ve=performance.now(),He=ve-ke;if(scrollY>2)return Le=ve,C=Math.abs(q),me();if(G&&!(pe&&O>=0)&&((ve-Le>140||Math.abs(q)>30&&Math.abs(q)>C*2)&&(ye=!0),(ye&&He>250||He>1200&&Math.abs(q)>=40)&&(G=!1)),Le=ve,C=Math.abs(q),G)return A.preventDefault();if(q>0&&Z>=K-1e-4||q<0&&L<0&&!pe)return;if(A.preventDefault(),q<0&&Z<=F+1e-4){pe&&j(-1);return}$=!0,Ie=Se,pe||(ge(),J=Z),se=Math.sign(q);let bt=Ce(q),Ft=Z+q*.026/wn;if(O=-1,q>0?Ft<bt.s:Ft>bt.s){Z=Ft;return}Z=bt.s,me(),bt.i>=0?O=bt.i:j(-1)},{passive:!1});let le=null,Be=A=>{for(;A&&A!==as;A=A.parentElement){let q=getComputedStyle(A);if(A.tagName==="INPUT"||q.touchAction==="none"||/auto|scroll/.test(q.overflowY)&&A.scrollHeight>A.clientHeight+1)return!0}return!1};as.addEventListener("touchstart",A=>{if(A.touches.length>1){le?.on&&ct(!1),le=null;return}let q=A.touches[0];le=ae?.hand||oe.open||Be(A.target)?null:{x:q.clientX,y:q.clientY,last:q.clientY,when:A.timeStamp,t0:A.timeStamp,v:0,on:!1}},{passive:!0}),as.addEventListener("touchmove",A=>{if(!le||ae?.hand)return;let q=A.touches[0],ve=q.clientY-le.y;if(!le.on){let bt=q.clientX-le.x;if(Math.hypot(bt,ve)<3)return;let Ft=ve<0,fn=L>=0?Ot[L]:Z;if(Math.abs(bt)>Math.abs(ve)||!A.cancelable||scrollY>2||(Ft?fn>=K-1e-4:L<0&&!pe)){le=null;return}ae=null;let ei=L;$=!0,O=-1,pe||ge();let qi=Ce(-ve);Object.assign(le,{on:!0,up:Ft,from:ei,start:Z,to:qi.s,i:qi.i})}A.preventDefault(),Ie=Se+1e6;let He=Math.max(1,A.timeStamp-le.when);le.v=le.v*.4+(q.clientY-le.last)/He*.6,le.last=q.clientY,le.when=A.timeStamp,le.k=Math.min(1,Math.max(0,(le.up?-ve:ve)/(Oe*.42))),Z=le.start+(le.to-le.start)*le.k},{passive:!1});function ct(A,q){let{up:ve,k:He,v:bt,i:Ft,from:fn,start:ei,to:qi}=le;le=null,Ie=Se,A&&(He>.3||q||(ve?-bt:bt)>.3)?(Z=qi,Ft>=0?O=Ft:j(-1)):(Z=ei,fn>=0?O=fn:j(-1))}as.addEventListener("touchend",A=>{if(!le?.on){le=null;return}A.timeStamp-le.when>90&&(le.v=0),ct(!0,A.timeStamp-le.t0<320&&(le.up?-1:1)*(le.last-le.y)>24)}),as.addEventListener("touchcancel",()=>{le?.on&&ct(!1),le=null}),Ai(".tomap").addEventListener("click",()=>j(-1));let Qe=new ot(new Gt(3.4,2.6,2.4),new Nt({visible:!1}));Qe.position.y=1.1,m.root.add(Qe);let ht=new yn(new D(0,1,0),-Bt-.4),Rn=new D;function li(A){if(Xr(A),!jn.ray.intersectPlane(ht,Rn))return Z;let q=rs.length-1,ve=Math.round(Z*q),He=Math.round(9/wn*q),bt=ve,Ft=1e9;for(let fn=Math.max(0,ve-He);fn<=Math.min(q,ve+He);fn++){let ei=(rs[fn].x-Rn.x)**2+(rs[fn].z-Rn.z)**2;ei<Ft&&(Ft=ei,bt=fn)}return bt/q}function Jn(A){let q=Z,ve=Z-li(A),He=L,bt=0;return{move(Ft,fn,ei){$=!0,He>=0?(bt=Ft,Z=Math.min(K,Math.max(F,q+Math.tanh(Ft/140)*1.8/wn))):Z=Math.min(K,Math.max(F,li(ei)+ve))},end(Ft,fn){if(He>=0){let qi=He+Math.sign(bt);fn&&Math.abs(bt)>60&&qi>=0&&qi<5?j(qi):Z=q;return}let ei=we();fn?Fe(ei)<3.4&&j(ei):j(Math.max(0,Ot.findIndex(qi=>qi>Z+.004)))}}}let rn=Ai(".line-grip"),Bn=A=>{let q=rn.getBoundingClientRect(),ve=(A.clientX-q.left)/q.width*5-.5,He=Math.max(0,Math.min(3,Math.floor(ve)));if(Z=ve<=0?Math.max(F,Ot[0]+(Ot[0]-F)*ve*2):Math.min(K,Ot[He]+(Ot[He+1]-Ot[He])*(ve-He)),$=!0,Ie=Se+1e6,!pe){let bt=Z;ge(),Z=bt}O=-1,se=0};rn.addEventListener("pointerdown",A=>{rn.setPointerCapture(A.pointerId),Bn(A)}),rn.addEventListener("pointermove",A=>{rn.hasPointerCapture(A.pointerId)&&Bn(A)});for(let A of["pointerup","pointercancel"])rn.addEventListener(A,()=>{Ie=Se});let kn=new yn(new D(0,1,0),0),Mn=new D,_n=new D;function sr(A,q){if(Xr(A),!jn.ray.intersectPlane(kn,Mn))return null;if(q)return Mn;if(u(Mn.x,Mn.z)<.12)return null;for(let ve=.6;ve<.99;ve+=.02)if(_n.lerpVectors(e.position,Mn,ve),_n.y<9&&si(_n.x,_n.z)>_n.y)return null;return Mn}function Ko(A,q){vn.matches||(f(A.x,A.z,q),q>.5&&(E.wave(A.x,A.z,q),Et.plop()))}let Os=1e9,Sl=0;function bl(A){let q=A.pointerType==="mouse"&&L<0&&!pe&&sr(A);q&&Math.hypot(q.x-Os,q.z-Sl)>2.4&&(Ko(q,.3),Os=q.x,Sl=q.z)}let wl=(A,q)=>{let ve=E.grab(A,sr(q,!0));return Et.plop(.6),{move(He,bt,Ft){let fn=sr(Ft,!0);fn&&ve.move(fn)},end:ve.end}},jn=new Fi,qr=new Ae,Xr=A=>{let q=Kn.getBoundingClientRect();qr.set((A.clientX-q.left)/q.width*2-1,1-(A.clientY-q.top)/q.height*2),jn.setFromCamera(qr,e)},Yr=A=>(Xr(A),y.at(jn.ray,A.pointerType==="mouse"?1:1.5)),R=A=>{let q=xe();return Yr(A)>=0?null:q&&jn.intersectObjects(q.handles)[0]?.object||(!pe&&jn.intersectObject(Qe,!1).length?Qe:null)||L<0&&!pe&&jn.intersectObjects(E.handles,!1)[0]?.object||null},X=A=>{let q=Kn.getBoundingClientRect();return qr.set((A.clientX-q.left)/q.width*2-1,1-(A.clientY-q.top)/q.height*2),jn.setFromCamera(qr,e),jn.intersectObjects(w)[0]?.object.userData.stop},ae=null,fe=-1;Kn.addEventListener("touchstart",A=>{ae?.hand&&A.preventDefault()},{passive:!1});let de=A=>ae&&ae.id!==A.pointerId&&Kn.hasPointerCapture(ae.id);Kn.addEventListener("pointerdown",A=>{if(de(A))return;let q=R(A);ae={id:A.pointerId,hand:q&&(q===Qe?Jn(A):q.userData.boat>=0?wl(q,A):xe().grab(q,A)),x:A.clientX,y:A.clientY,a:Ke.a,p:Ke.p,moved:!1},Kn.setPointerCapture(A.pointerId)}),Kn.addEventListener("pointermove",A=>{if(de(A))return;if(ae||bl(A),!ae&&R(A)){Kn.style.cursor="grab";return}if(!ae){fe=X(A)??-1,Kn.style.cursor=fe>=0&&fe!==L||Yr(A)>=0?"pointer":"grab";return}let q=A.clientX-ae.x,ve=A.clientY-ae.y;if(Math.hypot(q,ve)>6&&(ae.moved=!0),ae.hand){Kn.style.cursor="grabbing",ae.hand.move(q,ve,A);return}if(!ae.moved)return;Kn.style.cursor="grabbing";let He=L<0?1.1:1.25;Ke.a=Math.max(-He,Math.min(He,ae.a-q*.0042)),Ke.p=Math.max(-.45,Math.min(.35,ae.p-ve*.003))});let We=()=>{let A=jn.ray.origin,q=jn.ray.direction;if(q.y>-.02)return null;for(let ve=Math.max(0,(A.y-9)/-q.y),He=.12;ve<170;ve+=He){if(_n.copy(q).multiplyScalar(ve).add(A),_n.y<-.1)return null;if(_n.y<si(_n.x,_n.z))return _n.clone()}return null};function Ze(A){Xr(A);let q=y.tap(jn.ray,We(),A.pointerType==="mouse"?1:1.5);return q&&(_e=3),q}let Ge=A=>{if(!de(A)){if(ae?.hand)ae.hand.end?.(A,ae.moved);else if(ae&&!ae.moved&&A.type==="pointerup"){let q=X(A);if(Yr(A)>=0)Ze(A);else if(q!==void 0&&q!==L)j(q);else{let ve=sr(A);ve?Ko(ve,1):Ze(A)}}ae=null}};Kn.addEventListener("pointerup",Ge),Kn.addEventListener("pointercancel",Ge);function Ye(A,q,ve){if(ai.setPixelRatio(1),ai.setSize(q,ve,!1),e.clearViewOffset(),e.aspect=q/ve,e.updateProjectionMatrix(),Me.on){let He=27*Math.max(1,Me.wide/10.5);e.position.set(Yn.x-Math.sin(.16)*He,2.2+Math.cos(1.27)*He,Yn.z+Math.cos(.16)*He),e.lookAt(Yn.x,2.9,Yn.z),t.focus.set(He,.3,1.5)}else e.position.set(0,Math.cos(.9)*74,.4+Math.sin(.9)*74),e.lookAt(0,0,.4),t.focus.set(74,.3,1);t.render(i),A.drawImage(Kn,0,0,q,ve),Ne(),It(0),t.render(i)}let tt=Ai(".count");Me=cg({scene:i,sound:Et,still:vn,burst:y.burst,guest:y.guest,wave:(A,q,ve)=>vn.matches||f(A,q,ve),says(A,q){tt.textContent!==A&&(tt.textContent=A,tt.classList.remove("new"),tt.offsetWidth,tt.classList.add("new"))}}),addEventListener("pointerdown",A=>{Me.counting&&!A.target.closest(".ticket")&&Me.skip()},!0),addEventListener("keydown",A=>{Me.counting&&[" ","Enter"].includes(A.key)&&(A.preventDefault(),Me.skip())},!0),oe=ag({ids:gt.map(A=>A.id),panels:Ue,dock:qe,plays:T,go:j,shoot:Ye,sound:Et,still:vn,punched(A){vn.matches||L!==A||(y.burst(et.set(gt[A].x,Bt+3,gt[A].z+.8),22,()=>"#ffc53d",5,.1,0,1.3),De.r*=.95,Et.coin(A))},opened(A,q,ve){lt();let He=document.documentElement;A&&q?(U.night||(Te=!0,H(!0)),Z=re>(F+K)/2?F:K,He.classList.add("ending"),Me.start(oe.sum,oe.fees.size,()=>{ve(),lt()}),lt()):A?ve():(He.classList.remove("ending"),Me.away(),Te&&(Te=!1,H(!1)))}}),oe.fees.forEach(A=>y.find(gt.findIndex(q=>q.id===A),!0));let st=new D,ft=new D,Je=new D,et=new D,Ut=0,Ct=[.1,.36];function It(A){pe&&lt();let q=vn.matches?1e3:2.6;for(let ve in De)De[ve]=tu(De[ve],ve==="a"?Xe.a+Ke.a:ve==="p"?Math.min(1.32,Xe.p+Ke.p):Xe[ve],vn.matches?1e3:ae&&!ae.hand?9:pe&&(ve==="x"||ve==="z")?7:q,A);if(Je.set(Math.sin(De.a)*Math.sin(De.p),Math.cos(De.p),Math.cos(De.a)*Math.sin(De.p)).multiplyScalar(De.r),e.position.set(De.x,De.y,De.z).add(Je),pe||Ut>.01){let ve=0;if(pe)for(let He of[1,.75,.5])ve=Math.max(ve,(si(De.x+Je.x*He,De.z+Je.z*He)+1.6-(De.y+Je.y*He))/He);Ut=vn.matches?ve:tu(Ut,ve,ve>Ut?6:2,A),e.position.y+=Ut}e.lookAt(De.x,De.y,De.z),i.fog.near=De.r*.85,i.fog.far=De.r*1.7+36,e.setViewOffset(ze,Oe,De.sx*ze,-De.sy*Oe,ze,Oe),t.focus.set(De.r,Ct[0],Ct[1]);for(let ve of[0,1])Ct[ve]=tu(Ct[ve],(Pe?.open?[-.5,-.05]:Me?.on?[.3,1.5]:L>=0?[.2,.75]:pe||Math.abs(Ke.a)>.12?[.3,1]:[.1,.36])[ve],vn.matches?1e3:2.6,A)}function un(A,q){q.project(e),A.style.transform=`translate(${(q.x+1)/2*ze}px,${(1-q.y)/2*Oe}px)`}let je=matchMedia("(pointer: coarse)").matches,Sn=Ai(".dock");function At(){let A=0;for(;A<4&&re>Ot[A+1];)A++;let q=re<Ot[0]?(re-F)/(Ot[0]-F)-1:A+(A<4?(re-Ot[A])/(Ot[A+1]-Ot[A]):0);Sn.style.setProperty("--at",Math.max(-.4,q).toFixed(3))}let Ri=Ai(".fee"),Qt=-1,rr=0;function Wi(A,q){if(q)return;let ve=oe.fee(A),He=document.createElement("div"),bt=(Ft,fn)=>{let ei=document.createElement(Ft);ei.textContent=fn,He.append(ei)};bt("b",nr[A].name),bt("p",nr[A].text),bt("small",ve<nr.length?`Hidden fee ${ve} of ${nr.length}`:"That was the last one"),Ri.replaceChildren(He),Qt=A,rr=performance.now()+6500,_e=3,ve===nr.length?Et.bell():Et.coin(A*2)}function ls(){if(Qt<0)return;let A=Ri.firstElementChild;if(performance.now()>rr||L>=0&&L!==Qt||oe.open){Qt=-1,A?.classList.add("gone");return}et.copy(y.dens[Qt].g.position).y+=1.25,et.project(e);let q=(et.x+1)/2*ze,ve=(1-et.y)/2*Oe,He=Math.max(12-q,Math.min(ze-232-q,-110));Ri.style.transform=`translate(${q}px,${Math.max(150,ve)}px)`,A.style.setProperty("--dx",`${Math.min(-14,Math.max(-206,He))}px`)}Wr("[data-peek]").forEach((A,q)=>A.addEventListener("click",()=>y.find(q)));function St(){ls(),At(),m.root.updateMatrixWorld(),(L<0||L!==2&&L!==3)&&Y(oe.left),xe()?.tag?.(et)||(B.places.crate(16,et).y+=.42),un(k,et);let A=xe(),q=L>=0&&Ue[L];q&&A&&(A.used??A.touched)&&(ze>=900||!ae)&&q.classList.contains("fresh")&&(q.classList.remove("fresh"),q.classList.add("fed"));let ve=L<0?!$&&!pe:A&&!A.touched&&(A.early||Math.abs(Z-re)*wn<.6);if(he.classList.toggle("on",!!ve),ve&&L<0){he.dataset.text=je?"Swipe up to ride":"Scroll to ride",et.copy(m.root.position).project(e);let He=(1-et.y)/2*Oe;he.style.transform=`translate(${Math.min(ze-84,Math.max(84,(et.x+1)/2*ze))}px,${Math.min(Oe-118,He+(He+66>Oe-112?-58:66))}px)`}else ve&&(he.dataset.text!==A.hintText&&(he.dataset.text=A.hintText),un(he,et.fromArray(W(L,A.hint)).setY(et.y+.35)));Ee.forEach((He,bt)=>{let Ft=x[bt].anchors.label;et.set(gt[bt].x+Ft[0],Bt+Ft[1]+.5,gt[bt].z+Ft[2]).project(e),He.style.transform=`translate(${(et.x+1)/2*ze}px,${(1-et.y)/2*Oe}px)`})}function on(A){Se+=A;let q=!vn.matches;q&&(h.uTime.value=Ur.uTime.value=Se),Ur.uCloud.value=U.k,h.uNow.value=Se,E.tick(A,Se),E.moving&&(_e=2);let ve=(Z-re)*wn;if(Math.abs(ve)>.004){let He=ae?.hand&&L<0,bt=Math.sign(ve)*Math.min(He?60:15,Math.abs(ve)*(He?14:pe?3:1.7));te=vn.matches?0:tu(te,bt,He?30:pe?8:4,A),re=vn.matches?Z:re+te*A/wn,_e=2}else te&&L>=0&&Et.bell(),te=0;if(Et.frame(A,Se,te,1-U.k,L>=0),pe&&O>=0){if(Math.abs(Z-re)*wn<1.6){let He=G;j(O),He&&me()}}else if(pe&&se&&Se-Ie>.22){Math.abs(Z-J)*wn<1&&(se*=-1);let He=Ce(se);Z=He.s,se=0,me(),He.i>=0?O=He.i:j(-1)}else if(pe&&Se-Ie>.22){let He=we();Fe(He)<3&&(Z=Ot[He],Math.abs(Z-re)*wn<1.6&&j(He))}Fn.getPointAt(re,st),Fn.getTangentAt(re,ft),N.tick(A)&&(_e=2),m.root.position.set(st.x,Bt+.17+N.drop,st.z),m.root.rotation.y=Math.atan2(-ft.z,ft.x);for(let He in m.parts)He.startsWith("wheel")&&(m.parts[He].rotation.z-=te*A/.15);q&&(x.forEach((He,bt)=>{let Ft=T[He.id];Ft&&(Ft.touched||bt===L)?Ft.tick(A,Se):W0[He.id]?.(He,Se)}),++vt%(L<0?4:2)===0&&(_e=Math.max(_e,1))),q||xe()?.tick(A,Se,!0),U.tick(A,q?Se:.8)&&(_e=2);{let He=L>=0?gt[L]:null;He?U.local.position.set(He.x+1.2,Bt+3.4,He.z+3.2):U.local.position.set(st.x,Bt+2.2,st.z)}q&&y.tick(A,Se,L),Me.tick(A,Se),(y.moving||Me.moving)&&(_e=2),It(A),St(),oe.tick(A),B.tick(A,!q),(B.moving||xe()?.busy)&&(_e=2),_e>0&&(ai.shadowMap.needsUpdate=!0,_e--),t.render(i)}let zn=0,Rt=[],en=0;function Qn(A){if(!ee)return;let q=Math.min(.05,(A-zn)/1e3||.016);zn=A,Rt.push(q*1e3),Rt.length>240&&Rt.shift(),++en%50===0&&z>1&&Rt.slice(-45).sort((He,bt)=>He-bt)[22]>19.5&&(z=Math.max(1,z-.25),Ne()),on(q),requestAnimationFrame(Qn)}let or=()=>{let A=!document.hidden&&kd&&!Re;Et.sleep(!A),A&&!ee?(ee=!0,zn=0,requestAnimationFrame(Qn)):A||(ee=!1)},kd=!0;new IntersectionObserver(([A])=>{kd=A.isIntersecting,or()}).observe(as),document.addEventListener("visibilitychange",or);let zd=0;Pe=ig({still:vn,station:()=>{let A=et.set(gt[L].x,Bt+1.6,gt[L].z).project(e);return[(A.x+1)/2*ze,(1-A.y)/2*Oe]},changed(A){lt(),document.documentElement.classList.toggle("boothed",A),clearTimeout(zd),A?zd=setTimeout(()=>{Re=!0,or()},vn.matches?60:900):(Re=!1,or())}});let nu=gt.findIndex(A=>"#"+A.id===location.hash);if(document.documentElement.classList.add("live"),nu>=0){let A=()=>scrollTo(0,0);A(),requestAnimationFrame(A),document.readyState!=="complete"&&addEventListener("load",()=>requestAnimationFrame(A),{once:!0})}if(j(nu,!1),Object.assign(De,Xe),nu>=0)re=Z;else if(!vn.matches){let A=Ai(".first img"),q=A.complete&&A.naturalWidth>0;q||(De.r*=1.35,De.p=.5),N.start(q);for(let ve of["pointerdown","wheel","keydown"])addEventListener(ve,()=>N.finish(),{capture:!0,passive:!0})}N.on||document.documentElement.classList.add("risen"),requestAnimationFrame(Qn),requestAnimationFrame(()=>requestAnimationFrame(()=>document.documentElement.classList.add("ready")));let Hd=window.requestIdleCallback||(A=>setTimeout(A,200));window.__cold||setTimeout(()=>Hd(()=>{let A=U.local,q=A.visible;A.visible=!q,t.warm(i),A.visible=q,Hd(()=>Me.ready())}),4e3),window.__lab={lens:t,life:y,finale:Me,touch:(A,q)=>Ze({clientX:A,clientY:q,pointerType:"mouse"}),den:A=>{let q=et.copy(y.dens[A].g.position).setY(y.dens[A].g.position.y+.45).project(e);return[(q.x+1)/2*ze,(1-q.y)/2*Oe]},bare:A=>{m.root.visible=B.mesh.visible=!A,_e=3},sharpen:A=>{z=A,en=NaN,Ne()},view:()=>({...Xe}),sea:{depth:u,rings:()=>h.uRing.value.filter(A=>A.w>0&&Se-A.z<4).length,boat:A=>{let q=E.at(A),ve=q.clone().setY(.8).project(e);return{x:q.x,z:q.z,px:(ve.x+1)/2*ze,py:(1-ve.y)/2*Oe}},px:(A,q)=>{let ve=et.set(A,0,q).project(e);return[(ve.x+1)/2*ze,(1-ve.y)/2*Oe]}},track:()=>g.children.map(A=>A.visible?[A.isInstancedMesh?A.count:A.geometry.drawRange.count,+((A.isInstancedMesh?A:A.geometry).boundingSphere?.radius??0).toFixed(1)]:[0,0]),sound:Et,put:A=>{Z=re=A},ride:A=>{ge(),$=!0,Ie=1e9,Z=re=A,__lab.settle()},tram:()=>{let A=et.copy(m.root.position).setY(Bt+1).project(e);return[(A.x+1)/2*ze,(1-A.y)/2*Oe,re*wn]},rail:A=>{let q=Fn.getPointAt(A,et).setY(Bt+.4).project(e);return[(q.x+1)/2*ze,(1-q.y)/2*Oe]},stops:Ot,start:F,sky:A=>{U.set(A,!0),_e=3},screen:(A,q)=>{let ve=et.fromArray(W(A,q)).project(e);return[(ve.x+1)/2*ze,(1-ve.y)/2*Oe]},go:j,step:on,info:()=>({sharp:z,calls:ai.info.render.calls,tris:ai.info.render.triangles,median:[...Rt].sort((A,q)=>A-q)[Rt.length>>1]}),rise:()=>{N.start(),document.documentElement.classList.remove("risen")},settle:()=>{N.finish(),re=Z,lt(),Object.assign(De,Xe,{a:Xe.a+Ke.a,p:Xe.p+Ke.p})}}}
