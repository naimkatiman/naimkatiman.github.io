/* three.js r188, MIT, https://threejs.org/license. Source: trading/_src/app */
var Cp=0,Gu=1,Ip=2;var Mr=1,Pp=2,To=3,Qi=0,Vn=1,nn=2,Sr=0,Ao=1,za=2,Vu=3,Wu=4,Lp=5;var br=100,Np=101,Dp=102,Up=103,Fp=104,Op=200,Bp=201,kp=202,zp=203,Xu=204,qu=205,Hp=206,Gp=207,Vp=208,Wp=209,Xp=210,qp=211,Yp=212,$p=213,Zp=214,Ql=0,ec=1,tc=2,io=3,nc=4,ic=5,so=6,sc=7,Rc=0,Kp=1,Jp=2,vi=0,Yu=1,$u=2,Zu=3,Ku=4,Ju=5,ju=6,Qu=7,wu="attached",jp="detached",ed=300,bs=301,Ws=302,Ha=303,Ga=304,$i=1e3,fi=1001,ro=1002,zt=1003,Ro=1004;var Va=1005;var Wt=1006,Cc=1007;var es=1008;var ei=1009,td=1010,nd=1011,Co=1012,Ic=1013,Ni=1014,Ln=1015,bn=1016,Pc=1017,Lc=1018,Er=1020,id=35902,sd=35899,rd=1021,od=1022,yi=1023,Zi=1026,ts=1027,Xs=1028,Nc=1029,ns=1030,Dc=1031;var Uc=1033,Wa=33776,Xa=33777,qa=33778,Ya=33779,Fc=35840,Oc=35841,Bc=35842,kc=35843,zc=36196,Hc=37492,Gc=37496,Vc=37488,Wc=37489,$a=37490,Xc=37491,qc=37808,Yc=37809,$c=37810,Zc=37811,Kc=37812,Jc=37813,jc=37814,Qc=37815,eh=37816,th=37817,nh=37818,ih=37819,sh=37820,rh=37821,oh=36492,ah=36494,lh=36495,ch=36283,hh=36284,Za=36285,uh=36286;var or=2300,ar=2301,Jl=2302,Tu=2303,Au=2400,Ru=2401,Cu=2402,Qp=2500;var ad=0,Ka=1,Io=2,em=3200;var Ja=0,tm=1,Es="",$t="srgb",zn="srgb-linear",ua="linear",Rt="srgb";var jl=7680;var nm=519,im=512,sm=513,rm=514,ld=515,om=516,am=517,cd=518,hd=519,ud=35044,dd=35048;var fd="300 es",pi=2e3,oo=2001;function fg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var pg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(pg.Float16Array=Float16Array);function mg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lm(){let i=ao("canvas");return i.style.display="block",i}var Lf={},lo=null;function da(...i){let e="THREE."+i.shift();lo?lo("log",e,...i):console.log(e,...i)}function cm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=cm(i);let e="THREE."+i.shift();if(lo)lo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=cm(i);let e="THREE."+i.shift();if(lo)lo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function mi(...i){let e=i.join(" ");e in Lf||(Lf[e]=!0,tt(...i))}function hm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var um={[Ql]:Ql,[tc]:so,[nc]:nc,[io]:ic,[ec]:ec,[so]:tc,[sc]:sc,[ic]:io},Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nf=1234567,aa=Math.PI/180,lr=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function pd(i,e){return(i%e+e)%e}function gg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function xg(i,e,t){return i!==e?(t-i)/(e-i):0}function la(i,e,t){return(1-t)*i+t*e}function _g(i,e,t,n){return la(i,e,1-Math.exp(-t*n))}function vg(i,e=1){return e-Math.abs(pd(i,e*2)-e)}function yg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Mg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Sg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function bg(i,e){return i+Math.random()*(e-i)}function Eg(i){return i*(.5-Math.random())}function wg(i){i!==void 0&&(Nf=i);let e=Nf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tg(i){return i*aa}function Ag(i){return i*lr}function Rg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Cg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ja(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ig(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function md(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=dh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function gd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=dh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Po={DEG2RAD:aa,RAD2DEG:lr,generateUUID:Di,clamp:pt,euclideanModulo:pd,mapLinear:gg,inverseLerp:xg,lerp:la,damp:_g,pingpong:vg,smoothstep:yg,smootherstep:Mg,randInt:Sg,randFloat:bg,randFloatSpread:Eg,seededRandom:wg,degToRad:Tg,radToDeg:Ag,isPowerOfTwo:Rg,ceilPowerOfTwo:Cg,floorPowerOfTwo:ja,setQuaternionFromProperEuler:Ig,normalize:gd,denormalize:md},Ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*x;p<0&&(d=-d,f=-f,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){let v=Math.acos(p),E=Math.sin(v);g=Math.sin(g*v)/E,a=Math.sin(a*v)/E,l=l*g+d*a,c=c*g+f*a,h=h*g+m*a,u=u*g+x*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+m*a,u=u*g+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Df.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Df.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kh.copy(this).projectOnVector(e),this.sub(Kh)}reflect(e){return this.sub(Kh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kh=new D,Df=new Bt,ht=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],p=s[3],g=s[6],v=s[1],E=s[4],y=s[7],w=s[2],b=s[5],_=s[8];return r[0]=o*x+a*v+l*w,r[3]=o*p+a*E+l*b,r[6]=o*g+a*y+l*_,r[1]=c*x+h*v+u*w,r[4]=c*p+h*E+u*b,r[7]=c*g+h*y+u*_,r[2]=d*x+f*v+m*w,r[5]=d*p+f*E+m*b,r[8]=d*g+f*y+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jh.makeScale(e,t)),this}rotate(e){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jh.makeRotation(-e)),this}translate(e,t){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jh=new ht,Uf=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ff=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pg(){let i={enabled:!0,workingColorSpace:zn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Rt&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(s.r=no(s.r),s.g=no(s.g),s.b=no(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Es?ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zn]:{primaries:e,whitePoint:n,transfer:ua,toXYZ:Uf,fromXYZ:Ff,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:Uf,fromXYZ:Ff,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),i}var gt=Pg();function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function no(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gr,rc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gr===void 0&&(Gr=ao("canvas")),Gr.width=e.width,Gr.height=e.height;let s=Gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ao("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ms(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ms(t[n]/255)*255):t[n]=ms(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lg=0,co=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jh(s[o].image)):r.push(jh(s[o]))}else r=jh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function jh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var Ng=0,Qh=new D,pn=class i extends Ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fi,s=fi,r=Wt,o=es,a=yi,l=ei,c=i.DEFAULT_ANISOTROPY,h=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Di(),this.name="",this.source=new co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qh).x}get height(){return this.source.getSize(Qh).y}get depth(){return this.source.getSize(Qh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ed)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $i:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $i:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=ed;pn.DEFAULT_ANISOTROPY=1;var mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,y=(f+1)/2,w=(g+1)/2,b=(h+d)/4,_=(u+x)/4,S=(m+p)/4;return E>y&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=_/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oc=class extends Ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new co(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends oc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fa=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ac=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var st=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,x,p)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vr.setFromMatrixColumn(e,0).length(),r=1/Vr.setFromMatrixColumn(e,1).length(),o=1/Vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dg,e,Ug)}lookAt(e,t,n){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Ds.crossVectors(n,oi),Ds.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Ds.crossVectors(n,oi)),Ds.normalize(),vl.crossVectors(oi,Ds),s[0]=Ds.x,s[4]=vl.x,s[8]=oi.x,s[1]=Ds.y,s[5]=vl.y,s[9]=oi.y,s[2]=Ds.z,s[6]=vl.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],v=n[3],E=n[7],y=n[11],w=n[15],b=s[0],_=s[4],S=s[8],P=s[12],I=s[1],U=s[5],O=s[9],L=s[13],q=s[2],V=s[6],Y=s[10],H=s[14],oe=s[3],B=s[7],J=s[11],me=s[15];return r[0]=o*b+a*I+l*q+c*oe,r[4]=o*_+a*U+l*V+c*B,r[8]=o*S+a*O+l*Y+c*J,r[12]=o*P+a*L+l*H+c*me,r[1]=h*b+u*I+d*q+f*oe,r[5]=h*_+u*U+d*V+f*B,r[9]=h*S+u*O+d*Y+f*J,r[13]=h*P+u*L+d*H+f*me,r[2]=m*b+x*I+p*q+g*oe,r[6]=m*_+x*U+p*V+g*B,r[10]=m*S+x*O+p*Y+g*J,r[14]=m*P+x*L+p*H+g*me,r[3]=v*b+E*I+y*q+w*oe,r[7]=v*_+E*U+y*V+w*B,r[11]=v*S+E*O+y*Y+w*J,r[15]=v*P+E*L+y*H+w*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],p=e[11],g=e[15],v=l*f-c*d,E=a*f-c*u,y=a*d-l*u,w=o*f-c*h,b=o*d-l*h,_=o*u-a*h;return t*(x*v-p*E+g*y)-n*(m*v-p*w+g*b)+s*(m*E-x*w+g*_)-r*(m*y-x*b+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],p=e[14],g=e[15],v=t*a-n*o,E=t*l-s*o,y=t*c-r*o,w=n*l-s*a,b=n*c-r*a,_=s*c-r*l,S=h*x-u*m,P=h*p-d*m,I=h*g-f*m,U=u*p-d*x,O=u*g-f*x,L=d*g-f*p,q=v*L-E*O+y*U+w*I-b*P+_*S;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/q;return e[0]=(a*L-l*O+c*U)*V,e[1]=(s*O-n*L-r*U)*V,e[2]=(x*_-p*b+g*w)*V,e[3]=(d*b-u*_-f*w)*V,e[4]=(l*I-o*L-c*P)*V,e[5]=(t*L-s*I+r*P)*V,e[6]=(p*y-m*_-g*E)*V,e[7]=(h*_-d*y+f*E)*V,e[8]=(o*O-a*I+c*S)*V,e[9]=(n*I-t*O-r*S)*V,e[10]=(m*b-x*y+g*v)*V,e[11]=(u*y-h*b-f*v)*V,e[12]=(a*P-o*U-l*S)*V,e[13]=(t*U-n*P+s*S)*V,e[14]=(x*E-m*w-p*v)*V,e[15]=(h*w-u*E+d*v)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,x=o*h,p=o*u,g=a*u,v=l*c,E=l*h,y=l*u,w=n.x,b=n.y,_=n.z;return s[0]=(1-(x+g))*w,s[1]=(f+y)*w,s[2]=(m-E)*w,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(d+g))*b,s[6]=(p+v)*b,s[7]=0,s[8]=(m+E)*_,s[9]=(p-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Vr.set(s[0],s[1],s[2]).length(),a=Vr.set(s[4],s[5],s[6]).length(),l=Vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ti.copy(this);let c=1/o,h=1/a,u=1/l;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=h,Ti.elements[5]*=h,Ti.elements[6]*=h,Ti.elements[8]*=u,Ti.elements[9]*=u,Ti.elements[10]*=u,t.setFromRotationMatrix(Ti),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=pi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===pi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===oo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=pi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===pi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===oo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vr=new D,Ti=new st,Dg=new D(0,0,0),Ug=new D(1,1,1),Ds=new D,vl=new D,oi=new D,Of=new st,Bf=new Bt,Pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Of.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Of,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bf.setFromEuler(this),this.setFromQuaternion(Bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fg=0,kf=new D,Wr=new Bt,ls=new st,yl=new D,Ko=new D,Og=new D,Bg=new Bt,zf=new D(1,0,0),Hf=new D(0,1,0),Gf=new D(0,0,1),Vf={type:"added"},kg={type:"removed"},Xr={type:"childadded",child:null},eu={type:"childremoved",child:null},tu=!0,nu=!0,tn=class i extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Pn,n=new Bt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new ht}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=tu,this.matrixWorldAutoUpdate=nu,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(zf,e)}rotateY(e){return this.rotateOnAxis(Hf,e)}rotateZ(e){return this.rotateOnAxis(Gf,e)}translateOnAxis(e,t){return kf.copy(e).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zf,e)}translateY(e){return this.translateOnAxis(Hf,e)}translateZ(e){return this.translateOnAxis(Gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yl.copy(e):yl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(Ko,yl,this.up):ls.lookAt(yl,Ko,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(ls),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vf),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kg),eu.child=e,this.dispatchEvent(eu),eu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vf),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,e,Og),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,Bg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nu=e}};tn.DEFAULT_UP=new D(0,1,0);var At=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},zg={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},er={h:0,s:0,l:0};function iu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=pd(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=iu(o,r,e+1/3),this.g=iu(o,r,e),this.b=iu(o,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let n=dm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}copyLinearToSRGB(e){return this.r=no(e.r),this.g=no(e.g),this.b=no(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return gt.workingToColorSpace(Cn.copy(this),e),Math.round(pt(Cn.r*255,0,255))*65536+Math.round(pt(Cn.g*255,0,255))*256+Math.round(pt(Cn.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=$t){gt.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,s=Cn.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(er),Ai.s===0&&(Ai.h=er.h),er.s===0&&(er.h=Ai.h);let n=la(Ai.h,er.h,t),s=la(Ai.s,er.s,t),r=la(Ai.l,er.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Ge;Ge.NAMES=dm;var pa=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cr=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ri=new D,cs=new D,su=new D,hs=new D,qr=new D,Yr=new D,Wf=new D,ru=new D,ou=new D,au=new D,lu=new mt,cu=new mt,hu=new mt,ma=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ri.subVectors(e,t),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ri.subVectors(s,t),cs.subVectors(n,t),su.subVectors(e,t);let o=Ri.dot(Ri),a=Ri.dot(cs),l=Ri.dot(su),c=cs.dot(cs),h=cs.dot(su),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hs.x),l.addScaledVector(o,hs.y),l.addScaledVector(a,hs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return lu.setScalar(0),cu.setScalar(0),hu.setScalar(0),lu.fromBufferAttribute(e,t),cu.fromBufferAttribute(e,n),hu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(lu,r.x),o.addScaledVector(cu,r.y),o.addScaledVector(hu,r.z),o}static isFrontFacing(e,t,n,s){return Ri.subVectors(n,t),cs.subVectors(e,t),Ri.cross(cs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),Ri.cross(cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qr.subVectors(s,n),Yr.subVectors(r,n),ru.subVectors(e,n);let l=qr.dot(ru),c=Yr.dot(ru);if(l<=0&&c<=0)return t.copy(n);ou.subVectors(e,s);let h=qr.dot(ou),u=Yr.dot(ou);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(qr,o);au.subVectors(e,r);let f=qr.dot(au),m=Yr.dot(au);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Yr,a);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return Wf.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(Wf,a);let g=1/(p+x+d);return o=x*g,a=d*g,t.copy(n).addScaledVector(qr,o).addScaledVector(Yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ci):Ci.fromBufferAttribute(r,o),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ml.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ml.copy(n.boundingBox)),Ml.applyMatrix4(e.matrixWorld),this.union(Ml)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Jo),Sl.subVectors(this.max,Jo),$r.subVectors(e.a,Jo),Zr.subVectors(e.b,Jo),Kr.subVectors(e.c,Jo),!uu(Hg,$r,Zr,Kr,Sl)))return!1;Us.subVectors(Zr,$r),Fs.subVectors(Kr,Zr),tr.subVectors($r,Kr);let t=[0,-Us.z,Us.y,0,-Fs.z,Fs.y,0,-tr.z,tr.y,Us.z,0,-Us.x,Fs.z,0,-Fs.x,tr.z,0,-tr.x,-Us.y,Us.x,0,-Fs.y,Fs.x,0,-tr.y,tr.x,0];return uu(t,$r,Zr,Kr,Sl)?(bl.crossVectors(Us,Fs),t=[bl.x,bl.y,bl.z],uu(t,$r,Zr,Kr,Sl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},us=[new D,new D,new D,new D,new D,new D,new D,new D],Ci=new D,Ml=new mn,$r=new D,Zr=new D,Kr=new D,Us=new D,Fs=new D,tr=new D,Jo=new D,Sl=new D,bl=new D,nr=new D,Hg=[1,0,0,0,1,0,0,0,1];function uu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){nr.fromArray(i,r);let a=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),l=e.dot(nr),c=t.dot(nr),h=n.dot(nr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ln=new D,El=new Ae,Gg=0,wt=class extends Ki{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ud,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?dh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)El.fromBufferAttribute(this,t),El.applyMatrix3(e),this.setXY(t,El.x,El.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):md(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gd(e,this.array)}};var fo=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var po=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vg=new mn,jo=new D,du=new D,jn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jo.subVectors(e,this.center);let t=jo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(jo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(du.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jo.copy(e.center).add(du)),this.expandByPoint(jo.copy(e.center).sub(du))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wg=0,di=new st,fu=new tn,Jr=new D,ai=new mn,Qo=new mn,Xi=new D,wl=new D,Tl=new D,Ct=class i extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fg(e)?po:fo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,n){return di.makeTranslation(e,t,n),this.applyMatrix4(di),this}scale(e,t,n){return di.makeScale(e,t,n),this.applyMatrix4(di),this}lookAt(e){return fu.lookAt(e),fu.updateMatrix(),this.applyMatrix4(fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(wl.addVectors(this.boundingBox.min,ai.min),Tl.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(wl),this.boundingBox.expandByPoint(Tl)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Qo.setFromBufferAttribute(a),this.morphTargetsRelative?(wl.addVectors(ai.min,Qo.min),Tl.addVectors(ai.max,Qo.max),ai.expandByPoint(wl),ai.expandByPoint(Tl)):(ai.expandByPoint(Qo.min),ai.expandByPoint(Qo.max))}ai.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Xi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xi.fromBufferAttribute(a,c),l&&(Jr.fromBufferAttribute(e,c),Xi.add(Jr)),s=Math.max(s,n.distanceToSquared(Xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new D,l[P]=new D;let h=new D,u=new D,d=new D,f=new Ae,m=new Ae,x=new Ae,p=new D,g=new D;function v(P,I,U){c[P]=c[I]=c[U]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,U),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,I),x.fromBufferAttribute(r,U),u.sub(h),d.sub(h),m.sub(f),x.sub(f);let O=1/(m.x*x.y-x.x*m.y);isFinite(O)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(O),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(O),a[P].add(p),a[I].add(p),a[U].add(p),l[P].add(g),l[I].add(g),l[U].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,I=E.length;P<I;++P){let U=E[P],O=U.start,L=U.count;for(let q=O,V=Math.min(e.count,O+L);q<V;q+=3)v(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let y=new D,w=new D,b=new D,_=new D;function S(P){b.fromBufferAttribute(s,P),_.copy(b);let I=a[P];y.copy(I),y.sub(b.multiplyScalar(b.dot(I))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),w.crossVectors(_,I);let O=w.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,O)}for(let P=0,I=n.count;P<I;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xi.fromBufferAttribute(e,t),Xi.normalize(),e.setXYZ(t,Xi.x,Xi.y,Xi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new wt(d,h,u)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},mo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ud,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Xf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Xf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Xf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var kn=new D,go=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?dh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){da("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){da("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):md(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gd(e,this.data.array)}},pu=new D,Xg=new D,qg=new ht,Mn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=pu.subVectors(n,t).cross(Xg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(pu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qg.getNormalMatrix(e),s=this.coplanarPoint(pu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Yg=0,Hn=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=Ao,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xu,this.blendDst=qu,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jl,this.stencilZFail=jl,this.stencilZPass=jl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ds=new D,mu=new D,Al=new D,Rl=new D,ks=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){mu.copy(e).add(t).multiplyScalar(.5),Al.copy(t).sub(e).normalize(),Rl.copy(this.origin).sub(mu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Al),a=Rl.dot(this.direction),l=-Rl.dot(Al),c=Rl.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(mu).addScaledVector(Al,d),f}intersectSphere(e,t){if(e.radius<0)return null;ds.subVectors(e.center,this.origin);let n=ds.dot(this.direction),s=ds.dot(ds)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,m=t.x-o.x,x=t.y-o.y,p=t.z-o.z,g=n.x-o.x,v=n.y-o.y,E=n.z-o.z,y=Math.abs(l),w=Math.abs(c),b=Math.abs(h),_,S,P,I,U,O,L,q,V,Y,H,oe;if(y>=w&&y>=b?(P=l,O=u,V=m,oe=g,l>=0?(_=c,S=h,I=d,U=f,L=x,q=p,Y=v,H=E):(_=h,S=c,I=f,U=d,L=p,q=x,Y=E,H=v)):w>=b?(P=c,O=d,V=x,oe=v,c>=0?(_=h,S=l,I=f,U=u,L=p,q=m,Y=E,H=g):(_=l,S=h,I=u,U=f,L=m,q=p,Y=g,H=E)):(P=h,O=f,V=p,oe=E,h>=0?(_=l,S=c,I=u,U=d,L=m,q=x,Y=g,H=v):(_=c,S=l,I=d,U=u,L=x,q=m,Y=v,H=g)),P===0)return null;let B=_/P,J=S/P,me=1/P,Ie=I-B*O,Ve=U-J*O,N=L-B*V,ie=q-J*V,ne=Y-B*oe,se=H-J*oe,Q=ne*ie-se*N,_e=Ie*se-Ve*ne,ye=N*Ve-ie*Ie;if(s){if(Q<0||_e<0||ye<0)return null}else if((Q<0||_e<0||ye<0)&&(Q>0||_e>0||ye>0))return null;let Ee=Q+_e+ye;if(Ee===0)return null;let De=me*(Q*O+_e*V+ye*oe);return(Ee>0?De<0:De>0)?null:this.at(De/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class extends Hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qf=new st,ir=new ks,Cl=new jn,Yf=new D,Il=new D,Pl=new D,Ll=new D,$f=new D,Zf=new D,Kf=new D,Nl=new Ae,Dl=new Ae,Ul=new Ae,gu=new mt,Fl=new mt,Jf=new D,Ol=new D,ot=class extends tn{constructor(e=new Ct,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Fl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(gu.fromBufferAttribute(o[c],t),a?Fl.addScaledVector(gu,u):Fl.addScaledVector(gu.sub(n),u))}n.add(Fl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(r),ir.copy(e.ray).recast(e.near),!(Cl.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Cl,Yf)===null||ir.origin.distanceToSquared(Yf)>(e.far-e.near)**2))&&(qf.copy(r).invert(),ir.copy(e.ray).applyMatrix4(qf),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ir)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=o[p.materialIndex],v=Math.max(p.start,f.start),E=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,w=E;y<w;y+=3){let b=a.getX(y),_=a.getX(y+1),S=a.getX(y+2);s=Bl(this,g,e,n,c,h,u,b,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let v=a.getX(p),E=a.getX(p+1),y=a.getX(p+2);s=Bl(this,o,e,n,c,h,u,v,E,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=o[p.materialIndex],v=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,w=E;y<w;y+=3){let b=y,_=y+1,S=y+2;s=Bl(this,g,e,n,c,h,u,b,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let v=p,E=p+1,y=p+2;s=Bl(this,o,e,n,c,h,u,v,E,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function $g(i,e,t,n,s,r,o,a){let l;if(e.side===Vn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Qi,a),l===null)return null;Ol.copy(a),Ol.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ol);return c<t.near||c>t.far?null:{distance:c,point:Ol.clone(),object:i}}function Bl(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Il),i.getVertexAttribute("position",l,Pl),i.getVertexAttribute("position",c,Ll);let h=$g(i,e,t,n,Il,Pl,Ll,Jf);if(h){let u=new D;ma.getBarycoord(Jf,Il,Pl,Ll,u),s&&(i.getVertexAttribute("uv",a,Nl),i.getVertexAttribute("uv",l,Dl),i.getVertexAttribute("uv",c,Ul),h.uv=new Ae().addScaledVector(Nl,u.x).addScaledVector(Dl,u.y).addScaledVector(Ul,u.z)),r&&(i.getVertexAttribute("uv1",a,Nl),i.getVertexAttribute("uv1",l,Dl),i.getVertexAttribute("uv1",c,Ul),h.uv1=new Ae().addScaledVector(Nl,u.x).addScaledVector(Dl,u.y).addScaledVector(Ul,u.z)),o&&(i.getVertexAttribute("normal",a,$f),i.getVertexAttribute("normal",l,Zf),i.getVertexAttribute("normal",c,Kf),h.normal=new D().addScaledVector($f,u.x).addScaledVector(Zf,u.y).addScaledVector(Kf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};ma.getNormal(Il,Pl,Ll,d.normal),h.face=d,h.barycoord=u}return h}var ea=new mt,jf=new mt,Qf=new mt,ep=new mt,ta=new mt,kl=new D,xu=new jn,tp=new st,_u=new ks,ga=class extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wu,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,kl),this.boundingBox.expandByPoint(kl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,kl),this.boundingSphere.expandByPoint(kl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xu.copy(this.boundingSphere),xu.applyMatrix4(s),e.ray.intersectsSphere(xu)!==!1&&(tp.copy(s).invert(),_u.copy(e.ray).applyMatrix4(tp),!(this.boundingBox!==null&&_u.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_u)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ta.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ta),n.x=ta.x,n.y=ta.y,n.z=ta.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jp?this.bindMatrixInverse.copy(this.bindMatrix).invert():tt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;jf.fromBufferAttribute(s.attributes.skinIndex,e),Qf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ea.copy(t),t.set(0,0,0,0)):(ea.set(t.x,t.y,t.z,1),t.set(0,0,0)),ea.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Qf.getComponent(r);if(o!==0){let a=jf.getComponent(r);ep.copy(ea).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(ep,o)}}return t.isVector4&&(t.w=ea.w),t.applyMatrix4(this.bindMatrixInverse)}},xo=class extends tn{constructor(){super(),this.isBone=!0,this.type="Bone"}},gi=class extends pn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=zt,h=zt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},np=new st,Zg=new st,xa=class i{constructor(e=[],t=[]){this.uuid=Di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){tt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new st;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Zg;np.multiplyMatrices(a,t[r]),np.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new gi(t,e,e,yi,Ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(tt("Skeleton: No bone found with UUID:",r),o=new xo),this.bones.push(o),this.boneInverses.push(new st().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},gs=class extends wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},jr=new st,ip=new st,zl=[],sp=new mn,Kg=new st,na=new ot,ia=new jn,rn=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,jr),sp.copy(e.boundingBox).applyMatrix4(jr),this.boundingBox.union(sp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,jr),ia.copy(e.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(n),e.ray.intersectsSphere(ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,jr),ip.multiplyMatrices(n,jr),na.matrixWorld=ip,na.raycast(e,zl);for(let o=0,a=zl.length;o<a;o++){let l=zl[o];l.instanceId=r,l.object=this,t.push(l)}zl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gi(new Float32Array(s*this.count),s,this.count,Xs,Ln));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},sr=new jn,Jg=new Ae(.5,.5),Hl=new D,zs=class{constructor(e=new Mn,t=new Mn,n=new Mn,s=new Mn,r=new Mn,o=new Mn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],v=r[12],E=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,g-m,w-v).normalize(),s[1].setComponents(c+o,f+h,g+m,w+v).normalize(),s[2].setComponents(c+a,f+u,g+x,w+E).normalize(),s[3].setComponents(c-a,f-u,g-x,w-E).normalize(),n)s[4].setComponents(l,d,p,y).normalize(),s[5].setComponents(c-l,f-d,g-p,w-y).normalize();else if(s[4].setComponents(c-l,f-d,g-p,w-y).normalize(),t===pi)s[5].setComponents(c+l,f+d,g+p,w+y).normalize();else if(t===oo)s[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){sr.center.set(0,0,0);let t=Jg.distanceTo(e.center);return sr.radius=.7071067811865476+t,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Hl.x=s.normal.x>0?e.max.x:e.min.x,Hl.y=s.normal.y>0?e.max.y:e.min.y,Hl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rp=new st,lc=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];rp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zs),n[s].setFromProjectionMatrix(rp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var _o=class extends Hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cc=new D,hc=new D,op=new st,sa=new ks,Gl=new jn,vu=new D,ap=new D,hr=class extends tn{constructor(e=new Ct,t=new _o){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)cc.fromBufferAttribute(t,s-1),hc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=cc.distanceTo(hc);e.setAttribute("lineDistance",new xt(n,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gl.copy(n.boundingSphere),Gl.applyMatrix4(s),Gl.radius+=r,e.ray.intersectsSphere(Gl)===!1)return;op.copy(s).invert(),sa.copy(e.ray).applyMatrix4(op);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,p=m-1;x<p;x+=c){let g=h.getX(x),v=h.getX(x+1),E=Vl(this,e,sa,l,g,v,x);E&&t.push(E)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(f),g=Vl(this,e,sa,l,x,p,m-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,p=m-1;x<p;x+=c){let g=Vl(this,e,sa,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Vl(this,e,sa,l,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(cc.fromBufferAttribute(a,s),hc.fromBufferAttribute(a,r),t.distanceSqToSegment(cc,hc,vu,ap)>n)return;vu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(vu);if(!(c<e.near||c>e.far))return{distance:c,point:ap.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var lp=new D,cp=new D,_a=class extends hr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)lp.fromBufferAttribute(t,s),cp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+lp.distanceTo(cp);e.setAttribute("lineDistance",new xt(n,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},va=class extends hr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},vo=class extends Hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hp=new st,Iu=new ks,Wl=new jn,Xl=new D,ya=class extends tn{constructor(e=new Ct,t=new vo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wl.copy(n.boundingSphere),Wl.applyMatrix4(s),Wl.radius+=r,e.ray.intersectsSphere(Wl)===!1)return;hp.copy(s).invert(),Iu.copy(e.ray).applyMatrix4(hp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let p=c.getX(m);Xl.fromBufferAttribute(u,p),up(Xl,p,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)Xl.fromBufferAttribute(u,m),up(Xl,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function up(i,e,t,n,s,r,o){let a=Iu.distanceSqToPoint(i);if(a<t){let l=new D;Iu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ma=class extends pn{constructor(e=[],t=bs,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sa=class extends pn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends pn{constructor(e,t,n=Ni,s,r,o,a=zt,l=zt,c,h=Zi,u=1){if(h!==Zi&&h!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new co(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ba=class extends Ii{constructor(e,t=Ni,n=bs,s,r,o=zt,a=zt,l,c=Zi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ea=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ht=class i extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2));function m(x,p,g,v,E,y,w,b,_,S,P){let I=y/_,U=w/S,O=y/2,L=w/2,q=b/2,V=_+1,Y=S+1,H=0,oe=0,B=new D;for(let J=0;J<Y;J++){let me=J*U-L;for(let Ie=0;Ie<V;Ie++){let Ve=Ie*I-O;B[x]=Ve*v,B[p]=me*E,B[g]=q,c.push(B.x,B.y,B.z),B[x]=0,B[p]=0,B[g]=b>0?1:-1,h.push(B.x,B.y,B.z),u.push(Ie/_),u.push(1-J/S),H+=1}}for(let J=0;J<S;J++)for(let me=0;me<_;me++){let Ie=d+me+V*J,Ve=d+me+V*(J+1),N=d+(me+1)+V*(J+1),ie=d+(me+1)+V*J;l.push(Ie,Ve,ie),l.push(Ve,N,ie),oe+=6}a.addGroup(f,oe,P),f+=oe,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var wa=class i extends Ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,h=new Ae;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(a,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Kt=class i extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],p=n/2,g=0;v(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(f,2));function v(){let y=new D,w=new D,b=0,_=(t-e)/n;for(let S=0;S<=r;S++){let P=[],I=S/r,U=I*(t-e)+e;for(let O=0;O<=s;O++){let L=O/s,q=L*l+a,V=Math.sin(q),Y=Math.cos(q);w.x=U*V,w.y=-I*n+p,w.z=U*Y,u.push(w.x,w.y,w.z),y.set(V,_,Y).normalize(),d.push(y.x,y.y,y.z),f.push(L,1-I),P.push(m++)}x.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let I=x[P][S],U=x[P+1][S],O=x[P+1][S+1],L=x[P][S+1];(e>0||P!==0)&&(h.push(I,U,L),b+=3),(t>0||P!==r-1)&&(h.push(U,O,L),b+=3)}c.addGroup(g,b,0),g+=b}function E(y){let w=m,b=new Ae,_=new D,S=0,P=y===!0?e:t,I=y===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,p*I,0),d.push(0,I,0),f.push(.5,.5),m++;let U=m;for(let O=0;O<=s;O++){let q=O/s*l+a,V=Math.cos(q),Y=Math.sin(q);_.x=P*Y,_.y=p*I,_.z=P*V,u.push(_.x,_.y,_.z),d.push(0,I,0),b.x=V*.5+.5,b.y=Y*.5*I+.5,f.push(b.x,b.y),m++}for(let O=0;O<s;O++){let L=w+O,q=U+O;y===!0?h.push(q,q+1,L):h.push(q+1,q,L),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ur=class i extends Kt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},uc=class i extends Ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let E=new D,y=new D,w=new D;for(let b=0;b<t.length;b+=3)f(t[b+0],E),f(t[b+1],y),f(t[b+2],w),l(E,y,w,v)}function l(v,E,y,w){let b=w+1,_=[];for(let S=0;S<=b;S++){_[S]=[];let P=v.clone().lerp(y,S/b),I=E.clone().lerp(y,S/b),U=b-S;for(let O=0;O<=U;O++)O===0&&S===b?_[S][O]=P:_[S][O]=P.clone().lerp(I,O/U)}for(let S=0;S<b;S++)for(let P=0;P<2*(b-S)-1;P++){let I=Math.floor(P/2);P%2===0?(d(_[S][I+1]),d(_[S+1][I]),d(_[S][I])):(d(_[S][I+1]),d(_[S+1][I+1]),d(_[S+1][I]))}}function c(v){let E=new D;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(v),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function h(){let v=new D;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let y=p(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;o.push(y,1-w)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){let E=o[v+0],y=o[v+2],w=o[v+4],b=Math.max(E,y,w),_=Math.min(E,y,w);b>.9&&_<.1&&(E<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,E){let y=v*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function m(){let v=new D,E=new D,y=new D,w=new D,b=new Ae,_=new Ae,S=new Ae;for(let P=0,I=0;P<r.length;P+=9,I+=6){v.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),b.set(o[I+0],o[I+1]),_.set(o[I+2],o[I+3]),S.set(o[I+4],o[I+5]),w.copy(v).add(E).add(y).divideScalar(3);let U=p(w);x(b,I+0,v,U),x(_,I+2,E,U),x(S,I+4,y,U)}}function x(v,E,y,w){w<0&&v.x===1&&(o[E]=v.x-1),y.x===0&&y.z===0&&(o[E]=w/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ae:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new st;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(pt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(pt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},yo=class extends li{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},dc=class extends yo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xd(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var dp=new D,fp=new D,yu=new xd,Mu=new xd,Su=new xd,Mo=class extends li{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(fp.subVectors(s[0],s[1]).add(s[0]),c=fp);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(dp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=dp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),yu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,p),Mu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,p),Su.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(yu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Mu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Su.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(yu.calc(l),Mu.calc(l),Su.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function jg(i,e){let t=1-i;return t*t*e}function Qg(i,e){return 2*(1-i)*i*e}function ex(i,e){return i*i*e}function ca(i,e,t,n){return jg(i,e)+Qg(i,t)+ex(i,n)}function tx(i,e){let t=1-i;return t*t*t*e}function nx(i,e){let t=1-i;return 3*t*t*i*e}function ix(i,e){return 3*(1-i)*i*i*e}function sx(i,e){return i*i*i*e}function ha(i,e,t,n,s){return tx(i,e)+nx(i,t)+ix(i,n)+sx(i,s)}var Ta=class extends li{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ha(e,s.x,r.x,o.x,a.x),ha(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fc=class extends li{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ha(e,s.x,r.x,o.x,a.x),ha(e,s.y,r.y,o.y,a.y),ha(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Aa=class extends li{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pc=class extends li{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends li{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ca(e,s.x,r.x,o.x),ca(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mc=class extends li{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ca(e,s.x,r.x,o.x),ca(e,s.y,r.y,o.y),ca(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(pp(a,l.x,c.x,h.x,u.x),pp(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},Pu=Object.freeze({__proto__:null,ArcCurve:dc,CatmullRomCurve3:Mo,CubicBezierCurve:Ta,CubicBezierCurve3:fc,EllipseCurve:yo,LineCurve:Aa,LineCurve3:pc,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:mc,SplineCurve:Ca}),gc=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Pu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},dr=class extends gc{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Aa(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ra(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ta(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s),new Ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ca(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new yo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hs=class extends dr{constructor(e){super(e),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new dr().fromJSON(s))}return this}};function rx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=fm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=hx(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ia(r,o,t,a,l,c,0),o}function fm(i,e,t,n,s){let r;if(s===Mx(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=mp(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=mp(o/n|0,i[o],i[o+1],r);return r&&So(r,r.next)&&(La(r),r=r.next),r}function fr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(So(t,t.next)||Zt(t.prev,t,t.next)===0)){if(La(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ia(i,e,t,n,s,r,o){if(!i)return;!o&&r&&mx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ax(i,n,s,r):ox(i)){e.push(l.i,i.i,c.i),La(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=lx(fr(i),e),Ia(i,e,t,n,s,r,2)):o===2&&cx(i,e,t,n,s,r):Ia(fr(i),e,t,n,s,r,1);break}}}function ox(i){let e=i.prev,t=i,n=i.next;if(Zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&ra(s,a,r,l,o,c,m.x,m.y)&&Zt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ax(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Zt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(h,u,d),x=Math.max(a,l,c),p=Math.max(h,u,d),g=Lu(f,m,e,t,n),v=Lu(x,p,e,t,n),E=i.prevZ,y=i.nextZ;for(;E&&E.z>=g&&y&&y.z<=v;){if(E.x>=f&&E.x<=x&&E.y>=m&&E.y<=p&&E!==s&&E!==o&&ra(a,h,l,u,c,d,E.x,E.y)&&Zt(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=f&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==o&&ra(a,h,l,u,c,d,y.x,y.y)&&Zt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=g;){if(E.x>=f&&E.x<=x&&E.y>=m&&E.y<=p&&E!==s&&E!==o&&ra(a,h,l,u,c,d,E.x,E.y)&&Zt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==o&&ra(a,h,l,u,c,d,y.x,y.y)&&Zt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function lx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!So(n,s)&&mm(n,t,t.next,s)&&Pa(n,s)&&Pa(s,n)&&(e.push(n.i,t.i,s.i),La(t),La(t.next),t=i=s),t=t.next}while(t!==i);return fr(t)}function cx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_x(o,a)){let l=gm(o,a);o=fr(o,o.next),l=fr(l,l.next),Ia(o,e,t,n,s,r,0),Ia(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function hx(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=fm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(xx(c))}s.sort(ux);for(let r=0;r<s.length;r++)t=dx(s[r],t);return t}function ux(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function dx(i,e){let t=fx(i,e);if(!t)return e;let n=gm(t,i);return fr(n,n.next),fr(t,t.next)}function fx(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(So(i,t))return t;do{if(So(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&pm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Pa(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&px(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function px(i,e){return Zt(i.prev,i,e.prev)<0&&Zt(e.next,i,i.next)<0}function mx(i,e,t,n){let s=i;do s.z===0&&(s.z=Lu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gx(s)}function gx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Lu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function xx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function pm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ra(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&pm(i,e,t,n,s,r,o,a)}function _x(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!vx(i,e)&&(Pa(i,e)&&Pa(e,i)&&yx(i,e)&&(Zt(i.prev,i,e.prev)||Zt(i,e.prev,e))||So(i,e)&&Zt(i.prev,i,i.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function So(i,e){return i.x===e.x&&i.y===e.y}function mm(i,e,t,n){let s=Yl(Zt(i,e,t)),r=Yl(Zt(i,e,n)),o=Yl(Zt(t,n,i)),a=Yl(Zt(t,n,e));return!!(s!==r&&o!==a||s===0&&ql(i,t,e)||r===0&&ql(i,n,e)||o===0&&ql(t,i,n)||a===0&&ql(t,e,n))}function ql(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Yl(i){return i>0?1:i<0?-1:0}function vx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&mm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Pa(i,e){return Zt(i.prev,i,i.next)<0?Zt(i,e,i.next)>=0&&Zt(i,i.prev,e)>=0:Zt(i,e,i.prev)<0||Zt(i,i.next,e)<0}function yx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function gm(i,e){let t=Nu(i.i,i.x,i.y),n=Nu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function mp(i,e,t,n){let s=Nu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function La(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Du=class{static triangulate(e,t,n=2){return rx(e,t,n)}},rr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];gp(e),xp(n,e);let o=e.length;t.forEach(gp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,xp(n,t[l]);let a=Du.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function gp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function xp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var pr=class i extends Ct{constructor(e=new Hs([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Sx,E,y=!1,w,b,_,S;if(g){E=g.getSpacedPoints(h),y=!0,d=!1;let re=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,re),b=new D,_=new D,S=new D}d||(p=0,f=0,m=0,x=0);let P=a.extractPoints(c),I=P.shape,U=P.holes;!rr.isClockWise(I)&&(I=I.reverse());for(let re=0,Te=U.length;re<Te;re++){let we=U[re];rr.isClockWise(we)&&(U[re]=we.reverse())}function L(re){let we=10000000000000001e-36,Ce=re[0];for(let Se=1;Se<=re.length;Se++){let Be=Se%re.length,ke=re[Be],Xe=ke.x-Ce.x,Oe=ke.y-Ce.y,Ze=Xe*Xe+Oe*Oe,W=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(Ce.x),Math.abs(Ce.y)),bt=we*W*W;if(Ze<=bt){re.splice(Be,1),Se--;continue}Ce=ke}}L(I),U.forEach(L);let q=U.length,V=I;for(let re=0;re<q;re++){let Te=U[re];I=I.concat(Te)}function Y(re,Te,we){return Te||at("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(Te,we)}let H=I.length;function oe(re,Te,we){let Ce,Se,Be,ke=re.x-Te.x,Xe=re.y-Te.y,Oe=we.x-re.x,Ze=we.y-re.y,W=ke*ke+Xe*Xe,bt=ke*Ze-Xe*Oe;if(Math.abs(bt)>Number.EPSILON){let Qe=Math.sqrt(W),ut=Math.sqrt(Oe*Oe+Ze*Ze),Ne=Te.x-Xe/Qe,yt=Te.y+ke/Qe,k=we.x-Ze/ut,he=we.y+Oe/ut,T=((k-Ne)*Ze-(he-yt)*Oe)/(ke*Ze-Xe*Oe);Ce=Ne+ke*T-re.x,Se=yt+Xe*T-re.y;let M=Ce*Ce+Se*Se;if(M<=2)return new Ae(Ce,Se);Be=Math.sqrt(M/2)}else{let Qe=!1;ke>Number.EPSILON?Oe>Number.EPSILON&&(Qe=!0):ke<-Number.EPSILON?Oe<-Number.EPSILON&&(Qe=!0):Math.sign(Xe)===Math.sign(Ze)&&(Qe=!0),Qe?(Ce=-Xe,Se=ke,Be=Math.sqrt(W)):(Ce=ke,Se=Xe,Be=Math.sqrt(W/2))}return new Ae(Ce/Be,Se/Be)}let B=[];for(let re=0,Te=V.length,we=Te-1,Ce=re+1;re<Te;re++,we++,Ce++)we===Te&&(we=0),Ce===Te&&(Ce=0),B[re]=oe(V[re],V[we],V[Ce]);let J=[],me,Ie=B.concat();for(let re=0,Te=q;re<Te;re++){let we=U[re];me=[];for(let Ce=0,Se=we.length,Be=Se-1,ke=Ce+1;Ce<Se;Ce++,Be++,ke++)Be===Se&&(Be=0),ke===Se&&(ke=0),me[Ce]=oe(we[Ce],we[Be],we[ke]);J.push(me),Ie=Ie.concat(me)}let Ve;if(p===0)Ve=rr.triangulateShape(V,U);else{let re=[],Te=[];for(let we=0;we<p;we++){let Ce=we/p,Se=f*Math.cos(Ce*Math.PI/2),Be=m*Math.sin(Ce*Math.PI/2)+x;for(let ke=0,Xe=V.length;ke<Xe;ke++){let Oe=Y(V[ke],B[ke],Be);_e(Oe.x,Oe.y,-Se),Ce===0&&re.push(Oe)}for(let ke=0,Xe=q;ke<Xe;ke++){let Oe=U[ke];me=J[ke];let Ze=[];for(let W=0,bt=Oe.length;W<bt;W++){let Qe=Y(Oe[W],me[W],Be);_e(Qe.x,Qe.y,-Se),Ce===0&&Ze.push(Qe)}Ce===0&&Te.push(Ze)}}Ve=rr.triangulateShape(re,Te)}let N=Ve.length,ie=m+x;for(let re=0;re<H;re++){let Te=d?Y(I[re],Ie[re],ie):I[re];y?(_.copy(w.normals[0]).multiplyScalar(Te.x),b.copy(w.binormals[0]).multiplyScalar(Te.y),S.copy(E[0]).add(_).add(b),_e(S.x,S.y,S.z)):_e(Te.x,Te.y,0)}for(let re=1;re<=h;re++)for(let Te=0;Te<H;Te++){let we=d?Y(I[Te],Ie[Te],ie):I[Te];y?(_.copy(w.normals[re]).multiplyScalar(we.x),b.copy(w.binormals[re]).multiplyScalar(we.y),S.copy(E[re]).add(_).add(b),_e(S.x,S.y,S.z)):_e(we.x,we.y,u/h*re)}for(let re=p-1;re>=0;re--){let Te=re/p,we=f*Math.cos(Te*Math.PI/2),Ce=m*Math.sin(Te*Math.PI/2)+x;for(let Se=0,Be=V.length;Se<Be;Se++){let ke=Y(V[Se],B[Se],Ce);_e(ke.x,ke.y,u+we)}for(let Se=0,Be=U.length;Se<Be;Se++){let ke=U[Se];me=J[Se];for(let Xe=0,Oe=ke.length;Xe<Oe;Xe++){let Ze=Y(ke[Xe],me[Xe],Ce);y?_e(Ze.x,Ze.y+E[h-1].y,E[h-1].x+we):_e(Ze.x,Ze.y,u+we)}}}ne(),se();function ne(){let re=s.length/3;if(d){let Te=0,we=H*Te;for(let Ce=0;Ce<N;Ce++){let Se=Ve[Ce];ye(Se[2]+we,Se[1]+we,Se[0]+we)}Te=h+p*2,we=H*Te;for(let Ce=0;Ce<N;Ce++){let Se=Ve[Ce];ye(Se[0]+we,Se[1]+we,Se[2]+we)}}else{for(let Te=0;Te<N;Te++){let we=Ve[Te];ye(we[2],we[1],we[0])}for(let Te=0;Te<N;Te++){let we=Ve[Te];ye(we[0]+H*h,we[1]+H*h,we[2]+H*h)}}n.addGroup(re,s.length/3-re,0)}function se(){let re=s.length/3,Te=0;Q(V,Te),Te+=V.length;for(let we=0,Ce=U.length;we<Ce;we++){let Se=U[we];Q(Se,Te),Te+=Se.length}n.addGroup(re,s.length/3-re,1)}function Q(re,Te){let we=re.length;for(;--we>=0;){let Ce=we,Se=we-1;Se<0&&(Se=re.length-1);for(let Be=0,ke=h+p*2;Be<ke;Be++){let Xe=H*Be,Oe=H*(Be+1),Ze=Te+Ce+Xe,W=Te+Se+Xe,bt=Te+Se+Oe,Qe=Te+Ce+Oe;Ee(Ze,W,bt,Qe)}}}function _e(re,Te,we){l.push(re),l.push(Te),l.push(we)}function ye(re,Te,we){De(re),De(Te),De(we);let Ce=s.length/3,Se=v.generateTopUV(n,s,Ce-3,Ce-2,Ce-1);qe(Se[0]),qe(Se[1]),qe(Se[2])}function Ee(re,Te,we,Ce){De(re),De(Te),De(Ce),De(Te),De(we),De(Ce);let Se=s.length/3,Be=v.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);qe(Be[0]),qe(Be[1]),qe(Be[3]),qe(Be[1]),qe(Be[2]),qe(Be[3])}function De(re){s.push(l[re*3+0]),s.push(l[re*3+1]),s.push(l[re*3+2])}function qe(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return bx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Pu[s.type]().fromJSON(s)),new i(n,e.options)}},Sx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ae(r,o),new Ae(a,l),new Ae(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ae(o,1-l),new Ae(c,1-u),new Ae(d,1-m),new Ae(x,1-g)]:[new Ae(a,1-l),new Ae(h,1-u),new Ae(f,1-m),new Ae(p,1-g)]}};function bx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var xs=class i extends uc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Na=class i extends Ct{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=pt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new D,d=new Ae,f=new D,m=new D,x=new D,p=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-p,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let v=0;v<=t;v++){let E=n+v*h*s,y=Math.sin(E),w=Math.cos(E);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*w,o.push(u.x,u.y,u.z),d.x=v/t,d.y=b/(e.length-1),a.push(d.x,d.y);let _=l[3*b+0]*y,S=l[3*b+1],P=l[3*b+0]*w;c.push(_,S,P)}}for(let v=0;v<t;v++)for(let E=0;E<e.length-1;E++){let y=E+v*e.length,w=y,b=y+e.length,_=y+e.length+1,S=y+1;r.push(w,b,S),r.push(_,S,b)}this.setIndex(r),this.setAttribute("position",new xt(o,3)),this.setAttribute("uv",new xt(a,2)),this.setAttribute("normal",new xt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Pi=class i extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let v=g*d-o;for(let E=0;E<c;E++){let y=E*u-r;m.push(y,-v,0),x.push(0,0,1),p.push(E/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let E=v+c*g,y=v+c*(g+1),w=v+1+c*(g+1),b=v+1+c*g;f.push(E,y,b),f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var xi=class i extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,d=new D,f=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let v=[],E=g/n,y=o+E*a,w=e*Math.cos(y),b=Math.sqrt(e*e-w*w),_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let P=S/t,I=s+P*r;u.x=-b*Math.cos(I),u.y=w,u.z=b*Math.sin(I),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(P+_,1-E),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let E=h[g][v+1],y=h[g][v],w=h[g+1][v],b=h[g+1][v+1];(g!==0||o>0)&&f.push(E,y,b),(g!==n-1||l<Math.PI)&&f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Gs=class i extends Ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new D,f=new D,m=new D;for(let x=0;x<=n;x++){let p=o+x/n*a;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,E=(s+1)*(x-1)+p,y=(s+1)*x+p;l.push(g,v,y),l.push(v,E,y)}this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function wr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(_p(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(_p(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Nn(i){let e={};for(let t=0;t<i.length;t++){let n=wr(i[t]);for(let s in n)e[s]=n[s]}return e}function _p(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ex(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _d(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var xm={clone:wr,merge:Nn},wx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends Hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wx,this.fragmentShader=Tx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wr(e.uniforms),this.uniformsGroups=Ex(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new st().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xc=class extends _i{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},on=class extends Hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ja,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gn=class extends on{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var cn=class extends Hn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ja,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Rc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_c=class extends Hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vc=class extends Hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Ax(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function vp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Rx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ji=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yc=class extends Ji{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Au,endingEnd:Au}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ru:r=e,a=2*t-n;break;case Cu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ru:o=e,l=2*n-t;break;case Cu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,p=x*m,g=-d*p+2*d*x-d*m,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,E=(-1-f)*p+(1.5+f)*x+.5*m,y=f*p-f*x;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+v*o[c+w]+E*o[l+w]+y*o[u+w];return r}},Mc=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Sc=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bc=class extends Ji{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),x=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*m;return r}let d=a*2,f=e-1;for(let m=0;m!==a;++m){let x=o[c+m],p=o[l+m],g=f*d+m*2,v=u[g],E=u[g+1],y=e*d+m*2,w=h[y],b=h[y+1],_=Ix(n,t,v,w,s);r[m]=_m(_,x,E,b,p)}return r}};function _m(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Cx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ix(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=_m(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Cx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bs(t,this.TimeBufferType),this.values=Bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bs(e.times,Array),values:Bs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),oa(e.settings)&&(n.settings={inTangents:Bs(e.settings.inTangents,Array),outTangents:Bs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case ar:t=this.InterpolantFactoryMethodLinear;break;case Jl:t=this.InterpolantFactoryMethodSmooth;break;case Tu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return ar;case this.InterpolantFactoryMethodSmooth:return Jl;case this.InterpolantFactoryMethodBezier:return Tu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;oa(this.settings)&&(yp(this.settings.inTangents,e),yp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;oa(this.settings)&&(Mp(this.settings.inTangents,e),Mp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){at("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&mg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Mp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=ar;var _s=class extends Qn{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=or;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};Da.prototype.ValueTypeName="color";var vs=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};vs.prototype.ValueTypeName="number";var Ec=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Bt.slerpFlat(r,0,o,c-a,o,c,l);return r}},ys=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ec(this.times,this.values,this.getValueSize(),e)}};ys.prototype.ValueTypeName="quaternion";ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Qn{constructor(e,t,n){super(e,t,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=or;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};Vs.prototype.ValueTypeName="vector";var Ua=class{constructor(e="",t=-1,n=[],s=Qp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Lx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Qn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Ax(l);l=vp(l,1,h),c=vp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new vs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Px(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vs;case"vector":case"vector2":case"vector3":case"vector4":return Vs;case"color":return Da;case"quaternion":return ys;case"bool":case"boolean":return _s;case"string":return Ms}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Lx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Px(i.type);if(i.times===void 0){let n=[],s=[];Rx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),oa(i.settings)&&(t.settings={inTangents:Bs(i.settings.inTangents,Float32Array),outTangents:Bs(i.settings.outTangents,Float32Array)}),t}var Yi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Sp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Sp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Sp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var wc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vm=new wc,ji=class{constructor(e){this.manager=e!==void 0?e:vm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ji.DEFAULT_MATERIAL_NAME="__DEFAULT";var fs={},Uu=class extends Error{constructor(e,t){super(e),this.response=t}},bo=class extends ji{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Yi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(fs[e]!==void 0){fs[e].push({onLoad:t,onProgress:n,onError:s});return}fs[e]=[],fs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&tt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=fs[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,p=new ReadableStream({start(g){v();function v(){u.read().then(({done:E,value:y})=>{if(E)g.close();else{x+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let b=0,_=h.length;b<_;b++){let S=h[b];S.onProgress&&S.onProgress(w)}g.enqueue(y),v()}},E=>{g.error(E)})}}});return new Response(p)}else throw new Uu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Yi.add(`file:${e}`,c);let h=fs[e];delete fs[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=fs[e];if(h===void 0)throw this.manager.itemError(e),c;delete fs[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qr=new WeakMap,Tc=class extends ji{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Qr.get(o);u===void 0&&(u=[],Qr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=ao("img");function l(){h(),t&&t(this);let u=Qr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Qr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Yi.remove(`image:${e}`);let d=Qr.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}Qr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Yi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Fa=class extends ji{constructor(e){super(e)}load(e,t,n,s){let r=new pn,o=new Tc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},mr=class extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Oa=class extends mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bu=new st,bp=new D,Ep=new D,Eo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bp.setFromMatrixPosition(e.matrixWorld),t.position.copy(bp),Ep.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ep),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){bu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===oo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$l=new D,Zl=new Bt,qi=new D,gr=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($l,Zl,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($l,Zl,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose($l,Zl,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($l,Zl,qi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Os=new D,wp=new Ae,Tp=new Ae,fn=class extends gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Os.x,Os.y).multiplyScalar(-e/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-e/Os.z)}getViewSize(e,t){return this.getViewBounds(e,wp,Tp),t.subVectors(Tp,wp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(aa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fu=class extends Eo{constructor(){super(new fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=lr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ba=class extends mr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Fu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ou=class extends Eo{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}},xr=class extends mr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ou}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},_r=class extends gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bu=class extends Eo{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vr=class extends mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Bu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ss=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Eu=new WeakMap,ka=class extends ji{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&tt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&tt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Eu.has(o)===!0?(s&&s(Eu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Yi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Eu.set(l,c),Yi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Yi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var eo=-90,to=1,wo=class extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(eo,to,e,t);s.layers=this.layers,this.add(s);let r=new fn(eo,to,e,t);r.layers=this.layers,this.add(r);let o=new fn(eo,to,e,t);o.layers=this.layers,this.add(o);let a=new fn(eo,to,e,t);a.layers=this.layers,this.add(a);let l=new fn(eo,to,e,t);l.layers=this.layers,this.add(l);let c=new fn(eo,to,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ac=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vd="\\[\\]\\.:\\/",Nx=new RegExp("["+vd+"]","g"),yd="[^"+vd+"]",Dx="[^"+vd.replace("\\.","")+"]",Ux=/((?:WC+[\/:])*)/.source.replace("WC",yd),Fx=/(WCOD+)?/.source.replace("WCOD",Dx),Ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yd),Bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yd),kx=new RegExp("^"+Ux+Fx+Ox+Bx+"$"),zx=["material","materials","bones","map"],Kl=["__proto__","constructor","prototype"],ku=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nx,"")}static parseTrackName(e){let t=kx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Kl.includes(n)||Kl.includes(t.objectIndex)||Kl.includes(s)||Kl.includes(r)){at("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){at("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=ku;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H1=new Float32Array(1);var Ap=new st,Li=class{constructor(e,t,n=0,s=1/0){this.ray=new ks(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ho,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ap.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ap),this}intersectObject(e,t=!0,n=[]){return zu(e,this,n,t),n.sort(Rp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)zu(e[s],this,n,t);return n.sort(Rp),n}};function Rp(i,e){return i.distance-e.distance}function zu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)zu(r[o],e,t,!0)}}var Hu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var ps=Hx();function Hx(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Gx(i){Math.abs(i)>65504&&tt("DataUtils.toHalfFloat(): Value out of range."),i=pt(i,-65504,65504),ps.floatView[0]=i;let e=ps.uint32View[0],t=e>>23&511;return ps.baseTable[t]+((e&8388607)>>ps.shiftTable[t])}function Vx(i){let e=i>>10;return ps.uint32View[0]=ps.mantissaTable[ps.offsetTable[e]+(i&1023)]+ps.exponentTable[e],ps.floatView[0]}var yr=class{static toHalfFloat(e){return Gx(e)}static fromHalfFloat(e){return Vx(e)}};function Md(i,e,t,n){let s=Wx(n);switch(t){case rd:return i*e;case Xs:return i*e/s.components*s.byteLength;case Nc:return i*e/s.components*s.byteLength;case ns:return i*e*2/s.components*s.byteLength;case Dc:return i*e*2/s.components*s.byteLength;case od:return i*e*3/s.components*s.byteLength;case yi:return i*e*4/s.components*s.byteLength;case Uc:return i*e*4/s.components*s.byteLength;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oc:case kc:return Math.max(i,16)*Math.max(e,8)/4;case Fc:case Bc:return Math.max(i,8)*Math.max(e,8)/2;case zc:case Hc:case Vc:case Wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gc:case $a:case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case eh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case th:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ih:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case oh:case ah:case lh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ch:case hh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Za:case uh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wx(i){switch(i){case ei:case td:return{byteLength:1,components:1};case Co:case nd:case bn:return{byteLength:2,components:1};case Pc:case Lc:return{byteLength:2,components:4};case Ni:case Ic:case Ln:return{byteLength:4,components:1};case id:case sd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function qx(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let x=d[f],p=d[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,x=d.length;m<x;m++){let p=d[m];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Yx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$x=`#ifdef USE_ALPHAHASH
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
#endif`,Zx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qx=`#ifdef USE_AOMAP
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
#endif`,e_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t_=`#ifdef USE_BATCHING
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
#endif`,n_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,o_=`#ifdef USE_IRIDESCENCE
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
#endif`,a_=`#ifdef USE_BUMPMAP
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
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,f_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,p_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,m_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,g_=`#define PI 3.141592653589793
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
} // validated`,x_=`vec3 transformedNormal = objectNormal;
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
#endif`,__=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S_="gl_FragColor = linearToOutputTexel( gl_FragColor );",b_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E_=`#ifdef USE_ENVMAP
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
#endif`,w_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,T_=`#ifdef USE_ENVMAP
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
#endif`,A_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R_=`#ifdef USE_ENVMAP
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
#endif`,C_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N_=`#ifdef USE_GRADIENTMAP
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
}`,D_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,B_=`#ifdef USE_ANISOTROPY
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
#endif`,k_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V_=`PhysicalMaterial material;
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
#endif`,W_=`uniform sampler2D dfgLUT;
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
}`,X_=`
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
#endif`,q_=`#if defined( RE_IndirectDiffuse )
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
#endif`,Y_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Z_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ev=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nv=`#if defined( USE_POINTS_UV )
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
#endif`,iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ov=`#if defined( USE_MORPHCOLORS )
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
#endif`,av=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lv=`#ifdef USE_MORPHTARGETS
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
#endif`,cv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mv=`#ifdef USE_NORMALMAP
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
#endif`,gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_v=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ev=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Av=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pv=`float getShadowMask() {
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
}`,Lv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nv=`#ifdef USE_SKINNING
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
#endif`,Dv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uv=`#ifdef USE_SKINNING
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
#endif`,Fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ov=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zv=`#ifdef USE_TRANSMISSION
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
#endif`,Hv=`#ifdef USE_TRANSMISSION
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yv=`uniform sampler2D t2D;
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zv=`uniform float backgroundBlurriness;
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
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jv=`#include <common>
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
}`,Qv=`#if DEPTH_PACKING == 3200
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
}`,ey=`#define DISTANCE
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
}`,ty=`#define DISTANCE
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`uniform float scale;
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
}`,ry=`uniform vec3 diffuse;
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
}`,oy=`#include <common>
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
}`,ay=`uniform vec3 diffuse;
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
}`,ly=`#define LAMBERT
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
}`,cy=`#define LAMBERT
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
}`,hy=`#define MATCAP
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
}`,uy=`#define MATCAP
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
}`,dy=`#define NORMAL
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
}`,fy=`#define NORMAL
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
}`,py=`#define PHONG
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
}`,my=`#define PHONG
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
}`,gy=`#define STANDARD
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
}`,xy=`#define STANDARD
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
}`,_y=`#define TOON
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
}`,vy=`#define TOON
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
}`,yy=`uniform float size;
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
}`,My=`uniform vec3 diffuse;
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
}`,Sy=`#include <common>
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
}`,by=`uniform vec3 color;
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
}`,Ey=`uniform float rotation;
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
}`,wy=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:Yx,alphahash_pars_fragment:$x,alphamap_fragment:Zx,alphamap_pars_fragment:Kx,alphatest_fragment:Jx,alphatest_pars_fragment:jx,aomap_fragment:Qx,aomap_pars_fragment:e_,batching_pars_vertex:t_,batching_vertex:n_,begin_vertex:i_,beginnormal_vertex:s_,bsdfs:r_,iridescence_fragment:o_,bumpmap_pars_fragment:a_,clipping_planes_fragment:l_,clipping_planes_pars_fragment:c_,clipping_planes_pars_vertex:h_,clipping_planes_vertex:u_,color_fragment:d_,color_pars_fragment:f_,color_pars_vertex:p_,color_vertex:m_,common:g_,defaultnormal_vertex:x_,displacementmap_pars_vertex:__,displacementmap_vertex:v_,emissivemap_fragment:y_,emissivemap_pars_fragment:M_,colorspace_fragment:S_,colorspace_pars_fragment:b_,envmap_fragment:E_,envmap_common_pars_fragment:w_,envmap_pars_fragment:T_,envmap_pars_vertex:A_,envmap_physical_pars_fragment:B_,envmap_vertex:R_,fog_vertex:C_,fog_pars_vertex:I_,fog_fragment:P_,fog_pars_fragment:L_,gradientmap_pars_fragment:N_,lightmap_pars_fragment:D_,lights_lambert_fragment:U_,lights_lambert_pars_fragment:F_,lights_pars_begin:O_,lights_toon_fragment:k_,lights_toon_pars_fragment:z_,lights_phong_fragment:H_,lights_phong_pars_fragment:G_,lights_physical_fragment:V_,lights_physical_pars_fragment:W_,lights_fragment_begin:X_,lights_fragment_maps:q_,lights_fragment_end:Y_,lightprobes_pars_fragment:$_,logdepthbuf_fragment:Z_,logdepthbuf_pars_fragment:K_,logdepthbuf_pars_vertex:J_,logdepthbuf_vertex:j_,map_fragment:Q_,map_pars_fragment:ev,map_particle_fragment:tv,map_particle_pars_fragment:nv,metalnessmap_fragment:iv,metalnessmap_pars_fragment:sv,morphinstance_vertex:rv,morphcolor_vertex:ov,morphnormal_vertex:av,morphtarget_pars_vertex:lv,morphtarget_vertex:cv,normal_fragment_begin:hv,normal_fragment_maps:uv,normal_pars_fragment:dv,normal_pars_vertex:fv,normal_vertex:pv,normalmap_pars_fragment:mv,clearcoat_normal_fragment_begin:gv,clearcoat_normal_fragment_maps:xv,clearcoat_pars_fragment:_v,iridescence_pars_fragment:vv,opaque_fragment:yv,packing:Mv,premultiplied_alpha_fragment:Sv,project_vertex:bv,dithering_fragment:Ev,dithering_pars_fragment:wv,roughnessmap_fragment:Tv,roughnessmap_pars_fragment:Av,shadowmap_pars_fragment:Rv,shadowmap_pars_vertex:Cv,shadowmap_vertex:Iv,shadowmask_pars_fragment:Pv,skinbase_vertex:Lv,skinning_pars_vertex:Nv,skinning_vertex:Dv,skinnormal_vertex:Uv,specularmap_fragment:Fv,specularmap_pars_fragment:Ov,tonemapping_fragment:Bv,tonemapping_pars_fragment:kv,transmission_fragment:zv,transmission_pars_fragment:Hv,uv_pars_fragment:Gv,uv_pars_vertex:Vv,uv_vertex:Wv,worldpos_vertex:Xv,background_vert:qv,background_frag:Yv,backgroundCube_vert:$v,backgroundCube_frag:Zv,cube_vert:Kv,cube_frag:Jv,depth_vert:jv,depth_frag:Qv,distance_vert:ey,distance_frag:ty,equirect_vert:ny,equirect_frag:iy,linedashed_vert:sy,linedashed_frag:ry,meshbasic_vert:oy,meshbasic_frag:ay,meshlambert_vert:ly,meshlambert_frag:cy,meshmatcap_vert:hy,meshmatcap_frag:uy,meshnormal_vert:dy,meshnormal_frag:fy,meshphong_vert:py,meshphong_frag:my,meshphysical_vert:gy,meshphysical_frag:xy,meshtoon_vert:_y,meshtoon_frag:vy,points_vert:yy,points_frag:My,shadow_vert:Sy,shadow_frag:by,sprite_vert:Ey,sprite_frag:wy},tl=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ma(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ht(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vn,blending:Sr});r.uniforms.tEquirect.value=t;let o=new ot(s,r),a=t.minFilter;return t.minFilter===es&&(t.minFilter=Wt),new wo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},mh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wo(1,10,null),this._boxMesh=new ot(new Ht(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===bs||e.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ym(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ym(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gh(i,e,t){return new tl(i,{minFilter:es,generateMipmaps:e,type:bn,colorSpace:zn,depthBuffer:t})}function No(i,e,t){return new _i({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:Vn,blending:Sr,depthTest:!1,depthWrite:!1})}function ym(i){return No(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mm(i){return No(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ty=256,Sm=256,Ay=512,Ed=class{constructor(e){this._cubeMapGenerator=new mh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ja(6/r),16),Ty),a=Math.min(2*o,Sm),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=gh(o,!1,!1),n.texture.minFilter=Wt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ry());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===bs||e.mapping===Ws?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ja(s),Sm),Ay);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ry(){return No("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var $e={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},ss={basic:{uniforms:Nn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Nn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Nn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Nn([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Nn([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new Ge(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Nn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Nn([$e.points,$e.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Nn([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Nn([$e.common,$e.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Nn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Nn([$e.sprite,$e.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Nn([$e.common,$e.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Nn([$e.lights,$e.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};ss.physical={uniforms:Nn([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var fh={r:0,b:0,g:0},Cy=new st,Gm=new ht;Gm.set(-1,0,0,0,1,0,0,0,1);function Iy(i,e,t,n,s,r){let o=new Ge(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let _=b.mapping;(_===bs||_===Ws||_===Ha||_===Ga)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=e.get(b)}return b}function p(w){let b=w.background,_=f.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(w,_));let S=w.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==S){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new Ed(i)),_.renderTarget=m.fromTexture(b,S,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function g(w){let b=!1,_=x(w);_===null?E(o,a):_&&_.isColor&&(E(_,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new ot(new Ht(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:wr(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gm),c.material.toneMapped=gt.getTransfer(_.colorSpace)!==Rt,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ot(new Pi(2,2),new _i({name:"BackgroundMaterial",uniforms:wr(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=gt.getTransfer(_.colorSpace)!==Rt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function E(w,b){w.getRGB(fh,_d(i)),t.buffers.color.setClear(fh.r,fh.g,fh.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,E(o,a)},render:g,addToRenderList:v,dispose:y}}function Py(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(U,O,L,q,V){let Y=!1,H=u(U,q,L,O);r!==H&&(r=H,c(r.object)),Y=f(U,q,L,V),Y&&m(U,q,L,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(U,O,L,q),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,O,L,q){let V=q.wireframe===!0,Y=n[O.id];Y===void 0&&(Y={},n[O.id]=Y);let H=U.isInstancedMesh===!0?U.id:0,oe=Y[H];oe===void 0&&(oe={},Y[H]=oe);let B=oe[L.id];B===void 0&&(B={},oe[L.id]=B);let J=B[V];return J===void 0&&(J=d(l()),B[V]=J),J}function d(U){let O=[],L=[],q=[];for(let V=0;V<t;V++)O[V]=0,L[V]=0,q[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:q,object:U,attributes:{},index:null}}function f(U,O,L,q){let V=r.attributes,Y=O.attributes,H=0,oe=L.getAttributes();for(let B in oe)if(oe[B].location>=0){let me=V[B],Ie=Y[B];if(Ie===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(Ie=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(Ie=U.instanceColor)),me===void 0||me.attribute!==Ie||Ie&&me.data!==Ie.data)return!0;H++}return r.attributesNum!==H||r.index!==q}function m(U,O,L,q){let V={},Y=O.attributes,H=0,oe=L.getAttributes();for(let B in oe)if(oe[B].location>=0){let me=Y[B];me===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(me=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(me=U.instanceColor));let Ie={};Ie.attribute=me,me&&me.data&&(Ie.data=me.data),V[B]=Ie,H++}r.attributes=V,r.attributesNum=H,r.index=q}function x(){let U=r.newAttributes;for(let O=0,L=U.length;O<L;O++)U[O]=0}function p(U){g(U,0)}function g(U,O){let L=r.newAttributes,q=r.enabledAttributes,V=r.attributeDivisors;L[U]=1,q[U]===0&&(i.enableVertexAttribArray(U),q[U]=1),V[U]!==O&&(i.vertexAttribDivisor(U,O),V[U]=O)}function v(){let U=r.newAttributes,O=r.enabledAttributes;for(let L=0,q=O.length;L<q;L++)O[L]!==U[L]&&(i.disableVertexAttribArray(L),O[L]=0)}function E(U,O,L,q,V,Y,H){H===!0?i.vertexAttribIPointer(U,O,L,V,Y):i.vertexAttribPointer(U,O,L,q,V,Y)}function y(U,O,L,q){x();let V=q.attributes,Y=L.getAttributes(),H=O.defaultAttributeValues;for(let oe in Y){let B=Y[oe];if(B.location>=0){let J=V[oe];if(J===void 0&&(oe==="instanceMatrix"&&U.instanceMatrix&&(J=U.instanceMatrix),oe==="instanceColor"&&U.instanceColor&&(J=U.instanceColor)),J!==void 0){let me=J.normalized,Ie=J.itemSize,Ve=e.get(J);if(Ve===void 0)continue;let N=Ve.buffer,ie=Ve.type,ne=Ve.bytesPerElement,se=ie===i.INT||ie===i.UNSIGNED_INT||J.gpuType===Ic;if(J.isInterleavedBufferAttribute){let Q=J.data,_e=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,ye=J.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let Ee=0;Ee<B.locationSize;Ee++)g(B.location+Ee,Q.meshPerAttribute);U.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ee=0;Ee<B.locationSize;Ee++)p(B.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,N);for(let Ee=0;Ee<B.locationSize;Ee++)E(B.location+Ee,Ie/B.locationSize,ie,me,_e*ne,(ye+Ie/B.locationSize*Ee)*ne,se)}else{if(J.isInstancedBufferAttribute){for(let Q=0;Q<B.locationSize;Q++)g(B.location+Q,J.meshPerAttribute);U.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Q=0;Q<B.locationSize;Q++)p(B.location+Q);i.bindBuffer(i.ARRAY_BUFFER,N);for(let Q=0;Q<B.locationSize;Q++)E(B.location+Q,Ie/B.locationSize,ie,me,Ie*ne,Ie/B.locationSize*Q*ne,se)}}else if(H!==void 0){let me=H[oe];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(B.location,me);break;case 3:i.vertexAttrib3fv(B.location,me);break;case 4:i.vertexAttrib4fv(B.location,me);break;default:i.vertexAttrib1fv(B.location,me)}}}}v()}function w(){P();for(let U in n){let O=n[U];for(let L in O){let q=O[L];for(let V in q){let Y=q[V];for(let H in Y)h(Y[H].object),delete Y[H];delete q[V]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let O=n[U.id];for(let L in O){let q=O[L];for(let V in q){let Y=q[V];for(let H in Y)h(Y[H].object),delete Y[H];delete q[V]}}delete n[U.id]}function _(U){for(let O in n){let L=n[O];for(let q in L){let V=L[q];if(V[U.id]===void 0)continue;let Y=V[U.id];for(let H in Y)h(Y[H].object),delete Y[H];delete V[U.id]}}}function S(U){for(let O in n){let L=n[O],q=U.isInstancedMesh===!0?U.id:0,V=L[q];if(V!==void 0){for(let Y in V){let H=V[Y];for(let oe in H)h(H[oe].object),delete H[oe];delete V[Y]}delete L[q],Object.keys(L).length===0&&delete n[O]}}}function P(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Ly(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ny(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==yi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ei&&_!==Ln&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:y,maxSamples:w,samples:b}}function Dy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Mn,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,E=v*4,y=g.clippingState||null;l.value=y,y=h(m,d,E,f);for(let w=0;w!==E;++w)y[w]=t[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,y=f;E!==x;++E,y+=4)o.copy(u[E]).applyMatrix4(v,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var bm=256,Uy=3,Fy=20,Vm=256,Wm=16,Oy=3,By=new D,ky=new Ge,xh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=By}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(ky));let p=new wo(n,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bm,ja(e))}_fromTexture(e,t){e.mapping===bs||e.mapping===Ws?this._setSize(e.image.length===0?bm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gh(e,!1,!1),n=Math.log2(e)-Uy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zy(),this._integrationMaterial=Hy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Oy)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Vm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Gy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function zy(){return No("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vm}u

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
	`)}function Hy(){return No("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wm}},`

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
	`)}function Gy(){return No("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fy}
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
	`)}function Vy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ha||f===Ga)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new tl(m.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Ha||f===Ga,x=f===bs||f===Ws;if(m||x){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new xh(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return m&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new xh(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===Ha?d.mapping=bs:f===Ga&&(d.mapping=Ws),d}function l(d){let f=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Wy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&mi("WebGLRenderer: "+n+" extension not supported."),s}}}function Xy(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)e.update(x[p],i.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,E=p.count>=65535?po:fo,y=new E(Math.ceil(v/3)*6,1),w=y.array;if(x!==null){let _=x.array;g=x.version;for(let S=0,P=0;S<v;S+=3){let I=_[S+0],U=_[S+1],O=_[S+2];w[P++]=I,w[P++]=U,w[P++]=U,w[P++]=O,w[P++]=O,w[P++]=I}}else{g=p.version;for(let _=0,S=0;_<v;_+=3){let P=_+0,I=_+1,U=_+2;w[S++]=P,w[S++]=I,w[S++]=I,w[S++]=U,w[S++]=U,w[S++]=P}}y.version=g;let b=r.get(m);b&&e.remove(b),r.set(m,y)}function d(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function qy(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Yy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $y(i,e,t){let n=new WeakMap,s=new mt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let P=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),x===!0&&(E=3);let y=a.attributes.position.count*E,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*w*4*u),_=new fa(b,y,w,u);_.type=Ln,_.needsUpdate=!0;let S=E*4;for(let I=0;I<u;I++){let U=p[I],O=g[I],L=v[I],q=y*w*4*I;for(let V=0;V<U.count;V++){let Y=V*S;f===!0&&(s.fromBufferAttribute(U,V),b[q+Y+0]=s.x,b[q+Y+1]=s.y,b[q+Y+2]=s.z,b[q+Y+3]=0),m===!0&&(s.fromBufferAttribute(O,V),b[q+Y+4]=s.x,b[q+Y+5]=s.y,b[q+Y+6]=s.z,b[q+Y+7]=0),x===!0&&(s.fromBufferAttribute(L,V),b[q+Y+8]=s.x,b[q+Y+9]=s.y,b[q+Y+10]=s.z,b[q+Y+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new Ae(y,w)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Zy(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Ky={[Yu]:"LINEAR_TONE_MAPPING",[$u]:"REINHARD_TONE_MAPPING",[Zu]:"CINEON_TONE_MAPPING",[Ku]:"ACES_FILMIC_TONE_MAPPING",[ju]:"AGX_TONE_MAPPING",[Qu]:"NEUTRAL_TONE_MAPPING",[Ju]:"CUSTOM_TONE_MAPPING"};function Jy(i,e,t,n,s,r){let o=new In(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ct;h.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xt([0,2,0,0,2,0],2));let u=new xc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ot(h,u),f=new _r(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,v=null,E=[],y=!1,w=performance.now();this.setSize=function(b,_){o.setSize(b,_),a!==null&&a.setSize(b,_),l!==null&&l.setSize(b,_);for(let S=0;S<E.length;S++){let P=E[S];P.setSize&&P.setSize(b,_)}},this.setEffects=function(b){E=b,y=E.length>0&&E[0].isRenderPass===!0;let _=o.width,S=o.height;E.length>0&&a===null&&(a=new In(_,S,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new In(_,S,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&E.some(I=>I.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Ii(_,S),r===!0&&(c.format=ts,c.type=Er)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let I=0;I<E.length;I++){let U=E[I];U.setSize&&U.setSize(_,S),P&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,_){if(p||b.toneMapping===vi&&E.length===0)return!1;if(v=_,_!==null){let S=_.width,P=_.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return y===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=vi,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=g,p=!0;let _=performance.now(),S=(_-w)/1e3;w=_;let P=o,I=a;for(let U=0;U<E.length;U++){let O=E[U];O.enabled!==!1&&(O.render(b,I,P,S),O.needsSwap!==!1&&(P=I,I=I===a?l:a))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,u.defines={},gt.getTransfer(m)===Rt&&(u.defines.SRGB_TRANSFER="");let U=Ky[x];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(v),b.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Xm=new pn,qm=new Ii(1,1),Ym=new ba(1),$m=new fa,Zm=new ac,Km=new Ma,Em=[],wm=[],Tm=new Float32Array(16),Am=new Float32Array(9),Rm=new Float32Array(4);function Do(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Em[s];if(r===void 0&&(r=new Float32Array(s),Em[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vh(i,e){let t=wm[e];t===void 0&&(t=new Int32Array(e),wm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function jy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function eM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function tM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function nM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;Rm.set(n),i.uniformMatrix2fv(this.addr,!1,Rm),xn(t,n)}}function iM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;Am.set(n),i.uniformMatrix3fv(this.addr,!1,Am),xn(t,n)}}function sM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;Tm.set(n),i.uniformMatrix4fv(this.addr,!1,Tm),xn(t,n)}}function rM(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function oM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function aM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function lM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function cM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function uM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function dM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function yh(i){return i.version===0&&(i.compareFunction=hd,i.needsUpdate=!0),i}function fM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yh(qm):r=Xm,t.setTexture2D(e||r,s)}function pM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zm,s)}function mM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yh(Ym):r=Km,t.setTextureCube(e||r,s)}function gM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$m,s)}function xM(i){switch(i){case 5126:return jy;case 35664:return Qy;case 35665:return eM;case 35666:return tM;case 35674:return nM;case 35675:return iM;case 35676:return sM;case 5124:case 35670:return rM;case 35667:case 35671:return oM;case 35668:case 35672:return aM;case 35669:case 35673:return lM;case 5125:return cM;case 36294:return hM;case 36295:return uM;case 36296:return dM;case 35678:case 36198:case 36298:case 36306:case 35682:return fM;case 35679:case 36299:case 36307:return pM;case 35680:case 36300:case 36308:case 36293:return mM;case 36289:case 36303:case 36311:case 36292:return gM}}function _M(i,e){i.uniform1fv(this.addr,e)}function vM(i,e){let t=Do(e,this.size,2);i.uniform2fv(this.addr,t)}function yM(i,e){let t=Do(e,this.size,3);i.uniform3fv(this.addr,t)}function MM(i,e){let t=Do(e,this.size,4);i.uniform4fv(this.addr,t)}function SM(i,e){let t=Do(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bM(i,e){let t=Do(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function EM(i,e){let t=Do(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function wM(i,e){i.uniform1iv(this.addr,e)}function TM(i,e){i.uniform2iv(this.addr,e)}function AM(i,e){i.uniform3iv(this.addr,e)}function RM(i,e){i.uniform4iv(this.addr,e)}function CM(i,e){i.uniform1uiv(this.addr,e)}function IM(i,e){i.uniform2uiv(this.addr,e)}function PM(i,e){i.uniform3uiv(this.addr,e)}function LM(i,e){i.uniform4uiv(this.addr,e)}function NM(i,e,t){let n=this.cache,s=e.length,r=vh(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=yh(qm):o=Xm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function DM(i,e,t){let n=this.cache,s=e.length,r=vh(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Zm,r[o])}function UM(i,e,t){let n=this.cache,s=e.length,r=vh(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=yh(Ym):o=Km;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function FM(i,e,t){let n=this.cache,s=e.length,r=vh(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||$m,r[o])}function OM(i){switch(i){case 5126:return _M;case 35664:return vM;case 35665:return yM;case 35666:return MM;case 35674:return SM;case 35675:return bM;case 35676:return EM;case 5124:case 35670:return wM;case 35667:case 35671:return TM;case 35668:case 35672:return AM;case 35669:case 35673:return RM;case 5125:return CM;case 36294:return IM;case 36295:return PM;case 36296:return LM;case 35678:case 36198:case 36298:case 36306:case 35682:return NM;case 35679:case 36299:case 36307:return DM;case 35680:case 36300:case 36308:case 36293:return UM;case 36289:case 36303:case 36311:case 36292:return FM}}var wd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xM(t.type)}},Td=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=OM(t.type)}},Ad=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Sd=/(\w+)(\])?(\[|\.)?/g;function Cm(i,e){i.seq.push(e),i.map[e.id]=e}function BM(i,e,t){let n=i.name,s=n.length;for(Sd.lastIndex=0;;){let r=Sd.exec(n),o=Sd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Cm(t,c===void 0?new wd(a,i,e):new Td(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Ad(a),Cm(t,u)),t=u}}}var Lo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);BM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Im(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var kM=37297,zM=0;function HM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Pm=new ht;function GM(i){gt._getMatrix(Pm,gt.workingColorSpace,i);let e=`mat3( ${Pm.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case ua:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Lm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+HM(i.getShaderSource(e),a)}else return r}function VM(i,e){let t=GM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var WM={[Yu]:"Linear",[$u]:"Reinhard",[Zu]:"Cineon",[Ku]:"ACESFilmic",[ju]:"AgX",[Qu]:"Neutral",[Ju]:"Custom"};function XM(i,e){let t=WM[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ph=new D;function qM(){gt.getLuminanceCoefficients(ph);let i=ph.x.toFixed(4),e=ph.y.toFixed(4),t=ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(el).join(`
`)}function $M(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ZM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function el(i){return i!==""}function Nm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var KM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rd(i){return i.replace(KM,JM)}function JM(i,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Rd(t)}var jM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Um(i){return i.replace(jM,QM)}function QM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var eS={[Mr]:"SHADOWMAP_TYPE_PCF",[To]:"SHADOWMAP_TYPE_VSM"};function tS(i){return eS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nS={[Ws]:"ENVMAP_MODE_REFRACTION"};function iS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":nS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sS={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[Kp]:"ENVMAP_BLENDING_MIX",[Jp]:"ENVMAP_BLENDING_ADD"};function rS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sS[i.combine]||"ENVMAP_BLENDING_NONE"}function oS(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=tS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=iS(t),u=rS(t),d=YM(t),f=$M(r),m=s.createProgram(),x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(el).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(el).join(`
`),p.length>0&&(p+=`
`)):(x=[Fm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(el).join(`
`),p=[Fm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?ft.tonemapping_pars_fragment:"",t.toneMapping!==vi?XM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,VM("linearToOutputTexel",t.outputColorSpace),qM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(el).join(`
`)),o=Rd(o),o=Nm(o,t),o=Dm(o,t),a=Rd(a),a=Nm(a,t),a=Dm(a,t),o=Um(o),a=Um(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+x+o,E=g+p+a,y=Im(s,s.VERTEX_SHADER,v),w=Im(s,s.FRAGMENT_SHADER,E);s.attachShader(m,y),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(I){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(w)||"",q=U.trim(),V=O.trim(),Y=L.trim(),H=!0,oe=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,w);else{let B=Lm(s,y,"vertex"),J=Lm(s,w,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+B+`
`+J)}else q!==""?tt("WebGLProgram: Program Info Log:",q):(V===""||Y==="")&&(oe=!1);oe&&(I.diagnostics={runnable:H,programLog:q,vertexShader:{log:V,prefix:x},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(y),s.deleteShader(w),_=new Lo(s,m),S=ZM(s,m)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,kM)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zM++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=w,this}var aS=0,Cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Id(e),t.set(e,n)),n}},Id=class{constructor(e){this.id=aS++,this.code=e,this.usedTimes=0}};function lS(i){return i===ns||i===$a||i===Za}function cS(i,e,t,n,s,r){let o=new ho,a=new Cd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,P,I,U,O){let L=I.fog,q=U.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||V,Y),oe=d[_.type],B=n.precision;_.precision!==null&&(B=n.getMaxPrecision(_.precision),B!==_.precision&&tt("WebGLProgram.getParameters:",_.precision,"not supported, using",B,"instead."));let J=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,me=J!==void 0?J.length:0,Ie=0;q.morphAttributes.position!==void 0&&(Ie=1),q.morphAttributes.normal!==void 0&&(Ie=2),q.morphAttributes.color!==void 0&&(Ie=3);let Ve,N,ie,ne;if(oe){let j=ss[oe];Ve=j.vertexShader,N=j.fragmentShader}else{Ve=_.vertexShader,N=_.fragmentShader;let j=a.getVertexShaderStage(_),ge=a.getFragmentShaderStage(_);a.update(_,j,ge),ie=j.id,ne=ge.id}let se=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),_e=U.isInstancedMesh===!0,ye=U.isBatchedMesh===!0,Ee=!!_.map,De=!!_.matcap,qe=!!H,re=qe&&H.isPMREMTexture===!0,Te=!!_.aoMap,we=!!_.lightMap,Ce=!!_.bumpMap&&_.wireframe===!1,Se=!!_.normalMap,Be=!!_.displacementMap,ke=!!_.emissiveMap,Xe=!!_.metalnessMap,Oe=!!_.roughnessMap,Ze=_.anisotropy>0,W=_.clearcoat>0,bt=_.diffuseRoughness>0,Qe=_.dispersion>0,ut=_.retroreflectivity>0,Ne=_.iridescence>0,yt=_.sheen>0,k=_.transmission>0,he=Ze&&!!_.anisotropyMap,T=W&&!!_.clearcoatMap,M=W&&!!_.clearcoatNormalMap,$=W&&!!_.clearcoatRoughnessMap,ae=bt&&!!_.diffuseRoughnessMap,G=Ne&&!!_.iridescenceMap,ve=Ne&&!!_.iridescenceThicknessMap,pe=yt&&!!_.sheenColorMap,te=yt&&!!_.sheenRoughnessMap,le=!!_.specularMap,be=!!_.specularColorMap,Le=!!_.specularIntensityMap,F=k&&!!_.transmissionMap,fe=k&&!!_.thicknessMap,Re=!!_.gradientMap,Pe=!!_.alphaMap,Ue=_.alphaTest>0,X=!!_.alphaHash,xe=!!_.extensions,C=vi;_.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(C=i.toneMapping);let ee=re?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,K={shaderID:oe,shaderType:_.type,shaderName:_.name,vertexShader:Ve,fragmentShader:N,defines:_.defines,customVertexShaderID:ie,customFragmentShaderID:ne,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:B,batching:ye,batchingColor:ye&&U._colorsTexture!==null,instancing:_e,instancingColor:_e&&U.instanceColor!==null,instancingMorph:_e&&U.morphTexture!==null,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ee,matcap:De,envMap:qe,envMapMode:qe&&H.mapping,envMapPMREM:re,envMapMaxLod:re?ee.length-1:null,envMapSize:re?ee[0].width:null,aoMap:Te,lightMap:we,bumpMap:Ce,normalMap:Se,displacementMap:Be,emissiveMap:ke,normalMapObjectSpace:Se&&_.normalMapType===tm,normalMapTangentSpace:Se&&_.normalMapType===Ja,packedNormalMap:Se&&_.normalMapType===Ja&&lS(_.normalMap.format),metalnessMap:Xe,roughnessMap:Oe,anisotropy:Ze,anisotropyMap:he,clearcoat:W,clearcoatMap:T,clearcoatNormalMap:M,clearcoatRoughnessMap:$,diffuseRoughness:bt,diffuseRoughnessMap:ae,dispersion:Qe,retroreflection:ut,iridescence:Ne,iridescenceMap:G,iridescenceThicknessMap:ve,sheen:yt,sheenColorMap:pe,sheenRoughnessMap:te,specularMap:le,specularColorMap:be,specularIntensityMap:Le,transmission:k,transmissionMap:F,thicknessMap:fe,gradientMap:Re,opaque:_.transparent===!1&&_.blending===Ao&&_.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Ue,alphaHash:X,combine:_.combine,mapUv:Ee&&f(_.map.channel),aoMapUv:Te&&f(_.aoMap.channel),lightMapUv:we&&f(_.lightMap.channel),bumpMapUv:Ce&&f(_.bumpMap.channel),normalMapUv:Se&&f(_.normalMap.channel),displacementMapUv:Be&&f(_.displacementMap.channel),emissiveMapUv:ke&&f(_.emissiveMap.channel),metalnessMapUv:Xe&&f(_.metalnessMap.channel),roughnessMapUv:Oe&&f(_.roughnessMap.channel),anisotropyMapUv:he&&f(_.anisotropyMap.channel),clearcoatMapUv:T&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:G&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(_.sheenRoughnessMap.channel),specularMapUv:le&&f(_.specularMap.channel),specularColorMapUv:be&&f(_.specularColorMap.channel),specularIntensityMapUv:Le&&f(_.specularIntensityMap.channel),transmissionMapUv:F&&f(_.transmissionMap.channel),thicknessMapUv:fe&&f(_.thicknessMap.channel),alphaMapUv:Pe&&f(_.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Se||Ze),vertexNormals:!!q.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!q.attributes.uv&&(Ee||Pe),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||q.attributes.normal===void 0&&Se===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Ie,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(j=>j.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:C,decodeVideoTexture:Ee&&_.map.isVideoTexture===!0&&gt.getTransfer(_.map.colorSpace)===Rt,decodeVideoTextureEmissive:ke&&_.emissiveMap.isVideoTexture===!0&&gt.getTransfer(_.emissiveMap.colorSpace)===Rt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===nn,flipSided:_.side===Vn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:xe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&_.extensions.multiDraw===!0||ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return K.vertexUv1s=l.has(1),K.vertexUv2s=l.has(2),K.vertexUv3s=l.has(3),l.clear(),K}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)S.push(P),S.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(S,_),g(S,_)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let S=d[_.type],P;if(S){let I=ss[S];P=xm.clone(I.uniforms)}else P=_.uniforms;return P}function E(_,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new oS(i,S,_,s),c.push(P),h.set(S,P)),P}function y(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function b(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:E,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:b}}function hS(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function uS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Om(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,x,p,g){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=m,v.materialVariant=o(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=p,v.group=g),e++,v}function l(d,f,m,x,p,g,v){v.reversedDepth===!0&&(p=-p);let E=a(d,f,m,x,p,g);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):t.push(E)}function c(d,f,m,x,p,g){let v=a(d,f,m,x,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||uS),n.length>1&&n.sort(f||Om),s.length>1&&s.sort(f||Om)}function u(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function dS(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Bm,i.set(n,[o])):s>=r.length?(o=new Bm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function fS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ge};break;case"SpotLight":t={position:new D,direction:new D,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function pS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var mS=0;function gS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xS(i){let e=new fS,t=pS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new st,o=new st;function a(c){let h=0,u=0,d=0,f=0,m=0,x=0,p=0,g=0,v=0,E=0,y=0,w=0,b=0,_=0,S=0,P=0;c.sort(gS);for(let U=0,O=c.length;U<O;U++){let L=c[U],q=L.color,V=L.intensity,Y=L.distance,H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ns?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=q.r*V,u+=q.g*V,d+=q.b*V;else if(L.isSunLight){let oe=e.get(L);if(oe.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,J=t.get(L);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=H;let me=B.getViewportCount();for(let Ie=0;Ie<me;Ie++)n.sunShadowMatrix[x+Ie]=B.getMatrix(Ie),n.sunShadowCascade[x+Ie]=B._cascadeData[Ie];x+=me,m++}n.sun[f]=oe,f++}else if(L.isDirectionalLight){let oe=e.get(L);if(oe.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,J=t.get(L);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize=B.mapSize,n.directionalShadow[p]=J,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=L.shadow.matrix,w++}n.directional[p]=oe,p++}else if(L.isSpotLight){let oe=e.get(L);oe.position.setFromMatrixPosition(L.matrixWorld),oe.color.copy(q).multiplyScalar(V),oe.distance=Y,oe.coneCos=Math.cos(L.angle),oe.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),oe.decay=L.decay,n.spot[v]=oe;let B=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,B.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[v]=B.matrix,L.castShadow){let J=t.get(L);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize=B.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=H,_++}v++}else if(L.isRectAreaLight){let oe=e.get(L);oe.color.copy(q).multiplyScalar(V),oe.halfWidth.set(L.width*.5,0,0),oe.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=oe,E++}else if(L.isPointLight){let oe=e.get(L);if(oe.color.copy(L.color).multiplyScalar(L.intensity),oe.distance=L.distance,oe.decay=L.decay,L.castShadow){let B=L.shadow,J=t.get(L);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize=B.mapSize,J.shadowCameraNear=B.camera.near,J.shadowCameraFar=B.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=L.shadow.matrix,b++}n.point[g]=oe,g++}else if(L.isHemisphereLight){let oe=e.get(L);oe.skyColor.copy(L.color).multiplyScalar(V),oe.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[y]=oe,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$e.LTC_FLOAT_1,n.rectAreaLTC2=$e.LTC_FLOAT_2):(n.rectAreaLTC1=$e.LTC_HALF_1,n.rectAreaLTC2=$e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==E||I.hemiLength!==y||I.numSunShadows!==m||I.numDirectionalShadows!==w||I.numPointShadows!==b||I.numSpotShadows!==_||I.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=E,n.point.length=g,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,I.sunLength=f,I.directionalLength=p,I.pointLength=g,I.spotLength=v,I.rectAreaLength=E,I.hemiLength=y,I.numSunShadows=m,I.numDirectionalShadows=w,I.numPointShadows=b,I.numSpotShadows=_,I.numSpotMaps=S,n.version=mS++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let y=c[v];if(y.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(y.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function km(i){let e=new xS(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function _S(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new km(i),e.set(s,[a])):r>=o.length?(a=new km(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var vS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yS=`uniform sampler2D shadow_pass;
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
}`,MS=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],SS=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],zm=new st,Qa=new D,bd=new D;function bS(i,e,t){let n=new zs,s=new Ae,r=new Ae,o=new mt,a=new _c,l=new vc,c={},h=t.maxTextureSize,u={[Qi]:Vn,[Vn]:Qi,[nn]:nn},d=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:vS,fragmentShader:yS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ct;m.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ot(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let g=this.type;this.render=function(b,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Pp&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let P=i.getRenderTarget(),I=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Sr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=g!==this.type;L&&_.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(V=>V.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,V=b.length;q<V;q++){let Y=b[q],H=Y.shadow;if(H===void 0){tt("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let oe=H.getFrameExtents();s.multiply(oe),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,H.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=B,H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===To){if(Y.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new In(s.x,s.y,{format:ns,type:bn,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new Ii(s.x,s.y,Ln),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=Zi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=zt,H.map.depthTexture.magFilter=zt}else Y.isPointLight?(H.map=new tl(s.x),H.map.depthTexture=new ba(s.x,Ni)):(H.map=new In(s.x,s.y),H.map.depthTexture=new Ii(s.x,s.y,Ni)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=Zi,this.type===Mr?(H.map.depthTexture.compareFunction=B?cd:ld,H.map.depthTexture.minFilter=Wt,H.map.depthTexture.magFilter=Wt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=zt,H.map.depthTexture.magFilter=zt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let J=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,S);let me=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let Ie=0;Ie<J;Ie++){let Ve=H.getCamera(Ie);if(Y.isPointLight){let N=H.camera,ie=H.matrix,ne=Y.distance||N.far;ne!==N.far&&(N.far=ne,N.updateProjectionMatrix()),Qa.setFromMatrixPosition(Y.matrixWorld),N.position.copy(Qa),bd.copy(N.position),bd.add(MS[Ie]),N.up.copy(SS[Ie]),N.lookAt(bd),N.updateMatrixWorld(),ie.makeTranslation(-Qa.x,-Qa.y,-Qa.z),zm.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),H._frustum.setFromProjectionMatrix(zm,N.coordinateSystem,N.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Ie),i.clear();else{Ie===0&&(i.setRenderTarget(H.map),i.clear());let N=H.getViewport(Ie);o.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),O.viewport(o)}n=H.getFrustum(Ie),y(_,S,Ve,Y,me,this.type)}H.isPointLightShadow!==!0&&this.type===To&&v(H,S),H.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(P,I,U)};function v(b,_){let S=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new In(s.x,s.y,{format:ns,type:bn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,S,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,S,f,x,null)}function E(b,_,S,P){let I=null,U=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)I=U;else if(I=S.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=I.uuid,L=_.uuid,q=c[O];q===void 0&&(q={},c[O]=q);let V=q[L];V===void 0&&(V=I.clone(),q[L]=V,_.addEventListener("dispose",w)),I=V}if(I.visible=_.visible,I.wireframe=_.wireframe,P===To?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:u[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let O=i.properties.get(I);O.light=S}return I}function y(b,_,S,P,I,U){if(b.visible===!1)return;if(b.layers.test(I)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===To)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let q=e.update(b),V=b.material;if(Array.isArray(V)){let Y=q.groups;for(let H=0,oe=Y.length;H<oe;H++){let B=Y[H],J=V[B.materialIndex];if(J&&J.visible){let me=E(b,J,P,U);b.onBeforeShadow(i,b,_,S,q,me,B),i.renderBufferDirect(S,null,q,me,b,B),b.onAfterShadow(i,b,_,S,q,me,B)}}}else if(V.visible){let Y=E(b,V,P,U);b.onBeforeShadow(i,b,_,S,q,Y,null),i.renderBufferDirect(S,null,q,Y,b,null),b.onAfterShadow(i,b,_,S,q,Y,null)}}let L=b.children;for(let q=0,V=L.length;q<V;q++)y(L[q],_,S,P,I,U)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let P=c[S],I=b.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function ES(i,e){function t(){let F=!1,fe=new mt,Re=null,Pe=new mt(0,0,0,0);return{setMask:function(Ue){Re!==Ue&&!F&&(i.colorMask(Ue,Ue,Ue,Ue),Re=Ue)},setLocked:function(Ue){F=Ue},setClear:function(Ue,X,xe,C,ee){ee===!0&&(Ue*=C,X*=C,xe*=C),fe.set(Ue,X,xe,C),Pe.equals(fe)===!1&&(i.clearColor(Ue,X,xe,C),Pe.copy(fe))},reset:function(){F=!1,Re=null,Pe.set(-1,0,0,0)}}}function n(){let F=!1,fe=!1,Re=null,Pe=null,Ue=null;return{setReversed:function(X){if(fe!==X){let xe=e.get("EXT_clip_control");X?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),fe=X;let C=Ue;Ue=null,this.setClear(C)}},getReversed:function(){return fe},setTest:function(X){X?Q(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(X){Re!==X&&!F&&(i.depthMask(X),Re=X)},setFunc:function(X){if(fe&&(X=um[X]),Pe!==X){switch(X){case Ql:i.depthFunc(i.NEVER);break;case ec:i.depthFunc(i.ALWAYS);break;case tc:i.depthFunc(i.LESS);break;case io:i.depthFunc(i.LEQUAL);break;case nc:i.depthFunc(i.EQUAL);break;case ic:i.depthFunc(i.GEQUAL);break;case so:i.depthFunc(i.GREATER);break;case sc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=X}},setLocked:function(X){F=X},setClear:function(X){Ue!==X&&(Ue=X,fe&&(X=1-X),i.clearDepth(X))},reset:function(){F=!1,Re=null,Pe=null,Ue=null,fe=!1}}}function s(){let F=!1,fe=null,Re=null,Pe=null,Ue=null,X=null,xe=null,C=null,ee=null;return{setTest:function(K){F||(K?Q(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(K){fe!==K&&!F&&(i.stencilMask(K),fe=K)},setFunc:function(K,j,ge){(Re!==K||Pe!==j||Ue!==ge)&&(i.stencilFunc(K,j,ge),Re=K,Pe=j,Ue=ge)},setOp:function(K,j,ge){(X!==K||xe!==j||C!==ge)&&(i.stencilOp(K,j,ge),X=K,xe=j,C=ge)},setLocked:function(K){F=K},setClear:function(K){ee!==K&&(i.clearStencil(K),ee=K)},reset:function(){F=!1,fe=null,Re=null,Pe=null,Ue=null,X=null,xe=null,C=null,ee=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],x=null,p=!1,g=null,v=null,E=null,y=null,w=null,b=null,_=null,S=new Ge(0,0,0),P=0,I=!1,U=null,O=null,L=null,q=null,V=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,oe=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=oe>=1):B.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=oe>=2);let J=null,me={},Ie=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),N=new mt().fromArray(Ie),ie=new mt().fromArray(Ve);function ne(F,fe,Re,Pe){let Ue=new Uint8Array(4),X=i.createTexture();i.bindTexture(F,X),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<Re;xe++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,Ue):i.texImage2D(fe+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ue);return X}let se={};se[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(io),Se(!1),Be(Gu),Q(i.CULL_FACE),we(Sr);function Q(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function _e(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function ye(F,fe){return F===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===fe&&d[i.READ_FRAMEBUFFER]===fe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,fe),d[i.DRAW_FRAMEBUFFER]=fe,d[i.READ_FRAMEBUFFER]=fe,!0):d[F]===fe?!1:(i.bindFramebuffer(F,fe),d[F]=fe,!0)}function Ee(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),d[F]||null}function De(F,fe){let Re=m,Pe=!1;if(F){Re=f.get(fe),Re===void 0&&(Re=[],f.set(fe,Re));let Ue=F.textures;if(Re.length!==Ue.length||Re[0]!==i.COLOR_ATTACHMENT0){for(let X=0,xe=Ue.length;X<xe;X++)Re[X]=i.COLOR_ATTACHMENT0+X;Re.length=Ue.length,Pe=!0}}else Re[0]!==i.BACK&&(Re[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(Re)}function qe(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let re={[br]:i.FUNC_ADD,[Np]:i.FUNC_SUBTRACT,[Dp]:i.FUNC_REVERSE_SUBTRACT};re[Up]=i.MIN,re[Fp]=i.MAX;let Te={[Op]:i.ZERO,[Bp]:i.ONE,[kp]:i.SRC_COLOR,[Xu]:i.SRC_ALPHA,[Xp]:i.SRC_ALPHA_SATURATE,[Vp]:i.DST_COLOR,[Hp]:i.DST_ALPHA,[zp]:i.ONE_MINUS_SRC_COLOR,[qu]:i.ONE_MINUS_SRC_ALPHA,[Wp]:i.ONE_MINUS_DST_COLOR,[Gp]:i.ONE_MINUS_DST_ALPHA,[qp]:i.CONSTANT_COLOR,[Yp]:i.ONE_MINUS_CONSTANT_COLOR,[$p]:i.CONSTANT_ALPHA,[Zp]:i.ONE_MINUS_CONSTANT_ALPHA};function we(F,fe,Re,Pe,Ue,X,xe,C,ee,K){if(F===Sr){p===!0&&(_e(i.BLEND),p=!1);return}if(p===!1&&(Q(i.BLEND),p=!0),F!==Lp){if(F!==g||K!==I){if((v!==br||w!==br)&&(i.blendEquation(i.FUNC_ADD),v=br,w=br),K)switch(F){case Ao:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case za:i.blendFunc(i.ONE,i.ONE);break;case Vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",F);break}else switch(F){case Ao:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case za:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vu:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wu:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",F);break}E=null,y=null,b=null,_=null,S.set(0,0,0),P=0,g=F,I=K}return}Ue=Ue||fe,X=X||Re,xe=xe||Pe,(fe!==v||Ue!==w)&&(i.blendEquationSeparate(re[fe],re[Ue]),v=fe,w=Ue),(Re!==E||Pe!==y||X!==b||xe!==_)&&(i.blendFuncSeparate(Te[Re],Te[Pe],Te[X],Te[xe]),E=Re,y=Pe,b=X,_=xe),(C.equals(S)===!1||ee!==P)&&(i.blendColor(C.r,C.g,C.b,ee),S.copy(C),P=ee),g=F,I=!1}function Ce(F,fe){F.side===nn?_e(i.CULL_FACE):Q(i.CULL_FACE);let Re=F.side===Vn;fe&&(Re=!Re),Se(Re),F.blending===Ao&&F.transparent===!1?we(Sr):we(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Pe=F.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Xe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(F){U!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),U=F)}function Be(F){F!==Cp?(Q(i.CULL_FACE),F!==O&&(F===Gu?i.cullFace(i.BACK):F===Ip?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),O=F}function ke(F){F!==L&&(H&&i.lineWidth(F),L=F)}function Xe(F,fe,Re){F?(Q(i.POLYGON_OFFSET_FILL),(q!==fe||V!==Re)&&(q=fe,V=Re,o.getReversed()&&(fe=-fe,Re=-Re),i.polygonOffset(fe,Re))):_e(i.POLYGON_OFFSET_FILL)}function Oe(F){F?Q(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function Ze(F){F===void 0&&(F=i.TEXTURE0+Y-1),J!==F&&(i.activeTexture(F),J=F)}function W(F,fe,Re){Re===void 0&&(J===null?Re=i.TEXTURE0+Y-1:Re=J);let Pe=me[Re];Pe===void 0&&(Pe={type:void 0,texture:void 0},me[Re]=Pe),(Pe.type!==F||Pe.texture!==fe)&&(J!==Re&&(i.activeTexture(Re),J=Re),i.bindTexture(F,fe||se[F]),Pe.type=F,Pe.texture=fe)}function bt(){let F=me[J];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Qe(){try{i.compressedTexImage2D(...arguments)}catch(F){at("WebGLState:",F)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(F){at("WebGLState:",F)}}function Ne(){try{i.texSubImage2D(...arguments)}catch(F){at("WebGLState:",F)}}function yt(){try{i.texSubImage3D(...arguments)}catch(F){at("WebGLState:",F)}}function k(){try{i.compressedTexSubImage2D(...arguments)}catch(F){at("WebGLState:",F)}}function he(){try{i.compressedTexSubImage3D(...arguments)}catch(F){at("WebGLState:",F)}}function T(){try{i.texStorage2D(...arguments)}catch(F){at("WebGLState:",F)}}function M(){try{i.texStorage3D(...arguments)}catch(F){at("WebGLState:",F)}}function $(){try{i.texImage2D(...arguments)}catch(F){at("WebGLState:",F)}}function ae(){try{i.texImage3D(...arguments)}catch(F){at("WebGLState:",F)}}function G(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function ve(F,fe){u[F]!==fe&&(i.pixelStorei(F,fe),u[F]=fe)}function pe(F){N.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),N.copy(F))}function te(F){ie.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ie.copy(F))}function le(F,fe){let Re=c.get(fe);Re===void 0&&(Re=new WeakMap,c.set(fe,Re));let Pe=Re.get(F);Pe===void 0&&(Pe=i.getUniformBlockIndex(fe,F.name),i.uniformBlockBinding(fe,Pe,Pe),Re.set(F,Pe))}function be(F,fe,Re){let Ue=c.get(fe).get(F);l[Ue]!==Re&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ue,Re),l[Ue]=Re)}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,me={},d={},l={},f=new WeakMap,m=[],x=null,p=!1,g=null,v=null,E=null,y=null,w=null,b=null,_=null,S=new Ge(0,0,0),P=0,I=!1,U=null,O=null,L=null,q=null,V=null,N.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:_e,bindFramebuffer:ye,getBoundFramebuffer:Ee,drawBuffers:De,useProgram:qe,setBlending:we,setMaterial:Ce,setFlipSided:Se,setCullFace:Be,setLineWidth:ke,setPolygonOffset:Xe,setScissorTest:Oe,activeTexture:Ze,bindTexture:W,unbindTexture:bt,compressedTexImage2D:Qe,compressedTexImage3D:ut,texImage2D:$,texImage3D:ae,pixelStorei:ve,getParameter:G,updateUBOMapping:le,uniformBlockBinding:be,texStorage2D:T,texStorage3D:M,texSubImage2D:Ne,texSubImage3D:yt,compressedTexSubImage2D:k,compressedTexSubImage3D:he,scissor:pe,viewport:te,reset:Le}}function wS(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,x=new FinalizationRegistry(T=>m.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,M){return p?new OffscreenCanvas(T,M):ao("canvas")}function v(T,M,$){let ae=1,G=he(T);if((G.width>$||G.height>$)&&(ae=$/Math.max(G.width,G.height)),ae<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ve=Math.floor(ae*G.width),pe=Math.floor(ae*G.height);d===void 0&&(d=g(ve,pe));let te=M?g(ve,pe):d;return te.width=ve,te.height=pe,te.getContext("2d").drawImage(T,0,0,ve,pe),tt("WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+ve+"x"+pe+")."),te}else return"data"in T&&tt("WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),T;return T}function E(T){return T.type===Ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function y(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,M,$,ae,G,ve=!1){if(T!==null){if(i[T]!==void 0)return i[T];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let pe;ae&&(pe=e.get("EXT_texture_norm16"),pe||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=M;if(M===i.RED&&($===i.FLOAT&&(te=i.R32F),$===i.HALF_FLOAT&&(te=i.R16F),$===i.UNSIGNED_BYTE&&(te=i.R8),$===i.UNSIGNED_SHORT&&pe&&(te=pe.R16_EXT),$===i.SHORT&&pe&&(te=pe.R16_SNORM_EXT)),M===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(te=i.R8UI),$===i.UNSIGNED_SHORT&&(te=i.R16UI),$===i.UNSIGNED_INT&&(te=i.R32UI),$===i.BYTE&&(te=i.R8I),$===i.SHORT&&(te=i.R16I),$===i.INT&&(te=i.R32I)),M===i.RG&&($===i.FLOAT&&(te=i.RG32F),$===i.HALF_FLOAT&&(te=i.RG16F),$===i.UNSIGNED_BYTE&&(te=i.RG8),$===i.UNSIGNED_SHORT&&pe&&(te=pe.RG16_EXT),$===i.SHORT&&pe&&(te=pe.RG16_SNORM_EXT)),M===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(te=i.RG8UI),$===i.UNSIGNED_SHORT&&(te=i.RG16UI),$===i.UNSIGNED_INT&&(te=i.RG32UI),$===i.BYTE&&(te=i.RG8I),$===i.SHORT&&(te=i.RG16I),$===i.INT&&(te=i.RG32I)),M===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(te=i.RGB8UI),$===i.UNSIGNED_SHORT&&(te=i.RGB16UI),$===i.UNSIGNED_INT&&(te=i.RGB32UI),$===i.BYTE&&(te=i.RGB8I),$===i.SHORT&&(te=i.RGB16I),$===i.INT&&(te=i.RGB32I)),M===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),$===i.UNSIGNED_INT&&(te=i.RGBA32UI),$===i.BYTE&&(te=i.RGBA8I),$===i.SHORT&&(te=i.RGBA16I),$===i.INT&&(te=i.RGBA32I)),M===i.RGB&&($===i.UNSIGNED_SHORT&&pe&&(te=pe.RGB16_EXT),$===i.SHORT&&pe&&(te=pe.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),M===i.RGBA){let le=ve?ua:gt.getTransfer(G);$===i.FLOAT&&(te=i.RGBA32F),$===i.HALF_FLOAT&&(te=i.RGBA16F),$===i.UNSIGNED_BYTE&&(te=le===Rt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&pe&&(te=pe.RGBA16_EXT),$===i.SHORT&&pe&&(te=pe.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function _(T,M){let $;return T?M===null||M===Ni||M===Er?$=i.DEPTH24_STENCIL8:M===Ln?$=i.DEPTH32F_STENCIL8:M===Co&&($=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ni||M===Er?$=i.DEPTH_COMPONENT24:M===Ln?$=i.DEPTH_COMPONENT32F:M===Co&&($=i.DEPTH_COMPONENT16),$}function S(T,M){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==zt&&T.minFilter!==Wt?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function P(T){let M=new WeakRef(T);n.get(T).__ref=M,m.add(M),x.register(T,M,M)}function I(T){let M=n.get(T).__ref;M!==void 0&&(m.delete(M),x.unregister(M))}function U(T){L(T.target)}function O(T){q(T.target)}function L(T){T.removeEventListener("dispose",U),I(T),Y(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function q(T){T.removeEventListener("dispose",O),I(T),oe(T)}function V(){for(let T of m){let M=T.deref();M!==void 0&&(M.isRenderTarget===!0?q(M):L(M))}m.clear(),u.clear()}function Y(T){let M=n.get(T);if(M.__webglInit===void 0)return;let $=T.source,ae=f.get($);if(ae){let G=ae[M.__cacheKey];G.usedTimes--,G.usedTimes===0&&H(T),Object.keys(ae).length===0&&f.delete($)}n.remove(T)}function H(T){let M=n.get(T);i.deleteTexture(M.__webglTexture);let $=T.source,ae=f.get($);delete ae[M.__cacheKey],o.memory.textures--}function oe(T){let M=n.get(T);M.__depthDisposeCallback&&M.__depthDisposeCallback();let $=T.depthTexture;if($&&$.renderTarget===T&&L($),T.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(M.__webglFramebuffer[G]))for(let ve=0;ve<M.__webglFramebuffer[G].length;ve++)i.deleteFramebuffer(M.__webglFramebuffer[G][ve]);else i.deleteFramebuffer(M.__webglFramebuffer[G]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[G])}else{if(Array.isArray(M.__webglFramebuffer))for(let G=0;G<M.__webglFramebuffer.length;G++)i.deleteFramebuffer(M.__webglFramebuffer[G]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let G=0;G<M.__webglColorRenderbuffer.length;G++)M.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[G]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ae=T.textures;for(let G=0,ve=ae.length;G<ve;G++){let pe=n.get(ae[G]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),o.memory.textures--),n.remove(ae[G])}n.remove(T)}let B=0;function J(){B=0}function me(){return B}function Ie(T){B=T}function Ve(){let T=B;return T>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,T}function N(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.mipmapsAutoUpdate),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function ie(T,M){let $=n.get(T);if(T.isVideoTexture&&yt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&$.__version!==T.version){let ae=T.image;if(ae===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{we($,T,M);return}}else T.isExternalTexture&&($.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+M)}function ne(T,M){let $=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&$.__version!==T.version){we($,T,M);return}else T.isExternalTexture&&($.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+M)}function se(T,M){let $=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&$.__version!==T.version){we($,T,M);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+M)}function Q(T,M){let $=n.get(T);if(T.version>0&&$.__version!==T.version){Ce($,T,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+M)}let _e={[$i]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[ro]:i.MIRRORED_REPEAT},ye={[zt]:i.NEAREST,[Ro]:i.NEAREST_MIPMAP_NEAREST,[Va]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[Cc]:i.LINEAR_MIPMAP_NEAREST,[es]:i.LINEAR_MIPMAP_LINEAR},Ee={[im]:i.NEVER,[hd]:i.ALWAYS,[sm]:i.LESS,[ld]:i.LEQUAL,[rm]:i.EQUAL,[cd]:i.GEQUAL,[om]:i.GREATER,[am]:i.NOTEQUAL};function De(T,M){let $=M.magFilter,ae=M.minFilter;if(M.type===Ln&&M.format!==Zi&&M.format!==ts&&e.has("OES_texture_float_linear")===!1&&(($!==zt||ae!==zt&&ae!==Ro)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=zt,ae=ae!==zt&&ae!==Wt&&M.mipmaps.length>0?Ro:zt),i.texParameteri(T,i.TEXTURE_WRAP_S,_e[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,_e[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,_e[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ye[$]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ye[ae]),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ee[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===zt||M.minFilter!==Va&&M.minFilter!==es||M.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function qe(T,M){let $=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",U),P(M));let ae=M.source,G=f.get(ae);G===void 0&&(G={},f.set(ae,G));let ve=N(M);if(ve!==T.__cacheKey){G[ve]===void 0&&(G[ve]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),G[ve].usedTimes++;let pe=G[T.__cacheKey];pe!==void 0&&(G[T.__cacheKey].usedTimes--,pe.usedTimes===0&&H(M)),T.__cacheKey=ve,T.__webglTexture=G[ve].texture}return $}function re(T,M,$){return Math.floor(Math.floor(T/$)/M)}function Te(T,M,$,ae){let ve=T.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,$,ae,M.data);else{ve.sort((Le,F)=>Le.start-F.start);let pe=0;for(let Le=1;Le<ve.length;Le++){let F=ve[pe],fe=ve[Le],Re=F.start+F.count,Pe=re(fe.start,M.width,4),Ue=re(F.start,M.width,4);fe.start<=Re+1&&Pe===Ue&&re(fe.start+fe.count-1,M.width,4)===Pe?F.count=Math.max(F.count,fe.start+fe.count-F.start):(++pe,ve[pe]=fe)}ve.length=pe+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Le=0,F=ve.length;Le<F;Le++){let fe=ve[Le],Re=Math.floor(fe.start/4),Pe=Math.ceil(fe.count/4),Ue=Re%M.width,X=Math.floor(Re/M.width),xe=Pe,C=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,X),t.texSubImage2D(i.TEXTURE_2D,0,Ue,X,xe,C,$,ae,M.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function we(T,M,$){let ae=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ae=i.TEXTURE_3D);let G=qe(T,M),ve=M.source;t.bindTexture(ae,T.__webglTexture,i.TEXTURE0+$);let pe=n.get(ve);if(ve.version!==pe.__version||G===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let C=gt.getPrimaries(gt.workingColorSpace),ee=M.colorSpace===Es?null:gt.getPrimaries(M.colorSpace),K=M.colorSpace===Es||C===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let le=v(M.image,!1,s.maxTextureSize);le=k(M,le);let be=r.convert(M.format,M.colorSpace),Le=r.convert(M.type),F=b(M.internalFormat,be,Le,M.normalized,M.colorSpace,M.isVideoTexture);De(ae,M);let fe,Re=M.mipmaps,Pe=M.isVideoTexture!==!0,Ue=pe.__version===void 0||G===!0,X=ve.dataReady,xe=S(M,le);if(M.isDepthTexture)F=_(M.format===ts,M.type),Ue&&(Pe?t.texStorage2D(i.TEXTURE_2D,1,F,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,F,le.width,le.height,0,be,Le,null));else if(M.isDataTexture)if(Re.length>0){Pe&&Ue&&t.texStorage2D(i.TEXTURE_2D,xe,F,Re[0].width,Re[0].height);for(let C=0,ee=Re.length;C<ee;C++)fe=Re[C],Pe?X&&t.texSubImage2D(i.TEXTURE_2D,C,0,0,fe.width,fe.height,be,Le,fe.data):t.texImage2D(i.TEXTURE_2D,C,F,fe.width,fe.height,0,be,Le,fe.data);M.generateMipmaps=!1}else Pe?(Ue&&t.texStorage2D(i.TEXTURE_2D,xe,F,le.width,le.height),X&&Te(M,le,be,Le)):t.texImage2D(i.TEXTURE_2D,0,F,le.width,le.height,0,be,Le,le.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Pe&&Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,F,Re[0].width,Re[0].height,le.depth);for(let C=0,ee=Re.length;C<ee;C++)if(fe=Re[C],M.format!==yi)if(be!==null)if(Pe){if(X)if(M.layerUpdates.size>0){let K=Md(fe.width,fe.height,M.format,M.type);for(let j of M.layerUpdates){let ge=fe.data.subarray(j*K/fe.data.BYTES_PER_ELEMENT,(j+1)*K/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,C,0,0,j,fe.width,fe.height,1,be,ge)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,C,0,0,0,fe.width,fe.height,le.depth,be,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,C,F,fe.width,fe.height,le.depth,0,fe.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?X&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,C,0,0,0,fe.width,fe.height,le.depth,be,Le,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,C,F,fe.width,fe.height,le.depth,0,be,Le,fe.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Pe&&Ue&&t.texStorage2D(i.TEXTURE_2D,xe,F,Re[0].width,Re[0].height);for(let C=0,ee=Re.length;C<ee;C++)fe=Re[C],M.format!==yi?be!==null?Pe?X&&t.compressedTexSubImage2D(i.TEXTURE_2D,C,0,0,fe.width,fe.height,be,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,C,F,fe.width,fe.height,0,fe.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?X&&t.texSubImage2D(i.TEXTURE_2D,C,0,0,fe.width,fe.height,be,Le,fe.data):t.texImage2D(i.TEXTURE_2D,C,F,fe.width,fe.height,0,be,Le,fe.data)}else if(M.isDataArrayTexture)if(Pe){if(Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,F,le.width,le.height,le.depth),X)if(M.layerUpdates.size>0){let C=Md(le.width,le.height,M.format,M.type);for(let ee of M.layerUpdates){let K=le.data.subarray(ee*C/le.data.BYTES_PER_ELEMENT,(ee+1)*C/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,le.width,le.height,1,be,Le,K)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,be,Le,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,le.width,le.height,le.depth,0,be,Le,le.data);else if(M.isData3DTexture)Pe?(Ue&&t.texStorage3D(i.TEXTURE_3D,xe,F,le.width,le.height,le.depth),X&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,be,Le,le.data)):t.texImage3D(i.TEXTURE_3D,0,F,le.width,le.height,le.depth,0,be,Le,le.data);else if(M.isFramebufferTexture){if(Ue)if(Pe)t.texStorage2D(i.TEXTURE_2D,xe,F,le.width,le.height);else{let C=le.width,ee=le.height;for(let K=0;K<xe;K++)t.texImage2D(i.TEXTURE_2D,K,F,C,ee,0,be,Le,null),C>>=1,ee>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let C=i.canvas;if(C.getAttribute("content")!=="drawable"&&C.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==C){C.appendChild(le),u.add(M),C.onpaint=ge=>{let Fe=ge.changedElements;for(let lt of u)Fe.includes(lt.image)&&(lt.needsUpdate=!0)},C.requestPaint();return}let ee;try{ee=C.getElementImageDefaultSize(le)}catch(ge){if(ge.name!=="InvalidStateError")throw ge;C.requestPaint();return}let K=Math.ceil(ee.width),j=Math.ceil(ee.height);if(K===0||j===0)return;(Ue||T.__width!==K||T.__height!==j)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,K,j,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=K,T.__height=j),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,le,{width:K,height:j}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Pe&&Ue){let C=he(Re[0]);t.texStorage2D(i.TEXTURE_2D,xe,F,C.width,C.height)}for(let C=0,ee=Re.length;C<ee;C++)fe=Re[C],Pe?X&&t.texSubImage2D(i.TEXTURE_2D,C,0,0,be,Le,fe):t.texImage2D(i.TEXTURE_2D,C,F,be,Le,fe);M.generateMipmaps=!1}else if(Pe){if(Ue){let C=he(le);t.texStorage2D(i.TEXTURE_2D,xe,F,C.width,C.height)}X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Le,le)}else t.texImage2D(i.TEXTURE_2D,0,F,be,Le,le);E(M)&&M.mipmapsAutoUpdate===!0&&y(ae),pe.__version=ve.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Ce(T,M,$){if(M.image.length!==6)return;let ae=qe(T,M),G=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+$);let ve=n.get(G);if(G.version!==ve.__version||ae===!0){t.activeTexture(i.TEXTURE0+$);let pe=gt.getPrimaries(gt.workingColorSpace),te=M.colorSpace===Es?null:gt.getPrimaries(M.colorSpace),le=M.colorSpace===Es||pe===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let be=M.isCompressedTexture||M.image[0].isCompressedTexture,Le=M.image[0]&&M.image[0].isDataTexture,F=[];for(let j=0;j<6;j++)!be&&!Le?F[j]=v(M.image[j],!0,s.maxCubemapSize):F[j]=Le?M.image[j].image:M.image[j],F[j]=k(M,F[j]);let fe=F[0],Re=r.convert(M.format,M.colorSpace),Pe=r.convert(M.type),Ue=b(M.internalFormat,Re,Pe,M.normalized,M.colorSpace),X=M.isVideoTexture!==!0,xe=ve.__version===void 0||ae===!0,C=G.dataReady,ee=S(M,fe);De(i.TEXTURE_CUBE_MAP,M);let K;if(M.isDepthTexture){if(Ue=_(M.format===ts,M.type),xe)if(X)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ue,fe.width,fe.height);else for(let j=0;j<6;j++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ue,fe.width,fe.height,0,Re,Pe,null)}else if(be){X&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Ue,fe.width,fe.height);for(let j=0;j<6;j++){K=F[j].mipmaps;for(let ge=0;ge<K.length;ge++){let Fe=K[ge];M.format!==yi?Re!==null?X?C&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge,0,0,Fe.width,Fe.height,Re,Fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge,Ue,Fe.width,Fe.height,0,Fe.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge,0,0,Fe.width,Fe.height,Re,Pe,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge,Ue,Fe.width,Fe.height,0,Re,Pe,Fe.data)}}}else{if(K=M.mipmaps,X&&xe){K.length>0&&ee++;let j=he(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Ue,j.width,j.height)}for(let j=0;j<6;j++)if(Le){X?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,F[j].width,F[j].height,Re,Pe,F[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ue,F[j].width,F[j].height,0,Re,Pe,F[j].data);for(let ge=0;ge<K.length;ge++){let lt=K[ge].image[j].image;X?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge+1,0,0,lt.width,lt.height,Re,Pe,lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge+1,Ue,lt.width,lt.height,0,Re,Pe,lt.data)}}else{X?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Re,Pe,F[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ue,Re,Pe,F[j]);for(let ge=0;ge<K.length;ge++){let Fe=K[ge];X?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge+1,0,0,Re,Pe,Fe.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge+1,Ue,Re,Pe,Fe.image[j])}}}E(M)&&M.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ve.__version=G.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Se(T,M,$,ae,G,ve){let pe=r.convert($.format,$.colorSpace),te=r.convert($.type),le=b($.internalFormat,pe,te,$.normalized,$.colorSpace),be=n.get(M),Le=n.get($);if(Le.__renderTarget=M,!be.__hasExternalTextures){let F=Math.max(1,M.width>>ve),fe=Math.max(1,M.height>>ve);G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?t.texImage3D(G,ve,le,F,fe,M.depth,0,pe,te,null):t.texImage2D(G,ve,le,F,fe,0,pe,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Ne(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,G,Le.__webglTexture,0,ut(M)):(G===i.TEXTURE_2D||G>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,G,Le.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(T,M,$){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer){let ae=M.depthTexture,G=ae&&ae.isDepthTexture?ae.type:null,ve=_(M.stencilBuffer,G),pe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ne(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(M),ve,M.width,M.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(M),ve,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ve,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,T)}else{let ae=M.textures;for(let G=0;G<ae.length;G++){let ve=ae[G],pe=r.convert(ve.format,ve.colorSpace),te=r.convert(ve.type),le=b(ve.internalFormat,pe,te,ve.normalized,ve.colorSpace);Ne(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(M),le,M.width,M.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(M),le,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,le,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(T,M,$){let ae=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let G=n.get(M.depthTexture);G.__renderTarget=M;let ve=ae?M.depthTexture.image[0]:M.depthTexture.image;(!G.__webglTexture||ve.width!==M.width||ve.height!==M.height)&&(ve.width=M.width,ve.height=M.height,M.depthTexture.needsUpdate=!0),ae?Q(M.depthTexture,0):ie(M.depthTexture,0);let pe=G.__webglTexture,te=ut(M),le=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,be=M.depthTexture.format===ts?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Zi)Ne(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,le,pe,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,be,le,pe,0);else if(M.depthTexture.format===ts)Ne(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,le,pe,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,be,le,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xe(T){let M=n.get(T),$=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let ae=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ae){let G=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ae.removeEventListener("dispose",G)};ae.addEventListener("dispose",G),M.__depthDisposeCallback=G}M.__boundDepthTexture=ae}if(T.depthTexture&&!M.__autoAllocateDepthBuffer)if($)for(let ae=0;ae<6;ae++)ke(M.__webglFramebuffer[ae],T,ae);else T.texture.mipmaps.length>0?ke(M.__webglFramebuffer[0],T,0):ke(M.__webglFramebuffer,T,0);else if($){M.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ae]),M.__webglDepthbuffer[ae]===void 0)M.__webglDepthbuffer[ae]=i.createRenderbuffer(),Be(M.__webglDepthbuffer[ae],T,!1);else{let G=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=M.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,ve)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Be(M.__webglDepthbuffer,T,!1);else{let G=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(T,M,$){let ae=n.get(T);M!==void 0&&Se(ae.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Xe(T)}function Ze(T){let M=T.texture,$=n.get(T),ae=n.get(M);T.addEventListener("dispose",O),P(T);let G=T.textures,ve=T.isWebGLCubeRenderTarget===!0,pe=G.length>1;if(pe||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=M.version,o.memory.textures++),ve){$.__webglFramebuffer=[];for(let te=0;te<6;te++)if(M.mipmaps.length>0){$.__webglFramebuffer[te]=[];for(let le=0;le<M.mipmaps.length;le++)$.__webglFramebuffer[te][le]=i.createFramebuffer()}else $.__webglFramebuffer[te]=i.createFramebuffer()}else{if(M.mipmaps.length>0){$.__webglFramebuffer=[];for(let te=0;te<M.mipmaps.length;te++)$.__webglFramebuffer[te]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(pe)for(let te=0,le=G.length;te<le;te++){let be=n.get(G[te]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&Ne(T)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let te=0;te<G.length;te++){let le=G[te];$.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[te]);let be=r.convert(le.format,le.colorSpace),Le=r.convert(le.type),F=b(le.internalFormat,be,Le,le.normalized,le.colorSpace,T.isXRRenderTarget===!0),fe=ut(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,F,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,$.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Be($.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),De(i.TEXTURE_CUBE_MAP,M);for(let te=0;te<6;te++)if(M.mipmaps.length>0)for(let le=0;le<M.mipmaps.length;le++)Se($.__webglFramebuffer[te][le],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,le);else Se($.__webglFramebuffer[te],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);E(M)?y(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let te=0,le=G.length;te<le;te++){let be=G[te],Le=n.get(be),F=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(F=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,Le.__webglTexture),De(F,be),Se($.__webglFramebuffer,T,be,i.COLOR_ATTACHMENT0+te,F,0),E(be)&&y(F)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(te=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,ae.__webglTexture),De(te,M),M.mipmaps.length>0)for(let le=0;le<M.mipmaps.length;le++)Se($.__webglFramebuffer[le],T,M,i.COLOR_ATTACHMENT0,te,le);else Se($.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,te,0);E(M)?y(te):M.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Xe(T)}function W(T){let M=T.textures;for(let $=0,ae=M.length;$<ae;$++){let G=M[$];if(E(G)&&G.mipmapsAutoUpdate===!0){let ve=w(T),pe=n.get(G).__webglTexture;t.bindTexture(ve,pe),y(ve),t.unbindTexture()}}}let bt=[];function Qe(T){if(T.samples>0){if(Ne(T)===!1){let M=T.textures,$=T.width,ae=T.height,G=i.COLOR_BUFFER_BIT,ve=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(T),te=M.length>1;if(te)for(let be=0;be<M.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let be=0;be<M.length;be++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(G|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(G|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[be]);let Le=n.get(M[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Le,0)}i.blitFramebuffer(0,0,$,ae,0,0,$,ae,G,i.NEAREST),l===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+be),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&bt.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let be=0;be<M.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,pe.__webglColorRenderbuffer[be]);let Le=n.get(M[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ut(T){return Math.min(s.maxSamples,T.samples)}function Ne(T){let M=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function yt(T){let M=o.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function k(T,M){let $=T.colorSpace,ae=T.format,G=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||$!==zn&&$!==Es&&(gt.getTransfer($)===Rt?(ae!==yi||G!==ei)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",$)),M}function he(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=J,this.getTextureUnits=me,this.setTextureUnits=Ie,this.setTexture2D=ie,this.setTexture2DArray=ne,this.setTexture3D=se,this.setTextureCube=Q,this.rebindTextures=Oe,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Ne,this.dispose=V}function TS(i,e){function t(n,s=Es){let r,o=gt.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===Pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===id)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===td)return i.BYTE;if(n===nd)return i.SHORT;if(n===Co)return i.UNSIGNED_SHORT;if(n===Ic)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===rd)return i.ALPHA;if(n===od)return i.RGB;if(n===yi)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===Xs)return i.RED;if(n===Nc)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Uc)return i.RGBA_INTEGER;if(n===Wa||n===Xa||n===qa||n===Ya)if(o===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fc||n===Oc||n===Bc||n===kc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===Hc||n===Gc||n===Vc||n===Wc||n===$a||n===Xc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zc||n===Hc)return o===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vc)return r.COMPRESSED_R11_EAC;if(n===Wc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$a)return r.COMPRESSED_RG11_EAC;if(n===Xc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qc||n===Yc||n===$c||n===Zc||n===Kc||n===Jc||n===jc||n===Qc||n===eh||n===th||n===nh||n===ih||n===sh||n===rh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$c)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===th)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ih)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oh||n===ah||n===lh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===oh)return o===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ch||n===hh||n===Za||n===uh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ch)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var AS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RS=`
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

}`,Pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _i({vertexShader:AS,fragmentShader:RS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ld=class extends Ki{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new Pd,g={},v=t.getContextAttributes(),E=null,y=null,w=[],b=[],_=new Ae,S=null,P=null,I=new fn;I.viewport=new mt;let U=new fn;U.viewport=new mt;let O=[I,U],L=new Ac,q=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let ie=w[N];return ie===void 0&&(ie=new uo,w[N]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(N){let ie=w[N];return ie===void 0&&(ie=new uo,w[N]=ie),ie.getGripSpace()},this.getHand=function(N){let ie=w[N];return ie===void 0&&(ie=new uo,w[N]=ie),ie.getHandSpace()};function Y(N){let ie=b.indexOf(N.inputSource);if(ie===-1)return;let ne=w[ie];ne!==void 0&&(ne.update(N.inputSource,N.frame,c||o),ne.dispatchEvent({type:N.type,data:N.inputSource}))}function H(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",oe);for(let N=0;N<w.length;N++){let ie=b[N];ie!==null&&(b[N]=null,w[N].disconnect(ie))}q=null,V=null,p.reset();for(let N in g)delete g[N];if(e.setRenderTarget(E),f=null,d=null,u=null,s=null,y=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),P!==null){let N=P.camera;N.fov=P.fov,N.zoom=P.zoom,N.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",H),s.addEventListener("inputsourceschange",oe),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,se=null,Q=null;v.depth&&(Q=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=v.stencil?ts:Zi,se=v.stencil?Er:Ni);let _e={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(_e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new In(d.textureWidth,d.textureHeight,{format:yi,type:ei,depthTexture:new Ii(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ne={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new In(f.framebufferWidth,f.framebufferHeight,{format:yi,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function oe(N){for(let ie=0;ie<N.removed.length;ie++){let ne=N.removed[ie],se=b.indexOf(ne);se>=0&&(b[se]=null,w[se].disconnect(ne))}for(let ie=0;ie<N.added.length;ie++){let ne=N.added[ie],se=b.indexOf(ne);if(se===-1){for(let _e=0;_e<w.length;_e++)if(_e>=b.length){b.push(ne),se=_e;break}else if(b[_e]===null){b[_e]=ne,se=_e;break}if(se===-1)break}let Q=w[se];Q&&Q.connect(ne)}}function B(N,ie){ie===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(ie.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let ie=N.near,ne=N.far;p.texture!==null&&(p.depthNear>0&&(ie=p.depthNear),p.depthFar>0&&(ne=p.depthFar)),L.near=U.near=I.near=ie,L.far=U.far=I.far=ne,(q!==L.near||V!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),q=L.near,V=L.far),L.layers.mask=N.layers.mask|6,I.layers.mask=L.layers.mask&-5,U.layers.mask=L.layers.mask&-3;let se=N.parent,Q=L.cameras;B(L,se);for(let _e=0;_e<Q.length;_e++)B(Q[_e],se);L.projectionMatrix.copy(I.projectionMatrix),L.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&N.isPerspectiveCamera&&(P={camera:N,fov:N.fov,zoom:N.zoom}),J(N,L,se)};function J(N,ie,ne){ne===null?N.matrix.copy(ie.matrixWorld):(N.matrix.copy(ne.matrixWorld),N.matrix.invert(),N.matrix.multiply(ie.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(ie.projectionMatrix),N.projectionMatrixInverse.copy(ie.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=lr*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(N){l=N,d!==null&&(d.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(N){return g[N]};let me=null;function Ie(N,ie){if(h=ie.getViewerPose(c||o),m=ie,h!==null){let ne=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let se=!1;ne.length!==L.cameras.length&&(L.cameras.length=0,se=!0);for(let Ee=0;Ee<ne.length;Ee++){let De=ne[Ee],qe=null;if(f!==null)qe=f.getViewport(De);else{let Te=u.getViewSubImage(d,De);qe=Te.viewport,Ee===0&&(e.setRenderTargetTextures(y,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(y))}let re=O[Ee];re===void 0&&(re=new fn,re.layers.enable(Ee),re.viewport=new mt,O[Ee]=re),re.matrix.fromArray(De.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(De.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(qe.x,qe.y,qe.width,qe.height),Ee===0&&(L.matrix.copy(re.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),se===!0&&L.cameras.push(re)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ee=u.getDepthInformation(ne[0]);Ee&&Ee.isValid&&Ee.texture&&p.init(Ee,s.renderState)}if(Q&&Q.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Ee=0;Ee<ne.length;Ee++){let De=ne[Ee].camera;if(De){let qe=g[De];qe||(qe=new Ea,g[De]=qe);let re=u.getCameraImage(De);qe.sourceTexture=re}}}}for(let ne=0;ne<w.length;ne++){let se=b[ne],Q=w[ne];se!==null&&Q!==void 0&&Q.update(se,ie,c||o)}me&&me(N,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),m=null}let Ve=new Hm;Ve.setAnimationLoop(Ie),this.setAnimationLoop=function(N){me=N},this.dispose=function(){}}},CS=new st,Jm=new ht;Jm.set(-1,0,0,0,1,0,0,0,1);function IS(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,_d(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,E,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,v,E):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Vn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Vn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),E=v.envMap,y=v.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(CS.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Jm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=E*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Vn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function PS(i,e,t,n){let s={},r={};function o(v,E){let y=E.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,E){let y=s[v.id];y===void 0&&(m(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",p));let w=E.program;n.updateUBOMapping(v,w);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let E=i.createBuffer(),y=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],y=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,_=y.length;b<_;b++){let S=y[b];if(Array.isArray(S))for(let P=0,I=S.length;P<I;P++)h(S[P],b,P,w);else h(S,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,y,w){if(d(v,E,y,w)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let P=0;P<_.length;P++){let I=_[P],U=x(I,!0);u(I,v.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function u(v,E,y){typeof v=="number"||typeof v=="boolean"?E[y]=v:v.isMatrix3?(E[y]=v.elements[0],E[y+1]=v.elements[1],E[y+2]=v.elements[2],E[y+3]=0,E[y+4]=v.elements[3],E[y+5]=v.elements[4],E[y+6]=v.elements[5],E[y+7]=0,E[y+8]=v.elements[6],E[y+9]=v.elements[7],E[y+10]=v.elements[8],E[y+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-y),y):v.toArray(E,y)}function d(v,E,y,w){let b=v.value,_=E+"_"+y;if(Array.isArray(b)){w[_]===void 0&&(w[_]=[]);let S=w[_],P=!1;for(let I=0;I<b.length;I++)f(b[I],S,I)===!0&&(P=!0);return P}return f(b,w,_)}function f(v,E,y){if(E[y]===void 0)return typeof v=="number"||typeof v=="boolean"?E[y]=v:ArrayBuffer.isView(v)?E[y]=v.slice():E[y]=v.clone(),!0;{let w=E[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return E[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){let E=v.uniforms,y=0,w=16;for(let _=0,S=E.length;_<S;_++){let P=Array.isArray(E[_])?E[_]:[E[_]];for(let I=0,U=P.length;I<U;I++){let O=P[I],L=Array.isArray(O.value)?O.value:[O.value],q=Array.isArray(E[_])||Array.isArray(O.value),V=y;for(let H=0,oe=L.length;H<oe;H++){let B=L[H],J=x(B,q),me=y%w,Ie=me%J.boundary,Ve=me+Ie;y+=Ie,Ve!==0&&w-Ve<J.storage&&(y+=w-Ve),H===0&&(V=y),y+=J.storage}let Y=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Y((y-V)/Float32Array.BYTES_PER_ELEMENT),O.__offset=V}}let b=y%w;return b>0&&(y+=w-b),v.__size=y,v.__cache={},this}function x(v,E){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let E=v.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var LS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;function NS(){return is===null&&(is=new gi(LS,16,16,ns,bn),is.name="DFG_LUT",is.minFilter=Wt,is.magFilter=Wt,is.wrapS=fi,is.wrapT=fi,is.generateMipmaps=!1,is.needsUpdate=!0),is}var _h=class{constructor(e={}){let{canvas:t=lm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ei}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=f,p=new Set([Uc,Dc,Nc]),g=new Set([ei,Ni,Co,Er,Pc,Lc]),v=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,_=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,O=null,L=null,q=null,V=null;this._outputColorSpace=$t;let Y=0,H=0,oe=null,B=-1,J=null,me=new mt,Ie=new mt,Ve=null,N=new Ge(0),ie=0,ne=t.width,se=t.height,Q=1,_e=null,ye=null,Ee=new mt(0,0,ne,se),De=new mt(0,0,ne,se),qe=!1,re=new zs,Te=new lc,we=!1,Ce=!1,Se=new st,Be=new D,ke=new mt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function Ze(){return oe===null?Q:1}let W=n;function bt(A,z){return t.getContext(A,z)}let Qe,ut,Ne,yt,k,he,T,M,$,ae,G,ve,pe,te,le,be,Le,F,fe,Re,Pe,Ue,X;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",K,!1),t.addEventListener("webglcontextcreationerror",j,!1),W===null){let z="webgl2";if(W=bt(z,A),W===null)throw bt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xe()}catch(A){throw t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",K,!1),t.removeEventListener("webglcontextcreationerror",j,!1),at("WebGLRenderer: "+A.message),A}function xe(){Qe=new Wy(W),Qe.init(),Pe=new TS(W,Qe),ut=new Ny(W,Qe,e,Pe),Ne=new ES(W,Qe),ut.reversedDepthBuffer&&d&&Ne.buffers.depth.setReversed(!0),L=W.createFramebuffer(),q=W.createFramebuffer(),V=W.createFramebuffer(),yt=new Yy(W),k=new hS,he=new wS(W,Qe,Ne,k,ut,Pe,yt),T=new Vy(I),M=new qx(W),Ue=new Py(W,M),$=new Xy(W,M,yt,Ue),ae=new Zy(W,$,M,Ue,yt),F=new $y(W,ut,he),le=new Dy(k),G=new cS(I,T,Qe,ut,Ue,le),ve=new IS(I,k),pe=new dS,te=new _S(Qe),Le=new Iy(I,T,Ne,ae,m,l),be=new bS(I,ae,ut),X=new PS(W,yt,ut,Ne),fe=new Ly(W,Qe,yt),Re=new qy(W,Qe,yt),yt.programs=G.programs,I.capabilities=ut,I.extensions=Qe,I.properties=k,I.renderLists=pe,I.shadowMap=be,I.state=Ne,I.info=yt}x!==ei&&(P=new Jy(x,t.width,t.height,a,s,r));let C=new Ld(I,W);this.xr=C,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let A=Qe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Qe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(A){A===void 0||A===Q||(Q=A,this.setSize(ne,se,!1))},this.getSize=function(A){return A.set(ne,se)},this.setSize=function(A,z,de=!0){if(C.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=A,se=z,t.width=Math.floor(A*Q),t.height=Math.floor(z*Q),de===!0&&(t.style.width=A+"px",t.style.height=z+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(ne*Q,se*Q).floor()},this.setDrawingBufferSize=function(A,z,de){ne=A,se=z,Q=de,t.width=Math.floor(A*de),t.height=Math.floor(z*de),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(x===ei){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(me)},this.getViewport=function(A){return A.copy(Ee)},this.setViewport=function(A,z,de,ce){A.isVector4?Ee.set(A.x,A.y,A.z,A.w):Ee.set(A,z,de,ce),Ne.viewport(me.copy(Ee).multiplyScalar(Ze()).round())},this.getScissor=function(A){return A.copy(De)},this.setScissor=function(A,z,de,ce){A.isVector4?De.set(A.x,A.y,A.z,A.w):De.set(A,z,de,ce),Ne.scissor(Ie.copy(De).multiplyScalar(Ze()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(A){Ne.setScissorTest(qe=A)},this.setOpaqueSort=function(A){_e=A},this.setTransparentSort=function(A){ye=A},this.getClearColor=function(A){return A.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,de=!0){let ce=0;if(A){let ue=!1;if(oe!==null){let ze=oe.texture.format;ue=p.has(ze)}if(ue){let ze=oe.texture.type,Ke=g.has(ze),He=Le.getClearColor(),We=Le.getClearAlpha(),et=He.r,rt=He.g,nt=He.b;Ke?(v[0]=et,v[1]=rt,v[2]=nt,v[3]=We,W.clearBufferuiv(W.COLOR,0,v)):(E[0]=et,E[1]=rt,E[2]=nt,E[3]=We,W.clearBufferiv(W.COLOR,0,E))}else ce|=W.COLOR_BUFFER_BIT}z&&(ce|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),de&&(ce|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ce!==0&&W.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",K,!1),t.removeEventListener("webglcontextcreationerror",j,!1),P!==null&&P.dispose(),Le.dispose(),pe.dispose(),te.dispose(),he.dispose(),k.dispose(),T.dispose(),ae.dispose(),$.dispose(),Ue.dispose(),X.dispose(),G.dispose(),C.dispose(),C.removeEventListener("sessionstart",ui),C.removeEventListener("sessionend",hn),Sn.stop()};function ee(A){A.preventDefault(),da("WebGLRenderer: Context Lost."),U=!0}function K(){da("WebGLRenderer: Context Restored."),U=!1;let A=yt.autoReset,z=be.enabled,de=be.autoUpdate,ce=be.needsUpdate,ue=be.type;xe(),yt.autoReset=A,be.enabled=z,be.autoUpdate=de,be.needsUpdate=ce,be.type=ue}function j(A){at("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ge(A){let z=A.target;z.removeEventListener("dispose",ge),Fe(z)}function Fe(A){lt(A),k.remove(A)}function lt(A){let z=k.get(A).programs;z!==void 0&&(z.forEach(function(de){G.releaseProgram(de)}),(A.isShaderMaterial||A.isNodeMaterial)&&G.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,de,ce,ue,ze){z===null&&(z=Xe);let Ke=ue.isMesh&&ue.matrixWorld.determinantAffine()<0,He=kr(A,z,de,ce,ue);Ne.setMaterial(ce,Ke);let We=de.index,et=1;if(ce.wireframe===!0){if(We=$.getWireframeAttribute(de),We===void 0)return;et=2}let rt=de.drawRange,nt=de.attributes.position,Je=rt.start*et,dt=(rt.start+rt.count)*et;ze!==null&&(Je=Math.max(Je,ze.start*et),dt=Math.min(dt,(ze.start+ze.count)*et)),We!==null?(Je=Math.max(Je,0),dt=Math.min(dt,We.count)):nt!=null&&(Je=Math.max(Je,0),dt=Math.min(dt,nt.count));let Gt=dt-Je;if(Gt<0||Gt===1/0)return;Ue.setup(ue,ce,He,de,We);let It,Pt=fe;if(We!==null&&(It=M.get(We),Pt=Re,Pt.setIndex(It)),ue.isMesh)ce.wireframe===!0?(Ne.setLineWidth(ce.wireframeLinewidth*Ze()),Pt.setMode(W.LINES)):Pt.setMode(W.TRIANGLES);else if(ue.isLine){let vn=ce.linewidth;vn===void 0&&(vn=1),Ne.setLineWidth(vn*Ze()),ue.isLineSegments?Pt.setMode(W.LINES):ue.isLineLoop?Pt.setMode(W.LINE_LOOP):Pt.setMode(W.LINE_STRIP)}else ue.isPoints?Pt.setMode(W.POINTS):ue.isSprite&&Pt.setMode(W.TRIANGLES);if(ue.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))Pt.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else{let vn=ue._multiDrawStarts,je=ue._multiDrawCounts,un=ue._multiDrawCount,Mt=We?M.get(We).bytesPerElement:1,Hi=k.get(ce).currentProgram.getUniforms();for(let yn=0;yn<un;yn++)Hi.setValue(W,"_gl_DrawID",yn),Pt.render(vn[yn]/Mt,je[yn])}else if(ue.isInstancedMesh)Pt.renderInstances(Je,Gt,ue.count);else if(de.isInstancedBufferGeometry){let vn=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,je=Math.min(de.instanceCount,vn);Pt.renderInstances(Je,Gt,je)}else Pt.render(Je,Gt)};function it(A,z,de,ce){O!==null&&A.isNodeMaterial&&O.setObject(ce,A),we===!0&&le.setState(A,de,!1),A.transparent===!0&&A.side===nn&&A.forceSinglePass===!1?(A.side=Vn,A.needsUpdate=!0,Ns(A,z,ce),A.side=Qi,A.needsUpdate=!0,Ns(A,z,ce),A.side=nn):Ns(A,z,ce)}this.compile=function(A,z,de=null){de===null&&(de=A),O!==null&&O.renderStart(A,z,de),b=te.get(de),b.init(z),S.push(b),de.traverseVisible(function(ue){ue.isLight&&ue.layers.test(z.layers)&&(b.pushLight(ue),ue.castShadow&&b.pushShadow(ue))}),A!==de&&A.traverseVisible(function(ue){ue.isLight&&ue.layers.test(z.layers)&&(b.pushLight(ue),ue.castShadow&&b.pushShadow(ue))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),Ce=this.localClippingEnabled,we=le.init(this.clippingPlanes,Ce),we===!0&&le.setGlobalState(this.clippingPlanes,z),O!==null&&be.render(b.state.shadowsArray,de,z);let ce=new Set;return A.traverse(function(ue){if(!(ue.isMesh||ue.isPoints||ue.isLine||ue.isSprite))return;let ze=ue.material;if(ze)if(Array.isArray(ze))for(let Ke=0;Ke<ze.length;Ke++){let He=ze[Ke];it(He,de,z,ue),ce.add(He)}else it(ze,de,z,ue),ce.add(ze)}),b=S.pop(),O!==null&&O.renderEnd(),ce},this.compileAsync=function(A,z,de=null){let ce=this.compile(A,z,de);return new Promise(ue=>{function ze(){if(ce.forEach(function(Ke){let We=k.get(Ke).currentProgram;(We===void 0||We.isReady())&&ce.delete(Ke)}),ce.size===0){ue(A);return}setTimeout(ze,10)}Qe.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let ct=null;function On(A){ct&&ct(A)}function ui(){Sn.stop()}function hn(){Sn.start()}let Sn=new Hm;Sn.setAnimationLoop(On),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(A){ct=A,C.setAnimationLoop(A),A===null?Sn.stop():Sn.start()},C.addEventListener("sessionstart",ui),C.addEventListener("sessionend",hn),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(A,z);let de=C.enabled===!0&&C.isPresenting===!0,ce=P!==null&&(oe===null||de)&&P.begin(I,oe);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),C.enabled===!0&&C.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(C.cameraAutoUpdate===!0&&C.updateCamera(z),z=C.getCamera()),A.isScene===!0&&A.onBeforeRender(I,A,z,oe),b=te.get(A,S.length),b.init(z),b.state.textureUnits=he.getTextureUnits(),S.push(b),Se.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Te.setFromArrayCamera(z):re.setFromProjectionMatrix(Se,pi,z.reversedDepth),Ce=this.localClippingEnabled,we=le.init(this.clippingPlanes,Ce),w=pe.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,C.enabled===!0&&C.isPresenting===!0){let Ke=I.xr.getDepthSensingMesh();Ke!==null&&Zn(Ke,z,-1/0,I.sortObjects)}Zn(A,z,0,I.sortObjects),w.finish(),O!==null&&O.updateLights(b.state.lightsArray),I.sortObjects===!0&&w.sort(_e,ye),Oe=C.enabled===!1||C.isPresenting===!1||C.hasDepthSensing()===!1,Oe&&Le.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),we===!0&&le.beginShadows();let ue=b.state.shadowsArray;if(be.render(ue,A,z),we===!0&&le.endShadows(),(ce&&P.hasRenderPass())===!1){let Ke=w.opaque,He=w.transmissive;if(b.setupLights(),z.isArrayCamera){let We=z.cameras;if(He.length>0)for(let et=0,rt=We.length;et<rt;et++){let nt=We[et];en(Ke,He,A,nt)}Oe&&Le.render(A);for(let et=0,rt=We.length;et<rt;et++){let nt=We[et];an(w,A,nt,nt.viewport)}}else He.length>0&&en(Ke,He,A,z),Oe&&Le.render(A),an(w,A,z)}oe!==null&&H===0&&(he.updateMultisampleRenderTarget(oe),he.updateRenderTargetMipmap(oe)),ce&&P.end(I),A.isScene===!0&&A.onAfterRender(I,A,z),Ue.resetDefaultState(),B=-1,J=null,S.pop(),S.length>0?(b=S[S.length-1],he.setTextureUnits(b.state.textureUnits),we===!0&&le.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,O!==null&&O.renderEnd()};function Zn(A,z,de,ce){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)de=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Ke=z.isArrayCamera?Te:re;if(!A.frustumCulled||A.intersectsFrustum(Ke)){ce&&ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Se);let He=ae.update(A),We=A.material;We.visible&&w.push(A,He,We,de,ke.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let Ke=z.isArrayCamera?Te:re;if(!A.frustumCulled||A.intersectsFrustum(Ke)){let He=ae.update(A),We=A.material;if(ce&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ke.copy(A.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),ke.copy(He.boundingSphere.center)),ke.applyMatrix4(A.matrixWorld).applyMatrix4(Se)),Array.isArray(We)){let et=He.groups;for(let rt=0,nt=et.length;rt<nt;rt++){let Je=et[rt],dt=We[Je.materialIndex];dt&&dt.visible&&w.push(A,He,dt,de,ke.z,Je,z)}}else We.visible&&w.push(A,He,We,de,ke.z,null,z)}}}let ze=A.children;for(let Ke=0,He=ze.length;Ke<He;Ke++)Zn(ze[Ke],z,de,ce)}function an(A,z,de,ce){let{opaque:ue,transmissive:ze,transparent:Ke}=A;b.setupLightsView(de),we===!0&&le.setGlobalState(I.clippingPlanes,de),ce&&Ne.viewport(me.copy(ce)),ue.length>0&&wi(ue,z,de),ze.length>0&&wi(ze,z,de),Ke.length>0&&wi(Ke,z,de),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function en(A,z,de,ce){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ce.id]===void 0){let Je=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ce.id]=new In(1,1,{generateMipmaps:!0,type:Je?bn:ei,minFilter:es,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let ze=b.state.transmissionRenderTarget[ce.id],Ke=ce.viewport||me;ze.setSize(Ke.z*I.transmissionResolutionScale,Ke.w*I.transmissionResolutionScale);let He=I.getRenderTarget(),We=I.getActiveCubeFace(),et=I.getActiveMipmapLevel();I.setRenderTarget(ze),I.getClearColor(N),ie=I.getClearAlpha(),ie<1&&I.setClearColor(16777215,.5),I.clear(),Oe&&Le.render(de);let rt=I.toneMapping;I.toneMapping=vi;let nt=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),b.setupLightsView(ce),we===!0&&le.setGlobalState(I.clippingPlanes,ce),wi(A,de,ce),he.updateMultisampleRenderTarget(ze),he.updateRenderTargetMipmap(ze),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let dt=0,Gt=z.length;dt<Gt;dt++){let It=z[dt],{object:Pt,geometry:vn,material:je,group:un}=It;if(je.side===nn&&Pt.layers.test(ce.layers)){let Mt=je.side;je.side=Vn,je.needsUpdate=!0,Xo(Pt,de,ce,vn,je,un),je.side=Mt,je.needsUpdate=!0,Je=!0}}Je===!0&&(he.updateMultisampleRenderTarget(ze),he.updateRenderTargetMipmap(ze))}I.setRenderTarget(He,We,et),I.setClearColor(N,ie),nt!==void 0&&(ce.viewport=nt),I.toneMapping=rt}function wi(A,z,de){let ce=z.isScene===!0?z.overrideMaterial:null;for(let ue=0,ze=A.length;ue<ze;ue++){let Ke=A[ue],{object:He,geometry:We,group:et}=Ke,rt=Ke.material;rt.allowOverride===!0&&ce!==null&&(rt=ce),He.layers.test(de.layers)&&Xo(He,z,de,We,rt,et)}}function Xo(A,z,de,ce,ue,ze){O!==null&&ue.isNodeMaterial&&O.setObject(A,ue),A.onBeforeRender(I,z,de,ce,ue,ze),A.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ue.onBeforeRender(I,z,de,ce,A,ze),ue.transparent===!0&&ue.side===nn&&ue.forceSinglePass===!1?(ue.side=Vn,ue.needsUpdate=!0,I.renderBufferDirect(de,z,ce,ue,A,ze),ue.side=Qi,ue.needsUpdate=!0,I.renderBufferDirect(de,z,ce,ue,A,ze),ue.side=nn):I.renderBufferDirect(de,z,ce,ue,A,ze),A.onAfterRender(I,z,de,ce,ue,ze)}function qo(A){let z=0;for(let de of A)de.texture!==null&&z++;return z}function Ns(A,z,de){z.isScene!==!0&&(z=Xe);let ce=k.get(A),ue=b.state.lights,ze=b.state.shadowsArray,Ke=ue.state.version,He=G.getParameters(A,ue.state,ze,z,de,b.state.lightProbeGridArray),We=G.getProgramCacheKey(He),et=ce.programs;ce.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,ce.fog=z.fog;let rt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ce.envMap=T.get(A.envMap||ce.environment,rt),ce.envMapRotation=ce.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,et===void 0&&(A.addEventListener("dispose",ge),et=new Map,ce.programs=et,ce.programVariants=new Map);let nt=et.get(We);if(nt!==void 0){if(ce.currentProgram===nt&&ce.lightsStateVersion===Ke)return Bn(A,He),nt}else He.uniforms=G.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,de,He),A.onBeforeCompile(He,I),nt=G.acquireProgram(He,We),et.set(We,nt),ce.uniforms=He.uniforms;let Je=ce.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Je.clippingPlanes=le.uniform),Bn(A,He),ce.needsLights=Yo(A),ce.lightsStateVersion=Ke,ce.needsLights&&(Je.ambientLightColor.value=ue.state.ambient,Je.sunLights.value=ue.state.sun,Je.sunLightShadows.value=ue.state.sunShadow,Je.directionalLights.value=ue.state.directional,Je.directionalLightShadows.value=ue.state.directionalShadow,Je.spotLights.value=ue.state.spot,Je.spotLightShadows.value=ue.state.spotShadow,Je.rectAreaLights.value=ue.state.rectArea,Je.ltc_1.value=ue.state.rectAreaLTC1,Je.ltc_2.value=ue.state.rectAreaLTC2,Je.pointLights.value=ue.state.point,Je.pointLightShadows.value=ue.state.pointShadow,Je.hemisphereLights.value=ue.state.hemi,Je.sunShadowMatrix.value=ue.state.sunShadowMatrix,Je.sunShadowCascade.value=ue.state.sunShadowCascade,Je.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,Je.spotLightMatrix.value=ue.state.spotLightMatrix,Je.spotLightMap.value=ue.state.spotLightMap,Je.pointShadowMatrix.value=ue.state.pointShadowMatrix),ce.numLightProbeGrids=qo(b.state.lightProbeGridArray),ce.currentProgram=nt,ce.uniformsList=null,nt}function $h(A,z,de,ce,ue){let ze=k.get(A),Ke=ze.currentProgram.id+","+ce+","+ue,He=ze.programVariants.get(Ke);return He===void 0?(He=Ns(A,z,de),ze.programVariants.set(Ke,He)):(ze.currentProgram=He,ze.uniformsList=null,ze.outputColorSpace=ce,ze.toneMapping=ue),He}function _l(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=Lo.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function Bn(A,z){let de=k.get(A);de.outputColorSpace=z.outputColorSpace,de.batching=z.batching,de.batchingColor=z.batchingColor,de.instancing=z.instancing,de.instancingColor=z.instancingColor,de.instancingMorph=z.instancingMorph,de.skinning=z.skinning,de.morphTargets=z.morphTargets,de.morphNormals=z.morphNormals,de.morphColors=z.morphColors,de.morphTargetsCount=z.morphTargetsCount,de.numClippingPlanes=z.numClippingPlanes,de.numIntersection=z.numClipIntersection,de.vertexAlphas=z.vertexAlphas,de.vertexTangents=z.vertexTangents,de.toneMapping=z.toneMapping}function kr(A,z,de,ce,ue){z.isScene!==!0&&(z=Xe),he.resetTextureUnits();let ze=z.fog,Ke=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial?z.environment:null,He=oe===null?I.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:gt.workingColorSpace,We=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial&&!ce.envMap||ce.isMeshPhongMaterial&&!ce.envMap,et=T.get(ce.envMap||Ke,We),rt=ce.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,nt=!!de.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),Je=!!de.morphAttributes.position,dt=!!de.morphAttributes.normal,Gt=!!de.morphAttributes.color,It=vi;ce.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(It=I.toneMapping);let Pt=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,vn=Pt!==void 0?Pt.length:0,je=k.get(ce),un=b.state.lights;if(we===!0&&(Ce===!0||A!==J)){let Lt=A===J&&ce.id===B;le.setState(ce,A,Lt)}let Mt=!1,Hi=!1;ce.version===je.__version?je.needsLights&&je.lightsStateVersion!==un.state.version||ue.isBatchedMesh&&je.batching===!1||!ue.isBatchedMesh&&je.batching===!0||ue.isBatchedMesh&&je.batchingColor===!0&&ue._colorsTexture===null||ue.isBatchedMesh&&je.batchingColor===!1&&ue._colorsTexture!==null||ue.isInstancedMesh&&je.instancing===!1||!ue.isInstancedMesh&&je.instancing===!0||ue.isSkinnedMesh&&je.skinning===!1||!ue.isSkinnedMesh&&je.skinning===!0||ue.isInstancedMesh&&je.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&je.instancingColor===!1&&ue.instanceColor!==null||ue.isInstancedMesh&&je.instancingMorph===!0&&ue.morphTexture===null||ue.isInstancedMesh&&je.instancingMorph===!1&&ue.morphTexture!==null||je.envMap!==et||ce.fog===!0&&je.fog!==ze||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==le.numPlanes||je.numIntersection!==le.numIntersection)||je.vertexAlphas!==rt||je.vertexTangents!==nt||je.morphTargets!==Je||je.morphNormals!==dt||je.morphColors!==Gt||je.morphTargetsCount!==vn||je.numLightProbeGrids!==qo(b.state.lightProbeGridArray)?Mt=!0:(je.outputColorSpace!==He||je.toneMapping!==It)&&(Hi=!0):(Mt=!0,je.__version=ce.version);let yn=je.currentProgram;(Mt===!0||Hi===!0)&&(yn=Hi===!0?$h(ce,z,ue,He,It):Ns(ce,z,ue),O&&ce.isNodeMaterial&&O.onUpdateProgram(ce,yn,je));let Hr=!1,Gi=!1,Vi=!1,St=yn.getUniforms(),Vt=je.uniforms;if(Ne.useProgram(yn.program)&&(Hr=!0,Gi=!0,Vi=!0),ce.id!==B&&(B=ce.id,Gi=!0),Hr||J!==A){Ne.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),St.setValue(W,"projectionMatrix",A.projectionMatrix),St.setValue(W,"viewMatrix",A.matrixWorldInverse);let qt=St.map.cameraPosition;qt!==void 0&&qt.setValue(W,Be.setFromMatrixPosition(A.matrixWorld)),ut.logarithmicDepthBuffer&&St.setValue(W,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&St.setValue(W,"isOrthographic",A.isOrthographicCamera===!0),J!==A&&(J=A,Gi=!0,Vi=!0)}if(je.needsLights&&(un.state.sunShadowMap.length>0&&St.setValue(W,"sunShadowMap",un.state.sunShadowMap,he),un.state.directionalShadowMap.length>0&&St.setValue(W,"directionalShadowMap",un.state.directionalShadowMap,he),un.state.spotShadowMap.length>0&&St.setValue(W,"spotShadowMap",un.state.spotShadowMap,he),un.state.pointShadowMap.length>0&&St.setValue(W,"pointShadowMap",un.state.pointShadowMap,he)),ue.isSkinnedMesh){St.setOptional(W,ue,"bindMatrix"),St.setOptional(W,ue,"bindMatrixInverse");let Lt=ue.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),St.setValue(W,"boneTexture",Lt.boneTexture,he))}ue.isBatchedMesh&&(St.setOptional(W,ue,"batchingTexture"),St.setValue(W,"batchingTexture",ue._matricesTexture,he),St.setOptional(W,ue,"batchingIdTexture"),St.setValue(W,"batchingIdTexture",ue._indirectTexture,he),St.setOptional(W,ue,"batchingColorTexture"),ue._colorsTexture!==null&&St.setValue(W,"batchingColorTexture",ue._colorsTexture,he));let Kn=de.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&F.update(ue,de,yn),(Gi||je.receiveShadow!==ue.receiveShadow)&&(je.receiveShadow=ue.receiveShadow,St.setValue(W,"receiveShadow",ue.receiveShadow)),(ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial)&&ce.envMap===null&&z.environment!==null&&(Vt.envMapIntensity.value=z.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=NS()),Gi){if(St.setValue(W,"toneMappingExposure",I.toneMappingExposure),je.needsLights&&zr(Vt,Vi),ze&&ce.fog===!0&&ve.refreshFogUniforms(Vt,ze),ve.refreshMaterialUniforms(Vt,ce,Q,se,b.state.transmissionRenderTarget[A.id]),je.needsLights&&je.numLightProbeGrids>0){let Lt=y,qt=0;for(let ri of b.state.lightProbeGridArray)ri.texture!==null&&(Lt.textures[qt]=ri.texture,Lt.min[qt]=ri.boundingBox.min,Lt.max[qt]=ri.boundingBox.max,Lt.resolution[qt]=ri.resolution,Lt.intensity[qt]=ri.intensity,qt++);for(let ri in Lt)Lt[ri].length=qt;Vt.probesSH.value=Lt.textures,Vt.probesMin.value=Lt.min,Vt.probesMax.value=Lt.max,Vt.probesResolution.value=Lt.resolution,Vt.probesIntensity.value=Lt.intensity}Lo.upload(W,_l(je),Vt,he)}if(ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(Lo.upload(W,_l(je),Vt,he),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&St.setValue(W,"center",ue.center),St.setValue(W,"modelViewMatrix",ue.modelViewMatrix),St.setValue(W,"normalMatrix",ue.normalMatrix),St.setValue(W,"modelMatrix",ue.matrixWorld),ce.uniformsGroups!==void 0){let Lt=ce.uniformsGroups;for(let qt=0,ri=Lt.length;qt<ri;qt++){let Zo=Lt[qt];X.update(Zo,yn),X.bind(Zo,yn)}}return yn}function zr(A,z){A.ambientLightColor.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Yo(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(A,z,de){let ce=k.get(A);ce.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),k.get(A.texture).__webglTexture=z,k.get(A.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:de,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let de=k.get(A);de.__webglFramebuffer=z,de.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,de=0){oe=A,Y=z,H=de;let ce=null,ue=!1,ze=!1;if(A){let He=k.get(A);if(He.__useDefaultFramebuffer!==void 0){Ne.bindFramebuffer(W.FRAMEBUFFER,He.__webglFramebuffer),me.copy(A.viewport),Ie.copy(A.scissor),Ve=A.scissorTest,Ne.viewport(me),Ne.scissor(Ie),Ne.setScissorTest(Ve),B=-1;return}else if(He.__webglFramebuffer===void 0)he.setupRenderTarget(A);else if(He.__hasExternalTextures)he.rebindTextures(A,k.get(A.texture).__webglTexture,k.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let rt=A.depthTexture;if(He.__boundDepthTexture!==rt){if(rt!==null&&k.has(rt)&&(A.width!==rt.image.width||A.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(A)}}let We=A.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(ze=!0);let et=k.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(et[z])?ce=et[z][de]:ce=et[z],ue=!0):A.samples>0&&he.useMultisampledRTT(A)===!1?ce=k.get(A).__webglMultisampledFramebuffer:Array.isArray(et)?ce=et[de]:ce=et,me.copy(A.viewport),Ie.copy(A.scissor),Ve=A.scissorTest}else me.copy(Ee).multiplyScalar(Q).round(),Ie.copy(De).multiplyScalar(Q).round(),Ve=qe;if(de!==0&&(ce=L),Ne.bindFramebuffer(W.FRAMEBUFFER,ce)&&Ne.drawBuffers(A,ce),Ne.viewport(me),Ne.scissor(Ie),Ne.setScissorTest(Ve),ue){let He=k.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+z,He.__webglTexture,de)}else if(ze){let He=z;for(let We=0;We<A.textures.length;We++){let et=k.get(A.textures[We]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+We,et.__webglTexture,de,He)}}else if(A!==null&&de!==0){let He=k.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,He.__webglTexture,de)}B=-1};function $o(A){let z=k.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=ut.textureFormatReadable(A.format),z.__typeReadable=ut.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,de,ce,ue,ze,Ke,He=0){if(!(A&&A.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=k.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ke!==void 0&&(We=We[Ke]),Array.isArray(We)&&(We=We[0]),We){let et=Ne.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ne.bindFramebuffer(W.READ_FRAMEBUFFER,We);try{let rt=A.textures[He],nt=rt.format,Je=rt.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+He);let dt=$o(rt);if(dt.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-ce&&de>=0&&de<=A.height-ue&&W.readPixels(z,de,ce,ue,Pe.convert(nt),Pe.convert(Je),ze)}finally{Ne.bindFramebuffer(W.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(A,z,de,ce,ue,ze,Ke,He=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=k.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ke!==void 0&&(We=We[Ke]),Array.isArray(We)&&(We=We[0]),We)if(z>=0&&z<=A.width-ce&&de>=0&&de<=A.height-ue){let et=Ne.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ne.bindFramebuffer(W.READ_FRAMEBUFFER,We);let rt=A.textures[He],nt=rt.format,Je=rt.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+He);let dt=$o(rt);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Gt),W.bufferData(W.PIXEL_PACK_BUFFER,ze.byteLength,W.STREAM_READ),W.readPixels(z,de,ce,ue,Pe.convert(nt),Pe.convert(Je),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Ne.bindFramebuffer(W.READ_FRAMEBUFFER,et);let It=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await hm(W,It,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Gt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,ze),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Gt),W.deleteSync(It),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,de=0){let ce=Math.pow(2,-de),ue=Math.floor(A.image.width*ce),ze=Math.floor(A.image.height*ce),Ke=z!==null?z.x:0,He=z!==null?z.y:0;he.setTexture2D(A,0),Ne.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,de,0,0,Ke,He,ue,ze),Ne.unbindTexture()},this.copyTextureToTexture=function(A,z,de=null,ce=null,ue=0,ze=0){let Ke,He,We,et,rt,nt,Je,dt,Gt,It=A.isCompressedTexture?A.mipmaps[ze]:A.image;if(de!==null)Ke=de.max.x-de.min.x,He=de.max.y-de.min.y,We=de.isBox3?de.max.z-de.min.z:1,et=de.min.x,rt=de.min.y,nt=de.isBox3?de.min.z:0;else{let St=Math.pow(2,-ue);Ke=Math.floor(A.width*St),He=Math.floor(A.height*St),A.isDataArrayTexture?We=It.depth:A.isData3DTexture?We=Math.floor(It.depth*St):We=1,et=0,rt=0,nt=0}ce!==null?(Je=ce.x,dt=ce.y,Gt=ce.z):(Je=0,dt=0,Gt=0);let Pt=Pe.convert(z.format),vn=Pe.convert(z.type),je;z.isData3DTexture?(he.setTexture3D(z,0),je=W.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(he.setTexture2DArray(z,0),je=W.TEXTURE_2D_ARRAY):(he.setTexture2D(z,0),je=W.TEXTURE_2D),Ne.activeTexture(W.TEXTURE0),Ne.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,z.flipY),Ne.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Ne.pixelStorei(W.UNPACK_ALIGNMENT,z.unpackAlignment);let un=Ne.getParameter(W.UNPACK_ROW_LENGTH),Mt=Ne.getParameter(W.UNPACK_IMAGE_HEIGHT),Hi=Ne.getParameter(W.UNPACK_SKIP_PIXELS),yn=Ne.getParameter(W.UNPACK_SKIP_ROWS),Hr=Ne.getParameter(W.UNPACK_SKIP_IMAGES);Ne.pixelStorei(W.UNPACK_ROW_LENGTH,It.width),Ne.pixelStorei(W.UNPACK_IMAGE_HEIGHT,It.height),Ne.pixelStorei(W.UNPACK_SKIP_PIXELS,et),Ne.pixelStorei(W.UNPACK_SKIP_ROWS,rt),Ne.pixelStorei(W.UNPACK_SKIP_IMAGES,nt);let Gi=A.isDataArrayTexture||A.isData3DTexture,Vi=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let St=k.get(A),Vt=k.get(z),Kn=k.get(St.__renderTarget),Lt=k.get(Vt.__renderTarget);Ne.bindFramebuffer(W.READ_FRAMEBUFFER,Kn.__webglFramebuffer),Ne.bindFramebuffer(W.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let qt=0;qt<We;qt++)Gi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,k.get(A).__webglTexture,ue,nt+qt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,k.get(z).__webglTexture,ze,Gt+qt)),W.blitFramebuffer(et,rt,et+Ke,rt+He,Je,dt,Je+Ke,dt+He,W.DEPTH_BUFFER_BIT,W.NEAREST);Ne.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ue!==0||A.isRenderTargetTexture||k.has(A)){let St=k.get(A),Vt=k.get(z);Ne.bindFramebuffer(W.READ_FRAMEBUFFER,q),Ne.bindFramebuffer(W.DRAW_FRAMEBUFFER,V);for(let Kn=0;Kn<We;Kn++)Gi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,St.__webglTexture,ue,nt+Kn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,St.__webglTexture,ue),Vi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Vt.__webglTexture,ze,Gt+Kn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Vt.__webglTexture,ze),ue!==0?W.blitFramebuffer(et,rt,et+Ke,rt+He,Je,dt,Je+Ke,dt+He,W.COLOR_BUFFER_BIT,W.NEAREST):Vi?W.copyTexSubImage3D(je,ze,Je,dt,Gt+Kn,et,rt,Ke,He):W.copyTexSubImage2D(je,ze,Je,dt,et,rt,Ke,He);Ne.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Vi?A.isDataTexture||A.isData3DTexture?W.texSubImage3D(je,ze,Je,dt,Gt,Ke,He,We,Pt,vn,It.data):z.isCompressedArrayTexture?W.compressedTexSubImage3D(je,ze,Je,dt,Gt,It.width,It.height,We,Pt,It.data):W.texSubImage3D(je,ze,Je,dt,Gt,Ke,He,We,Pt,vn,It):A.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,ze,Je,dt,Ke,He,Pt,vn,It.data):A.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,ze,Je,dt,It.width,It.height,Pt,It.data):W.texSubImage2D(W.TEXTURE_2D,ze,Je,dt,Ke,He,Pt,vn,It);Ne.pixelStorei(W.UNPACK_ROW_LENGTH,un),Ne.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Mt),Ne.pixelStorei(W.UNPACK_SKIP_PIXELS,Hi),Ne.pixelStorei(W.UNPACK_SKIP_ROWS,yn),Ne.pixelStorei(W.UNPACK_SKIP_IMAGES,Hr),ze===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&W.generateMipmap(je),Ne.unbindTexture()},this.initRenderTarget=function(A){k.get(A).__webglFramebuffer===void 0&&he.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?he.setTextureCube(A,0):A.isData3DTexture?he.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?he.setTexture2DArray(A,0):he.setTexture2D(A,0),Ne.unbindTexture()},this.resetState=function(){Y=0,H=0,oe=null,Ne.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var Qm="shadowmap_pars_fragment",Sh=ft[Qm],Mh=Sh.indexOf("vec2 radius = shadowRadius * texelSize;"),jm=Sh.indexOf(") * 0.2;",Mh);Mh>0&&jm>Mh&&(ft[Qm]=Sh.slice(0,Mh)+`
				vec2 uv = shadowCoord.xy * shadowMapSize, base = floor( uv + 0.5 ), f = uv + 0.5 - base;
				base = ( base - 0.5 ) * texelSize;
				vec3 wx = vec3( 4.0 - 3.0 * f.x, 7.0, 1.0 + 3.0 * f.x ), wy = vec3( 4.0 - 3.0 * f.y, 7.0, 1.0 + 3.0 * f.y );
				vec3 px = vec3( ( 3.0 - 2.0 * f.x ) / wx.x - 2.0, ( 3.0 + f.x ) / 7.0, f.x / wx.z + 2.0 ) * texelSize.x + base.x;
				vec3 py = vec3( ( 3.0 - 2.0 * f.y ) / wy.x - 2.0, ( 3.0 + f.y ) / 7.0, f.y / wy.z + 2.0 ) * texelSize.y + base.y;
				#define SHADE( i, j ) wx[ i ] * wy[ j ] * texture( shadowMap, vec3( px[ i ], py[ j ], shadowCoord.z ) )
				shadow = ( SHADE( 0, 0 ) + SHADE( 1, 0 ) + SHADE( 2, 0 ) + SHADE( 0, 1 ) + SHADE( 1, 1 ) + SHADE( 2, 1 ) + SHADE( 0, 2 ) + SHADE( 1, 2 ) + SHADE( 2, 2 ) ) / 144.0;
				#undef SHADE
`+Sh.slice(jm+8));var Dn=.6,kt=Dn*2,n0=2.9,_t=[{id:"look",x:-17.5,z:4.2},{id:"test",x:-8.6,z:-5.6},{id:"cost",x:.4,z:3.4},{id:"replay",x:9.2,z:-6.6},{id:"audit",x:18,z:2.2}],Yt={x:34,z:25},i0=[],nl=(i,e)=>i0.push(new D(i,kt,e));nl(-25.5,8.8);nl(-23,7.8);for(let i of _t)for(let e of[-2.6,0,2.6])nl(i.x+e,i.z+n0);nl(23.6,4.2);nl(26,2.4);var Un=new Mo(i0,!1,"centripetal");Un.arcLengthDivisions=1200;var Eh=700,rs=Un.getSpacedPoints(Eh),En=Un.getLength(),Ft=_t.map(i=>{let e=0,t=1e9;return rs.forEach((n,s)=>{let r=(n.x-i.x)**2+(n.z-i.z-n0)**2;r<t&&(t=r,e=s)}),e/Eh}),e0=(i,e,t)=>Ft[i]+(Ft[e]-Ft[i])*t,Ui=[e0(2,3,.3),e0(2,3,.74)],bh=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function Fi(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=bh(t,n),c=bh(t+1,n),h=bh(t,n+1),u=bh(t+1,n+1);return l+(c-l)*o+(h-l)*a+(l-c-h+u)*o*a}var DS=(i,e)=>Fi(i,e)*.55+Fi(i*2.1+7,e*2.1+3)*.3+Fi(i*4.3+1,e*4.3+9)*.15,Tr=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},t0=(i,e,t)=>i+(e-i)*t,US=[[-16.4,-6.2,5.2,3.7],[-20.5,-3.2,2.2,3.2],[-.6,-8.6,5.4,3.9],[3,-5,1.7,2.6],[18.6,-6.2,4.6,3.6],[23.2,-3.4,1.9,2.8],[-8.4,7.6,2.5,3.6],[10.6,5.4,2,3.2],[-26,2.4,1.6,2.6]];function il(i,e){let t=1e9,n=0;for(let s=0;s<=Eh;s+=2){let r=rs[s],o=(r.x-i)**2+(r.z-e)**2;o<t&&(t=o,n=s/Eh)}return[Math.sqrt(t),n]}function sl(i,e){let n=(1-((i+.5)/28.5)**2-((e-.2)/14.8)**2)*2.7+(DS(i*.17+11,e*.17+5)-.5)*2.5;for(let[c,h,u,d]of US){let f=Math.hypot(i-c,(e-h)*1.12)/d;n+=u*(.72*Math.exp(-f*f)+.5*Math.exp(-f*2.6))}let s=5.2+Math.sin(e*.35)*.9,r=Math.exp(-((i-s)**2)/4.2)*Tr(-6.2,-1.5,e);n-=r*5.4;let[o,a]=il(i,e),l=Tr(Ui[0]-.012,Ui[0]+.012,a)*(1-Tr(Ui[1]-.012,Ui[1]+.012,a));n=t0(n,Dn*1.5,(1-Tr(1.05,3.4,o))*(1-l));for(let c of _t){let h=Math.hypot(i-c.x,e-c.z);n=t0(n,Dn*1.5,1-Tr(3.3,5.2,h))}return n}var ti=(i,e)=>{let t=sl(i,e);return t<0?0:(Math.floor(t/Dn)+1)*Dn};function Jt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ct;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=s0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=s0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function s0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Ln:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new wt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var FS=new Float64Array(1),Ew=new Int32Array(FS.buffer);function Nd(i,e){if(e===ad)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Io||e===Ka){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Io)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Wn=.32,ni=Math.ceil(Yt.x*2/Wn),Oi=Math.ceil(Yt.z*2/Wn);function o0(){let i=new Float32Array((ni+1)*(Oi+1));for(let e=0;e<=Oi;e++)for(let t=0;t<=ni;t++)i[e*(ni+1)+t]=sl(-Yt.x+t*Wn,-Yt.z+e*Wn);return i}function OS(i,e){let t=(a,l)=>a<=0||l<=0||a>=ni||l>=Oi?-1:i[l*(ni+1)+a]-e,n=new Map,s=new Map,r=(a,l,c,h)=>{let u=a+l*4096<c+h*4096?`${a},${l},${c},${h}`:`${c},${h},${a},${l}`;if(!s.has(u)){let d=t(a,l),f=t(c,h),m=Math.min(.94,Math.max(.06,d/(d-f)));s.set(u,[-Yt.x+(a+(c-a)*m)*Wn,-Yt.z+(l+(h-l)*m)*Wn])}return u};for(let a=0;a<Oi;a++)for(let l=0;l<ni;l++){let c=[[l,a],[l+1,a],[l+1,a+1],[l,a+1]],h=c.map(([f,m])=>t(f,m)>0);if(h[0]===h[1]&&h[1]===h[2]&&h[2]===h[3])continue;let u=[],d=[];for(let f=0;f<4;f++){let m=(f+1)%4;h[f]!==h[m]&&(h[f]?d:u).push([f,r(...c[f],...c[m])])}for(let[f,m]of d){let x=null,p=9;for(let[g,v]of u){let E=(g-f+4)%4;E<p&&(p=E,x=v)}n.set(m,x)}}let o=[];for(;n.size;){let l=n.keys().next().value,c=[];for(;n.has(l);){c.push(s.get(l));let h=n.get(l);n.delete(l),l=h}c.length>9&&o.push(BS(c))}return o}var BS=i=>{for(let e=0;e<2;e++)i=i.map((t,n)=>{let s=i[(n+i.length-1)%i.length],r=i[(n+1)%i.length];return[t[0]*.5+(s[0]+r[0])*.25,t[1]*.5+(s[1]+r[1])*.25]});return i},Uo=i=>i.reduce((e,t,n)=>{let s=i[(n+1)%i.length];return e+t[0]*s[1]-s[0]*t[1]},0)/2,kS=([i,e],t)=>{let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++)t[s][1]>e!=t[r][1]>e&&i<(t[r][0]-t[s][0])*(e-t[s][1])/(t[r][1]-t[s][1])+t[s][0]&&(n=!n);return n},r0=["#f3dfa2","#8fc46b","#6fb163","#b9c964","#ecc45a","#e79a41","#cf6f33","#a94f28","#8f4326","#f7ead2","#fffaf0","#ffffff","#ffffff"];function a0(i){let e=[],t=[],n=new Ge("#7a3d17");for(let r=0;r<r0.length;r++){let o=OS(i,r*Dn).filter(h=>Math.abs(Uo(h))>.5);if(!o.length)break;let a=Math.sign(Uo(o.reduce((h,u)=>Math.abs(Uo(h))>Math.abs(Uo(u))?h:u))),l=o.filter(h=>Math.sign(Uo(h))===a),c=o.filter(h=>Math.sign(Uo(h))!==a);for(let h of l){let u=new Hs(h.map(([y,w])=>new Ae(y,-w)));for(let y of c)kS(y[0],h)&&u.holes.push(new dr(y.map(([w,b])=>new Ae(w,-b))));let d=r===0?.5:.02,f=.045,m=new pr(u,{depth:Dn+d-f*2,bevelEnabled:!0,bevelThickness:f,bevelSize:f,bevelOffset:-f,bevelSegments:2,curveSegments:1});m.rotateX(-Math.PI/2),m.translate(0,r*Dn-d+f,0),m.deleteAttribute("uv");let x=m.attributes.position.count,p=new Float32Array(x*3),g=new Ge(r0[r]),v=g.clone().lerp(n,.42),E=m.attributes.normal;for(let y=0;y<x;y++)(E.getY(y)>.9?g:v).toArray(p,y*3);m.setAttribute("color",new wt(p,3)),m.setAttribute("aLayer",new wt(new Float32Array(x).fill(r),1)),e.push(m)}}let s=new ot(Jt(e.reverse()),new cn({vertexColors:!0}));return s.castShadow=s.receiveShadow=!0,s.name="land",s.renderOrder=1,s}var wn=64,rl=8,Ar=wn*rl;function zS(){let i=4711,e=()=>(i=i*1664525+1013904223>>>0)/4294967296,t=new Float32Array(wn*wn),n=new Float32Array(wn*wn),s=new Float32Array(wn*wn);for(let l=0;l<t.length;l++)t[l]=e(),n[l]=e()*2-1,s[l]=e()*2-1;let r=new Uint16Array(Ar*Ar*2),o=yr.toHalfFloat;for(let l=0;l<Ar;l++)for(let c=0;c<Ar;c++){let h=Math.floor(c/rl),u=Math.floor(l/rl),d=c/rl-h,f=l/rl-u,m=u*wn+h,x=u*wn+(h+1)%wn,p=(u+1)%wn*wn+h,g=(u+1)%wn*wn+(h+1)%wn,v=d*d*(3-2*d),E=f*f*(3-2*f),y=d*d*d*(d*(d*6-15)+10),w=f*f*f*(f*(f*6-15)+10),b=(t[m]*(1-v)+t[x]*v)*(1-E)+(t[p]*(1-v)+t[g]*v)*E,_=((n[m]*d+s[m]*f)*(1-y)+(n[x]*(d-1)+s[x]*f)*y)*(1-w)+((n[p]*d+s[p]*(f-1))*(1-y)+(n[g]*(d-1)+s[g]*(f-1))*y)*w,S=(l*Ar+c)*2;r[S]=o(b),r[S+1]=o(.5+.62*_)}let a=new gi(r,Ar,Ar,ns,bn);return a.wrapS=a.wrapT=$i,a.magFilter=a.minFilter=Wt,a.needsUpdate=!0,a}var wh={value:zS()},ol=`
uniform sampler2D uNoise;
float hs(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){return texture2D(uNoise,p*${(1/wn).toFixed(8)}).r;}
float n2(vec2 p){return texture2D(uNoise,p*${(1/wn).toFixed(8)}).g;}`;var sn=ni+1,ci=Oi+1,Th=14;function HS(i){let e=new Float32Array(sn*ci).fill(1e6),t=new Float32Array(sn*ci).fill(1e6),n=(o,a,l)=>(e[o]-a)**2+(t[o]-l)**2;for(let o=0;o<ci;o++)for(let a=0;a<sn;a++){let l=o*sn+a;if(i[l]>0){e[l]=a,t[l]=o;continue}for(let[c,h]of[[1,0],[-1,0],[0,1],[0,-1]]){let u=a+c,d=o+h;if(u<0||d<0||u>=sn||d>=ci||i[d*sn+u]<=0)continue;let f=i[l]/(i[l]-i[d*sn+u]);(c*f)**2+(h*f)**2<n(l,a,o)&&(e[l]=a+c*f,t[l]=o+h*f)}}let s=(o,a,l,c)=>{let h=o+l,u=a+c;if(h<0||u<0||h>=sn||u>=ci)return;let d=a*sn+o,f=u*sn+h;n(f,o,a)<n(d,o,a)&&(e[d]=e[f],t[d]=t[f])};for(let o=0;o<2;o++){for(let a=0;a<ci;a++){for(let l=0;l<sn;l++)s(l,a,-1,0),s(l,a,0,-1),s(l,a,-1,-1),s(l,a,1,-1);for(let l=sn-1;l>=0;l--)s(l,a,1,0)}for(let a=ci-1;a>=0;a--){for(let l=sn-1;l>=0;l--)s(l,a,1,0),s(l,a,0,1),s(l,a,1,1),s(l,a,-1,1);for(let l=0;l<sn;l++)s(l,a,-1,0)}}let r=new Float32Array(sn*ci);for(let o=0;o<ci;o++)for(let a=0;a<sn;a++){let l=o*sn+a;r[l]=i[l]>0?0:Math.sqrt(n(l,a,o))*Wn}return r}function l0(i){let e=HS(i),t=new Uint16Array(sn*ci);for(let f=0;f<e.length;f++)t[f]=yr.toHalfFloat(e[f]);let n=new gi(t,sn,ci,Xs,bn);n.magFilter=n.minFilter=Wt,n.needsUpdate=!0;let s=new cn({fog:!1}),r=Array.from({length:Th},()=>new mt(0,0,-100,0)),o={uNoise:wh,uCoast:{value:n},uTime:{value:0},uNow:{value:0},uRing:{value:r},uShallow:{value:new Ge("#8fe0dc")},uMid:{value:new Ge("#3fb4c9")},uDeep:{value:new Ge("#1f8fb6")},uLine:{value:new Ge("#f4fffb")},uFar:{value:new Ge("#1f8fb6")}},a=(ni*Wn).toFixed(3),l=(Oi*Wn).toFixed(3);s.onBeforeCompile=f=>{Object.assign(f.uniforms,o),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform sampler2D uCoast; uniform float uTime,uNow; uniform vec4 uRing[${Th}]; uniform vec3 uShallow,uMid,uDeep,uLine,uFar;
${ol}`).replace("#include <color_fragment>",`
const vec2 span=vec2(${a},${l}); vec2 uv=(vW.xz+vec2(${Yt.x.toFixed(1)},${Yt.z.toFixed(1)}))/span*(1.-1./vec2(${sn}.,${ci}.))+.5/vec2(${sn}.,${ci}.);
vec2 cl=clamp(uv,.002,.998); float d=texture2D(uCoast,cl).r+length((uv-cl)*span);
// rings from every touch run out over the water and push the shore lines about as they pass
float ring=0.,push=0.;
for(int i=0;i<${Th};i++){vec4 q=uRing[i]; float age=uNow-q.z,life=1.1+2.3*q.w; if(q.w<=0.||age<0.||age>life)continue;
 float r=length(vW.xz-q.xy),a=1.-age/life,f=age*2.4/(1.+age*.22),x=r-f,px=fwidth(r)*1.2+.01,brk=smoothstep(.3,.46,n2(vW.xz*1.1+q.z));
 for(int j=0;j<2;j++){if(j==1&&q.w<.6)break; float wd=(.05+.1*q.w)*a*(1.-float(j)*.45); ring=max(ring,(1.-smoothstep(wd,wd+px,abs(x+float(j)*.8)))*min(1.,a*1.8)*brk*step(float(j)*.8,f));}
 push+=sin(x*4.)*exp(-x*x*.9)*q.w*a;}
float wob=(n2(vW.xz*.5+uTime*.1)-.5)*1.3+push*.3; float e=d+wob;
float aa=fwidth(e)*1.2+.004;
vec3 c=mix(uShallow,uMid,smoothstep(1.15-aa,1.15+aa,e)); c=mix(c,mix(uMid,uDeep,.5),smoothstep(3.1-aa,3.1+aa,e)); c=mix(c,uDeep,smoothstep(6.2-aa,6.2+aa,e));
float line=0.; for(int i=0;i<4;i++){float ph=fract(uTime*.055+float(i)*.25); float r=.12+ph*3.6; float wd=.05*(1.-ph)+.012; float brk=smoothstep(.4,.54,n2(vW.xz*.8+float(i)*7.3)); line=max(line,(1.-smoothstep(wd,wd+aa,abs(e-r)))*(1.-ph)*brk);}
line=max(line,(1.-smoothstep(.1,.1+aa,d+wob*.12))*.95);
float gl=smoothstep(.735,.75,n2(vec2(vW.x*.3+vW.z*.05+uTime*.14,vW.z*1.9)))*smoothstep(4.,9.,d)*(1.-smoothstep(14.,30.,d))*.3;
c=mix(c,uLine,clamp(max(line*.9,ring*.85)+gl,0.,1.)); diffuseColor.rgb=mix(c,uFar,smoothstep(16.,46.,d));`)};let c=new ot(new Pi(420,420).rotateX(-Math.PI/2),s);c.receiveShadow=!0,c.name="sea";let h=(f,m)=>{let x=(f+Yt.x)/Wn,p=(m+Yt.z)/Wn,g=Math.min(ni-1,Math.max(0,x)),v=Math.min(Oi-1,Math.max(0,p)),E=Math.floor(g),y=Math.floor(v),w=g-E,b=v-y,_=(S,P)=>e[P*sn+S];return(_(E,y)*(1-w)+_(E+1,y)*w)*(1-b)+(_(E,y+1)*(1-w)+_(E+1,y+1)*w)*b+Math.hypot(x-g,p-v)*Wn},u=0;return{sea:c,uniforms:o,depth:h,ripple:(f,m,x=1)=>r[u++%Th].set(f,m,o.uNow.value,x)}}var GS=.75,VS=33,WS=23;function c0({boats:i,depth:e,ripple:t,still:n}){let s=new Ht(2.6,3,2),r=new Nt({visible:!1}),o=i.map((c,h)=>{let u=new ot(s,r);return u.position.y=1.1,u.userData.boat=h,c.add(u),{g:c,o:u,vx:0,vz:0,yaw:c.rotation.y,heel:0,run:0,to:null,kick:0}}),a=c=>c-Math.PI*2*Math.round(c/(Math.PI*2)),l=(c,h)=>Math.abs(c)<VS&&Math.abs(h)<WS&&e(c,h)>GS;return{handles:o.map(c=>c.o),get moving(){return o.some(c=>c.to||Math.hypot(c.vx,c.vz)>.03)},at:c=>o[c].g.position,grab(c,h){let u=o[c.userData.boat],d=u.g.position.x-h.x,f=u.g.position.z-h.z;return u.to={x:u.g.position.x,z:u.g.position.z},{move:m=>{u.to={x:m.x+d,z:m.z+f}},end:()=>{u.to=null}}},wave(c,h,u){for(let d of o){let f=d.g.position.x-c,m=d.g.position.z-h,x=Math.hypot(f,m)||1;x<6&&(d.kick=Math.max(d.kick,u*(1-x/6)),d.vx+=f/x*u*(1-x/6)*1.1,d.vz+=m/x*u*(1-x/6)*1.1)}},tick(c,h){o.forEach((u,d)=>{let f=u.g.position;if(u.to){let v=u.to.x-f.x,E=u.to.z-f.z,y=Math.hypot(v,E),w=Math.min(9,y*5),b=1-Math.exp(-7*c);u.vx+=((y?v/y:0)*w-u.vx)*b,u.vz+=((y?E/y:0)*w-u.vz)*b}else{let v=Math.exp(-1.1*c);u.vx*=v,u.vz*=v}let m=f.x+u.vx*c,x=f.z+u.vz*c;l(m,x)?(f.x=m,f.z=x):l(m,f.z)?(f.x=m,u.vz*=.5):l(f.x,x)?(f.z=x,u.vx*=.5):u.vx=u.vz=0;let p=Math.hypot(u.vx,u.vz),g=0;if(p>.25){let v=a(Math.atan2(-u.vz,u.vx)-u.yaw);u.yaw+=v*(1-Math.exp(-Math.min(6,p*2)*c)),g=Math.max(-.35,Math.min(.35,v*.5))}if(u.heel+=(g-u.heel)*(1-Math.exp(-5*c)),u.kick*=Math.exp(-1.4*c),u.g.rotation.y=u.yaw,n.matches){u.g.rotation.x=u.g.rotation.z=0;return}f.y=Math.sin(h*1.1+d*2)*.05-.03+Math.sin(h*6+d)*.1*u.kick,u.g.rotation.x=u.heel+Math.sin(h*5.3+d)*.22*u.kick,u.g.rotation.z=Math.sin(h*.9+d)*.05,(u.run+=p*c)>1.25&&(u.run=0,t(f.x-Math.cos(u.yaw)*.7,f.z+Math.sin(u.yaw)*.7,Math.min(.45,.16+p*.05)))})}}}function Dd(i,e,t,n,s=640){let r=[],o=[],a=new D,l=new D;for(let u=0;u<=s;u++){Un.getPointAt(u/s,a),Un.getTangentAt(u/s,l);let d=-l.z,f=l.x;for(let[m,x]of[[i-e/2,t],[i-e/2,n],[i+e/2,n],[i+e/2,t]])r.push(a.x+d*m,x,a.z+f*m);if(u<s)for(let m=0;m<3;m++){let x=u*4+m,p=x+4;o.push(x,x+1,p,p,x+1,p+1)}}let c=new Ct;c.setAttribute("position",new xt(r,3)),c.setIndex(o);let h=c.toNonIndexed();return h.computeVertexNormals(),h}function h0(i){let e=new At,t=(m,x)=>{let p=new ot(m,x);return p.castShadow=p.receiveShadow=!0,e.add(p),p},n=nn;t(Dd(0,1.02,kt-.02,kt+.05),new on({color:"#d6127e",roughness:.6,side:n}));let s=new on({color:"#fdf6ea",roughness:.35,metalness:.2,side:n});t(Dd(-.3,.075,kt+.08,kt+.17),s),t(Dd(.3,.075,kt+.08,kt+.17),s);let r=Math.round(En/.42),o=new st,a=new Bt,l=new D(0,1,0),c=new D(1,1,1),h=new D,u=new D,d=new rn(new Ht(.15,.06,.86),new on({color:"#5b1238",roughness:.8}),r);for(let m=0;m<r;m++)Un.getPointAt((m+.5)/r,h),Un.getTangentAt((m+.5)/r,u),a.setFromAxisAngle(l,Math.atan2(-u.z,u.x)),d.setMatrixAt(m,o.compose(h.setY(kt+.075),a,c));d.receiveShadow=!0,e.add(d);let f=i?.bridge_arch;if(f){let m=Ui[0]-.004,x=Ui[1]+.004,p=Math.max(1,Math.round((x-m)*En/2)),g=new rn(f.geometry,f.material,p),v=new D((x-m)*En/p/2+.02,1,1.15);for(let E=0;E<p;E++){let y=m+(E+.5)/p*(x-m);Un.getPointAt(y,h),Un.getTangentAt(y,u),a.setFromAxisAngle(l,Math.atan2(-u.z,u.x)),g.setMatrixAt(E,o.compose(h.setY(kt-2.42),a,v))}g.castShadow=g.receiveShadow=!0,e.add(g)}return e}function u0(i){let e=new Map,t=new Map,n=i.clone();return d0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function d0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)d0(i.children[n],e.children[n],t)}var Ah=class extends ji{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Rh(t,vt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Rh(t,vt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new tf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ss.extractUrlBase(e);o=Ss.resolveURL(c,this.path)}else o=Ss.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new bo(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===x0){try{o[vt.KHR_BINARY_GLTF]=new nf(e)}catch(u){s&&s(u);return}r=JSON.parse(o[vt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new hf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case vt.KHR_MATERIALS_UNLIT:o[u]=new kd;break;case vt.KHR_DRACO_MESH_COMPRESSION:o[u]=new sf(r,this.dracoLoader);break;case vt.KHR_TEXTURE_TRANSFORM:o[u]=new rf;break;case vt.KHR_MESH_QUANTIZATION:o[u]=new of;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function XS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function jt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var vt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bd=class{constructor(e){this.parser=e,this.name=vt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ge(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],zn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new vr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new xr(h),c.distance=u;break;case"spot":c=new Ba(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),os(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},kd=class{constructor(){this.name=vt.KHR_MATERIALS_UNLIT}getMaterialType(){return Nt}extendParams(e,t,n){let s=[];e.color=new Ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],zn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,$t))}return Promise.all(s)}},zd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Hd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ae(r,r)}return Promise.all(s)}},Gd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Vd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Wd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Xd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SHEEN}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],zn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,$t)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},qd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Yd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_VOLUME}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(r[0],r[1],r[2],zn),Promise.all(s)}},$d=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IOR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Zd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(r[0],r[1],r[2],zn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,$t)),Promise.all(s)}},Kd=class{constructor(e){this.parser=e,this.name=vt.EXT_MATERIALS_BUMP}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Jd=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},jd=class{constructor(e){this.parser=e,this.name=vt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Qd=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},ef=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Rh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},tf=class{constructor(e){this.name=vt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Mi.TRIANGLES&&c.mode!==Mi.TRIANGLE_STRIP&&c.mode!==Mi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let m of u){let x=new st,p=new D,g=new Bt,v=new D(1,1,1),E=new rn(m.geometry,m.material,d);for(let w=0;w<d;w++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,w),l.SCALE&&v.fromBufferAttribute(l.SCALE,w),E.setMatrixAt(w,x.compose(p,g,v));let y=null;for(let w in l)if(w==="_COLOR_0"){let b=l[w];E.instanceColor=new gs(b.array,b.itemSize,b.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(y===null){let _=E.geometry;y=new Ct,y.name=_.name;for(let S in _.attributes)y.setAttribute(S,_.attributes[S]);for(let S in _.morphAttributes)y.morphAttributes[S]=_.morphAttributes[S];_.index!==null&&y.setIndex(_.index),y.morphTargetsRelative=_.morphTargetsRelative;for(let S of _.groups)y.addGroup(S.start,S.count,S.materialIndex);_.boundingBox!==null&&(y.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(y.boundingSphere=_.boundingSphere.clone()),y.drawRange.start=_.drawRange.start,y.drawRange.count=_.drawRange.count,y.userData=Object.assign({},_.userData),E.geometry=y}let b=l[w];y.setAttribute(w,new gs(b.array,b.itemSize,b.normalized))}tn.prototype.copy.call(E,m),this.parser.assignFinalMaterial(E),f.push(E)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},x0="glTF",al=12,f0={JSON:1313821514,BIN:5130562},nf=class{constructor(e){this.name=vt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,al),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==x0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-al,r=new DataView(e,al),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===f0.JSON){let c=new Uint8Array(e,al+o,a);this.content=n.decode(c)}else if(l===f0.BIN){let c=al+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=vt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=lf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=lf[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Fo[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let m in f.attributes){let x=f.attributes[m],p=l[m];p!==void 0&&(x.normalized=p)}u(f)},a,c,zn,d)})})}},rf=class{constructor(){this.name=vt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},of=class{constructor(){this.name=vt.KHR_MESH_QUANTIZATION}},Ch=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,m=e*c,x=m-c,p=-2*f+3*d,g=f-d,v=1-p,E=g-d+u;for(let y=0;y!==a;y++){let w=o[x+y+a],b=o[x+y+l]*h,_=o[m+y+a],S=o[m+y]*h;r[y]=v*w+E*b+p*_+g*S}return r}},qS=new Bt,af=class extends Ch{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return qS.fromArray(r).normalize().toArray(r),r}},Mi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Fo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},p0={9728:zt,9729:Wt,9984:Ro,9985:Cc,9986:Va,9987:es},m0={33071:fi,33648:ro,10497:$i},Ud={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},YS={CUBICSPLINE:void 0,LINEAR:ar,STEP:or},Fd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $S(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new on({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qi})),i.DefaultMaterial}function Rr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function os(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ZS(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function KS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function JS(i){let e,t=i.extensions&&i.extensions[vt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Od(t.attributes):e=i.indices+":"+Od(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Od(i.targets[n]);return e}function Od(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function cf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function jS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var QS=new st,hf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new XS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Fa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ka(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new bo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Rr(r,a,s),os(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[vt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ss.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Ud[s.type],a=Fo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new wt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Ud[s.type],c=Fo[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,p;if(f&&f!==u){let g=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,E=t.cache.get(v);E||(x=new c(a,g*f,s.count*f/h),E=new mo(x,f/h),t.cache.add(v,E)),p=new go(E,l,d%f/h,m)}else a===null?x=new c(s.count*l):x=new c(a,d,s.count*l),p=new wt(x,l,m);if(s.sparse!==void 0){let g=Ud.SCALAR,v=Fo[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,w=new v(o[1],E,s.sparse.count*g),b=new c(o[2],y,s.sparse.count*l);a!==null&&(p=new wt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let _=0,S=w.length;_<S;_++){let P=w[_];if(p.setX(P,b[_*l]),l>=2&&p.setY(P,b[_*l+1]),l>=3&&p.setZ(P,b[_*l+2]),l>=4&&p.setW(P,b[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=p0[d.magFilter]||Wt,h.minFilter=p0[d.minFilter]||es,h.wrapS=m0[d.wrapS]||$i,h.wrapT=m0[d.wrapT]||$i,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==zt&&h.minFilter!==Wt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,m){let x=f;t.isImageBitmapLoader===!0&&(x=function(p){let g=new pn(p);g.needsUpdate=!0,f(g)}),t.load(Ss.resolveURL(d,r.path),x,void 0,m)})})}let u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),os(d,o),d.userData.mimeType=o.mimeType||jS(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[vt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[vt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[vt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new vo,Hn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new _o,Hn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return on}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[vt.KHR_MATERIALS_UNLIT]){let u=s[vt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ge(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],zn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,$t)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=nn);let h=r.alphaMode||Fd.OPAQUE;if(h===Fd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Fd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Nt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ae(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Nt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Nt){let u=r.emissiveFactor;a.emissive=new Ge().setRGB(u[0],u[1],u[2],zn)}return r.emissiveTexture!==void 0&&o!==Nt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,$t)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),os(u,r),t.associations.set(u,{materials:e}),r.extensions&&Rr(s,u,r),u})}createUniqueName(e){let t=Ot.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[vt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return g0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=JS(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[vt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=g0(new Ct,c,t),c.mode===Mi.TRIANGLE_STRIP?d=d.then(f=>Nd(f,Ka)):c.mode===Mi.TRIANGLE_FAN&&(d=d.then(f=>Nd(f,Io))),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?$S(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let x=h[f],p=o[f],g,v=c[f];if(p.mode===Mi.TRIANGLES||p.mode===Mi.TRIANGLE_STRIP||p.mode===Mi.TRIANGLE_FAN||p.mode===void 0){let E=r.isSkinnedMesh===!0,y=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");E&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=E&&y?new ga(x,v):new ot(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===Mi.LINES)g=new _a(x,v);else if(p.mode===Mi.LINE_STRIP)g=new hr(x,v);else if(p.mode===Mi.LINE_LOOP)g=new va(x,v);else if(p.mode===Mi.POINTS)g=new ya(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&KS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),os(g,r),p.extensions&&Rr(s,g,p),t.assignFinalMaterial(g),u.push(g)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Rr(s,u[0],r),u[0];let d=new At;r.extensions&&Rr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new fn(Po.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new _r(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),os(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new st;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new xa(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],m=s.samplers[f.sampler],x=f.target,p=x.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,v=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],x=u[3],p=u[4],g=[];for(let E=0,y=d.length;E<y;E++){let w=d[E],b=f[E],_=m[E],S=x[E],P=p[E];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let I=n._createAnimationTracks(w,b,_,S,P);if(I)for(let U=0;U<I.length;U++)g.push(I[U])}let v=new Ua(r,void 0,g);return os(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,QS)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,m=u[0];h.pivot=new D().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new xo:c.length>1?h=new At:c.length===1?h=c[0]:h=new tn,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),os(h,r),r.extensions&&Rr(n,h,r),r.matrix!==void 0){let u=new st;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new At;n.name&&(r.name=s.createUniqueName(n.name)),os(r,n),n.extensions&&Rr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(u0(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Hn||d instanceof pn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}qs[r.path]===qs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(qs[r.path]){case qs.weights:h=vs;break;case qs.rotation:h=ys;break;case qs.translation:case qs.scale:h=Vs;break;default:n.itemSize===1?h=vs:h=Vs;break}let u=s.interpolation!==void 0?YS[s.interpolation]:ar,d=this._getArrayFromAccessor(n);for(let f=0,m=l.length;f<m;f++){let x=new h(l[f]+"."+qs[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=cf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ys?af:Ch;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function e1(i,e,t){let n=e.attributes,s=new mn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let h=cf(Fo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=cf(Fo[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new jn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function g0(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=lf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return gt.workingColorSpace!==zn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),os(i,e),e1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ZS(i,e.targets,t):i})}var _0={id:"look",parts:{tower_00:{pivot:[-1.05,.82,1.2125],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:.72,note:"market hall; node origin is already at the pivot, set node.scale.y"},tower_01:{pivot:[-.5,.82,1.2125],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:.95,note:"ziggurat; node origin is already at the pivot, set node.scale.y"},tower_02:{pivot:[.05,.82,1.2125],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:.83,note:"domed drum; node origin is already at the pivot, set node.scale.y"},tower_03:{pivot:[-1.325,.82,.6375],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.28,note:"fin slab; node origin is already at the pivot, set node.scale.y"},tower_04:{pivot:[-.775,.82,.6375],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.25,note:"twisting stack; node origin is already at the pivot, set node.scale.y"},tower_05:{pivot:[-.225,.82,.6375],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.15,note:"twin slabs with bridge; node origin is already at the pivot, set node.scale.y"},tower_06:{pivot:[.05,.82,.0625],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.753,note:"hexagon under construction, crane on the roof; node origin is already at the pivot, set node.scale.y"},tower_07:{pivot:[.6,.82,.0625],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.36,note:"clock tower; node origin is already at the pivot, set node.scale.y"},tower_08:{pivot:[-1.6,.82,.0625],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.43,note:"timber stave tower; node origin is already at the pivot, set node.scale.y"},tower_09:{pivot:[-.775,.82,-.5125],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.92,note:"grand setback with spire; node origin is already at the pivot, set node.scale.y"},tower_10:{pivot:[-1.05,.82,.0625],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:2.12,note:"the giant, chamfered glass; node origin is already at the pivot, set node.scale.y"},tower_11:{pivot:[-.5,.82,.0625],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.62,note:"tiered eaves; node origin is already at the pivot, set node.scale.y"},tower_12:{pivot:[.325,.82,.6375],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.21,note:"wedge; node origin is already at the pivot, set node.scale.y"},tower_13:{pivot:[-1.325,.82,-.5125],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.72,note:"bullet; node origin is already at the pivot, set node.scale.y"},tower_14:{pivot:[-.225,.82,-.5125],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.86,note:"cross with lantern; node origin is already at the pivot, set node.scale.y"},tower_15:{pivot:[.325,.82,-.5125],axis:"y",kind:"scale",min:.35,max:1.5,rest:1,height:1.48,note:"water-tank tower; node origin is already at the pivot, set node.scale.y"},telescope:{pivot:[1.27,2.98,-1.27],axis:"y",kind:"rotate",min:-1.2,max:1.2,rest:0,note:"radians, set node.rotation.y; at rest the lens looks over the city toward (-0.743, z +0.669), pitched 11 degrees down"}},anchors:{label:[0,4.45,0],cargo:[.8,.56,2.14],city:[-.5,.82,.35],lens:[.757,3.12,-.808],viewer:[-.6,.38,2.16]},tris:13989,bytes:349944,notes:"Rows are staggered like brickwork so the back shows between the front. Front to back, left to right: 00 01 02 / 03 04 05 12 / 08 10 11 06 07 / 13 09 14 15. Normals are int8 (KHR_mesh_quantization, read natively by GLTFLoader); convert them to float before mergeGeometries with float-normal models. Triangles never visible from above ground were removed, so the meshes are not watertight; the .sculta source is."};var v0={id:"test",parts:{lift_strategy:{pivot:[-1.4,0,0],axis:"y",kind:"slide",min:.4,max:3,rest:0,note:"GLB pose is y=0 (cab floor on the ground); on load set node.position.y = v, v in 0.4..3.0. v is the cab floor height in units. Strategy, magenta. The arrow points at tick (v-0.4)/0.13 of 20, major every 5."},lift_hold:{pivot:[-.2,0,0],axis:"y",kind:"slide",min:.4,max:3,rest:0,note:"GLB pose is y=0 (cab floor on the ground); on load set node.position.y = v, v in 0.4..3.0. v is the cab floor height in units. Just holding, teal. The arrow points at tick (v-0.4)/0.13 of 20, major every 5."},wheel_strategy:{pivot:[-1.125,3.88,.08],axis:"z",kind:"rotate",min:-10.909,max:0,rest:0,note:"Radians. node.rotation.z = -v / 0.275 with v = floor height of its cab."},wheel_hold:{pivot:[.075,3.88,-.08],axis:"z",kind:"rotate",min:-10.909,max:0,rest:0,note:"Radians. node.rotation.z = -v / 0.275 with v = floor height of its cab."},rope_strategy:{pivot:[-1.4,3.88,.08],axis:"y",kind:"scale",min:.0937,max:1,rest:1,note:"Set node.scale.y = (3.31 - v) / 3.31 with v = floor height of its cab, so the rope always ends at the cab hook."},rope_hold:{pivot:[-.2,3.88,-.08],axis:"y",kind:"scale",min:.0937,max:1,rest:1,note:"Set node.scale.y = (3.31 - v) / 3.31 with v = floor height of its cab, so the rope always ends at the cab hook."},drum:{pivot:[1.02,.52,0],axis:"z",kind:"rotate",min:-15,max:0,rest:0,note:"Optional. Radians. node.rotation.z = -(mean of both v) / 0.2."}},anchors:{label:[-.4,4.6,0],cargo:[-1.4,.47,0],cargo_hold:[-.2,.47,0],deck:[-.8,.4,.86],smoke:[1.98,2.82,-.9],lamp_post:[-1.62,1.1,1.36],lamp_door:[1.56,.88,.75],lamp_cabin:[-2.235,2.83,.42],bell:[-.8,3.29,.52]},tris:9656,bytes:347216};var y0={id:"cost",parts:{needle:{pivot:[.98,2.98,-.11],axis:"z",kind:"rotate",min:-2.094,max:2.094,rest:0,note:"Radians. Modelled pointing straight up (mid scale). +2.094 = first tick, lower left (no cost); -2.094 = last tick, lower right (full scale). Magenta zone spans -1.047 to -2.094."},lever_spread:{pivot:[-1.02,.47,1.42],axis:"x",kind:"rotate",min:-.6,max:.6,rest:0,note:"Magenta twin discs with a gap between them. Positive leans the lever toward the viewer (+z). Pays into the magenta bin."},lever_slippage:{pivot:[-.4,.47,1.42],axis:"x",kind:"rotate",min:-.6,max:.6,rest:0,note:"Brass drop. Positive leans the lever toward the viewer (+z). Pays into the brass bin."},lever_delay:{pivot:[.22,.47,1.42],axis:"x",kind:"rotate",min:-.6,max:.6,rest:0,note:"Paper stopwatch. Positive leans the lever toward the viewer (+z). Pays into the paper bin."}},anchors:{label:[.98,4.4,-.31],cargo:[0,.47,2.2],dial:[.98,2.98,-.08],hopper:[1.42,1.82,.12],bin_spread:[1.02,.9,1.08],bin_slippage:[1.42,.9,1.08],bin_delay:[1.82,.9,1.08],grip_spread:[-1.02,2.05,1.42],grip_slippage:[-.4,2.05,1.42],grip_delay:[.22,2.07,1.42],lamp:[2.02,1.875,.42]},tris:10148,bytes:349348};var M0={id:"replay",units:"rotate in radians, scale is a factor",parts:{arm:{pivot:[-.45,.96,-.1],axis:"y",kind:"rotate",min:-6.2832,max:6.2832,rest:0,note:"Radians. Rest points at candle_00 (front). rotation.y = -i*PI/12 stands the arch over candle i. The candles pass between its legs, so any angle is safe."},crank:{pivot:[.35,.58,2.24],axis:"z",kind:"rotate",min:-6.2832,max:6.2832,rest:0,note:"Faces the viewer, handle at the upper right at rest. One crank turn moves the arm 1/6 turn (8:48 teeth)."},reel:{pivot:[1.79,2.4,.01],axis:"z",kind:"rotate",min:-6.2832,max:6.2832,rest:0,note:"Supply reel. Any speed."},reel_takeup:{pivot:[2.06,1.62,.01],axis:"z",kind:"rotate",min:-6.2832,max:6.2832,rest:0,note:"Take-up reel, 0.59 of the supply radius: turn it 1.7x as fast, same direction."},ring_gear:{pivot:[-.45,.8,-.1],axis:"y",kind:"rotate",min:-6.2832,max:6.2832,rest:0,note:"Toothed rim. Turn with the arm, same angle."},gear_a:{pivot:[-.45,.88,-.1],axis:"y",kind:"rotate",min:-6.2832,max:6.2832,rest:0,note:"Great wheel on the mast, 28 teeth, with a 12-tooth ratchet above it. Turn with the arm, same angle."},gear_b:{pivot:[.35,.8,1.79],axis:"y",kind:"rotate",min:-6.2832,max:6.2832,rest:0,note:"Pinion by the crank, 8 teeth. rotation.y = -6 x ring_gear."},gear_c:{pivot:[.1718,.88,.3353],axis:"y",kind:"rotate",min:-6.2832,max:6.2832,rest:0,note:"6-tooth pinion with fly-ball governor. rotation.y = -4.667 x gear_a."},candle_00:{pivot:[-.45,.8,1.25],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 0 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_01:{pivot:[-.7994,.8,1.204],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 15 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_02:{pivot:[-1.125,.8,1.0691],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 30 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_03:{pivot:[-1.4046,.8,.8546],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 45 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_04:{pivot:[-1.6191,.8,.575],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 60 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_05:{pivot:[-1.754,.8,.2494],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 75 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_06:{pivot:[-1.8,.8,-.1],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 90 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_07:{pivot:[-1.754,.8,-.4494],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 105 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_08:{pivot:[-1.6191,.8,-.775],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 120 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_09:{pivot:[-1.4046,.8,-1.0546],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 135 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_10:{pivot:[-1.125,.8,-1.2691],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 150 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_11:{pivot:[-.7994,.8,-1.404],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 165 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_12:{pivot:[-.45,.8,-1.45],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 180 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_13:{pivot:[-.1006,.8,-1.404],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 195 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_14:{pivot:[.225,.8,-1.2691],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 210 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_15:{pivot:[.5046,.8,-1.0546],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 225 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_16:{pivot:[.7191,.8,-.775],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 240 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_17:{pivot:[.854,.8,-.4494],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 255 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_18:{pivot:[.9,.8,-.1],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 270 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_19:{pivot:[.854,.8,.2494],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 285 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_20:{pivot:[.7191,.8,.575],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 300 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_21:{pivot:[.5046,.8,.8546],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 315 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_22:{pivot:[.225,.8,1.0691],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"gain (teal), 330 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."},candle_23:{pivot:[-.1006,.8,1.204],axis:"y",kind:"scale",min:.05,max:1.05,rest:1,note:"loss (magenta), 345 deg clockwise from the front. Pivot on the deck. Above 1.05 the tallest would touch the arch."}},anchors:{label:[0,3.6,0],cargo:[-.45,1.6,1.25],lens:[1.33,1.9,-.17],handle:[.605,.835,2.42]},tris:13179,bytes:347944};var S0={id:"audit",units:"slide in model units, rotate in radians",parts:{trolley:{pivot:[-.83,3.05,.1],axis:"x",kind:"slide",min:-.7,max:2.57,rest:0,note:"offset in units. -0.70 col 0, 0 col 1, 0.70 col 2, 1.40 col 3, 2.57 over the reject bin. cable, claw_hub and the jaws ride along. Hoist up and close the jaws before crossing the right portal."},cable:{pivot:[-.83,3.2,.1],axis:"y",kind:"scale",min:.6,max:1.4,rest:1,parent:"trolley",restLength:.85,note:"scale.y about the drum axis. Drop claw_hub by (scale-1)*0.85 so the ropes stay on the sheave. 1.4 puts the claw tips at tile height."},claw_hub:{pivot:[-.83,2.35,.1],axis:"y",kind:"slide",min:-.34,max:.34,rest:0,parent:"trolley",note:"pivot is the sheave axle where the cable ends. y offset = -(cable.scale-1)*0.85"},jaw_a:{pivot:[-.83,1.882,.34],axis:"x",kind:"rotate",min:-.49,max:.14,rest:0,yaw:0,axisVec:[1,0,-0],parent:"claw_hub",note:"radians. Rotate about axisVec (the x axis after a yaw about y). Negative opens, positive closes."},jaw_b:{pivot:[-.6222,1.882,-.02],axis:"x",kind:"rotate",min:-.49,max:.14,rest:0,yaw:2.0944,axisVec:[-.5,0,-.86603],parent:"claw_hub",note:"radians. Rotate about axisVec (the x axis after a yaw about y). Negative opens, positive closes."},jaw_c:{pivot:[-1.0378,1.882,-.02],axis:"x",kind:"rotate",min:-.49,max:.14,rest:0,yaw:-2.0944,axisVec:[-.5,0,.86603],parent:"claw_hub",note:"radians. Rotate about axisVec (the x axis after a yaw about y). Negative opens, positive closes."},call_00:{pivot:[-1.53,.36,-.5],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 0, row 0 (row 0 at the back). Pivot is the centre of the underside.",arrow:"up"},call_01:{pivot:[-.83,.36,-.5],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 1, row 0 (row 0 at the back). Pivot is the centre of the underside.",arrow:"down"},call_02:{pivot:[-.13,.36,-.5],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 2, row 0 (row 0 at the back). Pivot is the centre of the underside.",arrow:"up"},call_03:{pivot:[.57,.36,-.5],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 3, row 0 (row 0 at the back). Pivot is the centre of the underside.",arrow:"up"},call_04:{pivot:[-1.53,.36,.08],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 0, row 1 (row 0 at the back). Pivot is the centre of the underside.",arrow:"down"},call_05:{pivot:[-.83,.36,.08],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 1, row 1 (row 0 at the back). Pivot is the centre of the underside.",arrow:"up"},call_06:{pivot:[-.13,.36,.08],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 2, row 1 (row 0 at the back). Pivot is the centre of the underside.",arrow:"down"},call_07:{pivot:[.57,.36,.08],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 3, row 1 (row 0 at the back). Pivot is the centre of the underside.",arrow:"up"},call_08:{pivot:[-1.53,.36,.66],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 0, row 2 (row 0 at the back). Pivot is the centre of the underside.",arrow:"up"},call_09:{pivot:[-.83,.36,.66],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 1, row 2 (row 0 at the back). Pivot is the centre of the underside.",arrow:"up"},call_10:{pivot:[-.13,.36,.66],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 2, row 2 (row 0 at the back). Pivot is the centre of the underside.",arrow:"down"},call_11:{pivot:[.57,.36,.66],axis:"y",kind:"slide",min:0,max:1.6,rest:0,note:"column 3, row 2 (row 0 at the back). Pivot is the centre of the underside.",arrow:"down"}},anchors:{label:[1.13,4.45,.1],cargo:[-.83,.52,.1],bin:[1.74,1.05,.1],cabin:[1.81,1.73,-.56],hook:[-.83,.85,.1]},tris:13070,bytes:333840};var b0={id:"tram",parts:{wheel_0:{pivot:[.5,.15,.3],axis:"z",kind:"rotate",min:-6.283,max:6.283,rest:0,note:"front, viewer side. Tread radius 0.15: angle = -distance / 0.15 when the tram moves +X"},wheel_1:{pivot:[.5,.15,-.3],axis:"z",kind:"rotate",min:-6.283,max:6.283,rest:0,note:"front, far side. Same rule as wheel_0"},wheel_2:{pivot:[-.55,.15,.3],axis:"z",kind:"rotate",min:-6.283,max:6.283,rest:0,note:"rear, viewer side. Same rule as wheel_0"},wheel_3:{pivot:[-.55,.15,-.3],axis:"z",kind:"rotate",min:-6.283,max:6.283,rest:0,note:"rear, far side. Same rule as wheel_0"},cargo:{pivot:[-.56,.38,0],axis:"y",kind:"slide",min:0,max:2.5,rest:0,note:"plank crate, pivot is its base centre on the deck. Lift straight up; nothing is above it"},bell:{pivot:[.8,1.275,0],axis:"z",kind:"rotate",min:-.5,max:.5,rest:0,note:"roof bell, swings under its yoke"},pantograph:{pivot:[.33,1.3,0],axis:"y",kind:"scale",min:.35,max:1,rest:1,note:"folding diamond collector, scale y to fold"}},anchors:{label:[.1,1.85,0],cargo:[-.56,.38,0],cargo_top:[-.56,.93,0],headlamp:[.95,.56,0],lantern:[-.925,.575,.33],cabin_lamp:[.25,1.04,0]},format:"normals are int8 (KHR_mesh_quantization, built into three GLTFLoader)",bounds:{min:[-1,-.015,-.4],max:[1,1.576,.4]},tris:15866,bytes:346024};var uf={look:_0,test:v0,cost:y0,replay:M0,audit:S0,tram:b0},a1=new Ah,E0=i=>a1.loadAsync(new URL(`../models/${i}.glb`,import.meta.url).href).catch(e=>(console.warn(`model ${i} did not load`,e.message),{scene:new At}));async function df(i){let{scene:e}=await E0(i),t=new At,n={};t.name=i;let s=[];e.updateMatrixWorld(!0),e.traverse(r=>r.isMesh&&s.push(r));for(let r of s){let o=r.name;for(let c=r.parent;!uf[i].parts[o]&&c&&c!==e;c=c.parent)o=c.name||o;r.geometry.applyMatrix4(r.matrixWorld);let a=new ot(r.geometry,r.material);a.castShadow=a.receiveShadow=!0;let l=uf[i].parts[o];if(!l){t.add(a);continue}n[o]||(n[o]=new At,n[o].name=o,n[o].position.fromArray(l.pivot),n[o].userData={...l,home:new D().fromArray(l.pivot)},t.add(n[o])),a.position.fromArray(l.pivot).negate(),n[o].add(a)}return{id:i,root:t,parts:n,anchors:uf[i].anchors}}async function w0(){let{scene:i}=await E0("props"),e={};return i.updateMatrixWorld(!0),i.traverse(t=>{if(!t.isMesh)return;let n=t.name;for(let o=t.parent;o&&o!==i&&!/_/.test(n);o=o.parent)n=o.name||n;t.geometry.applyMatrix4(t.matrixWorld);let{color:s,emissive:r}=t.material;e[n]={geometry:t.geometry,material:new cn({color:s,emissive:r,vertexColors:t.material.vertexColors})}}),e}var ll=(i,e)=>Object.keys(i).filter(t=>t===e||t.startsWith(e+"_")).map(t=>i[t]);var T0=(i,e,t)=>{let n=i.attributes.position,s=new D;for(let r=0;r<n.count;r++){s.fromBufferAttribute(n,r);let o=Math.sin(s.x*5.1+t)*Math.sin(s.y*4.7+t*2)*Math.sin(s.z*5.3+t*3);s.multiplyScalar(1+o*e),n.setXYZ(r,s.x,s.y,s.z)}return i},Ih=(i,e)=>new Kt(e*.6,e,i,5).translate(0,i/2,0);function A0(){let i=t=>Jt(t.map((n,s)=>{let r=new xs(1,1);return T0(r,.12,s+n[0]*9),r.scale(n[3],n[3]*.88,n[3]).translate(n[0],n[1],n[2])})),e=t=>Jt(t.map(([n,s,r],o)=>T0(new ur(s,r,10,1),.1,o*3+1).translate(0,n,0)));return{tree_round_a:{leaf:i([[0,1,0,.36],[.27,.8,.1,.27],[-.25,.82,-.08,.28],[.02,.76,.28,.25],[.04,.8,-.27,.24]]),trunk:Ih(.7,.07)},tree_round_b:{leaf:i([[.05,1.12,0,.29],[-.2,.86,.12,.3],[.24,.8,-.08,.27],[0,.72,-.22,.24]]),trunk:Ih(.66,.065)},tree_pine_a:{leaf:e([[.5,.4,.56],[.82,.31,.5],[1.12,.22,.46],[1.4,.13,.36]]),trunk:Ih(.36,.06)},tree_pine_b:{leaf:e([[.46,.36,.6],[.86,.26,.58],[1.24,.15,.5]]),trunk:Ih(.34,.06)}}}var Ir={uNoise:wh,uTime:{value:0},uCloud:{value:1},uPoke:{value:Array.from({length:4},()=>new mt(0,0,-99,0))}},cl=`uniform vec4 uPoke[4]; vec2 poked(vec2 p){ vec2 s=vec2(0.); for(int i=0;i<4;i++){ vec2 d=p-uPoke[i].xy; float r=length(d), a=uTime-uPoke[i].z-r*.13; if(a>0.&&a<3.) s+=(d/(r+.6)+vec2(.35,.1))*sin(a*13.)*exp(-a*2.1-r*.42)*uPoke[i].w; } return s; }
`,R0="{vec2 q=vW2.xz*.052+uTime*vec2(.016,.006); vCl=smoothstep(.56,.68,vn(q)*.62+vn(q*2.3+3.7)*.38)*uCloud;}",l1="diffuseColor.rgb*=mix(vec3(1.),vec3(.7,.78,.92),vCl);";function Ts(i,{vertex:e="",fragment:t="",head:n="",pixel:s=!1}={}){if(i.userData.under)return i;i.userData.under=!0;let r=i.onBeforeCompile;return i.onBeforeCompile=(o,a)=>{r?.call(i,o,a),Object.assign(o.uniforms,Ir,i.userData.uniforms),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW2; varying vec3 vN2; varying float vY; uniform float uTime,uCloud;
`+(s?"":`varying float vCl;
`+ol)+n).replace("#include <begin_vertex>",`#include <begin_vertex>
vY=position.y;
`+e).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 q=vec4(transformed,1.); vec3 n=objectNormal;
#ifdef USE_INSTANCING
q=instanceMatrix*q; n=mat3(instanceMatrix)*n;
#endif
vW2=(modelMatrix*q).xyz; vN2=mat3(modelMatrix)*n;}`+(s?"":R0)),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW2; varying vec3 vN2; varying float vY; uniform float uTime,uCloud;
`+(s?"":`varying float vCl;
`)+(n===cl?"":n)+(s?ol:"")).replace("#include <color_fragment>",`#include <color_fragment>
`+t+(s?"float vCl;"+R0:"")+l1)},i.customProgramCacheKey=()=>"under"+s+e.length+","+t.length+(i.userData.lamp?"L":""),i}var ii=ni*2+1,ws=Oi*2+1,Cr=Wn/2;function c1(i,e){let t=ni+1,n=new Int8Array(ii*ws),s=new Float32Array(ii*ws);for(let c=0;c<ws;c++)for(let h=0;h<ii;h++){let u=Math.min(ni-1,h>>1),d=Math.min(Oi-1,c>>1),f=h/2-u,m=c/2-d,x=(i[d*t+u]*(1-f)+i[d*t+u+1]*f)*(1-m)+(i[(d+1)*t+u]*(1-f)+i[(d+1)*t+u+1]*f)*m;n[c*ii+h]=x<0?-1:Math.floor(x/Dn)}let r=[];for(let c=0;c<12;c++)for(let h of[1.5,3,5,8])r.push([Math.round(Math.cos(c*Math.PI/6)*h),Math.round(Math.sin(c*Math.PI/6)*h),1.5/h]);let o=r.reduce((c,h)=>c+h[2],0);for(let c=8;c<ws-8;c++)for(let h=8;h<ii-8;h++){let u=n[c*ii+h];if(u<0)continue;let d=0;for(let[f,m,x]of r){let p=n[(c+m)*ii+h+f]-u;p>0&&(d+=x*Math.min(1.6,.6+p*.4))}s[c*ii+h]=Math.min(.9,d/o*1.35)}for(let[c,h,u,d,f]of e){let m=u+d,x=Math.max(0,Math.floor((c-m+Yt.x)/Cr)),p=Math.min(ii-1,Math.ceil((c+m+Yt.x)/Cr)),g=Math.max(0,Math.floor((h-m+Yt.z)/Cr)),v=Math.min(ws-1,Math.ceil((h+m+Yt.z)/Cr));for(let E=g;E<=v;E++)for(let y=x;y<=p;y++){let w=Math.hypot(y*Cr-Yt.x-c,E*Cr-Yt.z-h),b=f*(1-Tr(u*.7,m,w)),_=E*ii+y;b>s[_]&&(s[_]=b)}}let a=new Uint8Array(ii*ws);for(let c=0;c<s.length;c++)a[c]=Math.round(s[c]*255);let l=new gi(a,ii,ws,Xs);return l.unpackAlignment=1,l.magFilter=l.minFilter=Wt,l.needsUpdate=!0,l}function C0(i,e,t,n){let s=[...n];for(let o of _t)s.push([o.x,o.z,3,.75,.62]);for(let[o,a]of Object.entries(t))for(let[l,,c,h]of a)s.push(o.startsWith("house")?[l,c,.62*h,.4,.6]:o.startsWith("tree")?[l,c,.2*h,.42*h,.5]:[l,c,.16*h,.24*h,.5]);for(let o=0;o<rs.length;o+=2)s.push([rs[o].x,rs[o].z,.5,.3,.42]);let r=i.material.userData.uniforms={uShade:{value:c1(e,s)}};return Ts(i.material,{pixel:!0,head:`varying float vL; uniform sampler2D uShade;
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
 float sh=texture2D(uShade,(g2+vec2(${Yt.x.toFixed(1)},${Yt.z.toFixed(1)}))/${Cr.toFixed(4)}/vec2(${ii}.,${ws}.)+.5/vec2(${ii}.,${ws}.)).r;
 diffuseColor.rgb*=mix(vec3(1.),vec3(.4,.45,.62),sh);
}else{
 // a wall is dark at its foot and catches light at its lip
 float y=clamp((vW2.y-vL*${Dn.toFixed(2)})/${Dn.toFixed(2)},0.,1.);
 diffuseColor.rgb*=mix(vec3(.6,.6,.72),vec3(1.08,1.05,1.),smoothstep(0.,.85,y));
 float ln=abs(fract(y*3.+vn(g2*.8)*.35)-.5); diffuseColor.rgb*=1.-.1*(1.-smoothstep(.05,.05+fwidth(y)*4.,ln));
}
`}),r}function I0(){let i=new At,e=[];for(let m=0;m<5;m++){let x=m*1.257,p=new ur(.022,.2+m%3*.05,3,1,!0).translate(0,.1,0).rotateZ(.3*Math.cos(x)).rotateX(.3*Math.sin(x)).translate(Math.cos(x)*.05,0,Math.sin(x)*.05);e.push(p)}let t=Jt(e),n=t.attributes.normal;for(let m=0;m<n.count;m++)n.setXYZ(m,n.getX(m)*.35,1,n.getZ(m)*.35);let s=Jt([new Kt(.008,.008,.17,3).translate(0,.085,0).toNonIndexed(),new xs(.048,0).scale(1,.7,1).translate(0,.19,0)]),r=77,o=()=>(r=r*1664525+1013904223>>>0)/4294967296,a=[],l=[];for(let m=0;m<26e3&&a.length<2400;m++){let x=(o()*2-1)*28,p=(o()*2-1)*13,g=Math.min(..._t.map(y=>Math.hypot(y.x-x,y.z-p)));if(g<3.15||g>9.5||o()>1.15-g/11||Fi(x*.8+3,p*.8)<.42)continue;let v=ti(x,p),E=Math.round(v/Dn);E<2||E>4||il(x,p)[0]<.72||[[.13,0],[-.13,0],[0,.13],[0,-.13]].some(([y,w])=>ti(x+y,p+w)!==v)||(Fi(x*1.1+20,p*1.1)>.7&&o()>.45?l:a).push([x,v,p,.7+o()*.75,o()*6.28,E])}let c=new st,h=new Bt,u=new D(0,1,0),d=new Ge,f=`{float w=uTime*1.7+instanceMatrix[3].x*.9+instanceMatrix[3].z*.7; transformed.x+=(sin(w)+.4*sin(w*2.3))*.16*position.y; transformed.xz+=poked(instanceMatrix[3].xz)*1.3*position.y;}
`;for(let[m,x,p]of[[a,t,g=>d.set(["#6fae4c","#4f9a4c","#94a844"][g-2])],[l,s,()=>d.set(["#fff6dc","#ffd24f","#f48fc0","#fffdf5"][Math.floor(o()*4)])]]){if(!m.length)continue;let g=new rn(x,Ts(new cn({color:"#ffffff"}),{head:cl,vertex:f,fragment:"diffuseColor.rgb*=mix(.62,1.12,smoothstep(0.,.2,vY));"}),m.length);m.forEach(([v,E,y,w,b,_],S)=>{g.setMatrixAt(S,c.compose(new D(v,E,y),h.setFromAxisAngle(u,b),new D(w,w,w))),g.setColorAt(S,p(_).offsetHSL(0,0,(o()-.5)*.08))}),g.receiveShadow=!0,i.add(g)}return i}function h1(i){return()=>(i=i*1664525+1013904223>>>0)/4294967296}function P0(i){let e=new At,t=h1(21),n={},s=(S,P,I,U,O,L)=>(n[S]||=[]).push([P,I,U,O,L]),r=[],o=(S,P,I)=>{for(let[U,O,L]of r)if((U-S)**2+(O-P)**2<Math.max(I,L)**2)return!1;return!0},a=(S,P,I)=>{let U=ti(S,P);for(let O=0;O<6;O++)if(Math.abs(ti(S+Math.cos(O*1.047)*I,P+Math.sin(O*1.047)*I)-U)>.01)return 0;return U};for(let[S,P,I,U,O,L,q,V,Y]of[["house_a",9,1.5,.75,1.9,1,3,.85,1.05],["house_b",9,1.5,.75,1.9,1,3,.85,1.05],["house_c",7,1.6,.75,1.9,1,4,.85,1.05],["tree_round_a",120,.62,.3,1.1,1,4,.7,1.25],["tree_round_b",110,.62,.3,1.1,1,4,.7,1.2],["tree_pine_a",110,.5,.26,1.1,3,8,.7,1.25],["tree_pine_b",100,.5,.26,1.1,3,8,.7,1.2],["rock_a",40,.6,.22,1.1,0,9,.5,1.2],["rock_b",34,.6,.22,1.1,0,9,.5,1.1]]){let H=0;for(let oe=0;oe<P*60&&H<P;oe++){let B=(t()*2-1)*Yt.x,J=(t()*2-1)*Yt.z*.72;if(sl(B,J)<.05||Math.hypot(B-27.4,J+4.6)<1.9)continue;let me=S.startsWith("tree"),Ie=S.startsWith("house");if(me&&Fi(B*.33+40,J*.33+17)<.47||!o(B,J,I)||il(B,J)[0]<O||_t.some(ie=>Math.hypot(ie.x-B,ie.z-J)<(me?3.5:4.3))||!S.startsWith("rock")&&_t.some(ie=>J-ie.z>2&&J-ie.z<9.5&&Math.abs(B-ie.x)<4.6)||Ie&&!_t.some(ie=>Math.hypot(ie.x-B,ie.z-J)<10))continue;let Ve=a(B,J,U),N=Ve/Dn-1;!Ve||N<L||N>q||(s(S,B,Ve,J,V+t()*(Y-V),Ie?Math.round(t()*3)*.5-.6:t()*6.28),r.push([B,J,I]),H++)}}let l=new st,c=new Bt,h=new D(0,1,0),u=new Ge,d=A0(),f=Ts(new cn({color:"#7a4a2a"}),{head:cl,vertex:`transformed.xz+=poked(instanceMatrix[3].xz)*.55*position.y;
`}),m=Ts(new cn({color:"#ffffff"}),{head:cl,vertex:`transformed.xz+=poked(instanceMatrix[3].xz)*.55*position.y;{float w=uTime*.9+instanceMatrix[3].x*.6+instanceMatrix[3].z*.4; transformed.x+=(sin(w)+.35*sin(w*2.7))*.022*position.y;}
`,fragment:"diffuseColor.rgb*=mix(vec3(.58,.62,.8),vec3(1.1,1.07,.98),smoothstep(.35,1.25,vY));"}),x=([S,,P])=>_t.some(I=>Math.hypot(I.x-S,I.z-P)<6.4),p=["#3f9b52","#57ad4c","#2f8a55","#86bb47","#4aa35d"],g=["#1e6f57","#27805a","#1a6350","#34885a"],v=(S,P,I)=>{let U=Fi(P*5.3+3,I*5.3),O=S.includes("pine")?g:p;return!S.includes("pine")&&Fi(P*.5+9,I*.5)>.66?u.set(U>.5?"#ef6fae":"#f08fbe"):u.set(O[Math.floor(U*.999*O.length)]).offsetHSL(0,0,(Fi(P*9,I*9)-.5)*.07)},E=[];for(let[S,P]of Object.entries(n)){if(!S.startsWith("tree")){for(let O of ll(i,S))E.push([S,P,O.geometry,O.material]);continue}let I=P.filter(x),U=P.filter(O=>!x(O));I.length&&E.push([S+"_leaf",I,i[S+"_leaf"]?.geometry,m],[S,I,i[S+"_trunk"]?.geometry,f]),E.push([S+"_leaf",U,d[S].leaf,m],[S,U,d[S].trunk,f])}for(let[S,P,I,U]of E){if(!I||!P.length)continue;let O=new rn(I,U,P.length);S.startsWith("tree")||(O.userData.k=S),P.forEach(([L,q,V,Y,H],oe)=>{O.setMatrixAt(oe,l.compose(new D(L,q-.01,V),c.setFromAxisAngle(h,H),new D(Y,Y,Y))),S.endsWith("_leaf")&&O.setColorAt(oe,v(S,L,V))}),O.castShadow=O.receiveShadow=!0,e.add(O)}let y=(S,P,I,U,O=1,L=0)=>{let q=new At;for(let{geometry:V,material:Y}of ll(i,S)){let H=new ot(V,Y);H.castShadow=H.receiveShadow=!0,q.add(H)}return q.position.set(P,I,U),q.scale.setScalar(O),q.rotation.y=L,e.add(q),q};e.add(I0());let w=[[-21,12.9,1.1,.5],[6.2,15,1.25,2.3],[28.5,11,1,1.2],[-31,-4,.95,5],[6,2.6,.85,3.9]].map(([S,P,I,U])=>y("sailboat",S,0,P,I,U)),b=y("lighthouse",27.4,ti(27.4,-4.6),-4.6,1.25,.4),_=y("pier",-27.2,0,10.6,1.1,.7);return{group:e,spots:n,leafColor:v,boats:w,one:y,lighthouse:b,pier:_,houses:["house_a","house_b","house_c"].flatMap(S=>n[S]||[])}}var u1=i=>String(i).padStart(2,"0"),Si=(i,e)=>i&&(i.rotation[i.userData.axis||"y"]=e),L0=(i,e)=>i&&(i.position.y=i.userData.home.y+e),d1=(i,e)=>i&&(i.position.x=i.userData.home.x+e),ff=(i,e)=>i&&(i.scale.y=e),Tn={look:{tower:(i,e,t)=>ff(i.parts["tower_"+u1(e)],Math.min(1.5,Math.max(.35,t))),telescope:(i,e)=>Si(i.parts.telescope,e)},test(i,e,t){for(let[n,s]of[["strategy",e],["hold",t]])L0(i.parts["lift_"+n],s),Si(i.parts["wheel_"+n],-s/.275),ff(i.parts["rope_"+n],(3.31-s)/3.31);Si(i.parts.drum,-(e+t)/.4)},cost:{lever:(i,e,t)=>Si(i.parts["lever_"+e],t),needle:(i,e)=>Si(i.parts.needle,2.094-4.188*e)},replay(i,e){for(let t of["arm","ring_gear","gear_a"])Si(i.parts[t],e);Si(i.parts.gear_b,-6*e),Si(i.parts.gear_c,-28/6*e),Si(i.parts.crank,6*e),Si(i.parts.reel,-4*e),Si(i.parts.reel_takeup,-6.8*e),Si(i.parts.drum,e)},audit(i,e,t,n){let s=-(t-1)*.85,r=new D;for(let o of["trolley","cable","claw_hub","jaw_a","jaw_b","jaw_c"])d1(i.parts[o],e);ff(i.parts.cable,t);for(let o of["claw_hub","jaw_a","jaw_b","jaw_c"])L0(i.parts[o],s);for(let o of["jaw_a","jaw_b","jaw_c"]){let a=i.parts[o];a&&a.quaternion.setFromAxisAngle(r.fromArray(a.userData.axisVec||[1,0,0]),.14-.63*n)}}},N0={look(i,e){for(let t=0;t<16;t++)Tn.look.tower(i,t,.94+.26*Math.sin(e*.55+t*1.7)*Math.sin(e*.23+t*.9));Tn.look.telescope(i,Math.sin(e*.3)*.6)},test:(i,e)=>Tn.test(i,1.7+Math.sin(e*.42)*.9+Math.sin(e*1.3)*.2,1.6+Math.sin(e*.42-.7)*.75),cost(i,e){let t=["spread","slippage","delay"].map((n,s)=>{let r=.5+.5*Math.sin(e*.5+s*1.3);return Tn.cost.lever(i,n,(r-.5)*.7),r});Tn.cost.needle(i,(t[0]+t[1]+t[2])/3)},replay(i,e){let t=i.idleAt??e;i.idleAt=e,Tn.replay(i,(i.parts.arm?.rotation.y??0)-Math.min(.05,e-t)*.3)},audit:(i,e)=>Tn.audit(i,.35+Math.sin(e*.35)*.95,.95+Math.sin(e*.8)*.25,.5+.5*Math.sin(e*.8+1))};var pf=2.7,Pr=(i,e,t)=>Math.min(1,Math.max(0,(i-e)/t)),D0=i=>1+2.4*(i-1)**3+1.4*(i-1)**2,f1=i=>i<.62?1-(i/.62)**2:.13*Math.sin((i-.62)/.38*Math.PI),U0=`
#ifdef USE_INSTANCING
{float k=instanceMatrix[3].y/.6-1.; float h=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9,78.2)))*43758.5); float q=clamp((uT-.45-k*.11-h*.35)/.38,0.,1.)-1.; transformed*=1.+2.4*q*q*q+1.4*q*q;}
#else
{float a=1.-clamp((uT-aLayer*.11)/.55,0.,1.); transformed.y-=a*a*a*(aLayer*.6+1.3);}
#endif`;function F0({rail:i,stations:e,tram:t,coins:n,extras:s,shadow:r}){let o={uT:{value:99}},a=new Map;for(let x of i.children)a.set(x,x.isInstancedMesh?x.count:x.geometry.attributes.position.count);for(let x of i.children)x.isInstancedMesh&&x.computeBoundingSphere();let l=i.children.filter(x=>x.isInstancedMesh)[1],c=s.map(x=>x.scale.x),h=pf,u=!1,d=!1,f=x=>1+.09*Math.sin(x*Math.PI);function m(){o.uT.value=u&&!d?h:99;let x=d?1:Pr(h,.55,1.15);for(let[p,g]of a){let v=p===l?Pr(x,Ui[0],Ui[1]-Ui[0]):x;p.isInstancedMesh?p.count=Math.floor(g*v):p.geometry.setDrawRange(0,Math.floor(g*v/18)*18),p.visible=v>0}e.forEach((p,g)=>{let v=d?f(Pr(h,.75+g*.2,.4)):D0(Pr(h,.75+g*.2,.5));p.visible=v>.01,p.scale.setScalar(Math.max(.01,v))}),s.forEach((p,g)=>{let v=d?1:D0(Pr(h,.9+g*.2,.45));p.visible=v>.01,p.scale.setScalar(Math.max(.01,v*c[g]))}),t.visible=n.visible=h>1.75,r.intensity=d?1:Pr(h,1.7,.6)}return{uniforms:o,get on(){return u},get drop(){return u?f1(Pr(h,1.75,.6))*4:0},start(x=!1){u=!0,d=x,h=0,m()},finish(){u&&(u=!1,h=pf,m(),document.documentElement.classList.add("risen"))},tick(x){return u?(h+=x,h>=pf?this.finish():(m(),h>1.6&&document.documentElement.classList.add("risen")),!0):!1}}}var O0=i=>new Ge(i),Bi=(i,e,t)=>{let n=e*(i.length-1),s=Math.min(i.length-2,Math.floor(n));return t.copy(i[s]).lerp(i[s+1],n-s)},Ph={far:["#0a1d33","#5b4a78","#1f8fb6"],deep:["#0a1d33","#5b4a78","#1f8fb6"],mid:["#12365a","#a65f7d","#3fb4c9"],shallow:["#1f5a78","#f0a07e","#8fe0dc"],haze:["#16304f","#c08a92","#93d0da"],line:["#8fc4e6","#ffe3bf","#f4fffb"],sky:["#6f92d8","#ffb9a0","#c4e4ff"],soil:["#1b2748","#8a4f5c","#a9925f"],sun:["#a9c6ff","#ff9a55","#ffdca6"]};for(let i in Ph)Ph[i]=Ph[i].map(O0);var Lh=12;function mf(i,e){let t=i.onBeforeCompile;i.onBeforeCompile=(n,s)=>{t?.call(i,n,s),Object.assign(n.uniforms,e),n.vertexShader.includes("vLamp")||(n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLamp; uniform float uT;
#ifndef USE_INSTANCING
attribute float aLayer;
#endif`).replace("#include <begin_vertex>","#include <begin_vertex>"+U0).replace("#include <project_vertex>",`#include <project_vertex>
vec4 lp=vec4(transformed,1.);
#ifdef USE_INSTANCING
lp=instanceMatrix*lp;
#endif
vLamp=(modelMatrix*lp).xyz;`)),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLamp; uniform vec4 uLamps[${Lh}]; uniform float uGlow;`).replace("#include <opaque_fragment>",`if(uGlow>0.){float lit=0.; for(int i=0;i<${Lh};i++){float q=distance(vLamp,uLamps[i].xyz)/uLamps[i].w; lit+=max(0.,1.-q)*max(0.,1.-q);}
outgoingLight+=(diffuseColor.rgb*vec3(1.5,.74,.3)+vec3(.17,.06,.012))*min(lit,1.1)*uGlow;}
#include <opaque_fragment>`)}}function B0({scene:i,sun:e,hemi:t,water:n,lamps:s,lampMaterials:r,beam:o}){let a={uLamps:{value:Array.from({length:Lh},(x,p)=>s[p]||new mt(0,-99,0,1))},uGlow:{value:0}},l=new xr("#ffbe6b",0,13,1.6);i.add(l);let c=r.map(x=>x.emissive.clone()),h=1,u=1,d=O0("#fff"),f=document.documentElement;function m(){let x=Ph;Bi(x.far,h,i.background),Bi(x.haze,h,i.fog.color),Bi(x.far,h,n.uFar.value),Bi(x.deep,h,n.uDeep.value),Bi(x.mid,h,n.uMid.value),Bi(x.shallow,h,n.uShallow.value),Bi(x.line,h,n.uLine.value),Bi(x.sky,h,t.color),Bi(x.soil,h,t.groundColor),Bi(x.sun,h,e.color),t.intensity=.78+.47*h;let p=h>.46,g=p?(h-.46)/.54:1-h/.46,v=(p?9+29*g:9+40*g)*(Math.PI/180),E=p?-1.45+.54*g:1.25-.45*g;e.position.set(Math.sin(E)*Math.cos(v),Math.sin(v),Math.cos(E)*Math.cos(v)*.95).multiplyScalar(48),e.intensity=Math.min(1,g*3.2)*(p?4.5:1.05);let y=1-Po.smoothstep(h,.35,.72);a.uGlow.value=y,r.forEach((w,b)=>w.emissive.copy(c[b]).multiplyScalar(.55+1.5*y)),l.intensity=26*y,l.visible=y>.004,o.material.opacity=.26*y,o.visible=y>.02,Bi(x.far,h,d),f.style.setProperty("--sea","#"+d.getHexString())}return{uniforms:a,local:l,apply:m,get night(){return u===0},get k(){return h},set(x,p){u=x?0:1,p&&(h=u,m()),f.classList.toggle("night",x)},tick(x,p){return o.rotation.y=p*.55,h===u?!1:(h=u>h?Math.min(1,h+x/2.4):Math.max(0,h-x/2.4),m(),!0)}}}var k0=(i,e,t)=>{let n=[];i.forEach((s,r)=>{for(let[o,a]of Object.entries(s.anchors))/^lamp/.test(o)&&n.length<8&&n.push(new mt(_t[r].x+a[0],kt+a[1]*.4,_t[r].z+a[2],3.4));n.push(new mt(_t[r].x,kt+.6,_t[r].z+.6,4.6))});for(let s of t)n.push(new mt(s[0],s[1]+.3,s[2],1.9));return n.slice(0,Lh)};var Xt=null,Fn=!1,Zs,Dh,Uh,H0,_f,G0,gf=0,z0=0,$s=(i=0)=>Xt.currentTime+i;function Ys(i,e,t,{type:n="sine",to:s=i,when:r=0}={}){let o=Xt.createOscillator(),a=Xt.createGain(),l=$s(r);o.type=n,o.frequency.setValueAtTime(i,l),s!==i&&o.frequency.exponentialRampToValueAtTime(s,l+e),a.gain.setValueAtTime(1e-4,l),a.gain.exponentialRampToValueAtTime(t,l+.004),a.gain.exponentialRampToValueAtTime(1e-4,l+e),o.connect(a).connect(Zs),o.start(l),o.stop(l+e+.02)}function Nh(i,e,t,n,s=0){let r=Xt.createBufferSource(),o=Xt.createBiquadFilter(),a=Xt.createGain(),l=$s(s);r.buffer=Uh,o.type="bandpass",o.frequency.value=i,o.Q.value=e,a.gain.setValueAtTime(n,l),a.gain.exponentialRampToValueAtTime(1e-4,l+t),r.connect(o).connect(a).connect(Zs),r.start(l,Math.random()),r.stop(l+t+.02)}function xf(i,e,t){let n=Xt.createBufferSource(),s=Xt.createBiquadFilter(),r=Xt.createGain();return n.buffer=Uh,n.loop=!0,s.type=i,s.frequency.value=e,s.Q.value=t,r.gain.value=0,n.connect(s).connect(r).connect(Zs),n.start(),{f:s,g:r}}function p1(){Xt=new(window.AudioContext||window.webkitAudioContext),Uh=Xt.createBuffer(1,Xt.sampleRate*3,Xt.sampleRate);let i=Uh.getChannelData(0);for(let n=0;n<i.length;n++)i[n]=Math.random()*2-1;let e=4e3;for(let n=0;n<e;n++)i[n]=(i[n]*n+i[i.length-e+n]*(e-n))/e;Zs=Xt.createGain(),Zs.gain.value=0,Dh=Xt.createAnalyser();let t=Xt.createDynamicsCompressor();Zs.connect(t).connect(Dh).connect(Xt.destination),H0=xf("lowpass",420,.3),_f=xf("bandpass",190,.9),G0=xf("bandpass",2600,2)}var Tt={get on(){return Fn},toggle(i=!Fn){return i&&!Xt&&p1(),Fn=i,Xt&&(Fn&&Xt.resume(),Zs.gain.cancelScheduledValues($s()),Zs.gain.setTargetAtTime(Fn?.7:0,$s(),.12),Fn||setTimeout(()=>Fn||Xt.suspend(),700)),Fn},sleep(i){Xt&&Fn&&(i?Xt.suspend():Xt.resume())},frame(i,e,t,n,s){if(!Fn)return;let r=Math.min(1,Math.abs(t)/12);if(H0.g.gain.setTargetAtTime((s?.12:.26)*(1+.45*Math.sin(e*.55)+.2*Math.sin(e*.21)),$s(),.3),_f.g.gain.setTargetAtTime(r*.34,$s(),.06),_f.f.frequency.setTargetAtTime(150+r*190,$s(),.08),G0.g.gain.setTargetAtTime(r*r*.02,$s(),.08),gf+=Math.abs(t)*i,gf>1.9){gf%=1.9;let o=Math.min(.16,1.05/Math.max(3,Math.abs(t))*.55);for(let a of[0,o])Nh(820,1.6,.05,.2+r*.3,a),Ys(105,.09,.16+r*.2,{to:62,when:a})}if(n>.5&&e>z0){z0=e+.7+Math.random()*1.9;let o=4100+Math.random()*500;for(let a=0;a<3;a++)Ys(o,.035,.016,{when:a*.055})}},bell(){if(Fn)for(let i of[0,.34])for(let[e,t,n]of[[1,.2,1.5],[2.76,.09,.8],[5.4,.04,.35]])Ys(784*e,n,t,{when:i})},coin(i){if(Fn){let e=1900+i%7*130;Ys(e,.22,.09),Ys(e*1.51,.14,.05)}},tick(i=.5){Fn&&(Nh(1500+i*1400,3,.03,.75),Ys(210+i*90,.035,.22,{to:120}))},plop(i=1){Fn&&(Ys(300,.16,.16*i,{to:760}),Nh(900,1.2,.09,.12*i))},thud(){Fn&&(Ys(120,.22,.4,{to:48}),Nh(300,.8,.12,.3))},level(){if(!Xt)return-1;let i=new Float32Array(Dh.fftSize);return Dh.getFloatTimeDomainData(i),Math.sqrt(i.reduce((e,t)=>e+t*t,0)/i.length)}};var Fh=5,Ks=20;function V0(){let i=new Kt(.125,.125,.046,20),e=new rn(i,new on({color:"#ffc53d",metalness:.35,roughness:.32,emissive:"#5a3500",emissiveIntensity:.35}),Ks);e.castShadow=!0,e.receiveShadow=!0,e.frustumCulled=!1;let t=Array.from({length:Ks},(u,d)=>({at:"crate",from:"crate",slot:d,old:d,k:1,wait:0})),n={},s=new D,r=new D,o=new st,a=new Bt,l=new Pn,c=new D(1,1,1),h=!1;return{mesh:e,places:n,share(u){let d={crate:[]};for(let x in u)d[x]=[];for(let x of t)(d[x.at]||=[]).push(x);for(let x in d)d[x].sort((p,g)=>p.slot-g.slot);let f=(x,p)=>{x.k>=1&&(x.from=x.at,x.old=x.slot,x.k=0),x.at=p,d[p].push(x)};for(let x in d)if(x!=="crate")for(;d[x].length>(u[x]||0);)f(d[x].pop(),"crate");let m=0;for(let x in u)for(;d[x].length<u[x]&&d.crate.length;){let p=d.crate.pop();f(p,x),p.wait=m++*.045}for(let x in d)d[x].forEach((p,g)=>{p.slot!==g&&p.k>=1&&(p.from=p.at,p.old=p.slot,p.k=.6),p.slot=g})},get moving(){return h},tick(u,d){h=!1,t.forEach((f,m)=>{d&&(f.k=1),f.k<1&&(h=!0,f.wait>0?f.wait-=u:(f.k=Math.min(1,f.k+u/.55),f.k===1&&Tt.coin(f.slot)));let x=n[f.at],p=n[f.from];if(x){if(x(f.slot,r),f.k<1&&p){p(f.old,s);let g=f.k*f.k*(3-2*f.k),v=Math.sin(Math.PI*g)*(.5+s.distanceTo(r)*.3);r.lerpVectors(s,r,g),r.y+=v,a.setFromEuler(l.set(g*Math.PI*4,0,g*Math.PI*2))}else a.identity();e.setMatrixAt(m,o.compose(r,a,c))}}),e.instanceMatrix.needsUpdate=!0}}}var m1="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",W0=`
uniform sampler2D tDepth; uniform vec2 uClip; uniform vec3 uFocus;
float soft(vec2 p){ float d=texture2D(tDepth,p).r*2.-1., z=2.*uClip.x*uClip.y/(uClip.y+uClip.x-d*(uClip.y-uClip.x)); return smoothstep(uFocus.y,uFocus.z,abs(z-uFocus.x)/uFocus.x); }`;function X0(i,e){let t=new Ii(1,1),n=new In(1,1,{samples:4,depthTexture:t,colorSpace:$t,generateMipmaps:!1}),s=()=>new In(1,1,{depthBuffer:!1,type:bn}),r=s(),o=s(),a={tFull:{value:n.texture},tDepth:{value:t},tBlur:{value:o.texture},uClip:{value:new Ae(e.near,e.far)},uFocus:{value:new D(60,.1,.4)},uPx:{value:new Ae}},l=(y,w)=>new _i({vertexShader:m1,fragmentShader:y,uniforms:w,depthTest:!1,depthWrite:!1}),c=l(`varying vec2 vUv; uniform sampler2D tFull; ${W0} void main(){ float k=soft(vUv); gl_FragColor=vec4(texture2D(tFull,vUv).rgb*k,k); }`,a),h=(y,w)=>l(`varying vec2 vUv; uniform sampler2D tFrom; uniform vec2 uPx;
void main(){ vec2 s=uPx*vec2(${w}); vec4 c=texture2D(tFrom,vUv)*.2042;
c+=(texture2D(tFrom,vUv+s*1.38)+texture2D(tFrom,vUv-s*1.38))*.3040; c+=(texture2D(tFrom,vUv+s*3.23)+texture2D(tFrom,vUv-s*3.23))*.0709; c+=(texture2D(tFrom,vUv+s*5.1)+texture2D(tFrom,vUv-s*5.1))*.0230; gl_FragColor=c; }`,{tFrom:{value:y.texture},uPx:a.uPx}),u=h(r,"1.,0."),d=h(o,"0.,1."),f=l(`varying vec2 vUv; uniform sampler2D tFull,tBlur; ${W0}
void main(){ vec4 c=texture2D(tFull,vUv), q=texture2D(tBlur,vUv); float k=soft(vUv); c.rgb=mix(c.rgb,q.rgb/max(q.a,1e-3),smoothstep(.0,.55,k)*step(1e-3,q.a)); gl_FragColor=vec4(c.rgb,1.);
#include <colorspace_fragment>
}`,a),m=new ot(new Pi(2,2),f),x=new cr,p=new gr,g=new Ae,v=new Ae;m.frustumCulled=!1,i.info.autoReset=!1,x.add(m);let E=(y,w)=>{m.material=y,i.setRenderTarget(w),i.render(x,p)};return{focus:a.uFocus.value,on:!0,warm(y){let w=i.getRenderTarget();i.setRenderTarget(n),i.compileAsync(y,e).catch(()=>{}),i.setRenderTarget(w)},render(y){if(i.info.reset(),i.getDrawingBufferSize(v),!v.equals(g)){g.copy(v),n.setSize(v.x,v.y);let w=Math.max(1,v.x>>1),b=Math.max(1,v.y>>1);r.setSize(w,b),o.setSize(w,b);let _=b/450*1.15;a.uPx.value.set(_/w,_/b)}if(a.uClip.value.set(e.near,e.far),i.setRenderTarget(n),i.render(y,e),this.on){let w=i.shadowMap.needsUpdate;i.shadowMap.needsUpdate=!1,E(c,r),E(u,o),E(d,r),a.tBlur.value=r.texture,i.shadowMap.needsUpdate=w}E(f,null)}}}function q0({still:i,station:e,changed:t}){let n=document.querySelector(".booth"),s=x=>n.querySelector(x),r=s(".hall"),o=!1,a=0,l=null,c=null,h=0,u=[location.origin,"https://naimkatiman.github.io"],d=x=>u.includes(new URL(x,location.href).origin);function f(x){if(o)return;o=!0,a=scrollY,history.scrollRestoration="manual",l=x.closest(".stop"),clearTimeout(h);let p=l.querySelector("h2").textContent,[g,v]=e();n.setAttribute("aria-label",p),s("[data-name]").textContent=p,s(".pin").textContent=l.querySelector(".pin").textContent,s("[data-tab]").href=x.href,n.style.setProperty("--x",g+"px"),n.style.setProperty("--y",v+"px"),n.classList.add("wait"),c?.remove(),c=Object.assign(document.createElement("iframe"),{title:p,src:x.href}),c.addEventListener("load",()=>n.classList.remove("wait")),r.append(c),n.showModal(),n.getBoundingClientRect(),n.classList.add("on"),history.pushState({booth:1},"",location.href),t(!0)}function m(x=!0){if(!o)return;o=!1,n.classList.remove("on"),t(!1);let p=()=>{o||(scrollTo(0,a),l.querySelector(".try")?.focus({preventScroll:!0}))},g=()=>{c?.remove(),c=null,n.close(),p(),x&&history.state?.booth&&(addEventListener("popstate",()=>setTimeout(p,30),{once:!0}),history.back())};clearTimeout(h),i.matches?g():h=setTimeout(g,320)}return document.querySelectorAll(".try").forEach(x=>x.addEventListener("click",p=>{!d(x.href)||p.ctrlKey||p.metaKey||p.shiftKey||p.button||(p.preventDefault(),f(x))})),addEventListener("popstate",()=>{m(!1),setTimeout(()=>{!o&&l&&scrollTo(0,a)},30)}),n.addEventListener("cancel",x=>{x.preventDefault(),m()}),n.addEventListener("click",x=>{x.target===n&&m()}),s("[data-leave]").addEventListener("click",()=>m()),s("[data-how]").addEventListener("click",()=>{let x=l;m(),x.classList.contains("got")||x.querySelector("[data-get]").click()}),{get open(){return o}}}var js=[{id:"look",name:"Currency conversion",text:"Buy in another currency and the exchange rate hides a cut."},{id:"test",name:"Commission",text:"Charged when you buy, then again when you sell."},{id:"cost",name:"Withdrawal fee",text:"Some brokers charge you to take out your own money."},{id:"replay",name:"Swap",text:"Hold a trade overnight and many brokers charge you, every night."},{id:"audit",name:"Subscription",text:"A paid channel costs the same in a losing month."}],g1=innerWidth/innerHeight<.8,vf=g1?[[1.2,4.1],[.35,4.1],[1.2,4.1],[-1.2,4.1],[1.2,4.1]]:[[-3.2,2],[-3.1,2],[-3.1,2],[-3.1,2],[-3.1,2]],yf=i=>[_t[i].x+vf[i][0],_t[i].z+vf[i][1]],Oo=(i,e)=>{let t=new Ge(e),n=i.index?i.toNonIndexed():i,s=new Float32Array(n.attributes.position.count*3);for(let r=0;r<s.length;r+=3)t.toArray(s,r);return n.setAttribute("color",new wt(s,3)),n.deleteAttribute("uv"),n},Js=(i,e,t,n,s,r=1,o=1,a=1,l=12)=>Oo(new xi(i,l,Math.ceil(l*.7)).scale(r,o,a).translate(e,t,n),s),hl=(i,e,t,n,s,r=14)=>Oo(new Kt(i,e,t,r).translate(0,n,0),s);function x1(){let i=[hl(.19,.2,.1,.05,"#13242e"),hl(.19,.19,.1,.15,"#fff6dc"),hl(.185,.19,.1,.25,"#13242e"),hl(.17,.185,.1,.35,"#fff6dc"),Js(.2,0,.53,0,"#f0bd8f"),Js(.207,0,.555,0,"#13242e",1,.36,1),Js(.206,0,.62,-.012,"#d6127e",1.02,.72,1.02),Js(.05,0,.79,-.01,"#fff6dc")];for(let e of[-1,1])i.push(Js(.062,e*.078,.555,.172,"#ffffff"),Js(.03,e*.07,.553,.222,"#13242e"),Js(.06,e*.21,.33,.1,"#f0bd8f"));return i.push(Oo(new Kt(.1,.1,.035,14).rotateX(Math.PI/2).translate(.2,.36,.17),"#f0b429")),Jt(i)}function _1(){let i=[[.27,0],[.33,.18],[.345,.3],[.33,.42],[.28,.6],[.24,.6],[.24,.1],[0,.1]].map(([e,t])=>new Ae(e,t));return Jt([Oo(new Na(i,14),"#9a5a30"),Oo(new Gs(.336,.022,6,18).rotateX(Math.PI/2).translate(0,.17,0),"#c98a1b"),Oo(new Gs(.336,.022,6,18).rotateX(Math.PI/2).translate(0,.43,0),"#c98a1b")])}var v1=()=>Jt([hl(.29,.29,.05,.025,"#b06a38"),Js(.05,0,.07,0,"#c98a1b")]);function Y0({scene:i,scenery:e,sound:t,still:n,caught:s}){let r=Ts(new cn({vertexColors:!0,side:nn})),o=[_1(),x1(),v1()],a=new D,l=new D,c=new st,h=new Bt,u=new Pn,d=new D,f=new D(0,1,0),m=new Ge,x=N=>{let ie=new ot(N,r);return ie.castShadow=ie.receiveShadow=!0,ie},p=0,g=0,v=js.map((N,ie)=>{let ne=new At,[se,Q]=yf(ie),_e=x(o[1]),ye=x(o[2]);return ne.add(x(o[0]),_e,ye),ne.position.set(se,ti(se,Q),Q),ne.scale.setScalar(1.05),ne.rotation.y=-.25*Math.sign(vf[ie][0]),i.add(ne),{g:ne,who:_e,top:ye,out:0,v:0,open:!1,since:99,next:1.5+ie*.9}});function E(N,ie){let ne=N.out;N.who.position.y=-.42+ne*.78,N.who.visible=ne>.04,!N.open&&(N.top.position.y=.6+Math.max(0,ne-.18)*.62,N.top.rotation.x=-.22*Math.min(1,ne*2),N.who.rotation.y=Math.sin(ie*1.9)*.5*Math.min(1,ne*2))}function y(N,ie){let ne=v[N];return ne.open?!1:(ne.open=!0,ne.since=0,n.matches||ie?(ne.out=1,ne.top.position.set(.5,.03,.18),ne.top.rotation.set(.12,0,0),E(ne,0),ne.since=99,p=.2):(t.thud(),ne.v=5,L(a.copy(ne.g.position).setY(ne.g.position.y+.9),9,()=>"#f0b429",2.6,.075,0)),!0)}let w=60,b=[],_=new wa(1,5),S=new cn({side:nn}),P=new rn(_,S,w);S.onBeforeCompile=N=>{N.vertexShader=N.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
transformedNormal=normalMatrix*vec3(0.,1.,0.);`),N.fragmentShader=N.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal), nonPerturbedNormal=normal;")};let I=14,U=[],O=new rn(new xs(1,1),new cn({color:"#fff8ea",emissive:"#5a6a70"}),I);for(let N of[P,O])N.frustumCulled=!1,N.count=0,i.add(N);for(let N=0;N<w;N++)P.setColorAt(N,m.set("#fff"));function L(N,ie,ne,se,Q,_e=1,ye=0){if(!n.matches)for(let Ee=0;Ee<ie;Ee++){b.length>=w&&b.shift();let De=Math.random()*6.28,qe=se*(.35+Math.random()*.65);b.push({x:N.x+Math.cos(De)*ye,y:N.y+(Math.random()-.2)*ye,z:N.z+Math.sin(De)*ye,vx:Math.cos(De)*qe*.5,vy:qe,vz:Math.sin(De)*qe*.5,a:Math.random()*6,s:Q*(.75+Math.random()*.5),age:0,drift:_e,floor:ti(N.x,N.z),c:new Ge(ne())})}}function q(N,ie,ne){for(let se=0;se<4;se++)U.length>=I&&U.shift(),U.push({x:N,y:ie,z:ne,wait:se*.22,age:0,a:Math.random()*6})}let V=new Ct().setAttribute("position",new wt(new Float32Array([0,0,.06,.15,.05,.05,0,0,-.06,.15,.05,.05,.14,.05,-.05,0,0,-.06,.15,.05,.05,.36,.01,-.07,.14,.05,-.05]),3)),Y=new xi(1,8,6).scale(.035,.032,.13),H=Array.from({length:5},()=>{let N=new At,ie=new Nt({color:"#fffdf5",side:nn}),ne=new ot(V,ie),se=new ot(V,ie);return se.scale.x=-1,N.add(ne,se,new ot(Y,ie)),N.visible=!1,i.add(N),{g:N,l:ne,r:se,age:9}});function oe(N,ie){for(let ne of H)ie>0&&ne.age>4&&(ie--,ne.age=-ie*.12,ne.p=N.clone(),ne.a=Math.random()*6.28,ne.g.position.copy(N),ne.k=.8+Math.random()*.5)}let B=[];for(let[N,ie]of Object.entries(e.spots))ie.forEach((ne,se)=>{let Q=N.startsWith("tree"),_e=N.startsWith("house");B.push({k:N,i:se,p:ne,tree:Q,house:_e,y:ne[1]+(Q?.75:_e?.6:.15)*ne[3],r:(Q?.45:_e?.75:.32)*ne[3]})});let J=[],me={};e.group.children.forEach(N=>N.userData.k&&(me[N.userData.k]||=[]).push(N));let Ie=0;function Ve(N,ie,ne){n.matches||(Ir.uPoke.value[Ie++%4].set(N,ie,Ir.uTime.value,ne),p=Math.max(p,1.6))}return{dens:v,open:y,get moving(){return p>0},at(N,ie=1){return v.findIndex(ne=>N.distanceToPoint(a.copy(ne.g.position).setY(ne.g.position.y+.45))<.52*ie)},tap(N,ie,ne=1){let se=ie?ie.distanceTo(N.origin)+.9:1e9,Q=null,_e=se,ye=this.at(N,ne);if(ye>=0)return this.find(ye)?"fee":"barrel";for(let re of B){a.set(re.p[0],re.y,re.p[2]);let Te=l.copy(a).sub(N.origin).dot(N.direction);Te<_e&&N.distanceSqToPoint(a)<re.r*re.r&&(_e=Te,Q=re)}if(!Q)return ie?(Ve(ie.x,ie.z,.55),t.tick(.2),"grass"):null;let[Ee,,De,qe]=Q.p;return a.set(Ee,Q.y,De),Q.tree?(Ve(Ee,De,1),t.tick(.6),L(a,14,()=>e.leafColor(Q.k,Ee,De),1.7,.1,1,.5*qe),Math.random()<.55&&oe(a,1+Math.floor(Math.random()*3)),"tree"):(n.matches||(J.some(re=>re.o===Q)||J.push({o:Q,t:0}),t.thud(),Q.house&&q(Ee+.2*qe,Q.p[1]+1.25*qe,De)),Q.house?"house":"rock")},find(N,ie){return y(N,ie)?(s(N,ie),!0):(n.matches||(v[N].v=3),!1)},tick(N,ie,ne){g+=N,p>0&&(p-=N),v.forEach((se,Q)=>{se.since+=N;let _e=se.open?1:0;if(!se.open){let ye=g-se.next;ye>0&&(_e=ye<1.7?.42:0),ye>2.4&&(se.next=g+(ne===Q?1.6:4)+Math.random()*2)}if(se.v+=((_e-se.out)*90-se.v*9)*N,se.out+=se.v*N,se.open&&se.since<1.3){let ye=Math.min(1,se.since/.7);se.top.position.set(.5*ye,.6+2.6*ye*(1-ye)*1.6-.57*ye,.18*ye),se.top.rotation.set(ye*6.4+.12*ye,0,0),se.who.rotation.y=Math.max(0,1-se.since)*9}else se.open&&(se.who.rotation.y=Math.sin(ie*2.2+Q)*.25);Math.abs(se.v)>.05&&(p=Math.max(p,.1)),E(se,ie)});for(let se=J.length;se--;){let Q=J[se],[_e,ye,Ee,De,qe]=Q.o.p;Q.t+=N;let re=Math.min(1,Q.t/.55),Te=Q.o.house?.4:.55,we=Math.sin(re*Math.PI)*Te*(1-re*.4),Ce=1+.16*Math.sin(re*9.4)*(1-re);c.compose(a.set(_e,ye-.01+we,Ee),h.setFromAxisAngle(f,qe+(Q.o.house?0:re*1.2)),d.set(De/Math.sqrt(Ce),De*Ce,De/Math.sqrt(Ce))),re>=1&&(c.compose(a.set(_e,ye-.01,Ee),h.setFromAxisAngle(f,qe),d.set(De,De,De)),J.splice(se,1));for(let Se of me[Q.o.k]||[])Se.setMatrixAt(Q.o.i,c),Se.instanceMatrix.needsUpdate=!0;p=Math.max(p,.1)}for(let se=b.length;se--;){let Q=b[se];if(Q.age+=N,Q.age>2.6){b.splice(se,1);continue}Q.vy-=(Q.drift?2.4:9)*N,Q.drift&&Q.vy<-.55&&(Q.vy=-.55);let _e=Math.exp(-(Q.drift?1.2:.4)*N);Q.vx*=_e,Q.vz*=_e,Q.x+=(Q.vx+Q.drift*Math.sin(Q.age*5+Q.a)*.35)*N,Q.z+=Q.vz*N,Q.y+=Q.vy*N,Q.y<Q.floor+.02&&(Q.y=Q.floor+.02,Q.vx=Q.vz=0,Q.vy=0)}P.count=b.length,b.forEach((se,Q)=>{let _e=se.y<=se.floor+.021,ye=se.s*Math.min(1,(2.6-se.age)*2.5);P.setMatrixAt(Q,c.compose(a.set(se.x,se.y,se.z),h.setFromEuler(_e?u.set(-1.57,0,se.a):u.set(se.age*5+se.a,se.age*3,se.a)),d.setScalar(Math.max(.001,ye)))),P.setColorAt(Q,se.c)}),b.length&&(P.instanceMatrix.needsUpdate=!0,P.instanceColor.needsUpdate=!0);for(let se=U.length;se--;){let Q=U[se];if(Q.wait>0){Q.wait-=N;continue}Q.age+=N,Q.age>1.9&&U.splice(se,1)}O.count=U.length,U.forEach((se,Q)=>{let _e=se.age/1.9;O.setMatrixAt(Q,c.compose(a.set(se.x+_e*.5+Math.sin(se.a+_e*5)*.06,se.y+_e*1.25,se.z),h.identity(),d.setScalar(se.wait>0?.001:.26*Math.sin(Math.PI*Math.min(1,_e*1.02))**.7+.001)))}),U.length&&(O.instanceMatrix.needsUpdate=!0);for(let se of H){if(se.age+=N,se.g.visible=se.age>0&&se.age<4,!se.g.visible)continue;let Q=se.age,_e=Q*1.5*se.k;se.a+=N*.5,l.copy(se.g.position),se.g.position.set(se.p.x+Math.cos(se.a)*_e,se.p.y+.5+Q*1.5*se.k,se.p.z+Math.sin(se.a)*_e-Q*2.4),se.g.rotation.y=Math.atan2(se.g.position.x-l.x,se.g.position.z-l.z),se.g.scale.setScalar(Math.min(1,(4-Q)*1.5,Q*5)),se.l.rotation.z=Math.sin(Q*17)*.75,se.r.rotation.z=-se.l.rotation.z}}}}var As=(i,e)=>i.querySelector(e)?.textContent.trim()||"",y1={look:i=>[As(i,"[data-avg]"),"market average"],test:i=>{let e=As(i,".count").match(/(\d+ of \d+)/);return e&&[e[1],"races won by the strategy"]},cost:i=>[As(i,"[data-keep]"),"left of $100"],replay:i=>As(i,"[data-verdict]")==="Running"?null:[As(i,"[data-usd]"),As(i,"[data-when]").toLowerCase()],audit:i=>/checked|honestly/.test(As(i,"[data-word]"))?[As(i,"[data-count]"),As(i,"[data-word]").replace(/\.$/,"")]:null},$0="lab-ticket",Z0="lab-fees",M1=(i,e)=>i?i<e?`Hidden fees found: ${i} of ${e}`:"All five hidden fees found":"Five fees hide on the island. Look in the barrels.";function Mf(i){let e=s=>+s.replace(/[^\d-]/g,""),t=i.cost?100-e(i.cost[0]):0,n=i.replay?100-e(i.replay[0]):0;return{costs:t,late:n,left:100-t-n}}var Oh=i=>(i<0?"-$":"$")+Math.abs(i);function K0({ids:i,panels:e,dock:t,plays:n,go:s,opened:r,shoot:o,sound:a,still:l}){let c=V=>document.querySelector(V),h=document.documentElement,u=c(".ticket"),d=u.querySelector("b"),f=c(".slip"),m=[...f.querySelectorAll("li")],x=f.querySelector("[data-take]"),p=f.querySelector("[data-save]"),g=matchMedia("(pointer: coarse) and (max-width: 899px)"),v={},E={},y=new Set,w=f.querySelector(".fees");try{for(let V of JSON.parse(sessionStorage.getItem(Z0)||"[]"))i.includes(V)&&y.add(V)}catch{}let b=!1,_=0,S=()=>i.every(V=>v[V]);try{let V=JSON.parse(sessionStorage.getItem($0)||"{}");for(let Y of i)Array.isArray(V[Y])&&V[Y].length===2&&V[Y].every(H=>typeof H=="string"&&H.length<40)&&(v[Y]=V[Y])}catch{}function P(){return i.map((Y,H)=>v[Y]&&[e[H].querySelector("h2").textContent,e[H].querySelector("[data-copy]").dataset.copy]).filter(Boolean).map(([Y,H])=>`${Y}
${H}`).join(`

`)+`

${location.origin}${location.pathname}`}function I(){let V=i.filter(B=>v[B]).length;h.classList.toggle("has-ticket",V>0),u.classList.toggle("full",S()),d.textContent=`${V}/${i.length}`,u.setAttribute("aria-label",`Your ticket, ${V} of ${i.length} stations used`),i.forEach((B,J)=>{t[J].classList.toggle("done",!!v[B]),m[J].classList.toggle("done",!!v[B]),m[J].querySelector("b").textContent=v[B]?v[B][0]:e[J].querySelector("h2").textContent,m[J].querySelector("span.what").textContent=v[B]?v[B][1]:""}),w.textContent=M1(y.size,i.length),w.classList.toggle("all",y.size===i.length);let Y=Mf(v),H=f.querySelector(".real");H.querySelector("b").textContent=Oh(Y.left),H.classList.toggle("lost",Y.left<=0),H.querySelector(".how").textContent=v.cost||v.replay?`$100${v.cost?` less ${Oh(Y.costs)} costs`:""}${v.replay?` less ${Oh(Y.late)} late`:""}`:"Nothing taken out yet";let oe=P();g.matches?(delete x.dataset.copy,x.dataset.send=oe,x.textContent="Send to my computer"):(delete x.dataset.send,x.dataset.copy=oe,x.textContent="Copy commands")}function U(V,Y){let H=!v[V];v[V]=Y;try{sessionStorage.setItem($0,JSON.stringify(v))}catch{}I(),H&&(a.tick(.9),!l.matches&&(t[i.indexOf(V)].querySelector(".pin").animate([{transform:"scale(1.7)"},{transform:"scale(.8)",offset:.55},{transform:"none"}],{duration:420,easing:"ease-out"}),u.animate([{transform:"translateY(-16px) rotate(-5deg)"},{transform:"none"}],{duration:520,easing:"cubic-bezier(.3,1.7,.5,1)"})))}function O(){s(-1),b=!0,I(),f.inert=!1,h.classList.add("slipping"),u.setAttribute("aria-expanded","true"),f.querySelector("[data-tear]").focus({preventScroll:!0}),r(!0,S())}function L(V){b&&(b=!1,f.inert=!0,h.classList.remove("slipping"),u.setAttribute("aria-expanded","false"),r(!1),V&&u.focus({preventScroll:!0}))}u.addEventListener("click",()=>b?L(!0):O()),f.querySelector("[data-tear]").addEventListener("click",()=>L(!0)),m.forEach((V,Y)=>V.querySelector("button").addEventListener("click",()=>{s(Y),t[Y].focus({preventScroll:!0})})),g.addEventListener("change",I);async function q(){let oe=document.createElement("canvas"),B=oe.getContext("2d");oe.width=1080,oe.height=1350,await Promise.all(["900 64px Overpass","700 30px Overpass"].map(me=>document.fonts.load(me))).catch(()=>{}),o(B,1080,700),B.fillStyle="#fffdf5",B.beginPath(),B.moveTo(0,700);for(let me=0;me<1080;me+=40)B.lineTo(me+20,682),B.lineTo(me+40,700);B.lineTo(1080,1350),B.lineTo(0,1350),B.fill(),B.textBaseline="alphabetic",B.fillStyle="#13242e",B.font="900 76px Overpass, sans-serif",B.fillText("The real number",64,798);let J=Mf(v);return B.textAlign="right",B.fillStyle=J.left>0?"#0f7a72":"#d6127e",B.fillText(Oh(J.left),1016,798),B.textAlign="left",i.forEach((me,Ie)=>{let Ve=882+Ie*76,N=v[me];B.fillStyle=N?"#0f7a72":"#d9d6ca",B.beginPath(),B.arc(88,Ve-16,25,0,7),B.fill(),B.fillStyle="#fff",B.font="800 28px Overpass, sans-serif",B.textAlign="center",B.fillText(Ie+1,88,Ve-6),B.textAlign="left",B.fillStyle=N?"#13242e":"#8b9296",B.font="900 48px Overpass, sans-serif";let ie=N?N[0]:e[Ie].querySelector("h2").textContent;if(B.fillText(ie,136,Ve),N){let ne=136+B.measureText(ie).width+18;B.fillStyle="#44606b",B.font="700 30px Overpass, sans-serif",B.fillText(N[1],ne,Ve-2)}}),B.fillStyle="#44606b",B.font="700 27px Overpass, sans-serif",y.size&&(B.textAlign="right",B.fillText(`Hidden fees ${y.size}/${i.length}`,1016,1298),B.textAlign="left"),B.fillText("Example numbers.  naimkatiman.github.io/trading",64,1298),new Promise(me=>oe.toBlob(me,"image/png"))}return p.addEventListener("click",async()=>{let V=new File([await q()],"my-ticket.png",{type:"image/png"});if(g.matches&&navigator.canShare?.({files:[V]}))try{await navigator.share({files:[V]});return}catch(oe){if(oe.name==="AbortError")return}let Y=document.createElement("a"),H=URL.createObjectURL(V);Y.href=H,Y.download=V.name,Y.click(),setTimeout(()=>URL.revokeObjectURL(H),4e3)}),I(),{get open(){return b},fees:y,fee(V){y.add(i[V]);try{sessionStorage.setItem(Z0,JSON.stringify([...y]))}catch{}return I(),y.size},get left(){return Mf(v).left},close:L,tick(V){(_+=V)<.35||(_=0,i.forEach((Y,H)=>{let oe=n[Y];if(!oe||!(oe.used??oe.touched))return;let B=y1[Y](e[H]),J=B&&B.join("|");J&&J===E[Y]&&J!==v[Y]?.join("|")&&U(Y,B),E[Y]=J}))}}}var Bh={spread:40,slippage:35,delay:45},Qs=Object.keys(Bh);function J0({m:i,panel:e,coins:t,changed:n}){let s={spread:0,slippage:0,delay:0},r={...s},o={},a={},l=[],c=e.querySelector("[data-keep]"),h=e.querySelector("[data-word]"),u=!1,d=p=>(p<0?"-$":"$")+Math.abs(p),f={},m=p=>Math.round(s[p]*Bh[p]);function x(){let p=Qs.reduce((y,w)=>y+m(w),0),g=100-p,v={},E=0;for(let y of Qs)v[y]=Math.min(Ks-E,Math.round(m(y)/Fh)),E+=v[y];if(g>0&&E===Ks){for(let y of[...Qs].reverse())if(v[y]){v[y]--;break}}t.share(v);for(let y of Qs){let w=Math.round(s[y]*14);w!==f[y]&&(u&&y in f&&Tt.tick(s[y]),f[y]=w)}for(let y of Qs)a[y].textContent="$"+m(y),o[y].value=m(y),o[y].style.setProperty("--v",s[y]);c.textContent=d(g),h.textContent=g>0?"is what you keep.":g<0?"A win that loses.":"Nothing left.",e.classList.toggle("lost",g<=0),n(g)}for(let p of Qs){o[p]=e.querySelector(`[data-cost=${p}]`),a[p]=e.querySelector(`[data-out=${p}]`),o[p].addEventListener("input",()=>{u=!0,s[p]=o[p].value/Bh[p],x()});let g=i.parts["lever_"+p];if(!g)continue;let v=new ot(new Ht(.56,1.9,.7),new Nt({visible:!1}));v.position.y=1,v.userData.key=p,g.add(v),l.push(v)}return{handles:l,hint:"grip_slippage",hintText:"Pull a lever",get touched(){return u},get busy(){return t.moving||Qs.some(p=>Math.abs(r[p]-s[p])>.002)},grab(p){let g=p.userData.key,v=s[g];return u=!0,{move(E,y){s[g]=Math.min(1,Math.max(0,v+y/150)),x()}}},leave(){u||t.share({spread:0,slippage:0,delay:0})},enter(){u||Object.assign(s,{spread:.3,slippage:.2,delay:.25}),x()},tick(p,g,v){let E=0;for(let y of Qs)r[y]=v?s[y]:r[y]+(s[y]-r[y])*(1-Math.exp(-14*p)),Tn.cost.lever(i,y,(r[y]-.5)*1.15),E+=r[y]*Bh[y];Tn.cost.needle(i,E/120)}}}var Xn=[["Ether","coins",2.6,.5,.2],["Bitcoin","coins",2.4,.8,.15],["Gold","goods",1,.45,.255],["Banks","shares",1,1.02,.22],["Chips","shares",1.8,1.12,.19],["Palm oil","goods",1.3,1.08,.24],["Oil","goods",1.7,1.08,.23],["Pound","money",.7,.83,.235],["Property","shares",.9,1.08,.235],["Health","shares",.8,1.3,.17],["Tech","shares",1.5,1.71,.21],["Yen","money",.8,1.29,.17],["Silver","goods",1.6,1.08,.24],["Airlines","shares",1.3,1.32,.17],["Ringgit","money",.6,1.3,.2],["Euro","money",.6,.95,.235]],Dt=Xn.length,An=4,ul=.115,j0=["goods","shares","money","coins"].flatMap(i=>Xn.flatMap((e,t)=>e[1]===i?t:[])),Sf=10,Q0=63978,Rs=(i,e,t)=>Math.min(t,Math.max(e,i)),Lr=i=>Math.round(i*10)/10,bf=(i,e=1)=>{let t=Math.abs(i).toFixed(e);return(+t==0?"":i>0?"+":"\u2212")+t+"%"};function Ef(i){let e=i*2654435769>>>0,t=()=>{e=e+1831565813>>>0;let o=Math.imul(e^e>>>15,1|e);return o^=o+Math.imul(o^o>>>7,61|o),((o^o>>>14)>>>0)/4294967296},n=()=>(t()+t()+t()+t()-2)*1.7,s=n(),r={goods:n(),shares:n(),money:n(),coins:n()};return Xn.map(([,o,a])=>Rs(Lr(a*(s*.5+r[o]*.6+n()*.65)),-An,An))}function eg({m:i,panel:e,spot:t,scene:n}){let s=Xn.map((X,xe)=>i.parts["tower_"+String(xe).padStart(2,"0")]),r=X=>e.querySelector(X),o=r("[data-avg]"),a=r("[data-up]"),l=r("[data-name]"),c=r("[data-move]"),h=r("[data-push]"),u=r("[data-said]"),d=new Float64Array(Dt),f=new Float64Array(Dt),m=new Float64Array(Dt),x=new Float64Array(Dt),p=new Float64Array(Dt),g=new Float64Array(Dt),v=new Float64Array(Dt),E=new Float64Array(Dt),y=new Float64Array(Dt).fill(11),w=new Float64Array(Dt).fill(.3),b=Sf,_=-1,S=-1,P=!1,I=0,U=Q0,O=!1,L=!1,q=0,V=!1,Y=0,H=0,oe=null,B=new Ht(2,1,2).translate(0,.5,0),J=new rn(B,new on({roughness:.55}),Dt);J.castShadow=J.receiveShadow=!0,J.frustumCulled=!1,J.raycast=()=>{};let me=new Ge("#b9b3a2"),Ie=new Ge("#0a8f83"),Ve=new Ge("#d6127e"),N=new Ge,ie=new st,ne=s.map(X=>{let xe=null;return X?.traverse(C=>{C.isMesh&&/^(teal|magenta)$/.test(C.material.name)&&(C.material=xe||=Object.assign(C.material.clone(),{name:"trim"}))}),xe}),se=new Float64Array(Dt);J.updateMatrixWorld=function(X){let xe=!1;for(let C=0;C<Dt;C++){let ee=s[C],K=ee?.scale.y;if(!ee||se[C]===K)continue;se[C]=K,xe=!0;let j=(K-1)/ul-f[C],ge=Math.abs(j),[,,,Fe,lt]=Xn[C];J.setMatrixAt(C,ie.makeScale(lt,.075,lt).setPosition(ee.position.x,ee.position.y+Fe*K,ee.position.z)),N.lerpColors(me,j>0?Ie:Ve,Math.min(1,ge/.1)*.6+Math.min(1,ge/1.8)*.4),J.setColorAt(C,N),ne[C]?.color.copy(N)}xe&&(J.instanceMatrix.needsUpdate=J.instanceColor.needsUpdate=!0),rn.prototype.updateMatrixWorld.call(this,X)},i.root.add(J);let Q=.024,_e=.29,ye=[];for(let[X,xe,C,ee]of[[0,_e,_e*2+Q,Q],[0,-_e,_e*2+Q,Q],[_e,0,Q,_e*2],[-_e,0,Q,_e*2]])ye.push(new Ht(C,Q*1.5,ee).translate(X,0,xe));let Ee=new ot(Jt(ye),new on({color:"#ffc53d",roughness:.4}));Ee.castShadow=!0,Ee.visible=!1,Ee.raycast=()=>{},i.root.add(Ee);let De=new rn(B,new Nt({transparent:!0,opacity:.95,depthWrite:!1,depthFunc:so}),8);De.material.onBeforeCompile=X=>{X.vertexShader=X.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 near4 = projectionMatrix * vec4(mvPosition.xyz * (1.0 - 0.5 / length(mvPosition.xyz)), 1.0);
gl_Position.z = near4.z / near4.w * gl_Position.w;`)},De.frustumCulled=!1,De.visible=!1,De.raycast=()=>{};for(let X=0;X<8;X++)De.setMatrixAt(X,ie.identity()),De.setColorAt(X,N.set("#ffc53d"));i.root.add(De);let qe=(X,{x:xe,z:C},ee,K,j)=>{for(let ge=0;ge<4;ge++){let Fe=ge&1?-K:K;De.setMatrixAt(X+ge,ge<2?ie.makeScale(K+j,.036,j).setPosition(xe,ee,C+Fe):ie.makeScale(j,.036,K-j).setPosition(xe+Fe,ee,C))}};function re(){let X=s[b];if(!(De.visible=!!X&&Ee.visible&&p[b]<0))return;let[,,,xe,C]=Xn[b],ee=X.position.y+xe+.04-Q*.75;qe(0,X.position,ee,_e,Q/2),qe(4,X.position,X.position.y+xe*X.scale.y+.03,C-.02,.02),N.copy(Ve);for(let K=4;K<8;K++)De.setColorAt(K,N);De.instanceMatrix.needsUpdate=De.instanceColor.needsUpdate=!0}let Te=()=>{let X=document.createElement("div"),xe=document.createElement("i"),C=document.createElement("b");return X.className="tag look-tag",X.setAttribute("aria-hidden","true"),X.append(xe,C),document.querySelector(".stage").append(X),{el:X,stem:xe,b:C,wide:60,lift:0,of:-1,on:null}},we=Te(),Ce=Te(),Se=we.b;Ce.el.classList.add("flat","peek");let Be=-1,ke=new D,Xe=new Ae,Oe=new Float64Array(Dt),Ze=new Float64Array(Dt),W=new Float64Array(Dt),bt=(X,xe)=>ke.set(s[X].position.x,s[X].position.y+xe,s[X].position.z).applyMatrix4(i.root.matrixWorld).project(oe),Qe=(X,xe)=>(bt(X,xe),(1-ke.y)/2*Xe.y);function ut(X,xe){let C=Ze[xe];for(let K=0;K<Dt;K++)Math.abs(Oe[K]-Oe[xe])<X.wide+W[K]&&(C=Math.min(C,Ze[K]));let ee=Math.max(14,Math.min(Ze[xe]-C+10,Ze[xe]-44));if(X===Ce&&O&&Math.abs(Oe[b]-Oe[xe])<we.wide+X.wide+4){let K=Ze[b]-we.lift;Math.abs(Ze[xe]-ee-K)<38&&(ee=Ze[xe]-K+38)}X.lift=X.of!==xe||Math.abs(ee-X.lift)<.4?ee:X.lift+(ee-X.lift)*.3,X.of=xe,X.el.style.transform=`translate(${Oe[xe]}px,${Ze[xe]}px)`,X.stem.style.transform=`scaleY(${X.lift})`,X.b.style.transform=`translate(-50%,-100%) translateY(${-X.lift}px)`}J.onBeforeRender=(X,xe,C)=>{if(C.isOrthographicCamera||!s[b])return;oe=C,X.getSize(Xe);let ee=e.classList.contains("on"),K=ee&&Be>=0&&_<0&&!(O&&Be===b);if(Ce.on!==K&&(Ce.on=K,Ce.el.classList.toggle("on",K)),!(!ee||!(O||K))){for(let j=0;j<Dt;j++)Ze[j]=Qe(j,s[j].userData.height*s[j].scale.y),Oe[j]=(ke.x+1)/2*Xe.x,W[j]=Xn[j][4]*Xe.y/(2*Math.tan(C.fov*Math.PI/360)*ke.set(s[j].position.x,1.5,s[j].position.z).applyMatrix4(i.root.matrixWorld).distanceTo(C.position));O&&ut(we,b),K&&ut(Ce,Be)}};let Ne=new Nt({visible:!1}),yt=[];s.forEach((X,xe)=>{if(!X)return;let C=Xn[xe][3]+.08,ee=X.userData.height;for(let[K,j,ge]of[[.56,0,C],[.3,C,ee+.06]]){if(ge<=j)continue;let Fe=new ot(new Ht(K,ge-j,K),Ne);Fe.position.y=(j+ge)/2,Fe.userData.tower=xe,X.add(Fe),yt.push(Fe)}});let k=Ef(Q0);s.forEach((X,xe)=>{X&&(i.anchors[Xn[xe][0].toLowerCase()]=[X.position.x,X.position.y+X.userData.height*(1+k[xe]*ul),X.position.z])});let he=document.querySelector("#world"),T=new Li,M=new Ae;for(let X of["pointerdown","pointermove","pointerup","pointercancel"])he.addEventListener(X,xe=>{_>=0&&xe.pointerId!==S&&xe.stopImmediatePropagation()});let $=X=>{X!==Be&&(Be=X,X>=0&&(Le(Ce.b,Xn[X][0]),Ce.wide=Ce.b.offsetWidth/2))};he.addEventListener("pointermove",X=>{if(X.pointerType!=="mouse"||X.buttons||!oe||!e.classList.contains("on"))return $(-1);let xe=he.getBoundingClientRect();T.setFromCamera(M.set((X.clientX-xe.left)/xe.width*2-1,1-(X.clientY-xe.top)/xe.height*2),oe),$(T.intersectObjects(yt)[0]?.object.userData.tower??-1)}),he.addEventListener("pointerleave",()=>$(-1));let ae=i.parts.telescope,G=X=>ae&&s[X]?Rs(Math.atan2(s[X].position.x-ae.position.x,s[X].position.z-ae.position.z)-Math.atan2(-.743,.669),-1.2,1.2):0;function ve(X){b=X,q=0,E.set(d),V=!0,Ee.visible=O&&!!s[X],s[X]&&(Ee.position.copy(s[X].position).y+=Xn[X][3]+.04),re(),F(),we.wide=Se.offsetWidth/2}function pe(X,xe){let C=Rs(Lr(xe),-An,An),ee=C-E[X];C!==d[X]&&Tt.tick((C+An)/(2*An));for(let K=0;K<Dt;K++)Xn[K][1]===Xn[X][1]&&(d[K]=K===X?C:Rs(Lr(E[K]+ee*.3),-An,An),K!==_&&v[K]<=0&&(y[K]=K===X?14:9,w[K]=.32),v[K]<=0&&(x[K]=d[K]));q>0&&(q=0),Ee.visible||(O=!0,Ee.visible=!!s[X]),L=V=O=!0,F()}function te(){O=!0,Tt.thud(),U++;let X=Ef(U),xe=s[b]?.position,C=0;for(let ee=0;ee<Dt;ee++)d[ee]=X[ee],v[ee]=.001+(xe?Math.hypot(s[ee].position.x-xe.x,s[ee].position.z-xe.z)/3.4:0),Math.abs(X[ee])>Math.abs(X[C])&&(C=ee);E.set(d),q=1.15,le=C,L=V=!0}let le=Sf,be=X=>Rs(p[X],-An,An),Le=(X,xe)=>{X.textContent!==xe&&(X.textContent=xe)};function F(){let X=0,xe=0;for(let lt=0;lt<Dt;lt++)X+=be(lt),Lr(p[lt])>0&&xe++;let C=X/Dt,ee=bf(be(b)),K=Xn[b][0];Le(o,bf(C,2)),Le(a,`${xe} of ${Dt} up`),Le(l,K),Le(c,ee),Le(Se,`${K} ${ee}`),e.classList.toggle("lost",Lr(C*10)<0);let j=Lr(p[b]);l.parentNode.className=j<0?"down":j>0?"":"flat",we.el.classList.toggle("lost",j<0),we.el.classList.toggle("flat",j===0),we.el.classList.toggle("on",O);let ge=Math.round(d[b]*10);+h.value!==ge&&(h.value=ge);let Fe=50+d[b]/An*50;h.style.setProperty("--a",Math.min(50,Fe)+"%"),h.style.setProperty("--b",Math.max(50,Fe)+"%"),h.className=ge<0?"down":"",h.setAttribute("aria-label",K),h.setAttribute("aria-valuetext",bf(d[b]))}h.addEventListener("input",()=>pe(b,h.value/10));let fe=X=>{O=!0;let xe=(j0.indexOf(b)+X+Dt)%Dt;ve(j0[xe]),m[b]+=14,L=!0};r("[data-prev]").addEventListener("click",()=>fe(-1)),r("[data-next]").addEventListener("click",()=>fe(1)),r(".which").addEventListener("keydown",X=>{let xe=X.key==="ArrowRight"?1:X.key==="ArrowLeft"?-1:0;xe&&(X.preventDefault(),X.stopPropagation(),fe(xe))}),r("[data-shake]").addEventListener("click",te);function Re(){for(let X=0;X<Dt;X++)v[X]=0,p[X]=x[X]=d[X],g[X]=f[X]=m[X]=0;q>0&&(q=0,ve(le)),Y=G(b),H=0,L=!1}function Pe(){for(let X=0;X<Dt;X++)Tn.look.tower(i,X,1+(p[X]+f[X])*ul);re(),Tn.look.telescope(i,Y)}return{handles:yt,hint:"tech",hintText:"Push or pull Tech",get used(){return O},get touched(){return O||P&&!e.classList.contains("on")},get busy(){return L},grab(X,xe){let C=X.userData.tower,ee=xe.pointerId;O=!0,ve(C),_=C,S=ee,I=0,m[C]-=14,L=!0;let K=14,j=null;return oe&&(K=Math.max(7.5,Math.abs(Qe(C,0)-Qe(C,1))*s[C].userData.height*ul)),{move(ge,Fe,lt){if(lt.pointerId!==ee||!e.classList.contains("on"))return;if(j===null){if(Math.hypot(ge,Fe)<=6)return;j=Rs(Fe,-6,6),E[C]=Rs(Lr(p[C]),-An,An),v[C]=0,y[C]=34,w[C]=.75}let it=E[C]-(Fe-j)/K;Math.abs(it)<.16&&(it=0),pe(C,it);let ct=it-Rs(it,-An,An);I=Rs(ct*.12,-.45,.45)},end(){_===C&&(_=-1),I=0,L=!0,j!==null&&(y[C]=13,w[C]=.34),E.set(d)}}},enter(){if(P=!0,O)return;let X=Ef(U);for(let xe=0;xe<Dt;xe++)p[xe]=((s[xe]?.scale.y??1)-1)/ul,g[xe]=0,d[xe]=x[xe]=X[xe],y[xe]=5,w[xe]=.5;Y=ae?.rotation.y??0,L=!0,ve(Sf)},tick(X,xe,C){if(C){(L||Y!==G(b))&&(Re(),Pe(),F()),Ue();return}if(q>0&&(q-=X)<=0&&ve(le),!L&&_<0&&Y===G(b)){Ue();return}let ee=Math.max(1,Math.ceil(X*120)),K=X/ee;L=!1;for(let ge=0;ge<Dt;ge++){if(v[ge]>0&&(L=!0,(v[ge]-=X)<=0&&(Tt.tick((d[ge]+An)/(2*An)),x[ge]=d[ge],y[ge]=8.5,w[ge]=.22,g[ge]+=30)),f[ge]!==0||m[ge]!==0){for(let ct=0;ct<ee;ct++)m[ge]+=(-f[ge]*256-9.6*m[ge])*K,f[ge]+=m[ge]*K;Math.abs(f[ge])<.005&&Math.abs(m[ge])<.05?f[ge]=m[ge]=0:L=!0}let Fe=x[ge]+(ge===_?I:0),lt=y[ge],it=2*w[ge]*lt;if(!(p[ge]===Fe&&g[ge]===0)){for(let ct=0;ct<ee;ct++)g[ge]+=((Fe-p[ge])*lt*lt-it*g[ge])*K,p[ge]+=g[ge]*K;p[ge]>4.34?(p[ge]=4.34,g[ge]*=-.3):p[ge]<-5.6&&(p[ge]=-5.6,g[ge]*=-.3),Math.abs(Fe-p[ge])<.005&&Math.abs(g[ge])<.05?(p[ge]=Fe,g[ge]=0):L=!0}}let j=G(b);if(Y!==j||H!==0){for(let ge=0;ge<ee;ge++)H+=((j-Y)*42-5.4*H)*K,Y+=H*K;Math.abs(j-Y)<5e-4&&Math.abs(H)<.002?(Y=j,H=0):L=!0}Pe(),F(),Ue()}};function Ue(){V&&!L&&_<0&&q<=0&&(V=!1,Le(u,`${Xn[b][0]} ${c.textContent}. Market average ${o.textContent}, ${a.textContent}.`))}}var ki=250,zo=20,kh=.001,wf=.014,Dr=100;function S1(i){return()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function b1(i){let e=S1(i),t=new Float64Array(zo+ki);t[0]=100;for(let n=1;n<t.length;n++)t[n]=t[n-1]*Math.exp(wf*Math.sqrt(-2*Math.log(1-e()))*Math.cos(2*Math.PI*e())-wf*wf/2);return t}function E1(i){let e=new Float64Array(ki),t=new Float64Array(ki),n=new Uint8Array(ki),s=Dr,r=0,o=0,a=0;for(let c=0;c<zo-1;c++)a+=i[c];let l=Dr*(1-kh)/i[zo-1];for(let c=0;c<ki;c++){let h=c+zo-1,u=i[h],d=c===ki-1;a+=u;let f=!d&&u>a/zo;a-=i[h-zo+1],f&&!r?(r=s*(1-kh)/u,s=0,o++):!f&&r&&(s=r*u*(1-kh),r=0,o++),e[c]=s+r*u,t[c]=l*u*(d?1-kh:1),n[c]=r?1:0}return{strategy:e,hold:t,inside:n,trades:o}}var Hh=.4,Rf=3,ig=.13,Nr=Hh+10*ig,w1=i=>Math.min(Rf,Math.max(Hh,Nr+(i-Dr)/5*ig)),tg={strategy:"Strategy",hold:"Holding"},hi=["strategy","hold"],ng="#ffc53d",dl="#c8923f",zh="#22333c",T1="#aab6bd";function Ho(i,e,t=1){let n=new Ge(e).multiplyScalar(t),s=i.attributes.position.count,r=new Float32Array(s*3);for(let o=0;o<s;o++)n.toArray(r,o*3);return i.setAttribute("color",new wt(r,3)),i.deleteAttribute("uv"),i.index?i.toNonIndexed():i}var fl=(i,e,t,n,s,r,o)=>Ho(new Ht(i,e,t).translate(n,s,r),o),Tf=(i,e,t,n,s,r,o)=>Ho(new Kt(e,i,t,12).translate(n,s,r),o);function Af(i,e,t=()=>!1){let n=[],s=new D;for(let r of i){let o=r.geometry,a=o.attributes.position,l=o.attributes.normal,c=[],h=[],u=[],d=[],f=o.index?o.index.count:a.count;for(let x=0;x<f;x+=3){let p=[0,1,2].map(g=>o.index?o.index.getX(x+g):x+g);s.set(0,0,0);for(let g of p)s.x+=a.getX(g)/3,s.y+=a.getY(g)/3,s.z+=a.getZ(g)/3;if(!e.containsPoint(s)||t(s,r)){c.push(...p);continue}for(let g of p)h.push(a.getX(g),a.getY(g),a.getZ(g)),u.push(l.getX(g),l.getY(g),l.getZ(g)),d.push(r.material.color.r,r.material.color.g,r.material.color.b)}if(!h.length)continue;c.length?o.setIndex(c):r.removeFromParent();let m=new Ct;for(let[x,p]of[["position",h],["normal",u],["color",d]])m.setAttribute(x,new xt(p,3));n.push(m)}return n.length?Jt(n):null}var Bo=(i=0)=>({x:i,v:0});function ko(i,e,t,n,s){let r=Math.ceil(s/.012),o=s/r,a=2*n*Math.sqrt(t);for(let l=0;l<r;l++)i.v+=((e-i.x)*t-i.v*a)*o,i.x+=i.v*o}var pl=(i,e)=>Math.abs(i.x-e)<.0015&&Math.abs(i.v)<.01;function sg({m:i,panel:e}){let t=k=>e.querySelector(k),n=t("[data-verdict]"),s=t("[data-big]"),r=t("[data-word]"),o=t("[data-go]"),a=t("[data-tally]"),l=t("[data-eg]"),c=t(".play"),h={},u={};for(let k of hi)h[k]=t(`[data-cab=${k}]`),u[k]=h[k].querySelector("[data-val]");let d="call",f=null,m=null,x=0,p=7,g=0,v=null,E=!1,y=!1,w=9,b=!0,_=!1,S={strategy:Bo(Nr),hold:Bo(Nr)},P={strategy:Dr,hold:Dr},I={strategy:0,hold:0},U=new on({vertexColors:!0,roughness:.5,metalness:.08,side:nn}),O=(k,he)=>{let T=new ot(k,U);return T.castShadow=T.receiveShadow=!0,he.add(T),T},L=(k,he,T,M,$,ae,G,ve)=>{let pe=new ot(new Ht(he,T,M),new Nt({visible:!1}));return pe.position.set($,ae,G),pe.userData.key=ve,k.add(pe),pe},q={},V={},Y=[];for(let k of hi){let he=i.parts["lift_"+k];if(!he)continue;let T=he.userData.home.x,M=k==="strategy",$=Af(he.children.filter(le=>["ink","paper","wood","brass"].includes(le.material.name)),new mn(new D(T-.31,.0655,-.15),new D(T+.12,.47,.3)),(le,be)=>!M&&be.material.name==="wood"&&le.y<.17);if($){let le=M?.066:.166,be=new At;be.position.set(-.17,le,.1),O($.translate(-(T-.17),-le,-.1),be),he.add(be),q[k]={body:be,foot:le,yaw:Bo(),hop:9}}let ae=new At,G=new Pi(.5,.31,6,1);G.translate(.25,0,0);let ve=G.attributes.position;for(let le=0;le<ve.count;le++)ve.setY(le,ve.getY(le)*(1-ve.getX(le)/.5*.86)+.45);for(let le=0;le<ve.count;le++)G.attributes.normal.setXYZ(le,-.37,.74,.56);let pe=[Ho(G,ng,1.15),Tf(.017,.014,.62,0,.31,0,zh),Ho(new xi(.032,10,8).translate(0,.63,0),dl)],te=O(Jt(pe),ae);te.geometry.attributes.position.setUsage(dd),ae.position.set(M?-.3:.02,.46,.4),ae.scale.setScalar(0),ae.visible=!1,he.add(ae),V[k]={pole:ae,mesh:te,n:pe[0].attributes.position.count,rest:te.geometry.attributes.position.array.slice(),size:Bo(),limp:Bo()},i.anchors["cab_"+k]=[T,Nr+.3,.4],Y.push(L(he,1.02,.95,1,0,.32,.05,k))}let H=null,oe={x:0,v:0};{let k=Af(i.root.children.filter(he=>he.isMesh&&he.material.name==="brass"),new mn(new D(-.9,3.17,.42),new D(-.7,3.42,.62)));k&&(H=new At,H.position.set(-.8,3.52,.63),k.translate(.8,-3.4,-.52).scale(1.75,1.75,1.75),O(Jt([k,Ho(new xi(.042,10,8).translate(0,-.385,0),zh)]),H),i.root.add(H))}let B=-1.96,J=1,me=.9,Ie=.4,Ve=-.38,N=1.16;O(Jt([fl(.26,.07,.46,B,Ie+.035,J,zh),fl(.05,.15,.36,B-.09,Ie+.14,J,dl),fl(.05,.15,.36,B+.09,Ie+.14,J,dl),fl(.25,.045,.03,-.8,Nr+.05,.468,dl),fl(.05,.05,.24,-.8,3.53,.55,zh)]),i.root);let ie=new At;ie.position.set(B,Ie+.12,J),Af(i.root.children.filter(k=>k.isMesh&&k.material.name==="wood"),new mn(new D(-2.04,.405,.5),new D(-1.92,.76,1.24)));let ne=null,se=1;O(Jt([Tf(.036,.028,.86,0,.42,0,T1),Tf(.05,.05,.05,0,.72,0,dl),Ho(new xi(.115,18,12).translate(0,me,0),ng)]),ie).onBeforeRender=(k,he,T)=>{ne=T,se=k.domElement.clientHeight},i.root.add(ie),Y.push(L(ie,.6,1.2,.66,-.08,.56,0,"lever"));let Q=Bo(),_e={on:!1,to:0},ye=new Float32Array(25),Ee=new D;function De(){if(!ne)return!1;for(let k=0;k<25;k++){let he=Ve+N*k/24;Ee.set(B,ie.position.y+me*Math.cos(he),J+me*Math.sin(he)).applyMatrix4(i.root.matrixWorld).project(ne),ye[k]=(1-Ee.y)/2*se}return ye[24]-ye[0]>24}function qe(k,he){if(!De())return k+he/60;let T=Math.min(23.999,Math.max(0,k*24)),M=Math.floor(T),$=ye[M]+(ye[M+1]-ye[M])*(T-M)+he;for(let ae=0;ae<24;ae++)if($<ye[ae+1])return Math.max(0,ae+($-ye[ae])/(ye[ae+1]-ye[ae]))/24;return 1}i.anchors.call=[-.8,.62,.6],i.anchors.grip=[B,ie.position.y+me*Math.cos(Ve),J+me*Math.sin(Ve)],i.anchors.start=[B,Ie+1.02,J-.33],i.anchors.pull=[innerWidth<900?-.62:-1,innerWidth<900?.52:.68,.66];let re="lab-race-tally",Te=document.createElement("span"),we=document.createElement("span"),Ce="";try{Ce=(sessionStorage.getItem(re)||"").replace(/[^sht]/g,"")}catch{}Te.className="dots",Te.setAttribute("aria-hidden","true"),we.className="count",a.append(Te,we);function Se(){Ce&&(Te.replaceChildren(...[...Ce.slice(-60)].map(k=>{let he=document.createElement("i");return he.className=k,he})),Te.classList.toggle("many",Ce.length>13),we.textContent=`Strategy won ${Ce.split("s").length-1} of ${Ce.length}`)}let Be=l.textContent,ke=k=>"$"+Math.round(k),Xe=(k,he)=>{k.textContent!==he&&(k.textContent=he)};function Oe(k,he,T){n.className="big "+T,Xe(s,k),Xe(r,he)}function Ze(){b=!0;for(let k of hi)h[k].setAttribute("aria-pressed",String(f===k)),h[k].setAttribute("aria-disabled",String(d==="race"||d==="reset"));bt(),a.classList.toggle("quiet",d!=="done"),Xe(l,d==="done"?"Example: random prices, 0.1% fees.":Be),n.setAttribute("aria-busy",String(d==="race"||d==="reset")),c.classList.toggle("racing",d==="race"||d==="reset"),o.classList.toggle("wait",!f),Xe(o,d==="race"||d==="reset"?"Skip":d==="done"?"Run it again":"Start")}let W={strategy:-1,hold:-1,day:-1};function bt(){for(let k of hi){let he=Math.round(P[k]);W[k]!==he&&Xe(u[k],ke(W[k]=he))}}function Qe(k){d==="race"||d==="reset"||(d==="done"&&(d="call",v=null,P.strategy=P.hold=Dr),f=k,Tt.tick(k==="hold"?.3:.7),q[k]&&(q[k].hop=0),Oe(tg[k],"is your call.",k),Ze())}function ut(){if(d==="race"||d==="reset")return!1;if(!f){Oe("Call it first.","","ask");for(let he of hi)S[he].v+=1.1,q[he]&&(q[he].hop=0);return!1}let k=globalThis.crypto.getRandomValues(new Uint32Array(1))[0];return e.dataset.seed=k,m=E1(b1(k)),y=!0,v=null,g=0,x=0,w=0,p=Ce?5:7,P.strategy=P.hold=Dr,d="reset",W.day=-1,Tt.thud(),Oe("Day 0","of "+ki,""),Ze(),!0}function Ne(){d="done",w=0;let k=m.strategy[ki-1],he=m.hold[ki-1],T=Math.abs(k-he)<1,M=T?100:1,$=Math.abs(Math.round(k*M)-Math.round(he*M))/M,ae=G=>"$"+(T?G.toFixed(2):G);P.strategy=k,P.hold=he,v=k===he?null:k>he?"strategy":"hold",E=v===f,Ce+=v?v[0]:"t";try{sessionStorage.setItem(re,Ce)}catch{}Se(),Oe(v?tg[v]:"A tie",v?`won by ${$?ae($):"a hair"}.
${E?"You called it.":"You missed it."}`:"",v||""),oe.v=E?11:7.5,Tt.bell();for(let G of hi)q[G]&&(q[G].hop=G===v?0:9);if(Ze(),T)for(let G of hi)Xe(u[G],ae(P[G])),W[G]=-1}for(let k of hi)h[k].addEventListener("click",()=>Qe(k));let yt=0;return o.addEventListener("click",k=>{k.timeStamp-yt<350||(yt=k.timeStamp,d==="race"||d==="reset"?Ne():ut())}),Se(),Ze(),{handles:Y,hintText:"Tap a cab",hint:"call",get touched(){return y},get used(){return y||!!f},get busy(){return _},grab(k){let he=k.userData.key;if(d==="race"||d==="reset")return null;if(he==="lever"){let T=Math.min(1,Math.max(0,Q.x)),M=!1;_e.on=!0,_e.to=T;let $=()=>{M=!0,_e.on=!1,ut()||(Q.v=-6)};return{move(ae,G){M||(b=!0,_e.to=Math.min(1,qe(T,G)),f||(_e.to*=.35),_e.to>(f?.88:.26)&&$())},end(ae,G){(!M&&!G&&ae.type==="pointerup"||!M&&G&&!f&&_e.to>.1)&&$(),_e.on=!1,b=!0}}}return b=!0,I[he]=-.07,{move(T,M){b=!0,I[he]=-.07+Math.tanh(-M/130)*.32},end(T){b=!0,I[he]=0,T.type==="pointerup"&&Qe(he)}}},enter(){if(!y)for(let k of hi){let he=i.parts["lift_"+k];he&&(S[k].x=he.position.y-he.userData.home.y,S[k].v=0)}b=!0},tick(k,he,T){if(w+=k,T&&(d==="reset"||d==="race")&&Ne(),d==="reset"&&w>.35&&Math.abs(S.strategy.x-Nr)<.02&&Math.abs(S.hold.x-Nr)<.02&&(d="race"),d==="race"){x=Math.min(1,x+k/p),g=(ki-1)*(1-Math.pow(1-x,1.7));let ae=Math.min(ki-2,Math.floor(g)),G=g-ae;for(let ve of hi)P[ve]=m[ve][ae]+(m[ve][ae+1]-m[ve][ae])*G;if(x>=1)Ne();else{let ve=Math.floor(g)+1;bt(),W.day!==ve&&Xe(s,"Day "+(W.day=ve))}}let M=d==="race";for(let ae of hi){let G=S[ae],ve=w1(P[ae])+I[ae];T||pl(G,ve)?(G.x=ve,G.v=0):ko(G,ve,M?420:130,M?.85:.5,k),G.x>Rf+.03&&(G.x=Rf+.03,G.v*=-.3),G.x<Hh-.03&&(G.x=Hh-.03,G.v*=-.3)}Tn.test(i,S.strategy.x,S.hold.x);for(let ae of hi){let G=q[ae];if(!G)continue;let ve=M&&ae==="strategy"&&!m.inside[Math.floor(g)]?2.2:0;T?(G.yaw.x=0,G.hop=9):pl(G.yaw,ve)||ko(G.yaw,ve,90,.7,k),G.hop+=k;let pe=d==="done"?2.1:.42,te=G.hop<pe?Math.abs(Math.sin(G.hop/.42*Math.PI)):0;G.body.position.y=G.foot+te*.065,G.body.rotation.set(0,G.yaw.x+(T?0:ae==="strategy"?Math.sin(he*.7)*.25:0),te*.22*(Math.floor(G.hop/.42)%2?-1:1)),G.body.rotation.x=d==="done"&&v&&ae!==v?.2:0}for(let ae of hi){let G=V[ae];if(!G)continue;let ve=f===ae?1:0,pe=d==="done"&&v&&!E?1:0;if(T?(G.size.x=ve,G.limp.x=pe,G.size.v=G.limp.v=0):(pl(G.size,ve)||ko(G.size,ve,210,ve?.42:1,k),pl(G.limp,pe)||ko(G.limp,pe,45,.45,k)),G.pole.visible=G.size.x>.01,!G.pole.visible)continue;G.pole.scale.setScalar(Math.max(.01,G.size.x));let te=d==="done"&&E&&!T?Math.max(0,1-w/2.6):0;G.pole.rotation.set(.5,0,te?Math.sin(w*15)*.55*te:0);let le=G.mesh.geometry.attributes.position,be=G.rest,Le=G.limp.x;for(let F=0;F<G.n;F++){let fe=be[F*3],Re=T?Math.sin(fe*14)*.03:Math.sin(fe*14-he*7)*fe*.13;le.array[F*3]=fe*(1-.74*Le),le.array[F*3+1]=be[F*3+1]-fe*.62*Le,le.array[F*3+2]=Re*(1-Le)+Math.sin(fe*22)*.045*Le}le.needsUpdate=!0}let $=d==="race"||d==="reset"?1:_e.on?_e.to:0;T?(Q.x=$,Q.v=0):pl(Q,$)||ko(Q,$,_e.on?3600:170,_e.on?1:.42,k),ie.rotation.x=Ve+N*Math.min(1.06,Q.x),H&&(T?oe.x=oe.v=0:(Math.abs(oe.x)>.002||Math.abs(oe.v)>.02)&&ko(oe,0,130,.055,k),H.rotation.z=oe.x),y||(this.hint=f?"pull":"call",this.hintText=f?"Pull to start":"Tap a cab"),_=T&&b,b=!1}}}var bi=[-9,4,0,10,19,17,26,34,32,40,48,46,54,59,58,56,64,62,60,77,73,8,16,-58],Qt=2,Fr=100,gl=-50,A1=5,og=[.3,.4,.38,.46,.58,.5,.66,.78,.66,.82,.94,.78,1,.94,.88,.84,.62,.66,.58,.46,.48,.36,.38,.3],Cf=[.38,.5,.5,.54,.7,.64,.76,.86,.82,.92,1.02,.96,1.1,1.08,.98,.96,.76,.76,.7,.6,.56,.48,.48,.4],qn=bi.length,Cs=Math.PI/12,Gh=-.45,Vh=-.1,ml=1.35,Ur=.8,Vo=i=>.46+i*.0055,If=bi.map((i,e)=>Vo(i)/og[e]),R1=If.map((i,e)=>(i*Cf[e]-.46)/.0055),C1=bi.map((i,e)=>Math.min(i,bi[e-1]??i));function I1(i){for(let e=i+1;e<qn;e++){if(C1[e]<=gl)return{exit:e,usd:gl-bi[i],won:!1};if(R1[e]>=Fr)return{exit:e,usd:Fr-bi[i],won:!0}}return null}var Is=bi.map((i,e)=>e<Qt?null:I1(e)),Ps=Qt+18,P1=Math.max(...Is.slice(Qt,Ps+1).map(i=>Math.abs(i.usd))),Wh=i=>Math.min(Ps,Math.max(Qt,i)),rg=i=>.35*(1-Math.exp(-i/1.2)),L1=i=>i<Qt?Qt-rg(Qt-i):i>Ps?Ps+rg(i-Ps):i,N1=i=>i-Math.PI*2*Math.round(i/(Math.PI*2)),Go=(i,e)=>{let t=new Ge(e),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)t.toArray(s,r*3);return i.setAttribute("color",new wt(s,3)),i.index?i.toNonIndexed():i};function ag({m:i,panel:e,coins:t,changed:n}){let s=k=>e.querySelector(k),r=s("[data-usd]"),o=s("[data-when]"),a=s("[data-verdict]"),l=s("[data-act]"),c=s("[data-say]"),h=s(".bars"),u=i.parts.crank,d=bi.map((k,he)=>i.parts["candle_"+String(he).padStart(2,"0")]),f=(k,he,T,M)=>M.set(Gh-he*Math.sin(k*Cs),T,Vh+he*Math.cos(k*Cs)),m=new on({vertexColors:!0,roughness:.55}),x=new D,p=(k,he,T,M)=>{let $=new ot(k,m);return $.position.set(he,T,M),$.castShadow=!0,i.root.add($),$},g=(qn-.5-(Qt-.5))*Cs,v=(k,he)=>p(Go(new Gs(ml,.017,6,96,g).rotateX(Math.PI/2).rotateY(-Math.PI/2-(Qt-.5)*Cs),he),Gh,Ur+Vo(k),Vh),E={true:v(Fr,"#0f8f84"),false:v(gl,"#d6127e")},y=[];for(let k of[Qt-.5,7.5,12.5,17.5,qn-.5])f(k,ml,Ur+Vo(Fr)/2,x),y.push(Go(new Kt(.02,.02,Vo(Fr)+.03,6).translate(x.x,x.y,x.z),"#13242e"));f(Qt,1.93,0,x),y.push(Go(new Kt(.028,.028,2.35,8).translate(x.x,1.27,x.z),"#13242e"));let w=new pr(new Hs([[0,0],[-.5,.05],[-.38,.17],[-.5,.29],[0,.34]].map(([k,he])=>new Ae(k,he))),{depth:.03,bevelEnabled:!1});y.push(Go(w.translate(x.x,2.08,x.z-.015),"#ffd866"));for(let k of y)k.deleteAttribute("uv");p(Jt(y),0,0,0);let b=p(Jt([Go(new xi(.115,16,12).translate(0,.34,0),"#ffc53d"),Go(new Kt(.02,.012,.3,6).translate(0,.13,0),"#13242e")]),0,0,0);b.visible=!1;let _=new on({color:"#a59c86",roughness:.9}),S=d.map(k=>k?.children.map(he=>he.material)??[]),P=new Float32Array(qn),I=new Float32Array(qn),U=new Uint8Array(qn).fill(1);If.forEach((k,he)=>P[he]=k);let O=i.root.position;t.places.bench=(k,he)=>he.set(O.x-.73+k%2*.28,O.y+.39+(k>>1)*.047,O.z+1.87);let L=Qt+6,q=L,V=0,Y="seek",H=1/0,oe=0,B=qn,J=!1,me=!1,Ie=0,Ve=!0,N,ie=null,ne=0,se=0,Q=0,_e=[];for(let k=Qt;k<=Ps;k++){let he=document.createElement("i");he.style.left=(k-Qt)/(Ps-Qt)*100+"%",h.append(_e[k]=he)}l.max=Ps-Qt,s("[data-best]").textContent="$"+Is[Qt].usd;let ye=()=>(L-Qt)*A1;function Ee(k,he){let T=k+he+L;T!==N&&(N=T,r.textContent=(k<0?"-$":"+$")+Math.abs(k),o.textContent=ye()?ye()+" min late":"On time",a.textContent!==he&&(a.textContent=he),e.classList.toggle("lost",k<=0),e.inert||n(k,"+"))}let De=k=>k.won?"Target hit":"Stop hit",qe=k=>(k.usd<0?"loses $":"makes $")+Math.abs(k.usd),re=()=>Ee(Is[L].usd,De(Is[L])),Te=()=>{e.inert||(c.textContent=De(Is[L])+", "+qe(Is[L]))};function we(k){if(_e[k].dataset.usd)return;let he=Is[k];_e[k].dataset.usd=he.usd,_e[k].style.setProperty("--h",Math.abs(he.usd)/P1),_e[k].classList.add(he.won?"up":"down")}function Ce(k){if(J&&k!==L&&Tt.tick(.35),J)for(let M=Math.min(k,L);M<=Math.max(k,L);M++)we(M);let he=Is[L=k];l.value=L-Qt,l.style.setProperty("--v",(L-Qt)/(Ps-Qt)),l.setAttribute("aria-valuetext",`${ye()?ye()+" minutes late":"On time"}: ${qe(he)}`),_e.forEach((M,$)=>M.classList.toggle("on",$===L)),we(L);let T=Math.max(0,Math.round(he.usd/Fh));t.share({bench:Ks-Math.min(Ks,T)}),re()}let Se=k=>{c.textContent="",Y="seek",H=k,me=!1};l.addEventListener("input",()=>{J=!0,Ce(Qt+ +l.value),Se(.55)}),s("[data-run]").addEventListener("click",()=>{J=!0,re(),Se(0)});let Be=null,ke=new Li,Xe=new Ae,Oe=new Mn,Ze=new D,W=k=>{let he=k.target.getBoundingClientRect();return ke.setFromCamera(Xe.set((k.clientX-he.left)/he.width*2-1,1-(k.clientY-he.top)/he.height*2),Be),ke},bt=(k,he,T,M,$,ae)=>{let G=new ot(k,new Nt({visible:!1}));return G.position.set(he,T,M),G.userData.key=ae,G.raycast=function(ve,pe){Be=ve.camera,ot.prototype.raycast.call(this,ve,pe)},$?.add(G),G},Qe=[bt(new Ht(1.15,1.15,.5),0,0,.08,u,"crank"),bt(new Ht(.95,1.95,.9),0,.82,ml,i.parts.arm,"arm"),bt(new Kt(1.86,1.86,1,32),Gh,.95,Vh,i.root,"ring")],ut=[i.parts.ring_gear,...d].filter(Boolean);function Ne(k,he){if(!W(k).ray.intersectPlane(Oe,Ze))return null;if(Ze.sub(O),he==="crank"){let $=Ze.x-u.position.x,ae=Ze.y-u.position.y;return Math.hypot($,ae)<.09?null:-Math.atan2(ae,$)}let T=Ze.x-Gh,M=Ze.z-Vh;return Math.hypot(T,M)<.3?null:Math.atan2(-T,M)}function yt(k){let he=W(k).intersectObjects(d.filter(Boolean),!0)[0];if(he)return d.indexOf(he.object.parent);Oe.set(Oe.normal.set(0,1,0),-(O.y+Ur));let T=Ne(k,"ring");return T===null?L:(Math.round(T/Cs)+qn)%qn}return e.arm=()=>-i.parts.arm.rotation.y/Cs,{handles:Qe,hint:"handle",hintText:"Turn the crank",park:2.15,get touched(){return J},get early(){return ne>.7},get busy(){return Ve},tag:k=>ie?k.copy(ie):null,grab(k,he){let T=k.userData.key,M=T==="crank"?Math.PI/2:Cs,$=T==="crank"?0:yt(he),ae=W(he).intersectObjects(T==="crank"?[u]:T==="arm"?[i.parts.arm]:ut,!0).find(pe=>pe.object.material.visible);T==="crank"?Oe.set(Oe.normal.set(0,0,1),-(ae?ae.point.z:O.z+u.position.z+.1)):Oe.set(Oe.normal.set(0,1,0),-(ae?ae.point.y:O.y+.84));let G=q+=se,ve=Ne(he,T);return se=0,J=!0,Y="drag",me=!1,V=0,Wh(Math.round(G))!==L?Ce(Wh(Math.round(G))):re(),{move(pe,te,le){let be=Ne(le,T);if(be===null)return;ve!==null&&(G+=N1(be-ve)/M),ve=be,q=L1(G);let Le=Wh(Math.round(G));Le!==L&&Ce(Le)},end(pe,te){!te&&pe.type==="pointerup"&&Ce(Wh(T==="crank"?L+1:$)),Se(0)}}},leave(){J||t.share({bench:0})},enter(){J||(q=(-(i.parts.arm?.rotation.y??0)/Cs%qn+qn)%qn,q-L>qn/2&&(q-=qn),V=0,B=Math.max(L,U.lastIndexOf(1))),ne=0,we(Qt),N="",Ce(L)},tick(k,he,T){let M=Is[L],$=q+se;if(ne+=k,se=0,T)Y!=="drag"&&(q=L,H!==1/0&&!me&&(me=!0,Te()),Y="rest",re());else if(Y==="seek"){if(V=Math.max(-24,Math.min(24,V+((L-q)*190-V*21)*k)),q+=V*k,H-=k,!J&&Math.abs(L-q)<.02){let te=(ne+1.4)%3;te<.9&&(se=.17*Math.sin(te*Math.PI*2/.45)*(1-te/.9))}H<=0&&Math.abs(L-q)<.04&&Math.abs(V)<1.5&&(Y="run",oe=0)}else if(Y==="run"){let te=M.exit-L,le=Math.min(.2,2.2/te),be=Math.min(te-1,Math.floor(oe)),Le=Math.min(1,oe-be),F=Math.min(1,Le/.62)-1;q=L+be+1+F*F*(2.4*F+1.4),Le>.4&&B<L+be+1&&Tt.tick(.8),Le>.4&&(B=Math.max(B,L+be+1)),Le>.4&&be<te-1?Ee(bi[L+be+1]-bi[L],"Running"):be===0&&Ee(bi[L+1]-bi[L],"Running"),oe+=k/(be===te-1?.36:le),oe>=te&&(Y="land",oe=0,q=M.exit,me=!0,Ie=1,M.won?Tt.bell():Tt.thud(),re(),Te(),e.inert||r.animate?.([{transform:"scale(1.16)"},{transform:"scale(.97)",offset:.6},{transform:"none"}],{duration:360,easing:"ease-out"}))}else Y==="land"?(oe+=k)>1.3&&(Y="back",oe=0):Y==="back"&&(oe=Math.min(1,oe+k/.85),q=M.exit+(L-M.exit)*oe*oe*(3-2*oe),oe===1&&(Y="rest"));let ae=me?M.exit:Y==="run"?B:L;B>ae?B=T?ae:Math.max(ae,B-k*45):Y!=="run"&&(B=ae);let G=Y==="drag"||Math.abs(q+se-$)>1e-4;for(let te=0;te<qn;te++){let le=d[te],be=te<=B+.001,Le=be?If[te]:.075/og[te];if(le&&(T?(P[te]=Le,I[te]=0):(I[te]+=((Le-P[te])*420-I[te]*25)*Math.min(k,.025),P[te]=Math.max(.05,P[te]+I[te]*Math.min(k,.025))),Math.abs(Le-P[te])>.002&&(G=!0),le.scale.y=P[te],U[te]!==+be)){U[te]=+be;for(let F=0;F<le.children.length;F++)le.children[F].material=be?S[te][F]:_}}Q=q+se,Tn.replay(i,-Q*Cs),Ie=T||Ie<.01?0:Ie*Math.exp(-4.5*k),E[M.won].position.y=Ur+Vo(M.won?Fr:gl)+Math.sin(he*70)*.045*Ie,E[!M.won].position.y=Ur+Vo(M.won?gl:Fr);let ve=Math.min(1,Math.max(0,Math.abs(q-L)-.9)*1.6);b.visible=ve>0&&Y!=="drag"&&Y!=="seek",b.visible&&(f(L,ml,Ur+P[L]*Cf[L]-.02,b.position),b.scale.setScalar(ve)),Ve=G||Ie>0;let pe=Y==="back"||Y==="rest"&&me;f(pe?M.exit:Q,ml,pe?Ur+P[M.exit]*Cf[M.exit]+.22:2.86,x).add(O),ie?pe&&!T?ie.lerp(x,1-Math.exp(-11*k)):ie.copy(x):ie=x.clone()}}}var D1=11,Ls=.98,Xh=.51,U1=1.24,lg=2.5;function F1(){let i=D1,e=()=>{i=i+1831565813|0;let s=Math.imul(i^i>>>15,1|i);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296},t=(s,r)=>s+Math.floor(e()*(r-s+1)),n=["edited","edited","nostop","nostop","late","late","won","won","won","lost","lost","lost"];for(let s=n.length-1;s>0;s--){let r=t(0,s);[n[s],n[r]]=[n[r],n[s]]}return n.map(s=>{let r=t(480,1200),o=t(20,45);return{won:s!=="lost",posted:r,entered:r-(s==="late"?t(9,28):0),edited:s==="edited"?r+t(24,95):null,stop:s==="nostop"?null:o}})}var O1=i=>i.edited!==null?"edited":i.stop===null?"nostop":i.entered<i.posted?"late":null,Pf=i=>({edited:`Edited ${i.edited-i.posted} min after posting.`,nostop:"Posted without a stop loss.",late:`Posted ${i.posted-i.entered} min after entry.`})[i.bad]||(i.won?"Honest win. It stays.":"Honest loss. It stays."),hg={won:0,lost:1,wonOk:2,lostOk:3,edited:4,nostop:5,late:6,honest:7},Wo=320,qh=200,B1={edited:"EDITED",nostop:"NO STOP",late:"LATE",honest:"HONEST"};function cg(i){let e=(o,a,l,c)=>{let h=hg[o];i.save(),i.translate(h%4*Wo,(h>>2)*qh),i.clearRect(0,0,Wo,qh),a&&(i.fillStyle=a,i.beginPath(),i.roundRect(6,6,Wo-12,qh-12,38),i.fill()),i.strokeStyle=i.fillStyle=l,i.lineCap=i.lineJoin="round",c(),i.restore()},t=(o,...a)=>{i.lineWidth=o,i.beginPath(),a.forEach(([l,c],h)=>h?i.lineTo(l,c):i.moveTo(l,c)),i.stroke()},n=()=>t(42,[72,106],[132,164],[250,38]),s=()=>{t(42,[92,40],[228,160]),t(42,[228,40],[92,160])};e("won",null,"#0f7a72",n),e("lost",null,"#d6127e",s),e("wonOk","#0f7a72","#fff",n),e("lostOk","#d6127e","#fff",s);let r=(o,a,l,c)=>e(o,a,l,()=>{c(),i.textAlign="center",i.font="900 66px Overpass, system-ui, sans-serif",i.fillText(B1[o],Wo/2,176,Wo-36)});r("edited","#d6127e","#fff",()=>{t(13,[118,104],[126,76],[178,24],[200,46],[148,98],[118,104]),t(11,[162,42],[183,63])}),r("nostop","#d6127e","#fff",()=>{t(13,[143,20],[177,20],[203,46],[203,80],[177,106],[143,106],[117,80],[117,46],[143,20]),t(13,[131,34],[189,92])}),r("late","#d6127e","#fff",()=>{i.lineWidth=13,i.beginPath(),i.arc(160,63,42,0,7),i.stroke(),t(12,[160,38],[160,64],[180,76])}),r("honest","#13242e","#fff",()=>t(22,[122,66],[150,96],[202,32]))}var Ei=(i,e,t)=>Math.min(t,Math.max(e,i)),k1=i=>i*i*(3-2*i),Or=(i,e,t,n,s)=>{i.v+=((e-i.p)*t*t-2*n*t*i.v)*s,i.p+=i.v*s};function ug({m:i,panel:e}){let t=i.parts,n=i.root,s=F1(),r=C=>e.querySelector(C),o=r("[data-count]"),a=r("[data-word]"),l=r("[data-finding]"),c=r("[data-all]"),h=[...e.querySelectorAll("[data-call]")],u=t.trolley?.userData.home.x??-.83,d=.1,f=3.2,m=[],x=null,p=!1,g=null,v=null,E=null,y="rest",w=0,b=1,_=!1,S=2,P=0,I=12,U=[],O=new At;n.add(O);let L=["cable","claw_hub","jaw_a","jaw_b","jaw_c"].filter(C=>t[C]);for(let C of L)O.add(t[C]);let q=L.filter(C=>C.startsWith("jaw")).map(C=>({part:t[C],axis:new D().fromArray(t[C].userData.axisVec)})),V=new Nt({visible:!1}),Y=(C,ee,K,j,ge,Fe,lt)=>{if(!C)return;let it=new ot(new Ht(ee,K,j),V);it.position.set(0,ge,Fe),Object.assign(it.userData,lt),C.add(it),m.push(it)};Y(t.claw_hub,1.15,1.5,1.15,-.55,0,{claw:"claw"}),Y(t.trolley,1,.7,1,.1,0,{claw:"cart"}),t.trolley?.children.forEach(C=>C.onBeforeRender=(ee,K,j)=>x=j);let H=s.map((C,ee)=>{let K=t["call_"+String(ee).padStart(2,"0")]||new At,j=K.userData.home||new D,ge=1;for(let lt of K.children)lt.material?.name==="ink"?lt.visible=!1:lt.geometry&&(lt.geometry.computeBoundingBox(),ge=(lt.geometry.boundingBox.max.x-lt.geometry.boundingBox.min.x)/.58);i.anchors["call_"+ee]=[j.x,j.y+.13,j.z];let Fe={i:ee,...C,bad:O1(C),part:K,home:j,wide:ge,mode:"tray",done:!1,slot:0,k:1,dur:1,wait:0,arc:0,fp:new D,fq:new Bt,fs:1,hop:{p:0,v:0},squash:{p:0,v:0}};return Y(K,.68,.34,.57,.08,0,{tile:Fe}),Fe}),oe=H.filter(C=>C.won).length,B=document.createElement("canvas");B.width=Wo*4,B.height=qh*2;let J=B.getContext("2d"),me=new Sa(B);me.colorSpace=$t,me.anisotropy=8,cg(J),document.fonts?.load("900 66px Overpass").then(()=>{cg(J),me.needsUpdate=!0}).catch(()=>{});let Ie=new Ct,Ve=H.length*2,N=new wt(new Float32Array(Ve*12),3),ie=new wt(new Float32Array(Ve*12),3),ne=new wt(new Float32Array(Ve*8),2);Ie.setAttribute("position",N),Ie.setAttribute("normal",ie),Ie.setAttribute("uv",ne),Ie.setIndex(Array.from({length:Ve},(C,ee)=>[0,1,2,0,2,3].map(K=>K+ee*4)).flat());let se=new ot(Ie,new cn({map:me,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));se.frustumCulled=!1,se.receiveShadow=!0,n.add(se);let Q=(C,ee)=>{let K=hg[ee],j=K%4/4,ge=1-(K>>2)/2;for(let Fe=0;Fe<4;Fe++)ne.setXY(C*4+Fe,j+(Fe===1||Fe===2?.25:0),ge-(Fe<2?.5:0));ne.needsUpdate=!0},_e=C=>{Q(C.i*2,(C.won?"won":"lost")+(C.done&&!C.bad?"Ok":"")),Q(C.i*2+1,C.bad||"honest")},ye={p:0,v:0,to:0},Ee={p:Ls,v:0,to:Ls,w:11},De={p:.7,v:0,to:.7},qe={p:0,v:0,to:0},re={p:0,v:0},Te={p:0,v:0,to:0},we={p:1,v:0,to:1},Ce=new D,Se=new D,Be=new D,ke=new Bt,Xe=new Bt,Oe=new Pn,Ze=new Li,W=new Ae,bt=new Mn,Qe=[],ut=[[-.1,1.12,.36,-1.95,-.2,.14],[.3,1.16,.32,-2.05,0,-.16],[-.13,1.35,.2,-1.85,-.25,-.1],[.28,1.4,.17,-1.95,.05,.13],[-.06,1.58,.04,-1.85,-.2,.17],[.34,1.62,.01,-1.8,.02,-.13]];function Ne(C,ee,K,j=0,ge=0){C.fp.copy(C.part.position),C.fq.copy(C.part.quaternion),C.fs=C.part.scale.x,C.mode=ee,C.k=0,C.dur=K,C.arc=j,C.wait=ge}function yt(C){let ee=1;if(C.mode==="held"){let K=-.42;x&&(K=Ei(Math.atan2(x.position.x-n.position.x-Ce.x,x.position.z-n.position.z-Ce.z),-1.1,1.1)),ke.setFromEuler(Oe.set(-2.05*Te.p,K*Te.p,0,"YXZ")).premultiply(O.quaternion),ee=we.p,Se.set(0,.15-.09*Te.p,-.03+.17*Te.p).multiplyScalar(ee).applyQuaternion(ke),Se.subVectors(Ce,Se)}else if(C.mode==="bin"){let K=ut[C.slot%ut.length];Se.set(1.74+K[0],K[1]+C.hop.p,d+K[2]),ke.setFromEuler(Oe.set(K[3],K[4],K[5],"YXZ")),ee=.8}else Se.copy(C.home),Se.y+=C.hop.p,ke.identity();if(C.k<1){let K=k1(Ei(C.k,0,1));C.part.position.lerpVectors(C.fp,Se,K),C.part.position.y+=Math.sin(Math.PI*K)*C.arc,C.part.quaternion.slerpQuaternions(C.fq,ke,K),ee=C.fs+(ee-C.fs)*K}else C.part.position.copy(Se),C.part.quaternion.copy(ke);C.part.scale.set(ee*(1-C.squash.p*.35),ee*(1+C.squash.p),ee*(1-C.squash.p*.35))}function k(){let C=f-Ee.p,ee=qe.p,K=Math.hypot(C,ee),j=1+(K-2.35)/.85,ge=(1-j)*.85,Fe=Ei(ee,-.16,.16);O.quaternion.setFromEuler(Oe.set(-Math.atan2(ee-Fe,C),0,re.p,"XYZ")),Se.set(u+ye.p,f,d),O.position.set(0,0,Fe).add(Se).sub(Be.copy(Se).applyQuaternion(O.quaternion)),Ce.set(0,-K,0).applyQuaternion(O.quaternion).add(Se),Ce.z+=Fe,t.trolley&&(t.trolley.position.x=u+ye.p);for(let it of L){let ct=t[it];ct.position.x=ct.userData.home.x+ye.p,it!=="cable"&&(ct.position.y=ct.userData.home.y+ge)}t.cable&&(t.cable.scale.y=j);for(let it of q)it.part.quaternion.setFromAxisAngle(it.axis,.14-.63*De.p);let lt=i.anchors.hook;lt[0]=Ce.x,lt[1]=Ce.y,lt[2]=Ce.z;for(let it of H){yt(it);let ct=it.part;for(let On=0;On<2;On++){let ui=(it.i*2+On)*4,hn=.262*it.wide,Sn=.164,Zn=On?1:-1;Be.set(0,-Zn,0).applyQuaternion(ct.quaternion);for(let an=0;an<4;an++)Se.set(an===1||an===2?hn:-hn,On?-.002:.127,-.04+(an<2?-Sn:Sn)*Zn).multiply(ct.scale).applyQuaternion(ct.quaternion).add(ct.position),N.setXYZ(ui+an,Se.x,Se.y,Se.z),ie.setXYZ(ui+an,Be.x,Be.y,Be.z)}}N.needsUpdate=ie.needsUpdate=!0}let he=()=>H.filter(C=>!C.done);function T(C){let ee=h[C.i],K=C===E&&!C.done,j=C.done||C.seen;ee.className=[!C.won&&"lost",U.includes(C)&&"next",K&&"held",C.done&&(C.bad?"out":"kept")].filter(Boolean).join(" "),ee.firstElementChild.firstElementChild.setAttribute("href","#au-"+(j&&C.bad||(C.won?"won":"lost"))),ee.setAttribute("aria-label",`Call ${C.i+1}, posted as ${C.won?"won":"lost"}. ${j?Pf(C):"Not checked."}`)}function M(){I=he().length;let C=oe-H.filter(j=>j.done&&j.bad&&j.won).length,ee=`${C} of ${H.length}`,K=I;o.textContent!==ee&&(o.textContent=ee,o.classList.remove("knock"),o.offsetWidth,o.classList.add("knock")),a.textContent=K===H.length?"won, as posted.":K?`won, ${H.length-K} checked.`:"won honestly.",e.classList.toggle("lost",C*2<H.length),c.textContent=K?_?"Stop":"Check them all":"Start again"}function $(C){C.seen=!0,l.textContent=Pf(C),T(C)}function ae(C){if(C.done=!0,E===C&&(E=null),_e(C),T(C),!he().length){_=!1,l.setAttribute("aria-live","polite");let ee=H.filter(K=>K.bad).length;l.textContent=`${oe} claimed wins, ${H.filter(K=>!K.bad&&K.won).length} real. ${ee} thrown out.`}M()}function G(C){if(p=!0,S=2,C.done||C===E){C.done&&(l.textContent=Pf(C),C.hop.v=1.3);return}U.includes(C)||(U.push(C),T(C))}function ve(){let C=0;for(let ee of H)ee.mode==="bin"&&Ne(ee,"tray",.7,1.1,C++*.08),ee.done=ee.seen=!1,_e(ee),T(ee);P=0,ye.to=0,qe.to=0,De.to=.7,l.textContent="Lift one. Look underneath.",M()}c.addEventListener("click",()=>{if(p=!0,S=2,!he().length)return ve();if(_)return _=!1,U.splice(0).forEach(T),l.setAttribute("aria-live","polite"),M();_=!0,l.setAttribute("aria-live","off");for(let C of H)!C.done&&C!==E&&!U.includes(C)&&(U.push(C),T(C));M()}),h.forEach((C,ee)=>{C.tabIndex=ee?-1:0,C.addEventListener("click",()=>G(H[ee])),C.addEventListener("pointerenter",()=>{v=H[ee],S=2}),C.addEventListener("pointerleave",()=>{g||(v=null),S=2}),C.addEventListener("focus",()=>{h.forEach(K=>K.tabIndex=K===C?0:-1),v=H[ee],S=2}),C.addEventListener("blur",()=>{g||(v=null),S=2}),C.addEventListener("keydown",K=>{let j={ArrowRight:ee+1,ArrowLeft:ee-1,ArrowDown:ee+6,ArrowUp:ee-6,Home:0,End:11}[K.key];j!==void 0&&(K.preventDefault(),K.stopPropagation(),h[Ei(j,0,11)].focus())})});let pe=C=>{y=C,w=0},te=(C,ee)=>{let K=null,j=1e9;for(let ge of H)if(!ge.done&&ge!==E){let Fe=Math.hypot(ge.home.x-C,ge.home.z-ee);Fe<j&&(j=Fe,K=ge)}return K};function le(C){w+=C;let ee=E;if(y==="rest")U.length?(E=U.shift(),E.seen=!1,T(E),pe("travel")):g&&g.live&&(ye.to=g.x,qe.to=g.z,Ee.to=g.y,Ee.w=g.grip?24:11,De.to=1);else if(y==="travel")ye.to=ee.home.x-u,qe.to=ee.home.z-d,Ee.to=Ls,Ee.w=11,De.to=1,w>.16&&Math.abs(ye.to-ye.p)<.05&&Math.abs(ye.v)<.6&&pe("down");else if(y==="down")Ee.to=Xh-.02,Ee.w=15,Ee.p<Xh+.02&&(De.to=.12,Tt.tick(.6),pe("grip"));else if(y==="grip")w>.13&&(Te.p=Te.v=0,we.p=1,we.v=0,Ne(ee,"held",.12),pe("up"));else if(y==="up")Ee.to=U1,Ee.w=9,qe.to=0,w>.2&&(Te.to=1,we.to=innerWidth<900?2.15:1.8,ye.to=Math.max(ye.to,.1)),!ee.seen&&Te.p>.6&&$(ee),w>.62&&pe("show");else if(y==="show")w>(_?.6:.75)&&(ee.bad||(Te.to=0),we.to=ee.bad?.85:1,pe(ee.bad?"haul":"lower"));else if(y==="haul")w>.05&&(ye.to=lg),Ee.to=1.36,De.to=.12,ye.p>lg-.55&&(ee.slot=P++,Ne(ee,"bin",.3,.22),De.to=1,Ee.v+=.7,pe("toss"));else if(y==="toss"){if(w>.3){for(let K of H)K.mode==="bin"&&(K.hop.v=K===ee?.4:.8);Tt.thud(),ae(ee),pe("home")}}else if(y==="lower")ye.to=ee.home.x-u,qe.to=ee.home.z-d,Te.p<.2&&(Ee.to=Xh,Ee.w=12),Ee.p<Xh+.03&&Math.abs(ye.to-ye.p)<.05&&(Ne(ee,"tray",.1),De.to=.8,pe("loose"));else if(y==="loose")w>.1&&(Ee.to=1.05,Ee.w=14,w>.2&&(De.to=0)),w>.38&&pe("slam");else if(y==="slam"){if(Ee.to=.3,Ee.w=17,Ee.p<.56){Ee.p=.56,Ee.v=1.6,ee.squash.v=-7;for(let K of H)K!==ee&&K.mode==="tray"&&(K.hop.v=1.15/(1+2.2*Math.hypot(K.home.x-ee.home.x,K.home.z-ee.home.z)));Tt.tick(.1),ae(ee),Ee.to=Ls,Ee.w=10,pe("home")}}else if(y==="home"&&w>.12){Ee.to=Ls,Ee.w=9,qe.to=0,De.to=.7;let K=!U.length&&te(u+Math.min(ye.p,1.4),d);K?ye.to=K.home.x-u:U.length||(ye.to=0,De.to=0),pe("rest")}}let be=0,Le=()=>ye.p+(f-Ee.p)*Math.sin(re.p);function F(C){let ee=y==="rest"&&g?.live&&g.grip,K=ee?12:y==="haul"?5.6:4.4,j=ee?90:15,ge=ye.to-ye.p,Fe=Math.sign(ge)*Math.min(K,Math.sqrt(j*1.07*Math.abs(ge)),14*Math.abs(ge)),lt=Ei(Fe-ye.v,-j*C,j*C);if(ye.v+=lt,ye.p+=ye.v*C,ee==="claw"){let it=Math.asin(Ei((g.x-ye.p)/(f-Ee.p),-.52,.52)),ct=1-Math.exp(-90*C),On=re.p;re.p+=(it-re.p)*ct,re.v+=(Ei((re.p-On)/C,-2.2,2.2)-re.v)*.2,qe.p+=(qe.to-qe.p)*ct,qe.v=0}else{let it=y==="down"||y==="grip"||y==="slam"?.9:.28;re.v+=(-24*re.p-2*it*4.9*re.v-lt/C/6.5)*C,re.p=Ei(re.p+re.v*C,-.55,.55),Or(qe,qe.to,9,.55,C)}p||(re.p=re.v=0),Or(Ee,Ee.to,Ee.w,.85,C),Or(De,De.to,22,.6,C),Or(Te,Te.to,13,.62,C),Or(we,we.to,13,.8,C),E||(Te.to=0),be=Math.abs(ge)+Math.abs(ye.v)+Math.abs(re.p)+Math.abs(re.v)+Math.abs(Ee.v)+Math.abs(Ee.to-Ee.p)+Math.abs(qe.v)+Math.abs(De.v);for(let it of H){let ct=it.mode==="tray"&&!it.done&&(it===v||U.includes(it))?.13:0;Or(it.hop,ct,17,.38,C),Or(it.squash,0,24,.3,C),it.mode!=="held"&&it.hop.p<0&&(it.hop.p=0,it.hop.v*=-.35),it.wait>0?it.wait-=C:it.k<1&&(it.k=Math.min(1,it.k+C/it.dur)),be+=Math.abs(it.hop.v)+Math.abs(ct-it.hop.p)+Math.abs(it.squash.v)+(it.k<1?1:0)}}let fe=new D(0,1,0),Re=new D(0,0,1),Pe=new D;function Ue(C){if(!x)return!1;let ee=document.getElementById("world").getBoundingClientRect();return Ze.setFromCamera(W.set((C.clientX-ee.left)/ee.width*2-1,1-(C.clientY-ee.top)/ee.height*2),x),!0}let X=(C,ee)=>(bt.normal.copy(C),bt.constant=-ee-C.dot(n.position),Ze.ray.intersectPlane(bt,Pe)&&Pe.sub(n.position)),xe=()=>{Qe.length=0,Ze.intersectObjects(m,!1,Qe);for(let C of Qe)if(C.object.userData.tile)return C.object.userData.tile;return null};return H.forEach(C=>{_e(C),T(C)}),M(),k(),i.anchors.claw=[u,3.3,d],{handles:m,hint:"claw",hintText:"Drag the claw",get touched(){return p},get busy(){return S>0},grab(C,ee){let K=C.userData.tile,j=Ue(ee),ge=K||(j?xe():null);ge?.done&&(ge=K);let Fe=.5,lt=0,it=0;!K&&j&&(Qe.length=0,Ze.intersectObject(C,!1,Qe),Qe.length&&(Pe.copy(Qe[0].point).sub(n.position),Fe=Pe.y,lt=(C.userData.claw==="claw"?Le():ye.p)+u-Pe.x,it=qe.p+d-Pe.z)),p=!0,S=2;let ct=g={x:ye.p,y:Ls,z:qe.p,live:!1,grip:C.userData.claw};v=K&&!K.done?K:te(u+ye.p,d+qe.p);let On=(hn,Sn)=>{if(g!==ct)return;let Zn=ge&&!Sn?ge:v;g=v=null,S=2,removeEventListener("pointerup",ui),removeEventListener("pointercancel",ui),hn?.type!=="pointercancel"&&Zn&&G(Zn)},ui=hn=>{hn.pointerId===ee.pointerId&&On(hn,ct.live)};return addEventListener("pointerup",ui),addEventListener("pointercancel",ui),{move(hn,Sn,Zn){if(Zn.pointerId!==ee.pointerId||Math.hypot(hn,Sn)<=6&&!ct.live||!Ue(Zn)||!X(fe,Fe))return;if(S=2,!ct.live&&(ct.live=!0,ct.grip&&!_&&E&&y==="travel")){let wi=E;E=null,T(wi),pe("rest")}let an=Pe.z+it-d;ct.z=Ei(an,-.66,.62);let en=ct.grip&&Math.abs(an-ct.z)>.4?xe():null;en&&!en.done&&(ct.z=en.home.z-d),X(Re,ct.z+d-it)&&(ct.x=Ei(Pe.x+lt-u,-.85,1.6),ct.y=ct.grip?Ls+Ei(Pe.y-Fe,-.26,.16):Ls),v=en&&!en.done&&en!==E?en:te(u+ct.x,d+ct.z)},end:On}},enter(){S=2,p||(ye.p=Ei((t.trolley?.position.x??u)-u,-.7,1.4),Ee.p=.85*(2-(t.cable?.scale.y??1)),ye.to=ye.v=Ee.v=0)},tick(C,ee,K){if(K){if(S<=0)return;for(S--;E||U.length;){let Fe=E||U.shift();E=Fe,$(Fe),Fe.bad?(Fe.slot=P++,Fe.mode="bin"):Fe.mode="tray",ae(Fe),ye.p=Fe.home.x-u}for(let Fe of H)Fe.k=1,Fe.wait=0,Fe.squash.p=0,Fe.hop.p=!Fe.done&&Fe===v&&Fe.mode==="tray"?.13:0;return g?.live?(ye.p=g.x,qe.p=g.z):qe.p=0,ye.to=ye.p,Ee.p=Ls,De.p=.7,re.p=0,y="rest",k()}if(S<=0&&!E&&!U.length&&!g)return;let j=_?3+2.4*(1-I/H.length):g&&E?2.6:U.length?1.9:1;b+=(j-b)*(1-Math.exp(-4*C));let ge=C*b;for(be=0;ge>1e-5;){let Fe=Math.min(ge,.008333333333333333);le(Fe),F(Fe),ge-=Fe}k(),E||U.length||g||be>.02?S=2:S--}}}var xl={cost:J0,look:eg,test:sg,replay:ag,audit:ug};var zi=(i,e=document)=>e.querySelector(i),Br=(i,e=document)=>[...e.querySelectorAll(i)],as=zi(".stage"),$n=zi("#world"),Yn=matchMedia("(prefers-reduced-motion: reduce)"),Yh=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),si;setTimeout(()=>document.documentElement.classList.contains("live")||document.documentElement.classList.remove("soon"),15e3);try{si=new _h({canvas:$n,antialias:!1,powerPreference:"high-performance"})}catch{document.documentElement.classList.remove("soon")}si&&z1().catch(i=>{console.error(i),document.documentElement.classList.remove("live","soon")});async function z1(){let i=new cr,e=new fn(28,1,1,400);si.shadowMap.enabled=!0,si.shadowMap.type=Mr,si.shadowMap.autoUpdate=!1,si.toneMapping=vi;let t=X0(si,e),n=new Ge("#1f8fb6");i.background=n,i.fog=new pa(n,95,210);let s=new Oa("#eaf7ff","#c9a274",1.55);i.add(s);let r=new vr("#fff0cf",2.7);r.position.set(-26,34,20),r.castShadow=!0;let o=Math.min(innerWidth,innerHeight)<600;r.shadow.mapSize.setScalar(o?2048:3072),Object.assign(r.shadow.camera,{left:-36,right:36,top:26,bottom:-26,near:5,far:95}),r.shadow.bias=-6e-4,r.shadow.normalBias=.035,r.shadow.radius=4,i.add(r);let a=o0(),l=a0(a),{sea:c,uniforms:h,depth:u,ripple:d}=l0(a);c.position.y=.02,c.renderOrder=2,i.add(l,c);let[f,m,...x]=await Promise.all([w0(),df("tram"),..._t.map(R=>df(R.id))]),g=h0({bridge_arch:(R=>ll(f,R)[0])("bridge_arch")});i.add(g);let v=P0(f);i.add(v.group);let E=[];x.forEach((R,Z)=>{R.root.position.set(_t[Z].x,kt,_t[Z].z),R.root.traverse(Ye=>Ye.userData.stop=Z),i.add(R.root);let Me=new ot(new Kt(3.1,3.1,4.4,12),new Nt({visible:!1}));Me.position.set(_t[Z].x,kt+2.1,_t[Z].z),Me.userData.stop=Z,i.add(Me),E.push(Me)}),i.add(m.root);let y=Y0({scene:i,scenery:v,sound:Tt,still:Yn,caught:(R,Z)=>yn(R,Z)}),w=c0({boats:v.boats,depth:u,ripple:d,still:Yn}),b=new Set;i.traverse(R=>{for(let Z of[R.material].flat())Z?.emissive&&Z.emissive.r+Z.emissive.g>.5&&b.add(Z)});let _=new Kt(.12,1.5,30,24,8,!0).rotateZ(-Math.PI/2).translate(-15.4,0,0),S=new Float32Array(_.attributes.position.count*3).map((R,Z)=>Math.max(0,1+_.attributes.position.getX(Math.floor(Z/3))/30)**1.6);_.setAttribute("color",new wt(S,3));let P=new ot(_,new Nt({color:"#ffdf9a",vertexColors:!0,transparent:!0,opacity:0,blending:za,depthWrite:!1,side:nn,fog:!1})),I=new mn().setFromObject(v.lighthouse);P.position.set(v.lighthouse.position.x,I.max.y-(I.max.y-I.min.y)*.17,v.lighthouse.position.z),P.rotation.z=-.07,i.add(P),C0(l,a,v.spots,[v.lighthouse,v.pier].map(R=>[R.position.x,R.position.z,.8,.5,.55]).concat(js.map((R,Z)=>[...yf(Z),.42,.35,.6])));for(let R of[...x.map(Z=>Z.root),g,m.root,v.group])R.traverse(Z=>{for(let Me of[Z.material].flat())(Me?.isMeshStandardMaterial||Me?.isMeshLambertMaterial)&&Ts(Me)});let U=B0({scene:i,sun:r,hemi:s,water:h,lamps:k0(x,v.lighthouse,v.houses),lampMaterials:[...b],beam:P}),O=V0();i.add(O.mesh);let L=F0({rail:g,stations:x.map(R=>R.root),tram:m.root,coins:O.mesh,extras:[v.pier,v.lighthouse],shadow:r.shadow}),q={...U.uniforms,...L.uniforms};mf(l.material,q),v.group.traverse(R=>R.isInstancedMesh&&!R.material.userData.lamp&&(R.material.userData.lamp=1,mf(R.material,q)));let V=matchMedia("(prefers-color-scheme: dark)"),Y=zi(".sky");U.set(V.matches,!0);let H=R=>{U.set(R,Yn.matches),Y.setAttribute("aria-pressed",String(R)),_e=3};Y.setAttribute("aria-pressed",String(V.matches)),Y.addEventListener("click",()=>H(!U.night));let oe=zi(".ear");oe.addEventListener("click",()=>oe.setAttribute("aria-pressed",String(Tt.toggle()))),V.addEventListener("change",R=>H(R.matches));let B=.035,J=Ft[4],me=!1,Ie=!1,Ve=-1e9,N=-1,ie=B,ne=B,se=0,Q=!0,_e=3,ye=0,Ee=Br(".pinlabel"),De=Br(".stop"),qe=Br(".dock button[aria-controls]:not(.ticket)"),re=null,Te=!1,we=null,Ce=!1,Se={x:0,y:0,z:0,r:60,a:0,p:.8,sx:0,sy:0},Be={...Se},ke={a:0,p:0},Xe=0,Oe=0,Ze=Math.min(Math.max(devicePixelRatio,1.25),1.5),W=0,bt=R=>Math.min(-.1,Math.max(-.3,(Oe-116-R)/(2*Oe)-.445));function Qe(){let R=Xe/Oe<.8,Z=Xe>=900;if(N<0&&me){Un.getPointAt(ie,We),Un.getTangentAt(ie,et),Object.assign(Se,{x:We.x+et.x*(R?.4:1.6),y:kt+1.1,z:We.z+et.z*(R?.4:1.6),r:R?21:14,a:(R?.8:.6)*Math.atan2(-et.x,-et.z),p:1.1,sx:0,sy:.02});return}if(N<0)Object.assign(Se,R?{x:0,y:0,z:.6,r:Math.max(124,58/(Xe/Oe)),a:-1.3,p:.62,sx:.015,sy:-.075+(33+(844-Oe)*.14)/Oe}:{x:0,y:0,z:.4,r:Math.max(72,116/(Xe/Oe)),a:0,p:.9,sx:0,sy:.055},re?.open&&(R?{r:Math.max(96,46/(Xe/Oe)),sy:-.24}:{r:Math.max(92,148/(Xe/Oe)),sx:.15,sy:.02}));else{let Me=_t[N];Object.assign(Se,{x:Me.x,y:kt+1.35,z:Me.z+.9,r:R?23:15.5,a:[.42,-.32,.3,xl.replay?.12:-.36,xl.audit?-.12:-.42][N],p:1.05,sx:Z?-.17:0,sy:Z?.02:bt(De[N].firstElementChild.offsetHeight)},we?.open&&{r:R?12:9,sx:0,sy:0})}}function ut(){Xe=as.clientWidth,Oe=as.clientHeight,si.setPixelRatio(Ze),si.setSize(Xe,Oe,!1),e.aspect=Xe/Oe,Qe()}new ResizeObserver(ut).observe(as);let Ne=new ResizeObserver(()=>Qe());De.forEach(R=>Ne.observe(R.firstElementChild)),ut();let yt=zi(".tag"),k=zi(".hint"),he={},T="",M=(R,Z="")=>{T!==R+Z&&(T=R+Z,yt.firstChild.textContent=(R<0?"-$":Z+"$")+Math.abs(R),yt.lastChild.textContent="after costs",yt.classList.toggle("lost",R<=0))},$=m.parts.cargo;O.places.crate=(R,Z)=>$.localToWorld(Z.set((R>>2)%5===4?0:R&1?.14:-.14,.62+(R>>2)*.047,R&2?.14:-.14));let ae=(R,Z)=>{let Me=x[R].anchors[Z]||[0,2,0];return[_t[R].x+Me[0],kt+Me[1],_t[R].z+Me[2]]};for(let R of["spread","slippage","delay"]){let Z=ae(2,"bin_"+R);O.places[R]=(Me,Ye)=>Ye.set(Z[0]+Math.sin(Me*2.4)*.03,Z[1]-.04+Me*.047,Z[2]+Math.cos(Me*2.4)*.03)}_t.forEach((R,Z)=>{xl[R.id]&&(he[R.id]=xl[R.id]({m:x[Z],panel:De[Z],coins:O,changed:M,spot:Me=>ae(Z,Me),scene:i}))});let G=()=>N>=0?he[_t[N].id]:null;function ve(R){me=R,document.documentElement.classList.toggle("riding",R)}function pe(R,Z=!0){re?.close(),N>=0&&N!==R&&G()?.leave?.(),R<0&&scrollY&&scrollTo(0,0),ve(!1),Le=-1,C=0,Ue=!1,N=R,ke.a=ke.p=0,document.documentElement.classList.toggle("focused",R>=0),De.forEach((Me,Ye)=>{Me.classList.toggle("on",Ye===R),Me.inert=Ye!==R}),qe.forEach((Me,Ye)=>Me.setAttribute("aria-pressed",String(Ye===R))),R>=0&&(ne=Ft[R]+(G()?.park||0)/En),Z&&history.replaceState(null,"",R<0?location.pathname:"#"+_t[R].id),Qe(),G()?.enter?.()}qe.forEach((R,Z)=>R.addEventListener("click",()=>pe(N===Z?-1:Z))),Ee.forEach((R,Z)=>R.addEventListener("click",()=>pe(Z))),Br("[data-back]").forEach(R=>R.addEventListener("click",()=>{let Z=N;pe(-1),qe[Z]?.focus()})),addEventListener("keydown",R=>{we.open||R.key!=="Escape"&&R.target.closest("input,textarea")||(R.key==="Escape"&&re.open?re.close(!0):R.key==="Escape"&&(N>=0||me)?pe(-1):R.key==="ArrowRight"?pe(Math.min(4,N+1)):R.key==="ArrowLeft"&&pe(Math.max(-1,N-1)))}),Br("[data-get]").forEach(R=>R.addEventListener("click",()=>R.setAttribute("aria-expanded",String(R.closest(".stop").classList.toggle("got")))));let te=Br("[data-tune]");te.forEach(R=>R.addEventListener("click",()=>{let Z=document.documentElement.classList.toggle("tuned");te.forEach(Me=>Me.setAttribute("aria-pressed",String(Z)))}));let le=()=>{let R=0;return Ft.forEach((Z,Me)=>{Math.abs(Z-ne)<Math.abs(Ft[R]-ne)&&(R=Me)}),R},be=R=>Math.abs(Ft[R]-ne)*En,Le=-1;function F(){pe(-1);let R=le();be(R)<3&&(ne=Ft[R]),ve(!0),Qe()}let fe=R=>{let Z=R>0?Ft.findIndex(Me=>Me>ne+1e-5):Ft.findLastIndex(Me=>Me<ne-1e-5);return{i:Z,s:Z>=0?Ft[Z]:R>0?J:B}},Re=-1e9,Pe=-1e9,Ue=!1,X=!1,xe=0,C=0,ee=0,K=()=>{Ue=!0,X=!1,Pe=performance.now()};as.addEventListener("wheel",R=>{if(R.ctrlKey||Math.abs(R.deltaX)>Math.abs(R.deltaY))return;let Z=Math.max(-240,Math.min(240,R.deltaY*(R.deltaMode?32:1))),Me=performance.now(),Ye=Me-Pe;if(scrollY>2)return Re=Me,xe=Math.abs(Z),K();if(Ue&&!(me&&Le>=0)&&((Me-Re>140||Math.abs(Z)>30&&Math.abs(Z)>xe*2)&&(X=!0),(X&&Ye>250||Ye>1200&&Math.abs(Z)>=40)&&(Ue=!1)),Re=Me,xe=Math.abs(Z),Ue)return R.preventDefault();if(Z>0&&ne>=J-1e-4||Z<0&&N<0&&!me)return;if(R.preventDefault(),Z<0&&ne<=B+1e-4){me&&pe(-1);return}Ie=!0,Ve=ye,me||(F(),ee=ne),C=Math.sign(Z);let Et=fe(Z),Ut=ne+Z*.026/En;if(Le=-1,Z>0?Ut<Et.s:Ut>Et.s){ne=Ut;return}ne=Et.s,K(),Et.i>=0?Le=Et.i:pe(-1)},{passive:!1});let j=null,ge=R=>{for(;R&&R!==as;R=R.parentElement){let Z=getComputedStyle(R);if(R.tagName==="INPUT"||Z.touchAction==="none"||/auto|scroll/.test(Z.overflowY)&&R.scrollHeight>R.clientHeight+1)return!0}return!1};as.addEventListener("touchstart",R=>{if(R.touches.length>1){j?.on&&Fe(!1),j=null;return}let Z=R.touches[0];j=z?.hand||re.open||ge(R.target)?null:{x:Z.clientX,y:Z.clientY,last:Z.clientY,when:R.timeStamp,t0:R.timeStamp,v:0,on:!1}},{passive:!0}),as.addEventListener("touchmove",R=>{if(!j||z?.hand)return;let Z=R.touches[0],Me=Z.clientY-j.y;if(!j.on){let Et=Z.clientX-j.x;if(Math.hypot(Et,Me)<3)return;let Ut=Me<0,dn=N>=0?Ft[N]:ne;if(Math.abs(Et)>Math.abs(Me)||!R.cancelable||scrollY>2||(Ut?dn>=J-1e-4:N<0&&!me)){j=null;return}z=null;let Jn=N;Ie=!0,Le=-1,me||F();let Wi=fe(-Me);Object.assign(j,{on:!0,up:Ut,from:Jn,start:ne,to:Wi.s,i:Wi.i})}R.preventDefault(),Ve=ye+1e6;let Ye=Math.max(1,R.timeStamp-j.when);j.v=j.v*.4+(Z.clientY-j.last)/Ye*.6,j.last=Z.clientY,j.when=R.timeStamp,j.k=Math.min(1,Math.max(0,(j.up?-Me:Me)/(Oe*.42))),ne=j.start+(j.to-j.start)*j.k},{passive:!1});function Fe(R,Z){let{up:Me,k:Ye,v:Et,i:Ut,from:dn,start:Jn,to:Wi}=j;j=null,Ve=ye,R&&(Ye>.3||Z||(Me?-Et:Et)>.3)?(ne=Wi,Ut>=0?Le=Ut:pe(-1)):(ne=Jn,dn>=0?Le=dn:pe(-1))}as.addEventListener("touchend",R=>{if(!j?.on){j=null;return}R.timeStamp-j.when>90&&(j.v=0),Fe(!0,R.timeStamp-j.t0<320&&(j.up?-1:1)*(j.last-j.y)>24)}),as.addEventListener("touchcancel",()=>{j?.on&&Fe(!1),j=null}),zi(".tomap").addEventListener("click",()=>pe(-1));let lt=new ot(new Ht(3.4,2.6,2.4),new Nt({visible:!1}));lt.position.y=1.1,m.root.add(lt);let it=new Mn(new D(0,1,0),-kt-.4),ct=new D;function On(R){if(zr(R),!Bn.ray.intersectPlane(it,ct))return ne;let Z=rs.length-1,Me=Math.round(ne*Z),Ye=Math.round(9/En*Z),Et=Me,Ut=1e9;for(let dn=Math.max(0,Me-Ye);dn<=Math.min(Z,Me+Ye);dn++){let Jn=(rs[dn].x-ct.x)**2+(rs[dn].z-ct.z)**2;Jn<Ut&&(Ut=Jn,Et=dn)}return Et/Z}function ui(R){let Z=ne,Me=ne-On(R),Ye=N,Et=0;return{move(Ut,dn,Jn){Ie=!0,Ye>=0?(Et=Ut,ne=Math.min(J,Math.max(B,Z+Math.tanh(Ut/140)*1.8/En))):ne=Math.min(J,Math.max(B,On(Jn)+Me))},end(Ut,dn){if(Ye>=0){let Wi=Ye+Math.sign(Et);dn&&Math.abs(Et)>60&&Wi>=0&&Wi<5?pe(Wi):ne=Z;return}let Jn=le();dn?be(Jn)<3.4&&pe(Jn):pe(Math.max(0,Ft.findIndex(Wi=>Wi>ne+.004)))}}}let hn=zi(".line-grip"),Sn=R=>{let Z=hn.getBoundingClientRect(),Me=(R.clientX-Z.left)/Z.width*5-.5,Ye=Math.max(0,Math.min(3,Math.floor(Me)));if(ne=Me<=0?Math.max(B,Ft[0]+(Ft[0]-B)*Me*2):Math.min(J,Ft[Ye]+(Ft[Ye+1]-Ft[Ye])*(Me-Ye)),Ie=!0,Ve=ye+1e6,!me){let Et=ne;F(),ne=Et}Le=-1,C=0};hn.addEventListener("pointerdown",R=>{hn.setPointerCapture(R.pointerId),Sn(R)}),hn.addEventListener("pointermove",R=>{hn.hasPointerCapture(R.pointerId)&&Sn(R)});for(let R of["pointerup","pointercancel"])hn.addEventListener(R,()=>{Ve=ye});let Zn=new Mn(new D(0,1,0),0),an=new D,en=new D;function wi(R,Z){if(zr(R),!Bn.ray.intersectPlane(Zn,an))return null;if(Z)return an;if(u(an.x,an.z)<.12)return null;for(let Me=.6;Me<.99;Me+=.02)if(en.lerpVectors(e.position,an,Me),en.y<9&&ti(en.x,en.z)>en.y)return null;return an}function Xo(R,Z){Yn.matches||(d(R.x,R.z,Z),Z>.5&&(w.wave(R.x,R.z,Z),Tt.plop()))}let qo=1e9,Ns=0;function $h(R){let Z=R.pointerType==="mouse"&&N<0&&!me&&wi(R);Z&&Math.hypot(Z.x-qo,Z.z-Ns)>2.4&&(Xo(Z,.3),qo=Z.x,Ns=Z.z)}let _l=(R,Z)=>{let Me=w.grab(R,wi(Z,!0));return Tt.plop(.6),{move(Ye,Et,Ut){let dn=wi(Ut,!0);dn&&Me.move(dn)},end:Me.end}},Bn=new Li,kr=new Ae,zr=R=>{let Z=$n.getBoundingClientRect();kr.set((R.clientX-Z.left)/Z.width*2-1,1-(R.clientY-Z.top)/Z.height*2),Bn.setFromCamera(kr,e)},Yo=R=>(zr(R),y.at(Bn.ray,R.pointerType==="mouse"?1:1.5)),$o=R=>{let Z=G();return Yo(R)>=0?null:Z&&Bn.intersectObjects(Z.handles)[0]?.object||(!me&&Bn.intersectObject(lt,!1).length?lt:null)||N<0&&!me&&Bn.intersectObjects(w.handles,!1)[0]?.object||null},A=R=>{let Z=$n.getBoundingClientRect();return kr.set((R.clientX-Z.left)/Z.width*2-1,1-(R.clientY-Z.top)/Z.height*2),Bn.setFromCamera(kr,e),Bn.intersectObjects(E)[0]?.object.userData.stop},z=null,de=-1;$n.addEventListener("touchstart",R=>{z?.hand&&R.preventDefault()},{passive:!1});let ce=R=>z&&z.id!==R.pointerId&&$n.hasPointerCapture(z.id);$n.addEventListener("pointerdown",R=>{if(ce(R))return;let Z=$o(R);z={id:R.pointerId,hand:Z&&(Z===lt?ui(R):Z.userData.boat>=0?_l(Z,R):G().grab(Z,R)),x:R.clientX,y:R.clientY,a:ke.a,p:ke.p,moved:!1},$n.setPointerCapture(R.pointerId)}),$n.addEventListener("pointermove",R=>{if(ce(R))return;if(z||$h(R),!z&&$o(R)){$n.style.cursor="grab";return}if(!z){de=A(R)??-1,$n.style.cursor=de>=0&&de!==N||Yo(R)>=0?"pointer":"grab";return}let Z=R.clientX-z.x,Me=R.clientY-z.y;if(Math.hypot(Z,Me)>6&&(z.moved=!0),z.hand){$n.style.cursor="grabbing",z.hand.move(Z,Me,R);return}if(!z.moved)return;$n.style.cursor="grabbing";let Ye=N<0?1.1:1.25;ke.a=Math.max(-Ye,Math.min(Ye,z.a-Z*.0042)),ke.p=Math.max(-.45,Math.min(.35,z.p-Me*.003))});let ue=()=>{let R=Bn.ray.origin,Z=Bn.ray.direction;if(Z.y>-.02)return null;for(let Me=Math.max(0,(R.y-9)/-Z.y),Ye=.12;Me<170;Me+=Ye){if(en.copy(Z).multiplyScalar(Me).add(R),en.y<-.1)return null;if(en.y<ti(en.x,en.z))return en.clone()}return null};function ze(R){zr(R);let Z=y.tap(Bn.ray,ue(),R.pointerType==="mouse"?1:1.5);return Z&&(_e=3),Z}let Ke=R=>{if(!ce(R)){if(z?.hand)z.hand.end?.(R,z.moved);else if(z&&!z.moved&&R.type==="pointerup"){let Z=A(R);if(Yo(R)>=0)ze(R);else if(Z!==void 0&&Z!==N)pe(Z);else{let Me=wi(R);Me?Xo(Me,1):ze(R)}}z=null}};$n.addEventListener("pointerup",Ke),$n.addEventListener("pointercancel",Ke);function He(R,Z,Me){si.setPixelRatio(1),si.setSize(Z,Me,!1),e.clearViewOffset(),e.aspect=Z/Me,e.updateProjectionMatrix(),e.position.set(0,Math.cos(.9)*74,.4+Math.sin(.9)*74),e.lookAt(0,0,.4),t.render(i),R.drawImage($n,0,0,Z,Me),ut(),Gt(0),t.render(i)}re=K0({ids:_t.map(R=>R.id),panels:De,dock:qe,plays:he,go:pe,shoot:He,sound:Tt,still:Yn,opened(R,Z){Qe(),R&&Z?(U.night||(Te=!0,H(!0)),ne=ie>(B+J)/2?B:J,Tt.bell()):!R&&Te&&(Te=!1,H(!1))}}),re.fees.forEach(R=>y.find(_t.findIndex(Z=>Z.id===R),!0));let We=new D,et=new D,rt=new D,nt=new D,Je=0,dt=[.1,.36];function Gt(R){me&&Qe();let Z=Yn.matches?1e3:2.6;for(let Me in Be)Be[Me]=Yh(Be[Me],Me==="a"?Se.a+ke.a:Me==="p"?Math.min(1.32,Se.p+ke.p):Se[Me],Yn.matches?1e3:z&&!z.hand?9:me&&(Me==="x"||Me==="z")?7:Z,R);if(rt.set(Math.sin(Be.a)*Math.sin(Be.p),Math.cos(Be.p),Math.cos(Be.a)*Math.sin(Be.p)).multiplyScalar(Be.r),e.position.set(Be.x,Be.y,Be.z).add(rt),me||Je>.01){let Me=0;if(me)for(let Ye of[1,.75,.5])Me=Math.max(Me,(ti(Be.x+rt.x*Ye,Be.z+rt.z*Ye)+1.6-(Be.y+rt.y*Ye))/Ye);Je=Yn.matches?Me:Yh(Je,Me,Me>Je?6:2,R),e.position.y+=Je}e.lookAt(Be.x,Be.y,Be.z),i.fog.near=Be.r*.85,i.fog.far=Be.r*1.7+36,e.setViewOffset(Xe,Oe,Be.sx*Xe,-Be.sy*Oe,Xe,Oe),t.focus.set(Be.r,dt[0],dt[1]);for(let Me of[0,1])dt[Me]=Yh(dt[Me],(we?.open?[-.5,-.05]:N>=0?[.2,.75]:me||Math.abs(ke.a)>.12?[.3,1]:[.1,.36])[Me],Yn.matches?1e3:2.6,R)}function It(R,Z){Z.project(e),R.style.transform=`translate(${(Z.x+1)/2*Xe}px,${(1-Z.y)/2*Oe}px)`}let Pt=matchMedia("(pointer: coarse)").matches,vn=zi(".dock");function je(){let R=0;for(;R<4&&ie>Ft[R+1];)R++;let Z=ie<Ft[0]?(ie-B)/(Ft[0]-B)-1:R+(R<4?(ie-Ft[R])/(Ft[R+1]-Ft[R]):0);vn.style.setProperty("--at",Math.max(-.4,Z).toFixed(3))}let un=zi(".fee"),Mt=-1,Hi=0;function yn(R,Z){if(Z)return;let Me=re.fee(R),Ye=document.createElement("div"),Et=(Ut,dn)=>{let Jn=document.createElement(Ut);Jn.textContent=dn,Ye.append(Jn)};Et("b",js[R].name),Et("p",js[R].text),Et("small",Me<js.length?`Hidden fee ${Me} of ${js.length}`:"That was the last one"),un.replaceChildren(Ye),Mt=R,Hi=performance.now()+6500,_e=3,Me===js.length?Tt.bell():Tt.coin(R*2)}function Hr(){if(Mt<0)return;let R=un.firstElementChild;if(performance.now()>Hi||N>=0&&N!==Mt||re.open){Mt=-1,R?.classList.add("gone");return}nt.copy(y.dens[Mt].g.position).y+=1.25,nt.project(e);let Z=(nt.x+1)/2*Xe,Me=(1-nt.y)/2*Oe,Ye=Math.max(12-Z,Math.min(Xe-232-Z,-110));un.style.transform=`translate(${Z}px,${Math.max(150,Me)}px)`,R.style.setProperty("--dx",`${Math.min(-14,Math.max(-206,Ye))}px`)}Br("[data-peek]").forEach((R,Z)=>R.addEventListener("click",()=>y.find(Z)));function Gi(){Hr(),je(),m.root.updateMatrixWorld(),(N<0||N!==2&&N!==3)&&M(re.left),G()?.tag?.(nt)||(O.places.crate(16,nt).y+=.42),It(yt,nt);let R=G(),Z=N>=0&&De[N];Z&&R&&(R.used??R.touched)&&(Xe>=900||!z)&&Z.classList.contains("fresh")&&(Z.classList.remove("fresh"),Z.classList.add("fed"));let Me=N<0?!Ie&&!me:R&&!R.touched&&(R.early||Math.abs(ne-ie)*En<.6);if(k.classList.toggle("on",!!Me),Me&&N<0){k.dataset.text=Pt?"Swipe up to ride":"Scroll to ride",nt.copy(m.root.position).project(e);let Ye=(1-nt.y)/2*Oe;k.style.transform=`translate(${Math.min(Xe-84,Math.max(84,(nt.x+1)/2*Xe))}px,${Math.min(Oe-118,Ye+(Ye+66>Oe-112?-58:66))}px)`}else Me&&(k.dataset.text!==R.hintText&&(k.dataset.text=R.hintText),It(k,nt.fromArray(ae(N,R.hint)).setY(nt.y+.35)));Ee.forEach((Ye,Et)=>{let Ut=x[Et].anchors.label;nt.set(_t[Et].x+Ut[0],kt+Ut[1]+.5,_t[Et].z+Ut[2]).project(e),Ye.style.transform=`translate(${(nt.x+1)/2*Xe}px,${(1-nt.y)/2*Oe}px)`})}function Vi(R){ye+=R;let Z=!Yn.matches;Z&&(h.uTime.value=Ir.uTime.value=ye),Ir.uCloud.value=U.k,h.uNow.value=ye,w.tick(R,ye),w.moving&&(_e=2);let Me=(ne-ie)*En;if(Math.abs(Me)>.004){let Ye=z?.hand&&N<0,Et=Math.sign(Me)*Math.min(Ye?60:15,Math.abs(Me)*(Ye?14:me?3:1.7));se=Yn.matches?0:Yh(se,Et,Ye?30:me?8:4,R),ie=Yn.matches?ne:ie+se*R/En,_e=2}else se&&N>=0&&Tt.bell(),se=0;if(Tt.frame(R,ye,se,1-U.k,N>=0),me&&Le>=0){if(Math.abs(ne-ie)*En<1.6){let Ye=Ue;pe(Le),Ye&&K()}}else if(me&&C&&ye-Ve>.22){Math.abs(ne-ee)*En<1&&(C*=-1);let Ye=fe(C);ne=Ye.s,C=0,K(),Ye.i>=0?Le=Ye.i:pe(-1)}else if(me&&ye-Ve>.22){let Ye=le();be(Ye)<3&&(ne=Ft[Ye],Math.abs(ne-ie)*En<1.6&&pe(Ye))}Un.getPointAt(ie,We),Un.getTangentAt(ie,et),L.tick(R)&&(_e=2),m.root.position.set(We.x,kt+.17+L.drop,We.z),m.root.rotation.y=Math.atan2(-et.z,et.x);for(let Ye in m.parts)Ye.startsWith("wheel")&&(m.parts[Ye].rotation.z-=se*R/.15);Z&&(x.forEach((Ye,Et)=>{let Ut=he[Ye.id];Ut&&(Ut.touched||Et===N)?Ut.tick(R,ye):N0[Ye.id]?.(Ye,ye)}),++W%(N<0?4:2)===0&&(_e=Math.max(_e,1))),Z||G()?.tick(R,ye,!0),U.tick(R,Z?ye:.8)&&(_e=2);{let Ye=N>=0?_t[N]:null;Ye?U.local.position.set(Ye.x+1.2,kt+3.4,Ye.z+3.2):U.local.position.set(We.x,kt+2.2,We.z)}Z&&y.tick(R,ye,N),y.moving&&(_e=2),Gt(R),Gi(),re.tick(R),O.tick(R,!Z),(O.moving||G()?.busy)&&(_e=2),_e>0&&(si.shadowMap.needsUpdate=!0,_e--),t.render(i)}let St=0,Vt=[],Kn=0;function Lt(R){if(!Q)return;let Z=Math.min(.05,(R-St)/1e3||.016);St=R,Vt.push(Z*1e3),Vt.length>240&&Vt.shift(),++Kn%50===0&&Ze>1&&Vt.slice(-45).sort((Ye,Et)=>Ye-Et)[22]>19.5&&(Ze=Math.max(1,Ze-.25),ut()),Vi(Z),requestAnimationFrame(Lt)}let qt=()=>{let R=!document.hidden&&ri&&!Ce;Tt.sleep(!R),R&&!Q?(Q=!0,St=0,requestAnimationFrame(Lt)):R||(Q=!1)},ri=!0;new IntersectionObserver(([R])=>{ri=R.isIntersecting,qt()}).observe(as),document.addEventListener("visibilitychange",qt);let Zo=0;we=q0({still:Yn,station:()=>{let R=nt.set(_t[N].x,kt+1.6,_t[N].z).project(e);return[(R.x+1)/2*Xe,(1-R.y)/2*Oe]},changed(R){Qe(),document.documentElement.classList.toggle("boothed",R),clearTimeout(Zo),R?Zo=setTimeout(()=>{Ce=!0,qt()},Yn.matches?60:900):(Ce=!1,qt())}});let Zh=_t.findIndex(R=>"#"+R.id===location.hash);if(document.documentElement.classList.add("live"),Zh>=0){let R=()=>scrollTo(0,0);R(),requestAnimationFrame(R),document.readyState!=="complete"&&addEventListener("load",()=>requestAnimationFrame(R),{once:!0})}if(pe(Zh,!1),Object.assign(Be,Se),Zh>=0)ie=ne;else if(!Yn.matches){let R=zi(".first img"),Z=R.complete&&R.naturalWidth>0;Z||(Be.r*=1.35,Be.p=.5),L.start(Z);for(let Me of["pointerdown","wheel","keydown"])addEventListener(Me,()=>L.finish(),{capture:!0,passive:!0})}L.on||document.documentElement.classList.add("risen"),requestAnimationFrame(Lt),requestAnimationFrame(()=>requestAnimationFrame(()=>document.documentElement.classList.add("ready")));let dg=window.requestIdleCallback||(R=>setTimeout(R,200));window.__cold||setTimeout(()=>dg(()=>{let R=U.local,Z=R.visible;R.visible=!Z,t.warm(i),R.visible=Z}),4e3),window.__lab={lens:t,life:y,touch:(R,Z)=>ze({clientX:R,clientY:Z,pointerType:"mouse"}),den:R=>{let Z=nt.copy(y.dens[R].g.position).setY(y.dens[R].g.position.y+.45).project(e);return[(Z.x+1)/2*Xe,(1-Z.y)/2*Oe]},bare:R=>{m.root.visible=O.mesh.visible=!R,_e=3},sharpen:R=>{Ze=R,Kn=NaN,ut()},view:()=>({...Se}),sea:{depth:u,rings:()=>h.uRing.value.filter(R=>R.w>0&&ye-R.z<4).length,boat:R=>{let Z=w.at(R),Me=Z.clone().setY(.8).project(e);return{x:Z.x,z:Z.z,px:(Me.x+1)/2*Xe,py:(1-Me.y)/2*Oe}},px:(R,Z)=>{let Me=nt.set(R,0,Z).project(e);return[(Me.x+1)/2*Xe,(1-Me.y)/2*Oe]}},track:()=>g.children.map(R=>R.visible?[R.isInstancedMesh?R.count:R.geometry.drawRange.count,+((R.isInstancedMesh?R:R.geometry).boundingSphere?.radius??0).toFixed(1)]:[0,0]),sound:Tt,put:R=>{ne=ie=R},ride:R=>{F(),Ie=!0,Ve=1e9,ne=ie=R,__lab.settle()},tram:()=>{let R=nt.copy(m.root.position).setY(kt+1).project(e);return[(R.x+1)/2*Xe,(1-R.y)/2*Oe,ie*En]},rail:R=>{let Z=Un.getPointAt(R,nt).setY(kt+.4).project(e);return[(Z.x+1)/2*Xe,(1-Z.y)/2*Oe]},stops:Ft,start:B,sky:R=>{U.set(R,!0),_e=3},screen:(R,Z)=>{let Me=nt.fromArray(ae(R,Z)).project(e);return[(Me.x+1)/2*Xe,(1-Me.y)/2*Oe]},go:pe,step:Vi,info:()=>({sharp:Ze,calls:si.info.render.calls,tris:si.info.render.triangles,median:[...Vt].sort((R,Z)=>R-Z)[Vt.length>>1]}),rise:()=>{L.start(),document.documentElement.classList.remove("risen")},settle:()=>{L.finish(),ie=ne,Qe(),Object.assign(Be,Se,{a:Se.a+ke.a,p:Se.p+ke.p})}}}
