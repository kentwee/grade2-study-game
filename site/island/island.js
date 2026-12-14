var vp=0,vu=1,Mp=2;var pa=1,al=2,Jr=3,Ci=0,An=1,sn=2,ir=0,Kr=1,Mu=2,Su=3,bu=4,Sp=5;var sr=100,bp=101,Ep=102,Tp=103,wp=104,Ap=200,Rp=201,Cp=202,Ip=203,Eu=204,Tu=205,Pp=206,Lp=207,Np=208,Dp=209,Up=210,Op=211,Fp=212,Bp=213,zp=214,Ic=0,Pc=1,Lc=2,Ir=3,Nc=4,Dc=5,Uc=6,Oc=7,ma=0,kp=1,Hp=2,Ii=0,wu=1,Au=2,Ru=3,ga=4,Cu=5,Iu=6,Pu=7,au="attached",Gp="detached",Lu=300,rr=301,Zr=302,cl=303,ll=304,Ss=1e3,Yn=1001,Pr=1002,Kt=1003,hl=1004;var or=1005;var en=1006,jr=1007;var Zn=1008;var Nn=1009,Nu=1010,Du=1011,Qr=1012,ul=1013,gi=1014,Hn=1015,_i=1016,dl=1017,fl=1018,ar=1020,Uu=35902,Ou=35899,Fu=1021,Bu=1022,jn=1023,Ji=1026,as=1027,pl=1028,ml=1029,Cs=1030,gl=1031;var _l=1033,_a=33776,xa=33777,ya=33778,va=33779,xl=35840,yl=35841,vl=35842,Ml=35843,Sl=36196,bl=37492,El=37496,Tl=37488,wl=37489,Ma=37490,Al=37491,Rl=37808,Cl=37809,Il=37810,Pl=37811,Ll=37812,Nl=37813,Dl=37814,Ul=37815,Ol=37816,Fl=37817,Bl=37818,zl=37819,kl=37820,Hl=37821,Gl=36492,Vl=36494,Wl=36495,Xl=36283,ql=36284,Sa=36285,$l=36286,Yl=2200,Vp=2201,Wp=2202,$s=2300,Ys=2301,Rc=2302,cu=2303,Ws=2400,Xs=2401,Do=2402,Jl=2500,Xp=2501,zu=0,ba=1,eo=2,qp=3200;var to=0,$p=1,cs="",Nt="srgb",Tn="srgb-linear",Uo="linear",Ct="srgb";var Cc=7680;var Yp=519,Jp=512,Kp=513,Zp=514,ku=515,jp=516,Qp=517,Hu=518,Gu=519,Vu=35044;var Wu="300 es",Jn=2e3,Lr=2001;function K0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Z0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function em(){let i=Nr("canvas");return i.style.display="block",i}var Rf={},Dr=null;function Oo(...i){let e="THREE."+i.shift();Dr?Dr("log",e,...i):console.log(e,...i)}function tm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=tm(i);let e="THREE."+i.shift();if(Dr)Dr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=tm(i);let e="THREE."+i.shift();if(Dr)Dr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function qs(...i){let e=i.join(" ");e in Rf||(Rf[e]=!0,Fe(...i))}function nm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var im={[Ic]:Ic,[Lc]:Uc,[Nc]:Nc,[Ir]:Dc,[Pc]:Pc,[Uc]:Lc,[Oc]:Oc,[Dc]:Ir},di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cf=1234567,Io=Math.PI/180,Js=180/Math.PI;function xi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Xu(i,e){return(i%e+e)%e}function j0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Q0(i,e,t){return i!==e?(t-i)/(e-i):0}function Po(i,e,t){return(1-t)*i+t*e}function eg(i,e,t,n){return Po(i,e,1-Math.exp(-t*n))}function tg(i,e=1){return e-Math.abs(Xu(i,e*2)-e)}function ng(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ig(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function sg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rg(i,e){return i+Math.random()*(e-i)}function og(i){return i*(.5-Math.random())}function ag(i){i!==void 0&&(Cf=i);let e=Cf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cg(i){return i*Io}function lg(i){return i*Js}function hg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ug(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function dg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $u(i,e){if(e.constructor===Float32Array)return i;let t=Kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Yu(i,e){if(e.constructor===Float32Array)return i;let t=Kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Is={DEG2RAD:Io,RAD2DEG:Js,generateUUID:xi,clamp:pt,euclideanModulo:Xu,mapLinear:j0,inverseLerp:Q0,lerp:Po,damp:eg,pingpong:tg,smoothstep:ng,smootherstep:ig,randInt:sg,randFloat:rg,randFloatSpread:og,seededRandom:ag,degToRad:cg,radToDeg:lg,isPowerOfTwo:hg,ceilPowerOfTwo:ug,floorPowerOfTwo:qu,setQuaternionFromProperEuler:dg,normalize:Yu,denormalize:$u},ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(u!==x||c!==f||l!==d||h!==m){let p=c*f+l*d+h*m+u*x;p<0&&(f=-f,d=-d,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){let y=Math.acos(p),S=Math.sin(y);g=Math.sin(g*y)/S,a=Math.sin(a*y)/S,c=c*g+f*a,l=l*g+d*a,h=h*g+m*a,u=u*g+x*a}else{c=c*g+f*a,l=l*g+d*a,h=h*g+m*a,u=u*g+x*a;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(If.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(If.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dh.copy(this).projectOnVector(e),this.sub(Dh)}reflect(e){return this.sub(Dh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dh=new B,If=new hn,nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],p=s[3],g=s[6],y=s[1],S=s[4],v=s[7],I=s[2],P=s[5],_=s[8];return r[0]=o*x+a*y+c*I,r[3]=o*p+a*S+c*P,r[6]=o*g+a*v+c*_,r[1]=l*x+h*y+u*I,r[4]=l*p+h*S+u*P,r[7]=l*g+h*v+u*_,r[2]=f*x+d*y+m*I,r[5]=f*p+d*S+m*P,r[8]=f*g+d*v+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uh.makeScale(e,t)),this}rotate(e){return qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uh.makeRotation(-e)),this}translate(e,t){return qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uh=new nt,Pf=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lf=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fg(){let i={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ct&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ct&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tn]:{primaries:e,whitePoint:n,transfer:Uo,toXYZ:Pf,fromXYZ:Lf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:Pf,fromXYZ:Lf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}var ft=fg();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,Fc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=Nr("canvas")),mr.width=e.width,mr.height=e.height;let s=mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pg=0,Ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oh(s[o].image)):r.push(Oh(s[o]))}else r=Oh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Oh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var mg=0,Fh=new B,tn=class i extends di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=en,o=Zn,a=jn,c=Nn,l=i.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=xi(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fh).x}get height(){return this.source.getSize(Fh).y}get depth(){return this.source.getSize(Fh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ss:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case Pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ss:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case Pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Lu;tn.DEFAULT_ANISOTROPY=1;var Dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,v=(d+1)/2,I=(g+1)/2,P=(h+f)/4,_=(u+x)/4,T=(m+p)/4;return S>v&&S>I?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=P/n,r=_/n):v>I?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=P/s,r=T/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=_/r,s=T/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bc=class extends di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends Bc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fo=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zc=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var je=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,m,x,p)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gg,e,_g)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ms.crossVectors(n,Un),ms.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ms.crossVectors(n,Un)),ms.normalize(),tc.crossVectors(Un,ms),s[0]=ms.x,s[4]=tc.x,s[8]=Un.x,s[1]=ms.y,s[5]=tc.y,s[9]=Un.y,s[2]=ms.z,s[6]=tc.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],y=n[3],S=n[7],v=n[11],I=n[15],P=s[0],_=s[4],T=s[8],z=s[12],F=s[1],L=s[5],N=s[9],k=s[13],D=s[2],W=s[6],q=s[10],Y=s[14],le=s[3],X=s[7],oe=s[11],ie=s[15];return r[0]=o*P+a*F+c*D+l*le,r[4]=o*_+a*L+c*W+l*X,r[8]=o*T+a*N+c*q+l*oe,r[12]=o*z+a*k+c*Y+l*ie,r[1]=h*P+u*F+f*D+d*le,r[5]=h*_+u*L+f*W+d*X,r[9]=h*T+u*N+f*q+d*oe,r[13]=h*z+u*k+f*Y+d*ie,r[2]=m*P+x*F+p*D+g*le,r[6]=m*_+x*L+p*W+g*X,r[10]=m*T+x*N+p*q+g*oe,r[14]=m*z+x*k+p*Y+g*ie,r[3]=y*P+S*F+v*D+I*le,r[7]=y*_+S*L+v*W+I*X,r[11]=y*T+S*N+v*q+I*oe,r[15]=y*z+S*k+v*Y+I*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],p=e[11],g=e[15],y=c*d-l*f,S=a*d-l*u,v=a*f-c*u,I=o*d-l*h,P=o*f-c*h,_=o*u-a*h;return t*(x*y-p*S+g*v)-n*(m*y-p*I+g*P)+s*(m*S-x*I+g*_)-r*(m*v-x*P+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],p=e[14],g=e[15],y=t*a-n*o,S=t*c-s*o,v=t*l-r*o,I=n*c-s*a,P=n*l-r*a,_=s*l-r*c,T=h*x-u*m,z=h*p-f*m,F=h*g-d*m,L=u*p-f*x,N=u*g-d*x,k=f*g-d*p,D=y*k-S*N+v*L+I*F-P*z+_*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/D;return e[0]=(a*k-c*N+l*L)*W,e[1]=(s*N-n*k-r*L)*W,e[2]=(x*_-p*P+g*I)*W,e[3]=(f*P-u*_-d*I)*W,e[4]=(c*F-o*k-l*z)*W,e[5]=(t*k-s*F+r*z)*W,e[6]=(p*v-m*_-g*S)*W,e[7]=(h*_-f*v+d*S)*W,e[8]=(o*N-a*F+l*T)*W,e[9]=(n*F-t*N-r*T)*W,e[10]=(m*P-x*v+g*y)*W,e[11]=(u*v-h*P-d*y)*W,e[12]=(a*z-o*L-c*T)*W,e[13]=(t*L-n*z+s*T)*W,e[14]=(x*S-m*I-p*y)*W,e[15]=(h*I-u*S+f*y)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,x=o*h,p=o*u,g=a*u,y=c*l,S=c*h,v=c*u,I=n.x,P=n.y,_=n.z;return s[0]=(1-(x+g))*I,s[1]=(d+v)*I,s[2]=(m-S)*I,s[3]=0,s[4]=(d-v)*P,s[5]=(1-(f+g))*P,s[6]=(p+y)*P,s[7]=0,s[8]=(m+S)*_,s[9]=(p-y)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=gr.set(s[0],s[1],s[2]).length(),a=gr.set(s[4],s[5],s[6]).length(),c=gr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ci.copy(this);let l=1/o,h=1/a,u=1/c;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=u,ci.elements[9]*=u,ci.elements[10]*=u,t.setFromRotationMatrix(ci),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Jn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Jn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Lr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Jn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Jn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Lr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new B,ci=new je,gg=new B(0,0,0),_g=new B(1,1,1),ms=new B,tc=new B,Un=new B,Nf=new je,Df=new hn,Bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Df.setFromEuler(this),this.setFromQuaternion(Df,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var Bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xg=0,Uf=new B,_r=new hn,Gi=new je,nc=new B,vo=new B,yg=new B,vg=new hn,Of=new B(1,0,0),Ff=new B(0,1,0),Bf=new B(0,0,1),zf={type:"added"},Mg={type:"removed"},xr={type:"childadded",child:null},Bh={type:"childremoved",child:null},Ht=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Bn,n=new hn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new nt}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(Of,e)}rotateY(e){return this.rotateOnAxis(Ff,e)}rotateZ(e){return this.rotateOnAxis(Bf,e)}translateOnAxis(e,t){return Uf.copy(e).applyQuaternion(this.quaternion),this.position.add(Uf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Of,e)}translateY(e){return this.translateOnAxis(Ff,e)}translateZ(e){return this.translateOnAxis(Bf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nc.copy(e):nc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(vo,nc,this.up):Gi.lookAt(nc,vo,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(Gi),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zf),xr.child=e,this.dispatchEvent(xr),xr.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mg),Bh.child=e,this.dispatchEvent(Bh),Bh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zf),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,e,yg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,vg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ht.DEFAULT_UP=new B(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ze=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sg={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},ic={h:0,s:0,l:0};function zh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Xu(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=zh(o,r,e+1/3),this.g=zh(o,r,e),this.b=zh(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=sm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return ft.workingToColorSpace(gn.copy(this),e),Math.round(pt(gn.r*255,0,255))*65536+Math.round(pt(gn.g*255,0,255))*256+Math.round(pt(gn.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(gn.copy(this),t);let n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Nt){ft.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,s=gn.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+t,gs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gs),e.getHSL(ic);let n=Po(gs.h,ic.h,t),s=Po(gs.s,ic.s,t),r=Po(gs.l,ic.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Te;Te.NAMES=sm;var zo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ki=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},li=new B,Vi=new B,kh=new B,Wi=new B,yr=new B,vr=new B,kf=new B,Hh=new B,Gh=new B,Vh=new B,Wh=new Dt,Xh=new Dt,qh=new Dt,Ms=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),li.subVectors(e,t),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){li.subVectors(s,t),Vi.subVectors(n,t),kh.subVectors(e,t);let o=li.dot(li),a=li.dot(Vi),c=li.dot(kh),l=Vi.dot(Vi),h=Vi.dot(kh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wi.x),c.addScaledVector(o,Wi.y),c.addScaledVector(a,Wi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Wh.setScalar(0),Xh.setScalar(0),qh.setScalar(0),Wh.fromBufferAttribute(e,t),Xh.fromBufferAttribute(e,n),qh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Wh,r.x),o.addScaledVector(Xh,r.y),o.addScaledVector(qh,r.z),o}static isFrontFacing(e,t,n,s){return li.subVectors(n,t),Vi.subVectors(e,t),li.cross(Vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),li.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;yr.subVectors(s,n),vr.subVectors(r,n),Hh.subVectors(e,n);let c=yr.dot(Hh),l=vr.dot(Hh);if(c<=0&&l<=0)return t.copy(n);Gh.subVectors(e,s);let h=yr.dot(Gh),u=vr.dot(Gh);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(yr,o);Vh.subVectors(e,r);let d=yr.dot(Vh),m=vr.dot(Vh);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(vr,a);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return kf.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(kf,a);let g=1/(p+x+f);return o=x*g,a=f*g,t.copy(n).addScaledVector(yr,o).addScaledVector(vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sc.copy(n.boundingBox)),sc.applyMatrix4(e.matrixWorld),this.union(sc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mo),rc.subVectors(this.max,Mo),Mr.subVectors(e.a,Mo),Sr.subVectors(e.b,Mo),br.subVectors(e.c,Mo),_s.subVectors(Sr,Mr),xs.subVectors(br,Sr),ks.subVectors(Mr,br);let t=[0,-_s.z,_s.y,0,-xs.z,xs.y,0,-ks.z,ks.y,_s.z,0,-_s.x,xs.z,0,-xs.x,ks.z,0,-ks.x,-_s.y,_s.x,0,-xs.y,xs.x,0,-ks.y,ks.x,0];return!$h(t,Mr,Sr,br,rc)||(t=[1,0,0,0,1,0,0,0,1],!$h(t,Mr,Sr,br,rc))?!1:(oc.crossVectors(_s,xs),t=[oc.x,oc.y,oc.z],$h(t,Mr,Sr,br,rc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new B,new B,new B,new B,new B,new B,new B,new B],hi=new B,sc=new nn,Mr=new B,Sr=new B,br=new B,_s=new B,xs=new B,ks=new B,Mo=new B,rc=new B,oc=new B,Hs=new B;function $h(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Hs.fromArray(i,r);let a=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),c=e.dot(Hs),l=t.dot(Hs),h=n.dot(Hs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var jt=new B,ac=new ue,bg=0,un=class extends di{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vu,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?Kl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ac.fromBufferAttribute(this,t),ac.applyMatrix3(e),this.setXY(t,ac.x,ac.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$u(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yu(e,this.array)}};var ko=class extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ho=class extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ht=class extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}},Eg=new nn,So=new B,Yh=new B,Pn=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Eg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);let t=So.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(So,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(Yh)),this.expandByPoint(So.copy(e.center).sub(Yh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tg=0,$n=new je,Jh=new Ht,Er=new B,On=new nn,bo=new nn,ln=new B,Xt=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(K0(e)?Ho:ko)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,n){return $n.makeTranslation(e,t,n),this.applyMatrix4($n),this}scale(e,t,n){return $n.makeScale(e,t,n),this.applyMatrix4($n),this}lookAt(e){return Jh.lookAt(e),Jh.updateMatrix(),this.applyMatrix4(Jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(On.min,bo.min),On.expandByPoint(ln),ln.addVectors(On.max,bo.max),On.expandByPoint(ln)):(On.expandByPoint(bo.min),On.expandByPoint(bo.max))}On.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ln.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ln));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ln.fromBufferAttribute(a,l),c&&(Er.fromBufferAttribute(e,l),ln.add(Er)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new un(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let z=0;z<n.count;z++)a[z]=new B,c[z]=new B;let h=new B,u=new B,f=new B,d=new ue,m=new ue,x=new ue,p=new B,g=new B;function y(z,F,L){l[z]=l[F]=l[L]=1,h.fromBufferAttribute(n,z),u.fromBufferAttribute(n,F),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,z),m.fromBufferAttribute(r,F),x.fromBufferAttribute(r,L),u.sub(h),f.sub(h),m.sub(d),x.sub(d);let N=1/(m.x*x.y-x.x*m.y);isFinite(N)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(N),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(N),a[z].add(p),a[F].add(p),a[L].add(p),c[z].add(g),c[F].add(g),c[L].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let z=0,F=S.length;z<F;++z){let L=S[z],N=L.start,k=L.count;for(let D=N,W=N+k;D<W;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new B,I=new B,P=new B,_=new B;function T(z){P.fromBufferAttribute(s,z),_.copy(P);let F=a[z];v.copy(F),v.sub(P.multiplyScalar(P.dot(F))).normalize(),I.crossVectors(_,F);let N=I.dot(c[z])<0?-1:1;o.setXYZW(z,v.x,v.y,v.z,N)}for(let z=0,F=n.count;z<F;++z)l[z]&&T(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,u=new B;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let g=0;g<h;g++)f[m++]=l[d++]}return new un(f,h,u)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vu,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Hf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var En=new B,Br=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Kl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Oo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Oo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$u(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yu(e,this.data.array)}},Kh=new B,wg=new B,Ag=new nt,ui=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Kh.subVectors(n,t).cross(wg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Kh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ag.getNormalMatrix(e),s=this.coplanarPoint(Kh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rg=0,_n=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=Kr,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eu,this.blendDst=Tu,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cc,this.stencilZFail=Cc,this.stencilZPass=Cc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ui().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var qi=new B,Zh=new B,cc=new B,lc=new B,Ks=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Zh.copy(e).add(t).multiplyScalar(.5),cc.copy(t).sub(e).normalize(),lc.copy(this.origin).sub(Zh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(cc),a=lc.dot(this.direction),c=-lc.dot(cc),l=lc.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Zh).addScaledVector(cc,f),d}intersectSphere(e,t){if(e.radius<0)return null;qi.subVectors(e.center,this.origin);let n=qi.dot(this.direction),s=qi.dot(qi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,x=t.y-o.y,p=t.z-o.z,g=n.x-o.x,y=n.y-o.y,S=n.z-o.z,v=Math.abs(c),I=Math.abs(l),P=Math.abs(h),_,T,z,F,L,N,k,D,W,q,Y,le;if(v>=I&&v>=P?(z=c,N=u,W=m,le=g,c>=0?(_=l,T=h,F=f,L=d,k=x,D=p,q=y,Y=S):(_=h,T=l,F=d,L=f,k=p,D=x,q=S,Y=y)):I>=P?(z=l,N=f,W=x,le=y,l>=0?(_=h,T=c,F=d,L=u,k=p,D=m,q=S,Y=g):(_=c,T=h,F=u,L=d,k=m,D=p,q=g,Y=S)):(z=h,N=d,W=p,le=S,h>=0?(_=c,T=l,F=u,L=f,k=m,D=x,q=g,Y=y):(_=l,T=c,F=f,L=u,k=x,D=m,q=y,Y=g)),z===0)return null;let X=_/z,oe=T/z,ie=1/z,Ie=F-X*N,He=L-oe*N,te=k-X*W,be=D-oe*W,Ce=q-X*le,Ge=Y-oe*le,fe=Ce*be-Ge*te,We=Ie*Ge-He*Ce,Ut=te*He-be*Ie;if(s){if(fe<0||We<0||Ut<0)return null}else if((fe<0||We<0||Ut<0)&&(fe>0||We>0||Ut>0))return null;let Ve=fe+We+Ut;if(Ve===0)return null;let st=ie*(fe*N+We*W+Ut*le);return(Ve>0?st<0:st>0)?null:this.at(st/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class extends _n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=ma,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gf=new je,Gs=new Ks,hc=new Pn,Vf=new B,uc=new B,dc=new B,fc=new B,jh=new B,pc=new B,Wf=new B,mc=new B,Ft=class extends Ht{constructor(e=new Xt,t=new bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){pc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(jh.fromBufferAttribute(u,e),o?pc.addScaledVector(jh,h):pc.addScaledVector(jh.sub(t),h))}t.add(pc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(r),Gs.copy(e.ray).recast(e.near),!(hc.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(hc,Vf)===null||Gs.origin.distanceToSquared(Vf)>(e.far-e.near)**2))&&(Gf.copy(r).invert(),Gs.copy(e.ray).applyMatrix4(Gf),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=o[p.materialIndex],y=Math.max(p.start,d.start),S=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,I=S;v<I;v+=3){let P=a.getX(v),_=a.getX(v+1),T=a.getX(v+2);s=gc(this,g,e,n,l,h,u,P,_,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let y=a.getX(p),S=a.getX(p+1),v=a.getX(p+2);s=gc(this,o,e,n,l,h,u,y,S,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=o[p.materialIndex],y=Math.max(p.start,d.start),S=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,I=S;v<I;v+=3){let P=v,_=v+1,T=v+2;s=gc(this,g,e,n,l,h,u,P,_,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let y=p,S=p+1,v=p+2;s=gc(this,o,e,n,l,h,u,y,S,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Cg(i,e,t,n,s,r,o,a){let c;if(e.side===An?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Ci,a),c===null)return null;mc.copy(a),mc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(mc);return l<t.near||l>t.far?null:{distance:l,point:mc.clone(),object:i}}function gc(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,uc),i.getVertexPosition(c,dc),i.getVertexPosition(l,fc);let h=Cg(i,e,t,n,uc,dc,fc,Wf);if(h){let u=new B;Ms.getBarycoord(Wf,uc,dc,fc,u),s&&(h.uv=Ms.getInterpolatedAttribute(s,a,c,l,u,new ue)),r&&(h.uv1=Ms.getInterpolatedAttribute(r,a,c,l,u,new ue)),o&&(h.normal=Ms.getInterpolatedAttribute(o,a,c,l,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new B,materialIndex:0};Ms.getNormal(uc,dc,fc,f.normal),h.face=f,h.barycoord=u}return h}var Eo=new Dt,Xf=new Dt,qf=new Dt,Ig=new Dt,$f=new je,_c=new B,Qh=new Pn,Yf=new je,eu=new Ks,Go=class extends Ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=au,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_c),this.boundingBox.expandByPoint(_c)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_c),this.boundingSphere.expandByPoint(_c)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qh.copy(this.boundingSphere),Qh.applyMatrix4(s),e.ray.intersectsSphere(Qh)!==!1&&(Yf.copy(s).invert(),eu.copy(e.ray).applyMatrix4(Yf),!(this.boundingBox!==null&&eu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,eu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Dt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===au?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Xf.fromBufferAttribute(s.attributes.skinIndex,e),qf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Eo.copy(t),t.set(0,0,0,0)):(Eo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Eo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=qf.getComponent(r);if(o!==0){let a=Xf.getComponent(r);$f.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Ig.copy(Eo).applyMatrix4($f),o)}}return t.isVector4&&(t.w=Eo.w),t.applyMatrix4(this.bindMatrixInverse)}},zr=class extends Ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},kr=class extends tn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Kt,h=Kt,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jf=new je,Pg=new je,Vo=class i{constructor(e=[],t=[]){this.uuid=xi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Pg;Jf.multiplyMatrices(a,t[r]),Jf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new kr(t,e,e,jn,Hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Fe("Skeleton: No bone found with UUID:",r),o=new zr),this.bones.push(o),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Zi=class extends un{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new je,Kf=new je,xc=[],Zf=new nn,Lg=new je,To=new Ft,wo=new Pn,zn=class extends Ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),Zf.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Zf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),wo.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(n),e.ray.intersectsSphere(wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),Kf.multiplyMatrices(n,Tr),To.matrixWorld=Kf,To.raycast(e,xc);for(let o=0,a=xc.length;o<a;o++){let c=xc[o];c.instanceId=r,c.object=this,t.push(c)}xc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new kr(new Float32Array(s*this.count),s,this.count,pl,Hn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vs=new Pn,Ng=new ue(.5,.5),yc=new B,bs=class{constructor(e=new ui,t=new ui,n=new ui,s=new ui,r=new ui,o=new ui){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],y=r[12],S=r[13],v=r[14],I=r[15];if(s[0].setComponents(l-o,d-h,g-m,I-y).normalize(),s[1].setComponents(l+o,d+h,g+m,I+y).normalize(),s[2].setComponents(l+a,d+u,g+x,I+S).normalize(),s[3].setComponents(l-a,d-u,g-x,I-S).normalize(),n)s[4].setComponents(c,f,p,v).normalize(),s[5].setComponents(l-c,d-f,g-p,I-v).normalize();else if(s[4].setComponents(l-c,d-f,g-p,I-v).normalize(),t===Jn)s[5].setComponents(l+c,d+f,g+p,I+v).normalize();else if(t===Lr)s[5].setComponents(c,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){Vs.center.set(0,0,0);let t=Ng.distanceTo(e.center);return Vs.radius=.7071067811865476+t,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(yc.x=s.normal.x>0?e.max.x:e.min.x,yc.y=s.normal.y>0?e.max.y:e.min.y,yc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jf=new je,kc=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];jf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bs),n[s].setFromProjectionMatrix(jf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new bs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Hr=class extends _n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hc=new B,Gc=new B,Qf=new je,Ao=new Ks,vc=new Pn,tu=new B,ep=new B,Zs=class extends Ht{constructor(e=new Xt,t=new Hr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Hc.fromBufferAttribute(t,s-1),Gc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Hc.distanceTo(Gc);e.setAttribute("lineDistance",new ht(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,e.ray.intersectsSphere(vc)===!1)return;Qf.copy(s).invert(),Ao.copy(e.ray).applyMatrix4(Qf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,p=m-1;x<p;x+=l){let g=h.getX(x),y=h.getX(x+1),S=Mc(this,e,Ao,c,g,y,x);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(d),g=Mc(this,e,Ao,c,x,p,m-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,p=m-1;x<p;x+=l){let g=Mc(this,e,Ao,c,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Mc(this,e,Ao,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Hc.fromBufferAttribute(a,s),Gc.fromBufferAttribute(a,r),t.distanceSqToSegment(Hc,Gc,tu,ep)>n)return;tu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(tu);if(!(l<e.near||l>e.far))return{distance:l,point:ep.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var tp=new B,np=new B,Wo=class extends Zs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)tp.fromBufferAttribute(t,s),np.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+tp.distanceTo(np);e.setAttribute("lineDistance",new ht(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xo=class extends Zs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Gr=class extends _n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ip=new je,lu=new Ks,Sc=new Pn,bc=new B,qo=class extends Ht{constructor(e=new Xt,t=new Gr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sc.copy(n.boundingSphere),Sc.applyMatrix4(s),Sc.radius+=r,e.ray.intersectsSphere(Sc)===!1)return;ip.copy(s).invert(),lu.copy(e.ray).applyMatrix4(ip);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let p=l.getX(m);bc.fromBufferAttribute(u,p),sp(bc,p,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)bc.fromBufferAttribute(u,m),sp(bc,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sp(i,e,t,n,s,r,o){let a=lu.distanceSqToPoint(i);if(a<t){let c=new B;lu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var $o=class extends tn{constructor(e=[],t=rr,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fi=class extends tn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends tn{constructor(e,t,n=gi,s,r,o,a=Kt,c=Kt,l,h=Ji,u=1){if(h!==Ji&&h!==as)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Yo=class extends ji{constructor(e,t=gi,n=rr,s,r,o=Kt,a=Kt,c,l=Ji){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Jo=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ke=class i extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2));function m(x,p,g,y,S,v,I,P,_,T,z){let F=v/_,L=I/T,N=v/2,k=I/2,D=P/2,W=_+1,q=T+1,Y=0,le=0,X=new B;for(let oe=0;oe<q;oe++){let ie=oe*L-k;for(let Ie=0;Ie<W;Ie++){let He=Ie*F-N;X[x]=He*y,X[p]=ie*S,X[g]=D,l.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[g]=P>0?1:-1,h.push(X.x,X.y,X.z),u.push(Ie/_),u.push(1-oe/T),Y+=1}}for(let oe=0;oe<T;oe++)for(let ie=0;ie<_;ie++){let Ie=f+ie+W*oe,He=f+ie+W*(oe+1),te=f+(ie+1)+W*(oe+1),be=f+(ie+1)+W*oe;c.push(Ie,He,be),c.push(He,te,be),le+=6}a.addGroup(d,le,z),d+=le,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Es=class i extends Xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new B,h=new ue;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(a,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Tt=class i extends Xt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],p=n/2,g=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(d,2));function y(){let v=new B,I=new B,P=0,_=(t-e)/n;for(let T=0;T<=r;T++){let z=[],F=T/r,L=F*(t-e)+e;for(let N=0;N<=s;N++){let k=N/s,D=k*c+a,W=Math.sin(D),q=Math.cos(D);I.x=L*W,I.y=-F*n+p,I.z=L*q,u.push(I.x,I.y,I.z),v.set(W,_,q).normalize(),f.push(v.x,v.y,v.z),d.push(k,1-F),z.push(m++)}x.push(z)}for(let T=0;T<s;T++)for(let z=0;z<r;z++){let F=x[z][T],L=x[z+1][T],N=x[z+1][T+1],k=x[z][T+1];(e>0||z!==0)&&(h.push(F,L,k),P+=3),(t>0||z!==r-1)&&(h.push(L,N,k),P+=3)}l.addGroup(g,P,0),g+=P}function S(v){let I=m,P=new ue,_=new B,T=0,z=v===!0?e:t,F=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,p*F,0),f.push(0,F,0),d.push(.5,.5),m++;let L=m;for(let N=0;N<=s;N++){let D=N/s*c+a,W=Math.cos(D),q=Math.sin(D);_.x=z*q,_.y=p*F,_.z=z*W,u.push(_.x,_.y,_.z),f.push(0,F,0),P.x=W*.5+.5,P.y=q*.5*F+.5,d.push(P.x,P.y),m++}for(let N=0;N<s;N++){let k=I+N,D=L+N;v===!0?h.push(D,D+1,k):h.push(D+1,D,k),T+=3}l.addGroup(g,T,v===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ei=class i extends Tt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vr=class i extends Xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new B,v=new B,I=new B;for(let P=0;P<t.length;P+=3)d(t[P+0],S),d(t[P+1],v),d(t[P+2],I),c(S,v,I,y)}function c(y,S,v,I){let P=I+1,_=[];for(let T=0;T<=P;T++){_[T]=[];let z=y.clone().lerp(v,T/P),F=S.clone().lerp(v,T/P),L=P-T;for(let N=0;N<=L;N++)N===0&&T===P?_[T][N]=z:_[T][N]=z.clone().lerp(F,N/L)}for(let T=0;T<P;T++)for(let z=0;z<2*(P-T)-1;z++){let F=Math.floor(z/2);z%2===0?(f(_[T][F+1]),f(_[T+1][F]),f(_[T][F])):(f(_[T][F+1]),f(_[T+1][F+1]),f(_[T+1][F]))}}function l(y){let S=new B;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(y),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let y=new B;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let v=p(y)/2/Math.PI+.5,I=g(y)/Math.PI+.5;o.push(v,1-I)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let S=o[y+0],v=o[y+2],I=o[y+4],P=Math.max(S,v,I),_=Math.min(S,v,I);P>.9&&_<.1&&(S<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),I<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,S){let v=y*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function m(){let y=new B,S=new B,v=new B,I=new B,P=new ue,_=new ue,T=new ue;for(let z=0,F=0;z<r.length;z+=9,F+=6){y.set(r[z+0],r[z+1],r[z+2]),S.set(r[z+3],r[z+4],r[z+5]),v.set(r[z+6],r[z+7],r[z+8]),P.set(o[F+0],o[F+1]),_.set(o[F+2],o[F+3]),T.set(o[F+4],o[F+5]),I.copy(y).add(S).add(v).divideScalar(3);let L=p(I);x(P,F+0,y,L),x(_,F+2,S,L),x(T,F+4,v,L)}}function x(y,S,v,I){I<0&&y.x===1&&(o[S]=y.x-1),v.x===0&&v.z===0&&(o[S]=I/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Ko=class i extends Vr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ue:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],o=[],a=new B,c=new je;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(pt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(pt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Wr=class extends kn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Vc=class extends Wr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ju(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var rp=new B,op=new B,nu=new Ju,iu=new Ju,su=new Ju,Wc=class extends kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(op.subVectors(s[0],s[1]).add(s[0]),l=op);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(rp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=rp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),nu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,p),iu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,p),su.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(nu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),iu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),su.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(nu.calc(c),iu.calc(c),su.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ap(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Dg(i,e){let t=1-i;return t*t*e}function Ug(i,e){return 2*(1-i)*i*e}function Og(i,e){return i*i*e}function Lo(i,e,t,n){return Dg(i,e)+Ug(i,t)+Og(i,n)}function Fg(i,e){let t=1-i;return t*t*t*e}function Bg(i,e){let t=1-i;return 3*t*t*i*e}function zg(i,e){return 3*(1-i)*i*i*e}function kg(i,e){return i*i*i*e}function No(i,e,t,n,s){return Fg(i,e)+Bg(i,t)+zg(i,n)+kg(i,s)}var Zo=class extends kn{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xc=class extends kn{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y),No(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jo=class extends kn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qc=class extends kn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends kn{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Lo(e,s.x,r.x,o.x),Lo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$c=class extends kn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Lo(e,s.x,r.x,o.x),Lo(e,s.y,r.y,o.y),Lo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ap(a,c.x,l.x,h.x,u.x),ap(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},hu=Object.freeze({__proto__:null,ArcCurve:Vc,CatmullRomCurve3:Wc,CubicBezierCurve:Zo,CubicBezierCurve3:Xc,EllipseCurve:Wr,LineCurve:jo,LineCurve3:qc,QuadraticBezierCurve:Qo,QuadraticBezierCurve3:$c,SplineCurve:ea}),Yc=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new hu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},js=class extends Yc{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new jo(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Qo(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Zo(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ea(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Wr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qi=class extends js{constructor(e){super(e),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new js().fromJSON(s))}return this}};function Hg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=rm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=qg(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let h=a,u=c;for(let f=t;f<s;f+=t){let d=i[f],m=i[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ta(r,o,t,a,c,l,0),o}function rm(i,e,t,n,s){let r;if(s===i_(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=cp(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=cp(o/n|0,i[o],i[o+1],r);return r&&Xr(r,r.next)&&(ia(r),r=r.next),r}function Qs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xr(t,t.next)||Wt(t.prev,t,t.next)===0)){if(ia(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ta(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Zg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Vg(i,n,s,r):Gg(i)){e.push(c.i,i.i,l.i),ia(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Wg(Qs(i),e),ta(i,e,t,n,s,r,2)):o===2&&Xg(i,e,t,n,s,r):ta(Qs(i),e,t,n,s,r,1);break}}}function Gg(i){let e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Ro(s,a,r,c,o,l,m.x,m.y)&&Wt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Vg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Wt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),x=Math.max(a,c,l),p=Math.max(h,u,f),g=uu(d,m,e,t,n),y=uu(x,p,e,t,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=g&&v&&v.z<=y;){if(S.x>=d&&S.x<=x&&S.y>=m&&S.y<=p&&S!==s&&S!==o&&Ro(a,h,c,u,l,f,S.x,S.y)&&Wt(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&Ro(a,h,c,u,l,f,v.x,v.y)&&Wt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=x&&S.y>=m&&S.y<=p&&S!==s&&S!==o&&Ro(a,h,c,u,l,f,S.x,S.y)&&Wt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&Ro(a,h,c,u,l,f,v.x,v.y)&&Wt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Wg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Xr(n,s)&&am(n,t,t.next,s)&&na(n,s)&&na(s,n)&&(e.push(n.i,t.i,s.i),ia(t),ia(t.next),t=i=s),t=t.next}while(t!==i);return Qs(t)}function Xg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&e_(o,a)){let c=cm(o,a);o=Qs(o,o.next),c=Qs(c,c.next),ta(o,e,t,n,s,r,0),ta(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function qg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=rm(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Qg(l))}s.sort($g);for(let r=0;r<s.length;r++)t=Yg(s[r],t);return t}function $g(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Yg(i,e){let t=Jg(i,e);if(!t)return e;let n=cm(t,i);return Qs(n,n.next),Qs(t,t.next)}function Jg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Xr(i,t))return t;do{if(Xr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&om(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);na(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Kg(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Kg(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function Zg(i,e,t,n){let s=i;do s.z===0&&(s.z=uu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jg(s)}function jg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function uu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Qg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function om(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Ro(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&om(i,e,t,n,s,r,o,a)}function e_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!t_(i,e)&&(na(i,e)&&na(e,i)&&n_(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||Xr(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xr(i,e){return i.x===e.x&&i.y===e.y}function am(i,e,t,n){let s=Tc(Wt(i,e,t)),r=Tc(Wt(i,e,n)),o=Tc(Wt(t,n,i)),a=Tc(Wt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ec(i,t,e)||r===0&&Ec(i,n,e)||o===0&&Ec(t,i,n)||a===0&&Ec(t,e,n))}function Ec(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Tc(i){return i>0?1:i<0?-1:0}function t_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&am(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function na(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function n_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function cm(i,e){let t=du(i.i,i.x,i.y),n=du(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function cp(i,e,t,n){let s=du(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function du(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function i_(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var fu=class{static triangulate(e,t,n=2){return Hg(e,t,n)}},Si=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];lp(e),hp(n,e);let o=e.length;t.forEach(lp);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,hp(n,t[c]);let a=fu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function lp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function hp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var sa=class i extends Xt{constructor(e=new Qi([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new ht(s,3)),this.setAttribute("uv",new ht(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:s_,S,v=!1,I,P,_,T;if(g){S=g.getSpacedPoints(h),v=!0,f=!1;let ae=g.isCatmullRomCurve3?g.closed:!1;I=g.computeFrenetFrames(h,ae),P=new B,_=new B,T=new B}f||(p=0,d=0,m=0,x=0);let z=a.extractPoints(l),F=z.shape,L=z.holes;if(!Si.isClockWise(F)){F=F.reverse();for(let ae=0,pe=L.length;ae<pe;ae++){let me=L[ae];Si.isClockWise(me)&&(L[ae]=me.reverse())}}function k(ae){let me=10000000000000001e-36,Re=ae[0];for(let ye=1;ye<=ae.length;ye++){let Qe=ye%ae.length,Ue=ae[Qe],at=Ue.x-Re.x,gt=Ue.y-Re.y,yt=at*at+gt*gt,G=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(Re.x),Math.abs(Re.y)),$t=me*G*G;if(yt<=$t){ae.splice(Qe,1),ye--;continue}Re=Ue}}k(F),L.forEach(k);let D=L.length,W=F;for(let ae=0;ae<D;ae++){let pe=L[ae];F=F.concat(pe)}function q(ae,pe,me){return pe||Ke("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(pe,me)}let Y=F.length;function le(ae,pe,me){let Re,ye,Qe,Ue=ae.x-pe.x,at=ae.y-pe.y,gt=me.x-ae.x,yt=me.y-ae.y,G=Ue*Ue+at*at,$t=Ue*yt-at*gt;if(Math.abs($t)>Number.EPSILON){let lt=Math.sqrt(G),Pt=Math.sqrt(gt*gt+yt*yt),xe=pe.x-at/lt,Je=pe.y+Ue/lt,Be=me.x-yt/Pt,Xe=me.y+gt/Pt,U=((Be-xe)*yt-(Xe-Je)*gt)/(Ue*yt-at*gt);Re=xe+Ue*U-ae.x,ye=Je+at*U-ae.y;let b=Re*Re+ye*ye;if(b<=2)return new ue(Re,ye);Qe=Math.sqrt(b/2)}else{let lt=!1;Ue>Number.EPSILON?gt>Number.EPSILON&&(lt=!0):Ue<-Number.EPSILON?gt<-Number.EPSILON&&(lt=!0):Math.sign(at)===Math.sign(yt)&&(lt=!0),lt?(Re=-at,ye=Ue,Qe=Math.sqrt(G)):(Re=Ue,ye=at,Qe=Math.sqrt(G/2))}return new ue(Re/Qe,ye/Qe)}let X=[];for(let ae=0,pe=W.length,me=pe-1,Re=ae+1;ae<pe;ae++,me++,Re++)me===pe&&(me=0),Re===pe&&(Re=0),X[ae]=le(W[ae],W[me],W[Re]);let oe=[],ie,Ie=X.concat();for(let ae=0,pe=D;ae<pe;ae++){let me=L[ae];ie=[];for(let Re=0,ye=me.length,Qe=ye-1,Ue=Re+1;Re<ye;Re++,Qe++,Ue++)Qe===ye&&(Qe=0),Ue===ye&&(Ue=0),ie[Re]=le(me[Re],me[Qe],me[Ue]);oe.push(ie),Ie=Ie.concat(ie)}let He;if(p===0)He=Si.triangulateShape(W,L);else{let ae=[],pe=[];for(let me=0;me<p;me++){let Re=me/p,ye=d*Math.cos(Re*Math.PI/2),Qe=m*Math.sin(Re*Math.PI/2)+x;for(let Ue=0,at=W.length;Ue<at;Ue++){let gt=q(W[Ue],X[Ue],Qe);We(gt.x,gt.y,-ye),Re===0&&ae.push(gt)}for(let Ue=0,at=D;Ue<at;Ue++){let gt=L[Ue];ie=oe[Ue];let yt=[];for(let G=0,$t=gt.length;G<$t;G++){let lt=q(gt[G],ie[G],Qe);We(lt.x,lt.y,-ye),Re===0&&yt.push(lt)}Re===0&&pe.push(yt)}}He=Si.triangulateShape(ae,pe)}let te=He.length,be=m+x;for(let ae=0;ae<Y;ae++){let pe=f?q(F[ae],Ie[ae],be):F[ae];v?(_.copy(I.normals[0]).multiplyScalar(pe.x),P.copy(I.binormals[0]).multiplyScalar(pe.y),T.copy(S[0]).add(_).add(P),We(T.x,T.y,T.z)):We(pe.x,pe.y,0)}for(let ae=1;ae<=h;ae++)for(let pe=0;pe<Y;pe++){let me=f?q(F[pe],Ie[pe],be):F[pe];v?(_.copy(I.normals[ae]).multiplyScalar(me.x),P.copy(I.binormals[ae]).multiplyScalar(me.y),T.copy(S[ae]).add(_).add(P),We(T.x,T.y,T.z)):We(me.x,me.y,u/h*ae)}for(let ae=p-1;ae>=0;ae--){let pe=ae/p,me=d*Math.cos(pe*Math.PI/2),Re=m*Math.sin(pe*Math.PI/2)+x;for(let ye=0,Qe=W.length;ye<Qe;ye++){let Ue=q(W[ye],X[ye],Re);We(Ue.x,Ue.y,u+me)}for(let ye=0,Qe=L.length;ye<Qe;ye++){let Ue=L[ye];ie=oe[ye];for(let at=0,gt=Ue.length;at<gt;at++){let yt=q(Ue[at],ie[at],Re);v?We(yt.x,yt.y+S[h-1].y,S[h-1].x+me):We(yt.x,yt.y,u+me)}}}Ce(),Ge();function Ce(){let ae=s.length/3;if(f){let pe=0,me=Y*pe;for(let Re=0;Re<te;Re++){let ye=He[Re];Ut(ye[2]+me,ye[1]+me,ye[0]+me)}pe=h+p*2,me=Y*pe;for(let Re=0;Re<te;Re++){let ye=He[Re];Ut(ye[0]+me,ye[1]+me,ye[2]+me)}}else{for(let pe=0;pe<te;pe++){let me=He[pe];Ut(me[2],me[1],me[0])}for(let pe=0;pe<te;pe++){let me=He[pe];Ut(me[0]+Y*h,me[1]+Y*h,me[2]+Y*h)}}n.addGroup(ae,s.length/3-ae,0)}function Ge(){let ae=s.length/3,pe=0;fe(W,pe),pe+=W.length;for(let me=0,Re=L.length;me<Re;me++){let ye=L[me];fe(ye,pe),pe+=ye.length}n.addGroup(ae,s.length/3-ae,1)}function fe(ae,pe){let me=ae.length;for(;--me>=0;){let Re=me,ye=me-1;ye<0&&(ye=ae.length-1);for(let Qe=0,Ue=h+p*2;Qe<Ue;Qe++){let at=Y*Qe,gt=Y*(Qe+1),yt=pe+Re+at,G=pe+ye+at,$t=pe+ye+gt,lt=pe+Re+gt;Ve(yt,G,$t,lt)}}}function We(ae,pe,me){c.push(ae),c.push(pe),c.push(me)}function Ut(ae,pe,me){st(ae),st(pe),st(me);let Re=s.length/3,ye=y.generateTopUV(n,s,Re-3,Re-2,Re-1);rt(ye[0]),rt(ye[1]),rt(ye[2])}function Ve(ae,pe,me,Re){st(ae),st(pe),st(Re),st(pe),st(me),st(Re);let ye=s.length/3,Qe=y.generateSideWallUV(n,s,ye-6,ye-3,ye-2,ye-1);rt(Qe[0]),rt(Qe[1]),rt(Qe[3]),rt(Qe[1]),rt(Qe[2]),rt(Qe[3])}function st(ae){s.push(c[ae*3+0]),s.push(c[ae*3+1]),s.push(c[ae*3+2])}function rt(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return r_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new hu[s.type]().fromJSON(s)),new i(n,e.options)}},s_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ue(r,o),new ue(a,c),new ue(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ue(o,1-c),new ue(l,1-u),new ue(f,1-m),new ue(x,1-g)]:[new ue(a,1-c),new ue(h,1-u),new ue(d,1-m),new ue(p,1-g)]}};function r_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ti=class i extends Vr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var pi=class i extends Vr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},It=class i extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let y=g*f-o;for(let S=0;S<l;S++){let v=S*u-r;m.push(v,-y,0),x.push(0,0,1),p.push(S/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<a;y++){let S=y+l*g,v=y+l*(g+1),I=y+1+l*(g+1),P=y+1+l*g;d.push(S,v,P),d.push(v,I,P)}this.setIndex(d),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ts=class i extends Xt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/s,d=new B,m=new ue;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let g=r+p/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<s;x++){let p=x*(n+1);for(let g=0;g<n;g++){let y=g+p,S=y,v=y+n+1,I=y+n+2,P=y+1;a.push(S,v,P),a.push(v,I,P)}}this.setIndex(a),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ra=class i extends Xt{constructor(e=new Qi([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ht(s,3)),this.setAttribute("normal",new ht(r,3)),this.setAttribute("uv",new ht(o,2));function l(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,m=f.holes;Si.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let y=m[p];Si.isClockWise(y)===!0&&(m[p]=y.reverse())}let x=Si.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let y=m[p];d=d.concat(y)}for(let p=0,g=d.length;p<g;p++){let y=d[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,g=x.length;p<g;p++){let y=x[p],S=y[0]+u,v=y[1]+u,I=y[2]+u;n.push(S,v,I),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return o_(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function o_(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Gt=class i extends Xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new B,f=new B,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let y=[],S=g/n,v=o+S*a,I=e*Math.cos(v),P=Math.sqrt(e*e-I*I),_=0;g===0&&o===0?_=.5/t:g===n&&c===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let z=T/t,F=s+z*r;u.x=-P*Math.cos(F),u.y=I,u.z=P*Math.sin(F),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(z+_,1-S),y.push(l++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let S=h[g][y+1],v=h[g][y],I=h[g+1][y],P=h[g+1][y+1];(g!==0||o>0)&&d.push(S,v,P),(g!==n-1||c<Math.PI)&&d.push(v,I,P)}this.setIndex(d),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ws=class i extends Xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new B,d=new B,m=new B;for(let x=0;x<=n;x++){let p=o+x/n*a;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(e+t*Math.cos(p))*Math.cos(y),d.y=(e+t*Math.cos(p))*Math.sin(y),d.z=t*Math.sin(p),l.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,y=(s+1)*(x-1)+p-1,S=(s+1)*(x-1)+p,v=(s+1)*x+p;c.push(g,y,v),c.push(y,S,v)}this.setIndex(c),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function cr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(up(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(up(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function xn(i){let e={};for(let t=0;t<i.length;t++){let n=cr(i[t]);for(let s in n)e[s]=n[s]}return e}function up(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function a_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ku(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var lm={clone:cr,merge:xn},c_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wi=class extends _n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c_,this.fragmentShader=l_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=a_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Te().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jc=class extends wi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},es=class extends _n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wn=class extends es{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},As=class extends _n{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Te(16777215),this.specular=new Te(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=ma,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Qt=class extends _n{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=ma,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Kc=class extends _n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zc=class extends _n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Co(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function h_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function dp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function u_(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ai=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jc=class extends Ai{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ws,endingEnd:Ws}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xs:r=e,a=2*t-n;break;case Do:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xs:o=e,c=2*n-t;break;case Do:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,y=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,S=(-1-d)*p+(1.5+d)*x+.5*m,v=d*p-d*x;for(let I=0;I!==a;++I)r[I]=g*o[h+I]+y*o[l+I]+S*o[c+I]+v*o[u+I];return r}},oa=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Qc=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},el=class extends Ai{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),x=1-m;for(let p=0;p!==a;++p)r[p]=o[l+p]*x+o[c+p]*m;return r}let f=a*2,d=e-1;for(let m=0;m!==a;++m){let x=o[l+m],p=o[c+m],g=d*f+m*2,y=u[g],S=u[g+1],v=e*f+m*2,I=h[v],P=h[v+1],_=f_(n,t,y,I,s);r[m]=hm(_,x,S,P,p)}return r}};function hm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function d_(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function f_(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=hm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=d_(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vs(t,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vs(e.times,Array),values:vs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Co(e.settings)&&(n.settings={inTangents:vs(e.settings.inTangents,Array),outTangents:vs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new el(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case Ys:t=this.InterpolantFactoryMethodLinear;break;case Rc:t=this.InterpolantFactoryMethodSmooth;break;case cu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return Ys;case this.InterpolantFactoryMethodSmooth:return Rc;case this.InterpolantFactoryMethodBezier:return cu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Co(this.settings)&&(fp(this.settings.inTangents,e),fp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Co(this.settings)&&(pp(this.settings.inTangents,e),pp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ke("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ke("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Z0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ke("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Co(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function fp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function pp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Ys;var ts=class extends Ln{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=$s;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};aa.prototype.ValueTypeName="color";var ns=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};ns.prototype.ValueTypeName="number";var tl=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)hn.slerpFlat(r,0,o,l-a,o,l,c);return r}},is=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new tl(this.times,this.values,this.getValueSize(),e)}};is.prototype.ValueTypeName="quaternion";is.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Ln{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=$s;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};Rs.prototype.ValueTypeName="vector";var er=class{constructor(e="",t=-1,n=[],s=Jl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=xi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(m_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Ln.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=h_(c);c=dp(c,1,h),l=dp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ns(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function p_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ns;case"vector":case"vector2":case"vector3":case"vector4":return Rs;case"color":return aa;case"quaternion":return is;case"bool":case"boolean":return ts;case"string":return ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function m_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=p_(i.type);if(i.times===void 0){let n=[],s=[];u_(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Co(i.settings)&&(t.settings={inTangents:vs(i.settings.inTangents,Float32Array),outTangents:vs(i.settings.outTangents,Float32Array)}),t}var bi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(mp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!mp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function mp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var nl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},um=new nl,Ri=class{constructor(e){this.manager=e!==void 0?e:um,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ri.DEFAULT_MATERIAL_NAME="__DEFAULT";var $i={},pu=class extends Error{constructor(e,t){super(e),this.response=t}},qr=class extends Ri{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=bi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if($i[e]!==void 0){$i[e].push({onLoad:t,onProgress:n,onError:s});return}$i[e]=[],$i[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=$i[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,p=new ReadableStream({start(g){y();function y(){u.read().then(({done:S,value:v})=>{if(S)g.close();else{x+=v.byteLength;let I=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let P=0,_=h.length;P<_;P++){let T=h[P];T.onProgress&&T.onProgress(I)}g.enqueue(v),y()}},S=>{g.error(S)})}}});return new Response(p)}else throw new pu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{bi.add(`file:${e}`,l);let h=$i[e];delete $i[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=$i[e];if(h===void 0)throw this.manager.itemError(e),l;delete $i[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var wr=new WeakMap,il=class extends Ri{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=bi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=wr.get(o);u===void 0&&(u=[],wr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Nr("img");function c(){h(),t&&t(this);let u=wr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}wr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),bi.remove(`image:${e}`);let f=wr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}wr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),bi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ca=class extends Ri{constructor(e){super(e)}load(e,t,n,s){let r=new tn,o=new il(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},tr=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rs=class extends tr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ru=new je,gp=new B,_p=new B,$r=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gp.setFromMatrixPosition(e.matrixWorld),t.position.copy(gp),_p.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_p),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ru.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ru,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Lr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(ru)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wc=new B,Ac=new hn,Mi=new B,la=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wc,Ac,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wc,Ac,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(wc,Ac,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wc,Ac,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ys=new B,xp=new ue,yp=new ue,Jt=class extends la{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,xp,yp),t.subVectors(yp,xp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Io*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mu=class extends $r{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Js*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ha=class extends tr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new mu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},gu=class extends $r{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}},Kn=class extends tr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},nr=class extends la{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_u=class extends $r{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mi=class extends tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new _u}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var os=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ou=new WeakMap,ua=class extends Ri{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Fe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Fe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=bi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{ou.has(o)===!0?(s&&s(ou.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return bi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ou.set(c,l),bi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});bi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ar=-90,Rr=1,Yr=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(Ar,Rr,e,t);s.layers=this.layers,this.add(s);let r=new Jt(Ar,Rr,e,t);r.layers=this.layers,this.add(r);let o=new Jt(Ar,Rr,e,t);o.layers=this.layers,this.add(o);let a=new Jt(Ar,Rr,e,t);a.layers=this.layers,this.add(a);let c=new Jt(Ar,Rr,e,t);c.layers=this.layers,this.add(c);let l=new Jt(Ar,Rr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},sl=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var rl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){hn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;hn.multiplyQuaternionsFlat(e,o,e,t,e,n),hn.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},Zu="\\[\\]\\.:\\/",g_=new RegExp("["+Zu+"]","g"),ju="[^"+Zu+"]",__="[^"+Zu.replace("\\.","")+"]",x_=/((?:WC+[\/:])*)/.source.replace("WC",ju),y_=/(WCOD+)?/.source.replace("WCOD",__),v_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),M_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),S_=new RegExp("^"+x_+y_+v_+M_+"$"),b_=["material","materials","bones","map"],xu=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(g_,"")}static parseTrackName(e){let t=S_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);b_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=xu;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ol=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Ws,endingEnd:Ws};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Vp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Xp:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Jl:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===Wp;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Yl){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Xs,s.endingEnd=Xs):(e?s.endingStart=this.zeroSlopeAtStart?Xs:Ws:s.endingStart=Do,t?s.endingEnd=this.zeroSlopeAtEnd?Xs:Ws:s.endingEnd=Do)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},E_=new Float32Array(1),da=class extends di{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let f=s[u],d=f.name,m=h[d];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;m=new rl(Ot.create(n,d,x),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,d),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new oa(new Float32Array(2),new Float32Array(2),1,E_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?er.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Jl),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new ol(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?er.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var fa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Fe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var yu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Qu(i,e,t,n){let s=T_(n);switch(t){case Fu:return i*e;case pl:return i*e/s.components*s.byteLength;case ml:return i*e/s.components*s.byteLength;case Cs:return i*e*2/s.components*s.byteLength;case gl:return i*e*2/s.components*s.byteLength;case Bu:return i*e*3/s.components*s.byteLength;case jn:return i*e*4/s.components*s.byteLength;case _l:return i*e*4/s.components*s.byteLength;case _a:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ya:case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:case Ml:return Math.max(i,16)*Math.max(e,8)/4;case xl:case vl:return Math.max(i,8)*Math.max(e,8)/2;case Sl:case bl:case Tl:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case El:case Ma:case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Gl:case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xl:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sa:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function T_(i){switch(i){case Nn:case Nu:return{byteLength:1,components:1};case Qr:case Du:case _i:return{byteLength:2,components:1};case dl:case fl:return{byteLength:2,components:4};case gi:case ul:case Hn:return{byteLength:4,components:1};case Uu:case Ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Nm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function A_(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var R_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,C_=`#ifdef USE_ALPHAHASH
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
#endif`,I_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,U_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O_=`#ifdef USE_BATCHING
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
#endif`,F_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H_=`#ifdef USE_IRIDESCENCE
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
#endif`,G_=`#ifdef USE_BUMPMAP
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
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,K_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Z_=`#define PI 3.141592653589793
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
} // validated`,j_=`vec3 transformedNormal = objectNormal;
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
#endif`,Q_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ex=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",sx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rx=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,px=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,mx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,yx=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ex=`PhysicalMaterial material;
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
#endif`,Tx=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,wx=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Rx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fx=`#if defined( USE_POINTS_UV )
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
#endif`,Bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`#ifdef USE_MORPHTARGETS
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
#endif`,Wx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kx=`#ifdef USE_NORMALMAP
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
#endif`,Zx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ey=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ty=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ny=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ry=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dy=`float getShadowMask() {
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
}`,fy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,py=`#ifdef USE_SKINNING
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
#endif`,my=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gy=`#ifdef USE_SKINNING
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
#endif`,_y=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,My=`#ifdef USE_TRANSMISSION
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
#endif`,Sy=`#ifdef USE_TRANSMISSION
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ay=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ry=`uniform sampler2D t2D;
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
}`,Cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ly=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ny=`#include <common>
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
}`,Dy=`#if DEPTH_PACKING == 3200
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
}`,Uy=`#define DISTANCE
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
}`,Oy=`#define DISTANCE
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
}`,Fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,By=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zy=`uniform float scale;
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
}`,ky=`uniform vec3 diffuse;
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
}`,Hy=`#include <common>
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
}`,Gy=`uniform vec3 diffuse;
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
}`,Vy=`#define LAMBERT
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
}`,Wy=`#define LAMBERT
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
}`,Xy=`#define MATCAP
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
}`,qy=`#define MATCAP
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
}`,$y=`#define NORMAL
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
}`,Yy=`#define NORMAL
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
}`,Jy=`#define PHONG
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
}`,Ky=`#define PHONG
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
}`,Zy=`#define STANDARD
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
}`,jy=`#define STANDARD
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
}`,Qy=`#define TOON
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
}`,ev=`#define TOON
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
}`,tv=`uniform float size;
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#include <common>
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
}`,sv=`uniform vec3 color;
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
}`,rv=`uniform float rotation;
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
}`,ov=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:R_,alphahash_pars_fragment:C_,alphamap_fragment:I_,alphamap_pars_fragment:P_,alphatest_fragment:L_,alphatest_pars_fragment:N_,aomap_fragment:D_,aomap_pars_fragment:U_,batching_pars_vertex:O_,batching_vertex:F_,begin_vertex:B_,beginnormal_vertex:z_,bsdfs:k_,iridescence_fragment:H_,bumpmap_pars_fragment:G_,clipping_planes_fragment:V_,clipping_planes_pars_fragment:W_,clipping_planes_pars_vertex:X_,clipping_planes_vertex:q_,color_fragment:$_,color_pars_fragment:Y_,color_pars_vertex:J_,color_vertex:K_,common:Z_,defaultnormal_vertex:j_,displacementmap_pars_vertex:Q_,displacementmap_vertex:ex,emissivemap_fragment:tx,emissivemap_pars_fragment:nx,colorspace_fragment:ix,colorspace_pars_fragment:sx,envmap_fragment:rx,envmap_common_pars_fragment:ox,envmap_pars_fragment:ax,envmap_pars_vertex:cx,envmap_physical_pars_fragment:yx,envmap_vertex:lx,fog_vertex:hx,fog_pars_vertex:ux,fog_fragment:dx,fog_pars_fragment:fx,gradientmap_pars_fragment:px,lightmap_pars_fragment:mx,lights_lambert_fragment:gx,lights_lambert_pars_fragment:_x,lights_pars_begin:xx,lights_toon_fragment:vx,lights_toon_pars_fragment:Mx,lights_phong_fragment:Sx,lights_phong_pars_fragment:bx,lights_physical_fragment:Ex,lights_physical_pars_fragment:Tx,lights_fragment_begin:wx,lights_fragment_maps:Ax,lights_fragment_end:Rx,lightprobes_pars_fragment:Cx,logdepthbuf_fragment:Ix,logdepthbuf_pars_fragment:Px,logdepthbuf_pars_vertex:Lx,logdepthbuf_vertex:Nx,map_fragment:Dx,map_pars_fragment:Ux,map_particle_fragment:Ox,map_particle_pars_fragment:Fx,metalnessmap_fragment:Bx,metalnessmap_pars_fragment:zx,morphinstance_vertex:kx,morphcolor_vertex:Hx,morphnormal_vertex:Gx,morphtarget_pars_vertex:Vx,morphtarget_vertex:Wx,normal_fragment_begin:Xx,normal_fragment_maps:qx,normal_pars_fragment:$x,normal_pars_vertex:Yx,normal_vertex:Jx,normalmap_pars_fragment:Kx,clearcoat_normal_fragment_begin:Zx,clearcoat_normal_fragment_maps:jx,clearcoat_pars_fragment:Qx,iridescence_pars_fragment:ey,opaque_fragment:ty,packing:ny,premultiplied_alpha_fragment:iy,project_vertex:sy,dithering_fragment:ry,dithering_pars_fragment:oy,roughnessmap_fragment:ay,roughnessmap_pars_fragment:cy,shadowmap_pars_fragment:ly,shadowmap_pars_vertex:hy,shadowmap_vertex:uy,shadowmask_pars_fragment:dy,skinbase_vertex:fy,skinning_pars_vertex:py,skinning_vertex:my,skinnormal_vertex:gy,specularmap_fragment:_y,specularmap_pars_fragment:xy,tonemapping_fragment:yy,tonemapping_pars_fragment:vy,transmission_fragment:My,transmission_pars_fragment:Sy,uv_pars_fragment:by,uv_pars_vertex:Ey,uv_vertex:Ty,worldpos_vertex:wy,background_vert:Ay,background_frag:Ry,backgroundCube_vert:Cy,backgroundCube_frag:Iy,cube_vert:Py,cube_frag:Ly,depth_vert:Ny,depth_frag:Dy,distance_vert:Uy,distance_frag:Oy,equirect_vert:Fy,equirect_frag:By,linedashed_vert:zy,linedashed_frag:ky,meshbasic_vert:Hy,meshbasic_frag:Gy,meshlambert_vert:Vy,meshlambert_frag:Wy,meshmatcap_vert:Xy,meshmatcap_frag:qy,meshnormal_vert:$y,meshnormal_frag:Yy,meshphong_vert:Jy,meshphong_frag:Ky,meshphysical_vert:Zy,meshphysical_frag:jy,meshtoon_vert:Qy,meshtoon_frag:ev,points_vert:tv,points_frag:nv,shadow_vert:iv,shadow_frag:sv,sprite_vert:rv,sprite_frag:ov},we={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Li={basic:{uniforms:xn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:xn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:xn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:xn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:xn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Te(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:xn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:xn([we.points,we.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:xn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:xn([we.common,we.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:xn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:xn([we.sprite,we.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:xn([we.common,we.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:xn([we.lights,we.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Li.physical={uniforms:xn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Zl={r:0,b:0,g:0},av=new je,Dm=new nt;Dm.set(-1,0,0,0,1,0,0,0,1);function cv(i,e,t,n,s,r){let o=new Te(0),a=s===!0?0:1,c,l,h=null,u=0,f=null;function d(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let v=y.backgroundBlurriness>0;S=e.get(S,v)}return S}function m(y){let S=!1,v=d(y);v===null?p(o,a):v&&v.isColor&&(p(v,1),S=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,S){let v=d(S);v&&v.isCubeTexture?(l===void 0&&(l=new Ft(new ke(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:cr(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(I,P,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(av.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Dm),l.material.toneMapped=ft.getTransfer(v.colorSpace)!==Ct,(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ft(new It(2,2),new wi({name:"BackgroundMaterial",uniforms:cr(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ft.getTransfer(v.colorSpace)!==Ct,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,S){y.getRGB(Zl,Ku(i)),t.buffers.color.setClear(Zl.r,Zl.g,Zl.b,S,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),a=S,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:m,addToRenderList:x,dispose:g}}function lv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(L,N,k,D,W){let q=!1,Y=u(L,D,k,N);r!==Y&&(r=Y,l(r.object)),q=d(L,D,k,W),q&&m(L,D,k,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(L,N,k,D),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,N,k,D){let W=D.wireframe===!0,q=n[N.id];q===void 0&&(q={},n[N.id]=q);let Y=L.isInstancedMesh===!0?L.id:0,le=q[Y];le===void 0&&(le={},q[Y]=le);let X=le[k.id];X===void 0&&(X={},le[k.id]=X);let oe=X[W];return oe===void 0&&(oe=f(c()),X[W]=oe),oe}function f(L){let N=[],k=[],D=[];for(let W=0;W<t;W++)N[W]=0,k[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:k,attributeDivisors:D,object:L,attributes:{},index:null}}function d(L,N,k,D){let W=r.attributes,q=N.attributes,Y=0,le=k.getAttributes();for(let X in le)if(le[X].location>=0){let ie=W[X],Ie=q[X];if(Ie===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(Ie=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(Ie=L.instanceColor)),ie===void 0||ie.attribute!==Ie||Ie&&ie.data!==Ie.data)return!0;Y++}return r.attributesNum!==Y||r.index!==D}function m(L,N,k,D){let W={},q=N.attributes,Y=0,le=k.getAttributes();for(let X in le)if(le[X].location>=0){let ie=q[X];ie===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(ie=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(ie=L.instanceColor));let Ie={};Ie.attribute=ie,ie&&ie.data&&(Ie.data=ie.data),W[X]=Ie,Y++}r.attributes=W,r.attributesNum=Y,r.index=D}function x(){let L=r.newAttributes;for(let N=0,k=L.length;N<k;N++)L[N]=0}function p(L){g(L,0)}function g(L,N){let k=r.newAttributes,D=r.enabledAttributes,W=r.attributeDivisors;k[L]=1,D[L]===0&&(i.enableVertexAttribArray(L),D[L]=1),W[L]!==N&&(i.vertexAttribDivisor(L,N),W[L]=N)}function y(){let L=r.newAttributes,N=r.enabledAttributes;for(let k=0,D=N.length;k<D;k++)N[k]!==L[k]&&(i.disableVertexAttribArray(k),N[k]=0)}function S(L,N,k,D,W,q,Y){Y===!0?i.vertexAttribIPointer(L,N,k,W,q):i.vertexAttribPointer(L,N,k,D,W,q)}function v(L,N,k,D){x();let W=D.attributes,q=k.getAttributes(),Y=N.defaultAttributeValues;for(let le in q){let X=q[le];if(X.location>=0){let oe=W[le];if(oe===void 0&&(le==="instanceMatrix"&&L.instanceMatrix&&(oe=L.instanceMatrix),le==="instanceColor"&&L.instanceColor&&(oe=L.instanceColor)),oe!==void 0){let ie=oe.normalized,Ie=oe.itemSize,He=e.get(oe);if(He===void 0)continue;let te=He.buffer,be=He.type,Ce=He.bytesPerElement,Ge=be===i.INT||be===i.UNSIGNED_INT||oe.gpuType===ul;if(oe.isInterleavedBufferAttribute){let fe=oe.data,We=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,Ut=oe.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Ve=0;Ve<X.locationSize;Ve++)g(X.location+Ve,fe.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ve=0;Ve<X.locationSize;Ve++)p(X.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Ve=0;Ve<X.locationSize;Ve++)S(X.location+Ve,Ie/X.locationSize,be,ie,We*Ce,(Ut+Ie/X.locationSize*Ve)*Ce,Ge)}else{if(oe.isInstancedBufferAttribute){for(let fe=0;fe<X.locationSize;fe++)g(X.location+fe,oe.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let fe=0;fe<X.locationSize;fe++)p(X.location+fe);i.bindBuffer(i.ARRAY_BUFFER,te);for(let fe=0;fe<X.locationSize;fe++)S(X.location+fe,Ie/X.locationSize,be,ie,Ie*Ce,Ie/X.locationSize*fe*Ce,Ge)}}else if(Y!==void 0){let ie=Y[le];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(X.location,ie);break;case 3:i.vertexAttrib3fv(X.location,ie);break;case 4:i.vertexAttrib4fv(X.location,ie);break;default:i.vertexAttrib1fv(X.location,ie)}}}}y()}function I(){z();for(let L in n){let N=n[L];for(let k in N){let D=N[k];for(let W in D){let q=D[W];for(let Y in q)h(q[Y].object),delete q[Y];delete D[W]}}delete n[L]}}function P(L){if(n[L.id]===void 0)return;let N=n[L.id];for(let k in N){let D=N[k];for(let W in D){let q=D[W];for(let Y in q)h(q[Y].object),delete q[Y];delete D[W]}}delete n[L.id]}function _(L){for(let N in n){let k=n[N];for(let D in k){let W=k[D];if(W[L.id]===void 0)continue;let q=W[L.id];for(let Y in q)h(q[Y].object),delete q[Y];delete W[L.id]}}}function T(L){for(let N in n){let k=n[N],D=L.isInstancedMesh===!0?L.id:0,W=k[D];if(W!==void 0){for(let q in W){let Y=W[q];for(let le in Y)h(Y[le].object),delete Y[le];delete W[q]}delete k[D],Object.keys(k).length===0&&delete n[N]}}}function z(){F(),o=!0,r!==s&&(r=s,l(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:F,dispose:I,releaseStatesOfGeometry:P,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function hv(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function uv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==jn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===_i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Nn&&_!==Hn&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Fe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),P=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,maxSamples:I,samples:P}}function dv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ui,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let y=r?0:n,S=y*4,v=g.clippingState||null;c.value=v,v=h(m,f,S,d);for(let I=0;I!==S;++I)v[I]=t[I];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,m!==!0||p===null){let g=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,v=d;S!==x;++S,v+=4)o.copy(u[S]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var wa=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new $o(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new wi({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:ir});r.uniforms.tEquirect.value=t;let o=new Ft(s,r),a=t.minFilter;return t.minFilter===Zn&&(t.minFilter=en),new Yr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},dm=256,fv=3,pv=20,Um=256,Om=16,mv=3,gv=new B,_v=new Te,Ql=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new Ft(new ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=gv}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(_v));let p=new Yr(n,s,h);return p.position.copy(a),p.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dm,qu(e))}_fromTexture(e,t){e.mapping===rr||e.mapping===Zr?this._setSize(e.image.length===0?dm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fm(e,!1,!1),n=Math.log2(e)-fv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===rr||e.mapping===Zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=mm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xv(),this._integrationMaterial=yv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Om);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-mv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Um*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function fm(i,e,t){return new wa(i,{minFilter:Zn,generateMipmaps:e,type:_i,colorSpace:Tn,depthBuffer:t})}function Aa(i,e,t){return new wi({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:An,blending:ir,depthTest:!1,depthWrite:!1})}function xv(){return Aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Um}u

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
	`)}function yv(){return Aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Om}},`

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
	`)}function vv(){return Aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pv}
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
	`)}function pm(){return Aa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mm(){return Aa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Mv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===cl||d===ll)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new wa(m.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",l),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===cl||d===ll,x=d===rr||d===Zr;if(m||x){let p=t.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ql(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return m&&y&&y.height>0||x&&y&&c(y)?(n===null&&(n=new Ql(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===cl?f.mapping=rr:d===ll&&(f.mapping=Zr),f}function c(f){let d=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function l(f){let d=f.target;d.removeEventListener("dispose",l);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Sv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qs("WebGLRenderer: "+n+" extension not supported."),s}}}function bv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)e.update(x[p],i.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=x!==null?x.array.length:p.array.length/3-1,S=p.count>=65535?Ho:ko,v=new S(Math.ceil(y/3)*6,1),I=v.array;if(x!==null){let _=x.array;g=x.version;for(let T=0,z=0;T<y;T+=3){let F=_[T+0],L=_[T+1],N=_[T+2];I[z++]=F,I[z++]=L,I[z++]=L,I[z++]=N,I[z++]=N,I[z++]=F}}else{g=p.version;for(let _=0,T=0;_<y;_+=3){let z=_+0,F=_+1,L=_+2;I[T++]=z,I[T++]=F,I[T++]=F,I[T++]=L,I[T++]=L,I[T++]=z}}v.version=g;let P=r.get(m);P&&e.remove(P),r.set(m,v)}function f(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function Ev(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Tv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function wv(i,e,t){let n=new WeakMap,s=new Dt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let z=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let v=a.attributes.position.count*S,I=1;v>e.maxTextureSize&&(I=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let P=new Float32Array(v*I*4*u),_=new Fo(P,v,I,u);_.type=Hn,_.needsUpdate=!0;let T=S*4;for(let F=0;F<u;F++){let L=p[F],N=g[F],k=y[F],D=v*I*4*F;for(let W=0;W<L.count;W++){let q=W*T;d===!0&&(s.fromBufferAttribute(L,W),P[D+q+0]=s.x,P[D+q+1]=s.y,P[D+q+2]=s.z,P[D+q+3]=0),m===!0&&(s.fromBufferAttribute(N,W),P[D+q+4]=s.x,P[D+q+5]=s.y,P[D+q+6]=s.z,P[D+q+7]=0),x===!0&&(s.fromBufferAttribute(k,W),P[D+q+8]=s.x,P[D+q+9]=s.y,P[D+q+10]=s.z,P[D+q+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new ue(v,I)},n.set(a,f),a.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Av(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Rv={[wu]:"LINEAR_TONE_MAPPING",[Au]:"REINHARD_TONE_MAPPING",[Ru]:"CINEON_TONE_MAPPING",[ga]:"ACES_FILMIC_TONE_MAPPING",[Iu]:"AGX_TONE_MAPPING",[Pu]:"NEUTRAL_TONE_MAPPING",[Cu]:"CUSTOM_TONE_MAPPING"};function Cv(i,e,t,n,s,r){let o=new Fn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Xt;h.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ht([0,2,0,0,2,0],2));let u=new Jc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ft(h,u),d=new nr(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,y=null,S=[],v=!1;this.setSize=function(I,P){o.setSize(I,P),a!==null&&a.setSize(I,P),c!==null&&c.setSize(I,P);for(let _=0;_<S.length;_++){let T=S[_];T.setSize&&T.setSize(I,P)}},this.setEffects=function(I){S=I,v=S.length>0&&S[0].isRenderPass===!0;let P=o.width,_=o.height;S.length>0&&a===null&&(a=new Fn(P,_,{type:_i,depthBuffer:!1,stencilBuffer:!1}),c=new Fn(P,_,{type:_i,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&S.some(z=>z.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&l===null&&(l=new ji(P,_),r===!0&&(l.format=as,l.type=ar)),o.dispose(),o.depthTexture=T?l:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let z=0;z<S.length;z++){let F=S[z];F.setSize&&F.setSize(P,_),T&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(l)}},this.begin=function(I,P){if(p||I.toneMapping===Ii&&S.length===0)return!1;if(y=P,P!==null){let _=P.width,T=P.height;(o.width!==_||o.height!==T)&&this.setSize(_,T)}return v===!1&&I.setRenderTarget(o),g=I.toneMapping,I.toneMapping=Ii,!0},this.hasRenderPass=function(){return v},this.end=function(I,P){I.toneMapping=g,p=!0;let _=o,T=a;for(let z=0;z<S.length;z++){let F=S[z];F.enabled!==!1&&(F.render(I,T,_,P),F.needsSwap!==!1&&(_=T,T=T===a?c:a))}if(m!==I.outputColorSpace||x!==I.toneMapping){m=I.outputColorSpace,x=I.toneMapping,u.defines={},ft.getTransfer(m)===Ct&&(u.defines.SRGB_TRANSFER="");let z=Rv[x];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,I.setRenderTarget(y),I.render(f,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Fm=new tn,Bm=new ji(1,1),zm=new Yo(1),km=new Fo,Hm=new zc,Gm=new $o,gm=[],_m=[],xm=new Float32Array(16),ym=new Float32Array(9),vm=new Float32Array(4);function so(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=gm[s];if(r===void 0&&(r=new Float32Array(s),gm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function eh(i,e){let t=_m[e];t===void 0&&(t=new Int32Array(e),_m[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Iv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function Dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;vm.set(n),i.uniformMatrix2fv(this.addr,!1,vm),on(t,n)}}function Uv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;ym.set(n),i.uniformMatrix3fv(this.addr,!1,ym),on(t,n)}}function Ov(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;xm.set(n),i.uniformMatrix4fv(this.addr,!1,xm),on(t,n)}}function Fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function Hv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function th(i){return i.version===0&&(i.compareFunction=Gu,i.needsUpdate=!0),i}function Xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=th(Bm):r=Fm,t.setTexture2D(e||r,s)}function qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Hm,s)}function $v(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=th(zm):r=Gm,t.setTextureCube(e||r,s)}function Yv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||km,s)}function Jv(i){switch(i){case 5126:return Iv;case 35664:return Pv;case 35665:return Lv;case 35666:return Nv;case 35674:return Dv;case 35675:return Uv;case 35676:return Ov;case 5124:case 35670:return Fv;case 35667:case 35671:return Bv;case 35668:case 35672:return zv;case 35669:case 35673:return kv;case 5125:return Hv;case 36294:return Gv;case 36295:return Vv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Yv}}function Kv(i,e){i.uniform1fv(this.addr,e)}function Zv(i,e){let t=so(e,this.size,2);i.uniform2fv(this.addr,t)}function jv(i,e){let t=so(e,this.size,3);i.uniform3fv(this.addr,t)}function Qv(i,e){let t=so(e,this.size,4);i.uniform4fv(this.addr,t)}function eM(i,e){let t=so(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function tM(i,e){let t=so(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function nM(i,e){let t=so(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function iM(i,e){i.uniform1iv(this.addr,e)}function sM(i,e){i.uniform2iv(this.addr,e)}function rM(i,e){i.uniform3iv(this.addr,e)}function oM(i,e){i.uniform4iv(this.addr,e)}function aM(i,e){i.uniform1uiv(this.addr,e)}function cM(i,e){i.uniform2uiv(this.addr,e)}function lM(i,e){i.uniform3uiv(this.addr,e)}function hM(i,e){i.uniform4uiv(this.addr,e)}function uM(i,e,t){let n=this.cache,s=e.length,r=eh(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=th(Bm):o=Fm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function dM(i,e,t){let n=this.cache,s=e.length,r=eh(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Hm,r[o])}function fM(i,e,t){let n=this.cache,s=e.length,r=eh(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=th(zm):o=Gm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function pM(i,e,t){let n=this.cache,s=e.length,r=eh(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||km,r[o])}function mM(i){switch(i){case 5126:return Kv;case 35664:return Zv;case 35665:return jv;case 35666:return Qv;case 35674:return eM;case 35675:return tM;case 35676:return nM;case 5124:case 35670:return iM;case 35667:case 35671:return sM;case 35668:case 35672:return rM;case 35669:case 35673:return oM;case 5125:return aM;case 36294:return cM;case 36295:return lM;case 36296:return hM;case 35678:case 36198:case 36298:case 36306:case 35682:return uM;case 35679:case 36299:case 36307:return dM;case 35680:case 36300:case 36308:case 36293:return fM;case 36289:case 36303:case 36311:case 36292:return pM}}var nd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jv(t.type)}},id=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mM(t.type)}},sd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ed=/(\w+)(\])?(\[|\.)?/g;function Mm(i,e){i.seq.push(e),i.map[e.id]=e}function gM(i,e,t){let n=i.name,s=n.length;for(ed.lastIndex=0;;){let r=ed.exec(n),o=ed.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Mm(t,l===void 0?new nd(a,i,e):new id(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new sd(a),Mm(t,u)),t=u}}}var no=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);gM(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Sm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _M=37297,xM=0;function yM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var bm=new nt;function vM(i){ft._getMatrix(bm,ft.workingColorSpace,i);let e=`mat3( ${bm.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Uo:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Em(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+yM(i.getShaderSource(e),a)}else return r}function MM(i,e){let t=vM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var SM={[wu]:"Linear",[Au]:"Reinhard",[Ru]:"Cineon",[ga]:"ACESFilmic",[Iu]:"AgX",[Pu]:"Neutral",[Cu]:"Custom"};function bM(i,e){let t=SM[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jl=new B;function EM(){ft.getLuminanceCoefficients(jl);let i=jl.x.toFixed(4),e=jl.y.toFixed(4),t=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function wM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function AM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ta(i){return i!==""}function Tm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var RM=/^[ \t]*#include +<([\w\d./]+)>/gm;function rd(i){return i.replace(RM,CM)}function CM(i,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return rd(t)}var IM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Am(i){return i.replace(IM,PM)}function PM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var LM={[pa]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};function NM(i){return LM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var DM={[Zr]:"ENVMAP_MODE_REFRACTION"};function UM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":DM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var OM={[ma]:"ENVMAP_BLENDING_MULTIPLY",[kp]:"ENVMAP_BLENDING_MIX",[Hp]:"ENVMAP_BLENDING_ADD"};function FM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":OM[i.combine]||"ENVMAP_BLENDING_NONE"}function BM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=NM(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=UM(t),u=FM(t),f=TM(t),d=wM(r),m=s.createProgram(),x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ta).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ta).join(`
`),p.length>0&&(p+=`
`)):(x=[Rm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),p=[Rm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?ut.tonemapping_pars_fragment:"",t.toneMapping!==Ii?bM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,MM("linearToOutputTexel",t.outputColorSpace),EM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),o=rd(o),o=Tm(o,t),o=wm(o,t),a=rd(a),a=Tm(a,t),a=wm(a,t),o=Am(o),a=Am(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+x+o,S=g+p+a,v=Sm(s,s.VERTEX_SHADER,y),I=Sm(s,s.FRAGMENT_SHADER,S);s.attachShader(m,v),s.attachShader(m,I),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function P(F){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(v)||"",k=s.getShaderInfoLog(I)||"",D=L.trim(),W=N.trim(),q=k.trim(),Y=!0,le=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,v,I);else{let X=Em(s,v,"vertex"),oe=Em(s,I,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+D+`
`+X+`
`+oe)}else D!==""?Fe("WebGLProgram: Program Info Log:",D):(W===""||q==="")&&(le=!1);le&&(F.diagnostics={runnable:Y,programLog:D,vertexShader:{log:W,prefix:x},fragmentShader:{log:q,prefix:p}})}s.deleteShader(v),s.deleteShader(I),_=new no(s,m),T=AM(s,m)}let _;this.getUniforms=function(){return _===void 0&&P(this),_};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(m,_M)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xM++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=I,this}var zM=0,od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ad(e),t.set(e,n)),n}},ad=class{constructor(e){this.id=zM++,this.code=e,this.usedTimes=0}};function kM(i){return i===Cs||i===Ma||i===Sa}function HM(i,e,t,n,s,r){let o=new Bo,a=new od,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,T,z,F,L,N){let k=F.fog,D=L.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?F.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Y=e.get(_.envMap||W,q),le=f[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&Fe("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let oe=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ie=oe!==void 0?oe.length:0,Ie=0;D.morphAttributes.position!==void 0&&(Ie=1),D.morphAttributes.normal!==void 0&&(Ie=2),D.morphAttributes.color!==void 0&&(Ie=3);let He,te,be,Ce;if(le){let Me=Li[le];He=Me.vertexShader,te=Me.fragmentShader}else{He=_.vertexShader,te=_.fragmentShader;let Me=a.getVertexShaderStage(_),Lt=a.getFragmentShaderStage(_);a.update(_,Me,Lt),be=Me.id,Ce=Lt.id}let Ge=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),We=L.isInstancedMesh===!0,Ut=L.isBatchedMesh===!0,Ve=!!_.map,st=!!_.matcap,rt=!!Y,ae=rt&&Y.isPMREMTexture===!0,pe=!!_.aoMap,me=!!_.lightMap,Re=!!_.bumpMap&&_.wireframe===!1,ye=!!_.normalMap,Qe=!!_.displacementMap,Ue=!!_.emissiveMap,at=!!_.metalnessMap,gt=!!_.roughnessMap,yt=_.anisotropy>0,G=_.clearcoat>0,$t=_.diffuseRoughness>0,lt=_.dispersion>0,Pt=_.retroreflectivity>0,xe=_.iridescence>0,Je=_.sheen>0,Be=_.transmission>0,Xe=yt&&!!_.anisotropyMap,U=G&&!!_.clearcoatMap,b=G&&!!_.clearcoatNormalMap,$=G&&!!_.clearcoatRoughnessMap,de=$t&&!!_.diffuseRoughnessMap,re=xe&&!!_.iridescenceMap,ge=xe&&!!_.iridescenceThicknessMap,E=Je&&!!_.sheenColorMap,R=Je&&!!_.sheenRoughnessMap,C=!!_.specularMap,A=!!_.specularColorMap,M=!!_.specularIntensityMap,O=Be&&!!_.transmissionMap,H=Be&&!!_.thicknessMap,j=!!_.gradientMap,ne=!!_.alphaMap,he=_.alphaTest>0,Pe=!!_.alphaHash,et=!!_.extensions,ce=Ii;_.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(ce=i.toneMapping);let ze=ae?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,tt={shaderID:le,shaderType:_.type,shaderName:_.name,vertexShader:He,fragmentShader:te,defines:_.defines,customVertexShaderID:be,customFragmentShaderID:Ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:Ut,batchingColor:Ut&&L._colorsTexture!==null,instancing:We,instancingColor:We&&L.instanceColor!==null,instancingMorph:We&&L.morphTexture!==null,outputColorSpace:Ge===null?i.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ve,matcap:st,envMap:rt,envMapMode:rt&&Y.mapping,envMapPMREM:ae,envMapMaxLod:ae?ze.length-1:null,envMapSize:ae?ze[0].width:null,aoMap:pe,lightMap:me,bumpMap:Re,normalMap:ye,displacementMap:Qe,emissiveMap:Ue,normalMapObjectSpace:ye&&_.normalMapType===$p,normalMapTangentSpace:ye&&_.normalMapType===to,packedNormalMap:ye&&_.normalMapType===to&&kM(_.normalMap.format),metalnessMap:at,roughnessMap:gt,anisotropy:yt,anisotropyMap:Xe,clearcoat:G,clearcoatMap:U,clearcoatNormalMap:b,clearcoatRoughnessMap:$,diffuseRoughness:$t,diffuseRoughnessMap:de,dispersion:lt,retroreflection:Pt,iridescence:xe,iridescenceMap:re,iridescenceThicknessMap:ge,sheen:Je,sheenColorMap:E,sheenRoughnessMap:R,specularMap:C,specularColorMap:A,specularIntensityMap:M,transmission:Be,transmissionMap:O,thicknessMap:H,gradientMap:j,opaque:_.transparent===!1&&_.blending===Kr&&_.alphaToCoverage===!1,alphaMap:ne,alphaTest:he,alphaHash:Pe,combine:_.combine,mapUv:Ve&&d(_.map.channel),aoMapUv:pe&&d(_.aoMap.channel),lightMapUv:me&&d(_.lightMap.channel),bumpMapUv:Re&&d(_.bumpMap.channel),normalMapUv:ye&&d(_.normalMap.channel),displacementMapUv:Qe&&d(_.displacementMap.channel),emissiveMapUv:Ue&&d(_.emissiveMap.channel),metalnessMapUv:at&&d(_.metalnessMap.channel),roughnessMapUv:gt&&d(_.roughnessMap.channel),anisotropyMapUv:Xe&&d(_.anisotropyMap.channel),clearcoatMapUv:U&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:re&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:E&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:R&&d(_.sheenRoughnessMap.channel),specularMapUv:C&&d(_.specularMap.channel),specularColorMapUv:A&&d(_.specularColorMap.channel),specularIntensityMapUv:M&&d(_.specularIntensityMap.channel),transmissionMapUv:O&&d(_.transmissionMap.channel),thicknessMapUv:H&&d(_.thicknessMap.channel),alphaMapUv:ne&&d(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ye||yt),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Ve||ne),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&ye===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ie,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:N.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ve&&_.map.isVideoTexture===!0&&ft.getTransfer(_.map.colorSpace)===Ct,decodeVideoTextureEmissive:Ue&&_.emissiveMap.isVideoTexture===!0&&ft.getTransfer(_.emissiveMap.colorSpace)===Ct,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===sn,flipSided:_.side===An,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:et&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&_.extensions.multiDraw===!0||Ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return tt.vertexUv1s=c.has(1),tt.vertexUv2s=c.has(2),tt.vertexUv3s=c.has(3),c.clear(),tt}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let z in _.defines)T.push(z),T.push(_.defines[z]);return _.isRawShaderMaterial===!1&&(p(T,_),g(T,_),T.push(i.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function p(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function g(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let T=f[_.type],z;if(T){let F=Li[T];z=lm.clone(F.uniforms)}else z=_.uniforms;return z}function S(_,T){let z=h.get(T);return z!==void 0?++z.usedTimes:(z=new BM(i,T,_,s),l.push(z),h.set(T,z)),z}function v(_){if(--_.usedTimes===0){let T=l.indexOf(_);l[T]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function I(_){a.remove(_)}function P(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:S,releaseProgram:v,releaseShaderCache:I,programs:l,dispose:P}}function GM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function VM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Cm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Im(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,x,p,g){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:g},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=m,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=p,y.group=g),e++,y}function c(f,d,m,x,p,g,y){y.reversedDepth===!0&&(p=-p);let S=a(f,d,m,x,p,g);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):t.push(S)}function l(f,d,m,x,p,g){let y=a(f,d,m,x,p,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||VM),n.length>1&&n.sort(d||Cm),s.length>1&&s.sort(d||Cm)}function u(){for(let f=e,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function WM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Im,i.set(n,[o])):s>=r.length?(o=new Im,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function XM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Te};break;case"SpotLight":t={position:new B,direction:new B,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function qM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $M=0;function YM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function JM(i){let e=new XM,t=qM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let s=new B,r=new je,o=new je;function a(l){let h=0,u=0,f=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let d=0,m=0,x=0,p=0,g=0,y=0,S=0,v=0,I=0,P=0,_=0,T=0,z=0,F=0;l.sort(YM);for(let N=0,k=l.length;N<k;N++){let D=l[N],W=D.color,q=D.intensity,Y=D.distance,le=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Cs?le=D.shadow.map.texture:le=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=W.r*q,u+=W.g*q,f+=W.b*q;else if(D.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(D.sh.coefficients[X],q);F++}else if(D.isSunLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let oe=D.shadow,ie=t.get(D);ie.shadowIntensity=oe.intensity,ie.shadowBias=oe.bias,ie.shadowNormalBias=oe.normalBias,ie.shadowRadius=oe.radius,ie.shadowMapSize.copy(oe.mapSize).multiply(oe.getFrameExtents()),n.sunShadow[m]=ie,n.sunShadowMap[m]=le;let Ie=oe.getViewportCount();for(let He=0;He<Ie;He++)n.sunShadowMatrix[x+He]=oe.getMatrix(He),n.sunShadowCascade[x+He]=oe._cascadeData[He];x+=Ie,m++}n.sun[d]=X,d++}else if(D.isDirectionalLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let oe=D.shadow,ie=t.get(D);ie.shadowIntensity=oe.intensity,ie.shadowBias=oe.bias,ie.shadowNormalBias=oe.normalBias,ie.shadowRadius=oe.radius,ie.shadowMapSize=oe.mapSize,n.directionalShadow[p]=ie,n.directionalShadowMap[p]=le,n.directionalShadowMatrix[p]=D.shadow.matrix,I++}n.directional[p]=X,p++}else if(D.isSpotLight){let X=e.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(W).multiplyScalar(q),X.distance=Y,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[y]=X;let oe=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,oe.updateMatrices(D),D.castShadow&&z++),n.spotLightMatrix[y]=oe.matrix,D.castShadow){let ie=t.get(D);ie.shadowIntensity=oe.intensity,ie.shadowBias=oe.bias,ie.shadowNormalBias=oe.normalBias,ie.shadowRadius=oe.radius,ie.shadowMapSize=oe.mapSize,n.spotShadow[y]=ie,n.spotShadowMap[y]=le,_++}y++}else if(D.isRectAreaLight){let X=e.get(D);X.color.copy(W).multiplyScalar(q),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=X,S++}else if(D.isPointLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let oe=D.shadow,ie=t.get(D);ie.shadowIntensity=oe.intensity,ie.shadowBias=oe.bias,ie.shadowNormalBias=oe.normalBias,ie.shadowRadius=oe.radius,ie.shadowMapSize=oe.mapSize,ie.shadowCameraNear=oe.camera.near,ie.shadowCameraFar=oe.camera.far,n.pointShadow[g]=ie,n.pointShadowMap[g]=le,n.pointShadowMatrix[g]=D.shadow.matrix,P++}n.point[g]=X,g++}else if(D.isHemisphereLight){let X=e.get(D);X.skyColor.copy(D.color).multiplyScalar(q),X.groundColor.copy(D.groundColor).multiplyScalar(q),n.hemi[v]=X,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.sunLength!==d||L.directionalLength!==p||L.pointLength!==g||L.spotLength!==y||L.rectAreaLength!==S||L.hemiLength!==v||L.numSunShadows!==m||L.numDirectionalShadows!==I||L.numPointShadows!==P||L.numSpotShadows!==_||L.numSpotMaps!==T||L.numLightProbes!==F)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=S,n.point.length=g,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=P,n.pointShadowMap.length=P,n.pointShadowMatrix.length=P,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-z,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=F,L.sunLength=d,L.directionalLength=p,L.pointLength=g,L.spotLength=y,L.rectAreaLength=S,L.hemiLength=v,L.numSunShadows=m,L.numDirectionalShadows=I,L.numPointShadows=P,L.numSpotShadows=_,L.numSpotMaps=T,L.numLightProbes=F,n.version=$M++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let y=0,S=l.length;y<S;y++){let v=l[y];if(v.isSunLight){let I=n.sun[u];I.direction.setFromMatrixPosition(v.matrixWorld),I.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let I=n.directional[f];I.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),f++}else if(v.isSpotLight){let I=n.spot[m];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let I=n.rectArea[x];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),I.halfWidth.set(v.width*.5,0,0),I.halfHeight.set(0,v.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let I=n.point[d];I.position.setFromMatrixPosition(v.matrixWorld),I.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let I=n.hemi[p];I.direction.setFromMatrixPosition(v.matrixWorld),I.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:n}}function Pm(i){let e=new JM(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function c(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function KM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Pm(i),e.set(s,[a])):r>=o.length?(a=new Pm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ZM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jM=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,QM=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],eS=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Lm=new je,Ea=new B,td=new B;function tS(i,e,t){let n=new bs,s=new ue,r=new ue,o=new Dt,a=new Kc,c=new Zc,l={},h=t.maxTextureSize,u={[Ci]:An,[An]:Ci,[sn]:sn},f=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:ZM,fragmentShader:jM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Xt;m.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ft(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pa;let g=this.type;this.render=function(P,_,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;this.type===al&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pa);let z=i.getRenderTarget(),F=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ir),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=g!==this.type;k&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(W=>W.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,W=P.length;D<W;D++){let q=P[D],Y=q.shadow;if(Y===void 0){Fe("WebGLShadowMap:",q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let le=Y.getFrameExtents();s.multiply(le),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,Y.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=X,Y.map===null||k===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Jr){if(q.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Fn(s.x,s.y,{format:Cs,type:_i,minFilter:en,magFilter:en,generateMipmaps:!1}),Y.map.texture.name=q.name+".shadowMap",Y.map.depthTexture=new ji(s.x,s.y,Hn),Y.map.depthTexture.name=q.name+".shadowMapDepth",Y.map.depthTexture.format=Ji,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Kt,Y.map.depthTexture.magFilter=Kt}else q.isPointLight?(Y.map=new wa(s.x),Y.map.depthTexture=new Yo(s.x,gi)):(Y.map=new Fn(s.x,s.y),Y.map.depthTexture=new ji(s.x,s.y,gi)),Y.map.depthTexture.name=q.name+".shadowMap",Y.map.depthTexture.format=Ji,this.type===pa?(Y.map.depthTexture.compareFunction=X?Hu:ku,Y.map.depthTexture.minFilter=en,Y.map.depthTexture.magFilter=en):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Kt,Y.map.depthTexture.magFilter=Kt);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let oe=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();q.isPointLight!==!0&&Y.updateMatrices(q,T);let ie=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:T.layers;for(let Ie=0;Ie<oe;Ie++){let He=Y.getCamera(Ie);if(q.isPointLight){let te=Y.camera,be=Y.matrix,Ce=q.distance||te.far;Ce!==te.far&&(te.far=Ce,te.updateProjectionMatrix()),Ea.setFromMatrixPosition(q.matrixWorld),te.position.copy(Ea),td.copy(te.position),td.add(QM[Ie]),te.up.copy(eS[Ie]),te.lookAt(td),te.updateMatrixWorld(),be.makeTranslation(-Ea.x,-Ea.y,-Ea.z),Lm.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Lm,te.coordinateSystem,te.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,Ie),i.clear();else{Ie===0&&(i.setRenderTarget(Y.map),i.clear());let te=Y.getViewport(Ie);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),N.viewport(o)}n=Y.getFrustum(Ie),v(_,T,He,q,ie,this.type)}Y.isPointLightShadow!==!0&&this.type===Jr&&y(Y,T),Y.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(z,F,L)};function y(P,_){let T=e.update(x);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null?P.mapPass=new Fn(s.x,s.y,{format:Cs,type:_i}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),f.uniforms.shadow_pass.value=P.map.depthTexture,f.uniforms.resolution.value.set(P.map.width,P.map.height),f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(_,null,T,f,x,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value.set(P.map.width,P.map.height),d.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(_,null,T,d,x,null)}function S(P,_,T,z){let F=null,L=T.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(L!==void 0)F=L;else if(F=T.isPointLight===!0?c:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=F.uuid,k=_.uuid,D=l[N];D===void 0&&(D={},l[N]=D);let W=D[k];W===void 0&&(W=F.clone(),D[k]=W,_.addEventListener("dispose",I)),F=W}if(F.visible=_.visible,F.wireframe=_.wireframe,z===Jr?F.side=_.shadowSide!==null?_.shadowSide:_.side:F.side=_.shadowSide!==null?_.shadowSide:u[_.side],F.alphaMap=_.alphaMap,F.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,F.map=_.map,F.clipShadows=_.clipShadows,F.clippingPlanes=_.clippingPlanes,F.clipIntersection=_.clipIntersection,F.displacementMap=_.displacementMap,F.displacementScale=_.displacementScale,F.displacementBias=_.displacementBias,F.wireframeLinewidth=_.wireframeLinewidth,F.linewidth=_.linewidth,T.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let N=i.properties.get(F);N.light=T}return F}function v(P,_,T,z,F,L){if(P.visible===!1)return;if(P.layers.test(F)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&L===Jr)&&(!P.frustumCulled||P.intersectsFrustum(n))){P.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,P.matrixWorld);let D=e.update(P),W=P.material;if(Array.isArray(W)){let q=D.groups;for(let Y=0,le=q.length;Y<le;Y++){let X=q[Y],oe=W[X.materialIndex];if(oe&&oe.visible){let ie=S(P,oe,z,L);P.onBeforeShadow(i,P,_,T,D,ie,X),i.renderBufferDirect(T,null,D,ie,P,X),P.onAfterShadow(i,P,_,T,D,ie,X)}}}else if(W.visible){let q=S(P,W,z,L);P.onBeforeShadow(i,P,_,T,D,q,null),i.renderBufferDirect(T,null,D,q,P,null),P.onAfterShadow(i,P,_,T,D,q,null)}}let k=P.children;for(let D=0,W=k.length;D<W;D++)v(k[D],_,T,z,F,L)}function I(P){P.target.removeEventListener("dispose",I);for(let T in l){let z=l[T],F=P.target.uuid;F in z&&(z[F].dispose(),delete z[F])}}}function nS(i,e){function t(){let M=!1,O=new Dt,H=null,j=new Dt(0,0,0,0);return{setMask:function(ne){H!==ne&&!M&&(i.colorMask(ne,ne,ne,ne),H=ne)},setLocked:function(ne){M=ne},setClear:function(ne,he,Pe,et,ce){ce===!0&&(ne*=et,he*=et,Pe*=et),O.set(ne,he,Pe,et),j.equals(O)===!1&&(i.clearColor(ne,he,Pe,et),j.copy(O))},reset:function(){M=!1,H=null,j.set(-1,0,0,0)}}}function n(){let M=!1,O=!1,H=null,j=null,ne=null;return{setReversed:function(he){if(O!==he){let Pe=e.get("EXT_clip_control");he?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),O=he;let et=ne;ne=null,this.setClear(et)}},getReversed:function(){return O},setTest:function(he){he?fe(i.DEPTH_TEST):We(i.DEPTH_TEST)},setMask:function(he){H!==he&&!M&&(i.depthMask(he),H=he)},setFunc:function(he){if(O&&(he=im[he]),j!==he){switch(he){case Ic:i.depthFunc(i.NEVER);break;case Pc:i.depthFunc(i.ALWAYS);break;case Lc:i.depthFunc(i.LESS);break;case Ir:i.depthFunc(i.LEQUAL);break;case Nc:i.depthFunc(i.EQUAL);break;case Dc:i.depthFunc(i.GEQUAL);break;case Uc:i.depthFunc(i.GREATER);break;case Oc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=he}},setLocked:function(he){M=he},setClear:function(he){ne!==he&&(ne=he,O&&(he=1-he),i.clearDepth(he))},reset:function(){M=!1,H=null,j=null,ne=null,O=!1}}}function s(){let M=!1,O=null,H=null,j=null,ne=null,he=null,Pe=null,et=null,ce=null;return{setTest:function(ze){M||(ze?fe(i.STENCIL_TEST):We(i.STENCIL_TEST))},setMask:function(ze){O!==ze&&!M&&(i.stencilMask(ze),O=ze)},setFunc:function(ze,tt,Me){(H!==ze||j!==tt||ne!==Me)&&(i.stencilFunc(ze,tt,Me),H=ze,j=tt,ne=Me)},setOp:function(ze,tt,Me){(he!==ze||Pe!==tt||et!==Me)&&(i.stencilOp(ze,tt,Me),he=ze,Pe=tt,et=Me)},setLocked:function(ze){M=ze},setClear:function(ze){ce!==ze&&(i.clearStencil(ze),ce=ze)},reset:function(){M=!1,O=null,H=null,j=null,ne=null,he=null,Pe=null,et=null,ce=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],x=null,p=!1,g=null,y=null,S=null,v=null,I=null,P=null,_=null,T=new Te(0,0,0),z=0,F=!1,L=null,N=null,k=null,D=null,W=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,le=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(X)[1]),Y=le>=1):X.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Y=le>=2);let oe=null,ie={},Ie=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),te=new Dt().fromArray(Ie),be=new Dt().fromArray(He);function Ce(M,O,H,j){let ne=new Uint8Array(4),he=i.createTexture();i.bindTexture(M,he),i.texParameteri(M,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(M,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<H;Pe++)M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?i.texImage3D(O,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(O+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return he}let Ge={};Ge[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),Ge[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ge[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(i.DEPTH_TEST),o.setFunc(Ir),Re(!1),ye(vu),fe(i.CULL_FACE),pe(ir);function fe(M){h[M]!==!0&&(i.enable(M),h[M]=!0)}function We(M){h[M]!==!1&&(i.disable(M),h[M]=!1)}function Ut(M,O){return f[M]!==O?(i.bindFramebuffer(M,O),f[M]=O,M===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=O),M===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=O),!0):!1}function Ve(M,O){let H=m,j=!1;if(M){H=d.get(O),H===void 0&&(H=[],d.set(O,H));let ne=M.textures;if(H.length!==ne.length||H[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Pe=ne.length;he<Pe;he++)H[he]=i.COLOR_ATTACHMENT0+he;H.length=ne.length,j=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,j=!0);j&&i.drawBuffers(H)}function st(M){return x!==M?(i.useProgram(M),x=M,!0):!1}let rt={[sr]:i.FUNC_ADD,[bp]:i.FUNC_SUBTRACT,[Ep]:i.FUNC_REVERSE_SUBTRACT};rt[Tp]=i.MIN,rt[wp]=i.MAX;let ae={[Ap]:i.ZERO,[Rp]:i.ONE,[Cp]:i.SRC_COLOR,[Eu]:i.SRC_ALPHA,[Up]:i.SRC_ALPHA_SATURATE,[Np]:i.DST_COLOR,[Pp]:i.DST_ALPHA,[Ip]:i.ONE_MINUS_SRC_COLOR,[Tu]:i.ONE_MINUS_SRC_ALPHA,[Dp]:i.ONE_MINUS_DST_COLOR,[Lp]:i.ONE_MINUS_DST_ALPHA,[Op]:i.CONSTANT_COLOR,[Fp]:i.ONE_MINUS_CONSTANT_COLOR,[Bp]:i.CONSTANT_ALPHA,[zp]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(M,O,H,j,ne,he,Pe,et,ce,ze){if(M===ir){p===!0&&(We(i.BLEND),p=!1);return}if(p===!1&&(fe(i.BLEND),p=!0),M!==Sp){if(M!==g||ze!==F){if((y!==sr||I!==sr)&&(i.blendEquation(i.FUNC_ADD),y=sr,I=sr),ze)switch(M){case Kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mu:i.blendFunc(i.ONE,i.ONE);break;case Su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",M);break}else switch(M){case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Su:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bu:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",M);break}S=null,v=null,P=null,_=null,T.set(0,0,0),z=0,g=M,F=ze}return}ne=ne||O,he=he||H,Pe=Pe||j,(O!==y||ne!==I)&&(i.blendEquationSeparate(rt[O],rt[ne]),y=O,I=ne),(H!==S||j!==v||he!==P||Pe!==_)&&(i.blendFuncSeparate(ae[H],ae[j],ae[he],ae[Pe]),S=H,v=j,P=he,_=Pe),(et.equals(T)===!1||ce!==z)&&(i.blendColor(et.r,et.g,et.b,ce),T.copy(et),z=ce),g=M,F=!1}function me(M,O){M.side===sn?We(i.CULL_FACE):fe(i.CULL_FACE);let H=M.side===An;O&&(H=!H),Re(H),M.blending===Kr&&M.transparent===!1?pe(ir):pe(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),o.setFunc(M.depthFunc),o.setTest(M.depthTest),o.setMask(M.depthWrite),r.setMask(M.colorWrite);let j=M.stencilWrite;a.setTest(j),j&&(a.setMask(M.stencilWriteMask),a.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),a.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),Ue(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):We(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(M){L!==M&&(M?i.frontFace(i.CW):i.frontFace(i.CCW),L=M)}function ye(M){M!==vp?(fe(i.CULL_FACE),M!==N&&(M===vu?i.cullFace(i.BACK):M===Mp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):We(i.CULL_FACE),N=M}function Qe(M){M!==k&&(Y&&i.lineWidth(M),k=M)}function Ue(M,O,H){M?(fe(i.POLYGON_OFFSET_FILL),(D!==O||W!==H)&&(D=O,W=H,o.getReversed()&&(O=-O,H=-H),i.polygonOffset(O,H))):We(i.POLYGON_OFFSET_FILL)}function at(M){M?fe(i.SCISSOR_TEST):We(i.SCISSOR_TEST)}function gt(M){M===void 0&&(M=i.TEXTURE0+q-1),oe!==M&&(i.activeTexture(M),oe=M)}function yt(M,O,H){H===void 0&&(oe===null?H=i.TEXTURE0+q-1:H=oe);let j=ie[H];j===void 0&&(j={type:void 0,texture:void 0},ie[H]=j),(j.type!==M||j.texture!==O)&&(oe!==H&&(i.activeTexture(H),oe=H),i.bindTexture(M,O||Ge[M]),j.type=M,j.texture=O)}function G(){let M=ie[oe];M!==void 0&&M.type!==void 0&&(i.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)}function $t(){try{i.compressedTexImage2D(...arguments)}catch(M){Ke("WebGLState:",M)}}function lt(){try{i.compressedTexImage3D(...arguments)}catch(M){Ke("WebGLState:",M)}}function Pt(){try{i.texSubImage2D(...arguments)}catch(M){Ke("WebGLState:",M)}}function xe(){try{i.texSubImage3D(...arguments)}catch(M){Ke("WebGLState:",M)}}function Je(){try{i.compressedTexSubImage2D(...arguments)}catch(M){Ke("WebGLState:",M)}}function Be(){try{i.compressedTexSubImage3D(...arguments)}catch(M){Ke("WebGLState:",M)}}function Xe(){try{i.texStorage2D(...arguments)}catch(M){Ke("WebGLState:",M)}}function U(){try{i.texStorage3D(...arguments)}catch(M){Ke("WebGLState:",M)}}function b(){try{i.texImage2D(...arguments)}catch(M){Ke("WebGLState:",M)}}function $(){try{i.texImage3D(...arguments)}catch(M){Ke("WebGLState:",M)}}function de(M){return u[M]!==void 0?u[M]:i.getParameter(M)}function re(M,O){u[M]!==O&&(i.pixelStorei(M,O),u[M]=O)}function ge(M){te.equals(M)===!1&&(i.scissor(M.x,M.y,M.z,M.w),te.copy(M))}function E(M){be.equals(M)===!1&&(i.viewport(M.x,M.y,M.z,M.w),be.copy(M))}function R(M,O){let H=l.get(O);H===void 0&&(H=new WeakMap,l.set(O,H));let j=H.get(M);j===void 0&&(j=i.getUniformBlockIndex(O,M.name),i.uniformBlockBinding(O,j,j),H.set(M,j))}function C(M,O,H){let ne=l.get(O).get(M);c[ne]!==H&&(i.bindBufferBase(i.UNIFORM_BUFFER,ne,H),c[ne]=H)}function A(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},oe=null,ie={},f={},c={},d=new WeakMap,m=[],x=null,p=!1,g=null,y=null,S=null,v=null,I=null,P=null,_=null,T=new Te(0,0,0),z=0,F=!1,L=null,N=null,k=null,D=null,W=null,te.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:We,bindFramebuffer:Ut,drawBuffers:Ve,useProgram:st,setBlending:pe,setMaterial:me,setFlipSided:Re,setCullFace:ye,setLineWidth:Qe,setPolygonOffset:Ue,setScissorTest:at,activeTexture:gt,bindTexture:yt,unbindTexture:G,compressedTexImage2D:$t,compressedTexImage3D:lt,texImage2D:b,texImage3D:$,pixelStorei:re,getParameter:de,updateUBOMapping:R,uniformBlockBinding:C,texStorage2D:Xe,texStorage3D:U,texSubImage2D:Pt,texSubImage3D:xe,compressedTexSubImage2D:Je,compressedTexSubImage3D:Be,scissor:ge,viewport:E,reset:A}}function iS(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,x=new FinalizationRegistry(U=>m.delete(U)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,b){return p?new OffscreenCanvas(U,b):Nr("canvas")}function y(U,b,$){let de=1,re=Xe(U);if((re.width>$||re.height>$)&&(de=$/Math.max(re.width,re.height)),de<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let ge=Math.floor(de*re.width),E=Math.floor(de*re.height);f===void 0&&(f=g(ge,E));let R=b?g(ge,E):f;return R.width=ge,R.height=E,R.getContext("2d").drawImage(U,0,0,ge,E),Fe("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ge+"x"+E+")."),R}else return"data"in U&&Fe("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),U;return U}function S(U){return U.generateMipmaps}function v(U){i.generateMipmap(U)}function I(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(U,b,$,de,re,ge=!1){if(U!==null){if(i[U]!==void 0)return i[U];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let E;de&&(E=e.get("EXT_texture_norm16"),E||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let R=b;if(b===i.RED&&($===i.FLOAT&&(R=i.R32F),$===i.HALF_FLOAT&&(R=i.R16F),$===i.UNSIGNED_BYTE&&(R=i.R8),$===i.UNSIGNED_SHORT&&E&&(R=E.R16_EXT),$===i.SHORT&&E&&(R=E.R16_SNORM_EXT)),b===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(R=i.R8UI),$===i.UNSIGNED_SHORT&&(R=i.R16UI),$===i.UNSIGNED_INT&&(R=i.R32UI),$===i.BYTE&&(R=i.R8I),$===i.SHORT&&(R=i.R16I),$===i.INT&&(R=i.R32I)),b===i.RG&&($===i.FLOAT&&(R=i.RG32F),$===i.HALF_FLOAT&&(R=i.RG16F),$===i.UNSIGNED_BYTE&&(R=i.RG8),$===i.UNSIGNED_SHORT&&E&&(R=E.RG16_EXT),$===i.SHORT&&E&&(R=E.RG16_SNORM_EXT)),b===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(R=i.RG8UI),$===i.UNSIGNED_SHORT&&(R=i.RG16UI),$===i.UNSIGNED_INT&&(R=i.RG32UI),$===i.BYTE&&(R=i.RG8I),$===i.SHORT&&(R=i.RG16I),$===i.INT&&(R=i.RG32I)),b===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(R=i.RGB8UI),$===i.UNSIGNED_SHORT&&(R=i.RGB16UI),$===i.UNSIGNED_INT&&(R=i.RGB32UI),$===i.BYTE&&(R=i.RGB8I),$===i.SHORT&&(R=i.RGB16I),$===i.INT&&(R=i.RGB32I)),b===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(R=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(R=i.RGBA16UI),$===i.UNSIGNED_INT&&(R=i.RGBA32UI),$===i.BYTE&&(R=i.RGBA8I),$===i.SHORT&&(R=i.RGBA16I),$===i.INT&&(R=i.RGBA32I)),b===i.RGB&&($===i.UNSIGNED_SHORT&&E&&(R=E.RGB16_EXT),$===i.SHORT&&E&&(R=E.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(R=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(R=i.R11F_G11F_B10F)),b===i.RGBA){let C=ge?Uo:ft.getTransfer(re);$===i.FLOAT&&(R=i.RGBA32F),$===i.HALF_FLOAT&&(R=i.RGBA16F),$===i.UNSIGNED_BYTE&&(R=C===Ct?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&E&&(R=E.RGBA16_EXT),$===i.SHORT&&E&&(R=E.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(R=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(R=i.RGB5_A1)}return(R===i.R16F||R===i.R32F||R===i.RG16F||R===i.RG32F||R===i.RGBA16F||R===i.RGBA32F)&&e.get("EXT_color_buffer_float"),R}function _(U,b){let $;return U?b===null||b===gi||b===ar?$=i.DEPTH24_STENCIL8:b===Hn?$=i.DEPTH32F_STENCIL8:b===Qr&&($=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===gi||b===ar?$=i.DEPTH_COMPONENT24:b===Hn?$=i.DEPTH_COMPONENT32F:b===Qr&&($=i.DEPTH_COMPONENT16),$}function T(U,b){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==Kt&&U.minFilter!==en?Math.log2(Math.max(b.width,b.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?b.mipmaps.length:1}function z(U){let b=new WeakRef(U);n.get(U).__ref=b,m.add(b),x.register(U,b,b)}function F(U){let b=n.get(U).__ref;b!==void 0&&(m.delete(b),x.unregister(b))}function L(U){k(U.target)}function N(U){D(U.target)}function k(U){U.removeEventListener("dispose",L),F(U),q(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&u.delete(U)}function D(U){U.removeEventListener("dispose",N),F(U),le(U)}function W(){for(let U of m){let b=U.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):k(b))}m.clear(),u.clear()}function q(U){let b=n.get(U);if(b.__webglInit===void 0)return;let $=U.source,de=d.get($);if(de){let re=de[b.__cacheKey];re.usedTimes--,re.usedTimes===0&&Y(U),Object.keys(de).length===0&&d.delete($)}n.remove(U)}function Y(U){let b=n.get(U);i.deleteTexture(b.__webglTexture);let $=U.source,de=d.get($);delete de[b.__cacheKey],o.memory.textures--}function le(U){let b=n.get(U);b.__depthDisposeCallback&&b.__depthDisposeCallback();let $=U.depthTexture;if($&&$.renderTarget===U&&k($),U.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(b.__webglFramebuffer[re]))for(let ge=0;ge<b.__webglFramebuffer[re].length;ge++)i.deleteFramebuffer(b.__webglFramebuffer[re][ge]);else i.deleteFramebuffer(b.__webglFramebuffer[re]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[re])}else{if(Array.isArray(b.__webglFramebuffer))for(let re=0;re<b.__webglFramebuffer.length;re++)i.deleteFramebuffer(b.__webglFramebuffer[re]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let re=0;re<b.__webglColorRenderbuffer.length;re++)b.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[re]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let de=U.textures;for(let re=0,ge=de.length;re<ge;re++){let E=n.get(de[re]);E.__webglTexture&&(i.deleteTexture(E.__webglTexture),o.memory.textures--),n.remove(de[re])}n.remove(U)}let X=0;function oe(){X=0}function ie(){return X}function Ie(U){X=U}function He(){let U=X;return U>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,U}function te(U){let b=[];return b.push(U.wrapS),b.push(U.wrapT),b.push(U.wrapR||0),b.push(U.magFilter),b.push(U.minFilter),b.push(U.anisotropy),b.push(U.internalFormat),b.push(U.format),b.push(U.type),b.push(U.generateMipmaps),b.push(U.mipmapsAutoUpdate),b.push(U.premultiplyAlpha),b.push(U.flipY),b.push(U.unpackAlignment),b.push(U.colorSpace),b.join()}function be(U,b){let $=n.get(U);if(U.isVideoTexture&&Je(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&$.__version!==U.version){let de=U.image;if(de===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{me($,U,b);return}}else U.isExternalTexture&&($.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+b)}function Ce(U,b){let $=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){me($,U,b);return}else U.isExternalTexture&&($.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+b)}function Ge(U,b){let $=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){me($,U,b);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+b)}function fe(U,b){let $=n.get(U);if(U.version>0&&$.__version!==U.version){Re($,U,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+b)}let We={[Ss]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Pr]:i.MIRRORED_REPEAT},Ut={[Kt]:i.NEAREST,[hl]:i.NEAREST_MIPMAP_NEAREST,[or]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[jr]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},Ve={[Jp]:i.NEVER,[Gu]:i.ALWAYS,[Kp]:i.LESS,[ku]:i.LEQUAL,[Zp]:i.EQUAL,[Hu]:i.GEQUAL,[jp]:i.GREATER,[Qp]:i.NOTEQUAL};function st(U,b){if(b.type===Hn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===en||b.magFilter===jr||b.magFilter===or||b.magFilter===Zn||b.minFilter===en||b.minFilter===jr||b.minFilter===or||b.minFilter===Zn)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,We[b.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,We[b.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,We[b.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,Ut[b.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,Ut[b.minFilter]),b.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,Ve[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Kt||b.minFilter!==or&&b.minFilter!==Zn||b.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function rt(U,b){let $=!1;U.__webglInit===void 0&&(U.__webglInit=!0,b.addEventListener("dispose",L),z(b));let de=b.source,re=d.get(de);re===void 0&&(re={},d.set(de,re));let ge=te(b);if(ge!==U.__cacheKey){re[ge]===void 0&&(re[ge]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),re[ge].usedTimes++;let E=re[U.__cacheKey];E!==void 0&&(re[U.__cacheKey].usedTimes--,E.usedTimes===0&&Y(b)),U.__cacheKey=ge,U.__webglTexture=re[ge].texture}return $}function ae(U,b,$){return Math.floor(Math.floor(U/$)/b)}function pe(U,b,$,de){let ge=U.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,$,de,b.data);else{ge.sort((M,O)=>M.start-O.start);let E=0;for(let M=1;M<ge.length;M++){let O=ge[E],H=ge[M],j=O.start+O.count,ne=ae(H.start,b.width,4),he=ae(O.start,b.width,4);H.start<=j+1&&ne===he&&ae(H.start+H.count-1,b.width,4)===ne?O.count=Math.max(O.count,H.start+H.count-O.start):(++E,ge[E]=H)}ge.length=E+1;let R=t.getParameter(i.UNPACK_ROW_LENGTH),C=t.getParameter(i.UNPACK_SKIP_PIXELS),A=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let M=0,O=ge.length;M<O;M++){let H=ge[M],j=Math.floor(H.start/4),ne=Math.ceil(H.count/4),he=j%b.width,Pe=Math.floor(j/b.width),et=ne,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,he,Pe,et,ce,$,de,b.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,R),t.pixelStorei(i.UNPACK_SKIP_PIXELS,C),t.pixelStorei(i.UNPACK_SKIP_ROWS,A)}}function me(U,b,$){let de=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(de=i.TEXTURE_3D);let re=rt(U,b),ge=b.source;t.bindTexture(de,U.__webglTexture,i.TEXTURE0+$);let E=n.get(ge);if(ge.version!==E.__version||re===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ce=ft.getPrimaries(ft.workingColorSpace),ze=b.colorSpace===cs?null:ft.getPrimaries(b.colorSpace),tt=b.colorSpace===cs||ce===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let C=y(b.image,!1,s.maxTextureSize);C=Be(b,C);let A=r.convert(b.format,b.colorSpace),M=r.convert(b.type),O=P(b.internalFormat,A,M,b.normalized,b.colorSpace,b.isVideoTexture);st(de,b);let H,j=b.mipmaps,ne=b.isVideoTexture!==!0,he=E.__version===void 0||re===!0,Pe=ge.dataReady,et=T(b,C);if(b.isDepthTexture)O=_(b.format===as,b.type),he&&(ne?t.texStorage2D(i.TEXTURE_2D,1,O,C.width,C.height):t.texImage2D(i.TEXTURE_2D,0,O,C.width,C.height,0,A,M,null));else if(b.isDataTexture)if(j.length>0){ne&&he&&t.texStorage2D(i.TEXTURE_2D,et,O,j[0].width,j[0].height);for(let ce=0,ze=j.length;ce<ze;ce++)H=j[ce],ne?Pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,H.width,H.height,A,M,H.data):t.texImage2D(i.TEXTURE_2D,ce,O,H.width,H.height,0,A,M,H.data);b.generateMipmaps=!1}else ne?(he&&t.texStorage2D(i.TEXTURE_2D,et,O,C.width,C.height),Pe&&pe(b,C,A,M)):t.texImage2D(i.TEXTURE_2D,0,O,C.width,C.height,0,A,M,C.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ne&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,O,j[0].width,j[0].height,C.depth);for(let ce=0,ze=j.length;ce<ze;ce++)if(H=j[ce],b.format!==jn)if(A!==null)if(ne){if(Pe)if(b.layerUpdates.size>0){let tt=Qu(H.width,H.height,b.format,b.type);for(let Me of b.layerUpdates){let Lt=H.data.subarray(Me*tt/H.data.BYTES_PER_ELEMENT,(Me+1)*tt/H.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Me,H.width,H.height,1,A,Lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,H.width,H.height,C.depth,A,H.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,O,H.width,H.height,C.depth,0,H.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,H.width,H.height,C.depth,A,M,H.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,O,H.width,H.height,C.depth,0,A,M,H.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ne&&he&&t.texStorage2D(i.TEXTURE_2D,et,O,j[0].width,j[0].height);for(let ce=0,ze=j.length;ce<ze;ce++)H=j[ce],b.format!==jn?A!==null?ne?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,H.width,H.height,A,H.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,O,H.width,H.height,0,H.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?Pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,H.width,H.height,A,M,H.data):t.texImage2D(i.TEXTURE_2D,ce,O,H.width,H.height,0,A,M,H.data)}else if(b.isDataArrayTexture)if(ne){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,O,C.width,C.height,C.depth),Pe)if(b.layerUpdates.size>0){let ce=Qu(C.width,C.height,b.format,b.type);for(let ze of b.layerUpdates){let tt=C.data.subarray(ze*ce/C.data.BYTES_PER_ELEMENT,(ze+1)*ce/C.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,C.width,C.height,1,A,M,tt)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,C.width,C.height,C.depth,A,M,C.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,C.width,C.height,C.depth,0,A,M,C.data);else if(b.isData3DTexture)ne?(he&&t.texStorage3D(i.TEXTURE_3D,et,O,C.width,C.height,C.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,C.width,C.height,C.depth,A,M,C.data)):t.texImage3D(i.TEXTURE_3D,0,O,C.width,C.height,C.depth,0,A,M,C.data);else if(b.isFramebufferTexture){if(he)if(ne)t.texStorage2D(i.TEXTURE_2D,et,O,C.width,C.height);else{let ce=C.width,ze=C.height;for(let tt=0;tt<et;tt++)t.texImage2D(i.TEXTURE_2D,tt,O,ce,ze,0,A,M,null),ce>>=1,ze>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let ce=i.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),C.parentNode!==ce){ce.appendChild(C),u.add(b),ce.onpaint=ze=>{let tt=ze.changedElements;for(let Me of u)tt.includes(Me.image)&&(Me.needsUpdate=!0)},ce.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,C);else{let tt=i.RGBA,Me=i.RGBA,Lt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,tt,Me,Lt,C)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(j.length>0){if(ne&&he){let ce=Xe(j[0]);t.texStorage2D(i.TEXTURE_2D,et,O,ce.width,ce.height)}for(let ce=0,ze=j.length;ce<ze;ce++)H=j[ce],ne?Pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,A,M,H):t.texImage2D(i.TEXTURE_2D,ce,O,A,M,H);b.generateMipmaps=!1}else if(ne){if(he){let ce=Xe(C);t.texStorage2D(i.TEXTURE_2D,et,O,ce.width,ce.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,A,M,C)}else t.texImage2D(i.TEXTURE_2D,0,O,A,M,C);S(b)&&b.mipmapsAutoUpdate===!0&&v(de),E.__version=ge.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function Re(U,b,$){if(b.image.length!==6)return;let de=rt(U,b),re=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+$);let ge=n.get(re);if(re.version!==ge.__version||de===!0){t.activeTexture(i.TEXTURE0+$);let E=ft.getPrimaries(ft.workingColorSpace),R=b.colorSpace===cs?null:ft.getPrimaries(b.colorSpace),C=b.colorSpace===cs||E===R?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,C);let A=b.isCompressedTexture||b.image[0].isCompressedTexture,M=b.image[0]&&b.image[0].isDataTexture,O=[];for(let Me=0;Me<6;Me++)!A&&!M?O[Me]=y(b.image[Me],!0,s.maxCubemapSize):O[Me]=M?b.image[Me].image:b.image[Me],O[Me]=Be(b,O[Me]);let H=O[0],j=r.convert(b.format,b.colorSpace),ne=r.convert(b.type),he=P(b.internalFormat,j,ne,b.normalized,b.colorSpace),Pe=b.isVideoTexture!==!0,et=ge.__version===void 0||de===!0,ce=re.dataReady,ze=T(b,H);st(i.TEXTURE_CUBE_MAP,b);let tt;if(b.isDepthTexture){if(he=_(b.format===as,b.type),et)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,he,H.width,H.height);else for(let Me=0;Me<6;Me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,H.width,H.height,0,j,ne,null)}else if(A){Pe&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,he,H.width,H.height);for(let Me=0;Me<6;Me++){tt=O[Me].mipmaps;for(let Lt=0;Lt<tt.length;Lt++){let an=tt[Lt];b.format!==jn?j!==null?Pe?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Lt,0,0,an.width,an.height,j,an.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Lt,he,an.width,an.height,0,an.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Lt,0,0,an.width,an.height,j,ne,an.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Lt,he,an.width,an.height,0,j,ne,an.data)}}}else{if(tt=b.mipmaps,Pe&&et){tt.length>0&&ze++;let Me=Xe(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,he,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(M){Pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,O[Me].width,O[Me].height,j,ne,O[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,O[Me].width,O[Me].height,0,j,ne,O[Me].data);for(let Lt=0;Lt<tt.length;Lt++){let fs=tt[Lt].image[Me].image;Pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Lt+1,0,0,fs.width,fs.height,j,ne,fs.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Lt+1,he,fs.width,fs.height,0,j,ne,fs.data)}}else{Pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,j,ne,O[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,j,ne,O[Me]);for(let Lt=0;Lt<tt.length;Lt++){let an=tt[Lt];Pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Lt+1,0,0,j,ne,an.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Lt+1,he,j,ne,an.image[Me])}}}S(b)&&b.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ge.__version=re.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function ye(U,b,$,de,re,ge){let E=r.convert($.format,$.colorSpace),R=r.convert($.type),C=P($.internalFormat,E,R,$.normalized,$.colorSpace),A=n.get(b),M=n.get($);if(M.__renderTarget=b,!A.__hasExternalTextures){let O=Math.max(1,b.width>>ge),H=Math.max(1,b.height>>ge);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,ge,C,O,H,b.depth,0,E,R,null):t.texImage2D(re,ge,C,O,H,0,E,R,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),xe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,re,M.__webglTexture,0,Pt(b)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,re,M.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(U,b,$){if(i.bindRenderbuffer(i.RENDERBUFFER,U),b.depthBuffer){let de=b.depthTexture,re=de&&de.isDepthTexture?de.type:null,ge=_(b.stencilBuffer,re),E=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(b),ge,b.width,b.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(b),ge,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ge,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,E,i.RENDERBUFFER,U)}else{let de=b.textures;for(let re=0;re<de.length;re++){let ge=de[re],E=r.convert(ge.format,ge.colorSpace),R=r.convert(ge.type),C=P(ge.internalFormat,E,R,ge.normalized,ge.colorSpace);xe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(b),C,b.width,b.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(b),C,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,C,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(U,b,$){let de=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(b.depthTexture);re.__renderTarget=b;let ge=de?b.depthTexture.image[0]:b.depthTexture.image;(!re.__webglTexture||ge.width!==b.width||ge.height!==b.height)&&(ge.width=b.width,ge.height=b.height,b.depthTexture.needsUpdate=!0),de?fe(b.depthTexture,0):be(b.depthTexture,0);let E=re.__webglTexture,R=Pt(b),C=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,A=b.depthTexture.format===as?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ji)xe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,A,C,E,0,R):i.framebufferTexture2D(i.FRAMEBUFFER,A,C,E,0);else if(b.depthTexture.format===as)xe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,A,C,E,0,R):i.framebufferTexture2D(i.FRAMEBUFFER,A,C,E,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(U){let b=n.get(U),$=U.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==U.depthTexture){let de=U.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),de){let re=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,de.removeEventListener("dispose",re)};de.addEventListener("dispose",re),b.__depthDisposeCallback=re}b.__boundDepthTexture=de}if(U.depthTexture&&!b.__autoAllocateDepthBuffer)if($)for(let de=0;de<6;de++)Ue(b.__webglFramebuffer[de],U,de);else U.texture.mipmaps.length>0?Ue(b.__webglFramebuffer[0],U,0):Ue(b.__webglFramebuffer,U,0);else if($){b.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[de]),b.__webglDepthbuffer[de]===void 0)b.__webglDepthbuffer[de]=i.createRenderbuffer(),Qe(b.__webglDepthbuffer[de],U,!1);else{let re=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ge)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Qe(b.__webglDepthbuffer,U,!1);else{let re=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(U,b,$){let de=n.get(U);b!==void 0&&ye(de.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&at(U)}function yt(U){let b=U.texture,$=n.get(U),de=n.get(b);U.addEventListener("dispose",N),z(U);let re=U.textures,ge=U.isWebGLCubeRenderTarget===!0,E=re.length>1;if(E||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=b.version,o.memory.textures++),ge){$.__webglFramebuffer=[];for(let R=0;R<6;R++)if(b.mipmaps.length>0){$.__webglFramebuffer[R]=[];for(let C=0;C<b.mipmaps.length;C++)$.__webglFramebuffer[R][C]=i.createFramebuffer()}else $.__webglFramebuffer[R]=i.createFramebuffer()}else{if(b.mipmaps.length>0){$.__webglFramebuffer=[];for(let R=0;R<b.mipmaps.length;R++)$.__webglFramebuffer[R]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(E)for(let R=0,C=re.length;R<C;R++){let A=n.get(re[R]);A.__webglTexture===void 0&&(A.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&xe(U)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let R=0;R<re.length;R++){let C=re[R];$.__webglColorRenderbuffer[R]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[R]);let A=r.convert(C.format,C.colorSpace),M=r.convert(C.type),O=P(C.internalFormat,A,M,C.normalized,C.colorSpace,U.isXRRenderTarget===!0),H=Pt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,H,O,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+R,i.RENDERBUFFER,$.__webglColorRenderbuffer[R])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe($.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),st(i.TEXTURE_CUBE_MAP,b);for(let R=0;R<6;R++)if(b.mipmaps.length>0)for(let C=0;C<b.mipmaps.length;C++)ye($.__webglFramebuffer[R][C],U,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+R,C);else ye($.__webglFramebuffer[R],U,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+R,0);S(b)?v(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(E){for(let R=0,C=re.length;R<C;R++){let A=re[R],M=n.get(A),O=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(O=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,M.__webglTexture),st(O,A),ye($.__webglFramebuffer,U,A,i.COLOR_ATTACHMENT0+R,O,0),S(A)&&v(O)}t.unbindTexture()}else{let R=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(R=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(R,de.__webglTexture),st(R,b),b.mipmaps.length>0)for(let C=0;C<b.mipmaps.length;C++)ye($.__webglFramebuffer[C],U,b,i.COLOR_ATTACHMENT0,R,C);else ye($.__webglFramebuffer,U,b,i.COLOR_ATTACHMENT0,R,0);S(b)?v(R):b.mipmaps.length>0&&i.texParameteri(R,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&at(U)}function G(U){let b=U.textures;for(let $=0,de=b.length;$<de;$++){let re=b[$];if(S(re)&&re.mipmapsAutoUpdate===!0){let ge=I(U),E=n.get(re).__webglTexture;t.bindTexture(ge,E),v(ge),t.unbindTexture()}}}let $t=[];function lt(U){if(U.samples>0){if(xe(U)===!1){let b=U.textures,$=U.width,de=U.height,re=i.COLOR_BUFFER_BIT,ge=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,E=n.get(U),R=b.length>1;if(R)for(let A=0;A<b.length;A++)t.bindFramebuffer(i.FRAMEBUFFER,E.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+A,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+A,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,E.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,E.__webglFramebuffer);for(let A=0;A<b.length;A++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),R){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,E.__webglColorRenderbuffer[A]);let M=n.get(b[A]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,M,0)}i.blitFramebuffer(0,0,$,de,0,0,$,de,re,i.NEAREST),c===!0&&($t.length=0,$t.push(i.COLOR_ATTACHMENT0+A),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&$t.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$t))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),R)for(let A=0;A<b.length;A++){t.bindFramebuffer(i.FRAMEBUFFER,E.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+A,i.RENDERBUFFER,E.__webglColorRenderbuffer[A]);let M=n.get(b[A]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+A,i.TEXTURE_2D,M,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,E.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){let b=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Pt(U){return Math.min(s.maxSamples,U.samples)}function xe(U){let b=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Je(U){let b=o.render.frame;h.get(U)!==b&&(h.set(U,b),U.update())}function Be(U,b){let $=U.colorSpace,de=U.format,re=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||$!==Tn&&$!==cs&&(ft.getTransfer($)===Ct?(de!==jn||re!==Nn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",$)),b}function Xe(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=He,this.resetTextureUnits=oe,this.getTextureUnits=ie,this.setTextureUnits=Ie,this.setTexture2D=be,this.setTexture2DArray=Ce,this.setTexture3D=Ge,this.setTextureCube=fe,this.rebindTextures=gt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=xe,this.dispose=W}function sS(i,e){function t(n,s=cs){let r,o=ft.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ou)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nu)return i.BYTE;if(n===Du)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===_i)return i.HALF_FLOAT;if(n===Fu)return i.ALPHA;if(n===Bu)return i.RGB;if(n===jn)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===pl)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===Cs)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===_a||n===xa||n===ya||n===va)if(o===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===yl||n===vl||n===Ml)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===bl||n===El||n===Tl||n===wl||n===Ma||n===Al)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===bl)return o===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===El)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tl)return r.COMPRESSED_R11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ma)return r.COMPRESSED_RG11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Nl||n===Dl||n===Ul||n===Ol||n===Fl||n===Bl||n===zl||n===kl||n===Hl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Vl||n===Wl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Gl)return o===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xl||n===ql||n===Sa||n===$l)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var rS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oS=`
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

}`,cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wi({vertexShader:rS,fragmentShader:oS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new It(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ld=class extends di{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new cd,g={},y=t.getContextAttributes(),S=null,v=null,I=[],P=[],_=new ue,T=null,z=null,F=new Jt;F.viewport=new Dt;let L=new Jt;L.viewport=new Dt;let N=[F,L],k=new sl,D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let be=I[te];return be===void 0&&(be=new Or,I[te]=be),be.getTargetRaySpace()},this.getControllerGrip=function(te){let be=I[te];return be===void 0&&(be=new Or,I[te]=be),be.getGripSpace()},this.getHand=function(te){let be=I[te];return be===void 0&&(be=new Or,I[te]=be),be.getHandSpace()};function q(te){let be=P.indexOf(te.inputSource);if(be===-1)return;let Ce=I[be];Ce!==void 0&&(Ce.update(te.inputSource,te.frame,l||o),Ce.dispatchEvent({type:te.type,data:te.inputSource}))}function Y(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",le);for(let te=0;te<I.length;te++){let be=P[te];be!==null&&(P[te]=null,I[te].disconnect(be))}D=null,W=null,p.reset();for(let te in g)delete g[te];if(e.setRenderTarget(S),d=null,f=null,u=null,s=null,v=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),z!==null){let te=z.camera;te.fov=z.fov,te.zoom=z.zoom,te.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(te){l=te},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",le),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Ge=null,fe=null;y.depth&&(fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=y.stencil?as:Ji,Ge=y.stencil?ar:gi);let We={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(We),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Fn(f.textureWidth,f.textureHeight,{format:jn,type:Nn,depthTexture:new ji(f.textureWidth,f.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ce={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Fn(d.framebufferWidth,d.framebufferHeight,{format:jn,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),He.setContext(s),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function le(te){for(let be=0;be<te.removed.length;be++){let Ce=te.removed[be],Ge=P.indexOf(Ce);Ge>=0&&(P[Ge]=null,I[Ge].disconnect(Ce))}for(let be=0;be<te.added.length;be++){let Ce=te.added[be],Ge=P.indexOf(Ce);if(Ge===-1){for(let We=0;We<I.length;We++)if(We>=P.length){P.push(Ce),Ge=We;break}else if(P[We]===null){P[We]=Ce,Ge=We;break}if(Ge===-1)break}let fe=I[Ge];fe&&fe.connect(Ce)}}function X(te,be){be===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(be.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let be=te.near,Ce=te.far;p.texture!==null&&(p.depthNear>0&&(be=p.depthNear),p.depthFar>0&&(Ce=p.depthFar)),k.near=L.near=F.near=be,k.far=L.far=F.far=Ce,(D!==k.near||W!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),D=k.near,W=k.far),k.layers.mask=te.layers.mask|6,F.layers.mask=k.layers.mask&-5,L.layers.mask=k.layers.mask&-3;let Ge=te.parent,fe=k.cameras;X(k,Ge);for(let We=0;We<fe.length;We++)X(fe[We],Ge);k.projectionMatrix.copy(F.projectionMatrix),k.projectionMatrixInverse.copy(F.projectionMatrixInverse),z===null&&te.isPerspectiveCamera&&(z={camera:te,fov:te.fov,zoom:te.zoom}),oe(te,k,Ge)};function oe(te,be,Ce){Ce===null?te.matrix.copy(be.matrixWorld):(te.matrix.copy(Ce.matrixWorld),te.matrix.invert(),te.matrix.multiply(be.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(be.projectionMatrix),te.projectionMatrixInverse.copy(be.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Js*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(te){c=te,f!==null&&(f.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(te){return g[te]};let ie=null;function Ie(te,be){if(h=be.getViewerPose(l||o),m=be,h!==null){let Ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Ge=!1;Ce.length!==k.cameras.length&&(k.cameras.length=0,Ge=!0);for(let Ve=0;Ve<Ce.length;Ve++){let st=Ce[Ve],rt=null;if(d!==null)rt=d.getViewport(st);else{let pe=u.getViewSubImage(f,st);rt=pe.viewport,Ve===0&&(e.setRenderTargetTextures(v,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(v))}let ae=N[Ve];ae===void 0&&(ae=new Jt,ae.layers.enable(Ve),ae.viewport=new Dt,N[Ve]=ae),ae.matrix.fromArray(st.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(st.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(rt.x,rt.y,rt.width,rt.height),Ve===0&&(k.matrix.copy(ae.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ge===!0&&k.cameras.push(ae)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ve=u.getDepthInformation(Ce[0]);Ve&&Ve.isValid&&Ve.texture&&p.init(Ve,s.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Ve=0;Ve<Ce.length;Ve++){let st=Ce[Ve].camera;if(st){let rt=g[st];rt||(rt=new Jo,g[st]=rt);let ae=u.getCameraImage(st);rt.sourceTexture=ae}}}}for(let Ce=0;Ce<I.length;Ce++){let Ge=P[Ce],fe=I[Ce];Ge!==null&&fe!==void 0&&fe.update(Ge,be,l||o)}ie&&ie(te,be),be.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:be}),m=null}let He=new Nm;He.setAnimationLoop(Ie),this.setAnimationLoop=function(te){ie=te},this.dispose=function(){}}},aS=new je,Vm=new nt;Vm.set(-1,0,0,0,1,0,0,0,1);function cS(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Ku(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,S,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,y,S):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===An&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===An&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=e.get(g),S=y.envMap,v=y.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(aS.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Vm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,y,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=S*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===An&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lS(i,e,t,n){let s={},r={};function o(y,S){let v=S.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,S){let v=s[y.id];v===void 0&&(m(y),v=c(y),s[y.id]=v,y.addEventListener("dispose",p));let I=S.program;n.updateUBOMapping(y,I);let P=e.render.frame;r[y.id]!==P&&(l(y),r[y.id]=P)}function c(y){let S=i.createBuffer(),v=y.__size,I=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,I),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(y){let S=s[y.id],v=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let P=0,_=v.length;P<_;P++){let T=v[P];if(Array.isArray(T))for(let z=0,F=T.length;z<F;z++)h(T[z],P,z,I);else h(T,P,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,v,I){if(f(y,S,v,I)===!0){let P=y.__offset,_=y.value;if(Array.isArray(_)){let T=0;for(let z=0;z<_.length;z++){let F=_[z],L=x(F,!0);u(F,y.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,P,y.__data)}}function u(y,S,v){typeof y=="number"||typeof y=="boolean"?S[v]=y:y.isMatrix3?(S[v]=y.elements[0],S[v+1]=y.elements[1],S[v+2]=y.elements[2],S[v+3]=0,S[v+4]=y.elements[3],S[v+5]=y.elements[4],S[v+6]=y.elements[5],S[v+7]=0,S[v+8]=y.elements[6],S[v+9]=y.elements[7],S[v+10]=y.elements[8],S[v+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-v),v):y.toArray(S,v)}function f(y,S,v,I){let P=y.value,_=S+"_"+v;if(Array.isArray(P)){I[_]===void 0&&(I[_]=[]);let T=I[_],z=!1;for(let F=0;F<P.length;F++)d(P[F],T,F)===!0&&(z=!0);return z}return d(P,I,_)}function d(y,S,v){if(S[v]===void 0)return typeof y=="number"||typeof y=="boolean"?S[v]=y:ArrayBuffer.isView(y)?S[v]=y.slice():S[v]=y.clone(),!0;{let I=S[v];if(typeof y=="number"||typeof y=="boolean"){if(I!==y)return S[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(I.equals(y)===!1)return I.copy(y),!0}}return!1}function m(y){let S=y.uniforms,v=0,I=16;for(let _=0,T=S.length;_<T;_++){let z=Array.isArray(S[_])?S[_]:[S[_]];for(let F=0,L=z.length;F<L;F++){let N=z[F],k=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(S[_])||Array.isArray(N.value),W=v;for(let Y=0,le=k.length;Y<le;Y++){let X=k[Y],oe=x(X,D),ie=v%I,Ie=ie%oe.boundary,He=ie+Ie;v+=Ie,He!==0&&I-He<oe.storage&&(v+=I-He),Y===0&&(W=v),v+=oe.storage}let q=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new q((v-W)/Float32Array.BYTES_PER_ELEMENT),N.__offset=W}}let P=v%I;return P>0&&(v+=I-P),y.__size=v,y.__cache={},this}function x(y,S){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(y){let S=y.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var hS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function uS(){return Pi===null&&(Pi=new kr(hS,16,16,Cs,_i),Pi.name="DFG_LUT",Pi.minFilter=en,Pi.magFilter=en,Pi.wrapS=Yn,Pi.wrapT=Yn,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var io=class{constructor(e={}){let{canvas:t=em(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Nn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=d,p=new Set([_l,gl,ml]),g=new Set([Nn,gi,Qr,ar,dl,fl]),y=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},I=null,P=null,_=[],T=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,L=!1,N=null,k=null,D=null,W=null;this._outputColorSpace=Nt;let q=0,Y=0,le=null,X=-1,oe=null,ie=new Dt,Ie=new Dt,He=null,te=new Te(0),be=0,Ce=t.width,Ge=t.height,fe=1,We=null,Ut=null,Ve=new Dt(0,0,Ce,Ge),st=new Dt(0,0,Ce,Ge),rt=!1,ae=new bs,pe=new kc,me=!1,Re=!1,ye=new je,Qe=new B,Ue=new Dt,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function yt(){return le===null?fe:1}let G=n;function $t(w,V){return t.getContext(w,V)}let lt,Pt,xe,Je,Be,Xe,U,b,$,de,re,ge,E,R,C,A,M,O,H,j,ne,he,Pe;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Me,!1),G===null){let V="webgl2";if(G=$t(V,w),G===null)throw $t(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(w){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ke("WebGLRenderer: "+w.message),w}function et(){lt=new Sv(G),lt.init(),ne=new sS(G,lt),Pt=new uv(G,lt,e,ne),xe=new nS(G,lt),Pt.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),k=G.createFramebuffer(),D=G.createFramebuffer(),W=G.createFramebuffer(),Je=new Tv(G),Be=new GM,Xe=new iS(G,lt,xe,Be,Pt,ne,Je),U=new Mv(F),b=new A_(G),he=new lv(G,b),$=new bv(G,b,Je,he),de=new Av(G,$,b,he,Je),O=new wv(G,Pt,Xe),C=new dv(Be),re=new HM(F,U,lt,Pt,he,C),ge=new cS(F,Be),E=new WM,R=new KM(lt),M=new cv(F,U,xe,de,m,c),A=new tS(F,de,Pt),Pe=new lS(G,Je,Pt,xe),H=new hv(G,lt,Je),j=new Ev(G,lt,Je),Je.programs=re.programs,F.capabilities=Pt,F.extensions=lt,F.properties=Be,F.renderLists=E,F.shadowMap=A,F.state=xe,F.info=Je}x!==Nn&&(z=new Cv(x,t.width,t.height,a,s,r));let ce=new ld(F,G);this.xr=ce,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let w=lt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=lt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(w){w!==void 0&&(fe=w,this.setSize(Ce,Ge,!1))},this.getSize=function(w){return w.set(Ce,Ge)},this.setSize=function(w,V,Q=!0){if(ce.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=w,Ge=V,t.width=Math.floor(w*fe),t.height=Math.floor(V*fe),Q===!0&&(t.style.width=w+"px",t.style.height=V+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set(Ce*fe,Ge*fe).floor()},this.setDrawingBufferSize=function(w,V,Q){Ce=w,Ge=V,fe=Q,t.width=Math.floor(w*Q),t.height=Math.floor(V*Q),this.setViewport(0,0,w,V)},this.setEffects=function(w){if(x===Nn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let V=0;V<w.length;V++)if(w[V].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ie)},this.getViewport=function(w){return w.copy(Ve)},this.setViewport=function(w,V,Q,J){w.isVector4?Ve.set(w.x,w.y,w.z,w.w):Ve.set(w,V,Q,J),xe.viewport(ie.copy(Ve).multiplyScalar(yt()).round())},this.getScissor=function(w){return w.copy(st)},this.setScissor=function(w,V,Q,J){w.isVector4?st.set(w.x,w.y,w.z,w.w):st.set(w,V,Q,J),xe.scissor(Ie.copy(st).multiplyScalar(yt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(w){xe.setScissorTest(rt=w)},this.setOpaqueSort=function(w){We=w},this.setTransparentSort=function(w){Ut=w},this.getClearColor=function(w){return w.copy(M.getClearColor())},this.setClearColor=function(){M.setClearColor(...arguments)},this.getClearAlpha=function(){return M.getClearAlpha()},this.setClearAlpha=function(){M.setClearAlpha(...arguments)},this.clear=function(w=!0,V=!0,Q=!0){let J=0;if(w){let K=!1;if(le!==null){let Se=le.texture.format;K=p.has(Se)}if(K){let Se=le.texture.type,Le=g.has(Se),ve=M.getClearColor(),Ae=M.getClearAlpha(),Oe=ve.r,it=ve.g,_t=ve.b;Le?(y[0]=Oe,y[1]=it,y[2]=_t,y[3]=Ae,G.clearBufferuiv(G.COLOR,0,y)):(S[0]=Oe,S[1]=it,S[2]=_t,S[3]=Ae,G.clearBufferiv(G.COLOR,0,S))}else J|=G.COLOR_BUFFER_BIT}V&&(J|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(J|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&G.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),M.dispose(),E.dispose(),R.dispose(),Xe.dispose(),Be.dispose(),U.dispose(),de.dispose(),$.dispose(),he.dispose(),Pe.dispose(),re.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",xf),ce.removeEventListener("sessionend",yf),Fs.stop()};function ze(w){w.preventDefault(),Oo("WebGLRenderer: Context Lost."),L=!0}function tt(){Oo("WebGLRenderer: Context Restored."),L=!1;let w=Je.autoReset,V=A.enabled,Q=A.autoUpdate,J=A.needsUpdate,K=A.type;et(),Je.autoReset=w,A.enabled=V,A.autoUpdate=Q,A.needsUpdate=J,A.type=K}function Me(w){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Lt(w){let V=w.target;V.removeEventListener("dispose",Lt),an(V)}function an(w){fs(w),Be.remove(w)}function fs(w){let V=Be.get(w).programs;V!==void 0&&(V.forEach(function(Q){re.releaseProgram(Q)}),w.isShaderMaterial&&re.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,Q,J,K,Se){V===null&&(V=at);let Le=K.isMesh&&K.matrixWorld.determinantAffine()<0,ve=$0(w,V,Q,J,K);xe.setMaterial(J,Le);let Ae=Q.index,Oe=1;if(J.wireframe===!0){if(Ae=$.getWireframeAttribute(Q),Ae===void 0)return;Oe=2}let it=Q.drawRange,_t=Q.attributes.position,Ne=it.start*Oe,xt=(it.start+it.count)*Oe;Se!==null&&(Ne=Math.max(Ne,Se.start*Oe),xt=Math.min(xt,(Se.start+Se.count)*Oe)),Ae!==null?(Ne=Math.max(Ne,0),xt=Math.min(xt,Ae.count)):_t!=null&&(Ne=Math.max(Ne,0),xt=Math.min(xt,_t.count));let Zt=xt-Ne;if(Zt<0||Zt===1/0)return;he.setup(K,J,ve,Q,Ae);let zt,Bt=H;if(Ae!==null&&(zt=b.get(Ae),Bt=j,Bt.setIndex(zt)),K.isMesh)J.wireframe===!0?(xe.setLineWidth(J.wireframeLinewidth*yt()),Bt.setMode(G.LINES)):Bt.setMode(G.TRIANGLES);else if(K.isLine){let fn=J.linewidth;fn===void 0&&(fn=1),xe.setLineWidth(fn*yt()),K.isLineSegments?Bt.setMode(G.LINES):K.isLineLoop?Bt.setMode(G.LINE_LOOP):Bt.setMode(G.LINE_STRIP)}else K.isPoints?Bt.setMode(G.POINTS):K.isSprite&&Bt.setMode(G.TRIANGLES);if(K.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))Bt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let fn=K._multiDrawStarts,De=K._multiDrawCounts,bn=K._multiDrawCount,Rt=Ae?b.get(Ae).bytesPerElement:1,Bs=Be.get(J).currentProgram.getUniforms();for(let pn=0;pn<bn;pn++)Bs.setValue(G,"_gl_DrawID",pn),Bt.render(fn[pn]/Rt,De[pn])}else if(K.isInstancedMesh)Bt.renderInstances(Ne,Zt,K.count);else if(Q.isInstancedBufferGeometry){let fn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,De=Math.min(Q.instanceCount,fn);Bt.renderInstances(Ne,Zt,De)}else Bt.render(Ne,Zt)};function _f(w,V,Q,J){N!==null&&w.isNodeMaterial&&N.setObject(J,w),me===!0&&C.setState(w,Q,!1),w.transparent===!0&&w.side===sn&&w.forceSinglePass===!1?(w.side=An,w.needsUpdate=!0,yo(w,V,J),w.side=Ci,w.needsUpdate=!0,yo(w,V,J),w.side=sn):yo(w,V,J)}this.compile=function(w,V,Q=null){Q===null&&(Q=w),N!==null&&N.renderStart(w,V,Q),P=R.get(Q),P.init(V),T.push(P),Q.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(P.pushLight(K),K.castShadow&&P.pushShadow(K))}),w!==Q&&w.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(P.pushLight(K),K.castShadow&&P.pushShadow(K))}),P.setupLights(),N!==null&&N.updateLights(P.state.lightsArray),Re=this.localClippingEnabled,me=C.init(this.clippingPlanes,Re),me===!0&&C.setGlobalState(this.clippingPlanes,V),N!==null&&A.render(P.state.shadowsArray,Q,V);let J=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Se=K.material;if(Se)if(Array.isArray(Se))for(let Le=0;Le<Se.length;Le++){let ve=Se[Le];_f(ve,Q,V,K),J.add(ve)}else _f(Se,Q,V,K),J.add(Se)}),P=T.pop(),N!==null&&N.renderEnd(),J},this.compileAsync=function(w,V,Q=null){let J=this.compile(w,V,Q);return new Promise(K=>{function Se(){if(J.forEach(function(Le){let Ae=Be.get(Le).currentProgram;(Ae===void 0||Ae.isReady())&&J.delete(Le)}),J.size===0){K(w);return}setTimeout(Se,10)}lt.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Lh=null;function X0(w){Lh&&Lh(w)}function xf(){Fs.stop()}function yf(){Fs.start()}let Fs=new Nm;Fs.setAnimationLoop(X0),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(w){Lh=w,ce.setAnimationLoop(w),w===null?Fs.stop():Fs.start()},ce.addEventListener("sessionstart",xf),ce.addEventListener("sessionend",yf),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(w,V);let Q=ce.enabled===!0&&ce.isPresenting===!0,J=z!==null&&(le===null||Q)&&z.begin(F,le);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(V),V=ce.getCamera()),w.isScene===!0&&w.onBeforeRender(F,w,V,le),P=R.get(w,T.length),P.init(V),P.state.textureUnits=Xe.getTextureUnits(),T.push(P),ye.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?pe.setFromArrayCamera(V):ae.setFromProjectionMatrix(ye,Jn,V.reversedDepth),Re=this.localClippingEnabled,me=C.init(this.clippingPlanes,Re),I=E.get(w,_.length),I.init(),_.push(I),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Le=F.xr.getDepthSensingMesh();Le!==null&&Nh(Le,V,-1/0,F.sortObjects)}Nh(w,V,0,F.sortObjects),I.finish(),N!==null&&N.updateLights(P.state.lightsArray),F.sortObjects===!0&&I.sort(We,Ut),gt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,gt&&M.addToRenderList(I,w),this.info.autoReset===!0&&this.info.reset(),me===!0&&C.beginShadows();let K=P.state.shadowsArray;if(A.render(K,w,V),me===!0&&C.endShadows(),(J&&z.hasRenderPass())===!1){let Le=I.opaque,ve=I.transmissive;if(P.setupLights(),V.isArrayCamera){let Ae=V.cameras;if(ve.length>0)for(let Oe=0,it=Ae.length;Oe<it;Oe++){let _t=Ae[Oe];Mf(Le,ve,w,_t)}gt&&M.render(w);for(let Oe=0,it=Ae.length;Oe<it;Oe++){let _t=Ae[Oe];vf(I,w,_t,_t.viewport)}}else ve.length>0&&Mf(Le,ve,w,V),gt&&M.render(w),vf(I,w,V)}le!==null&&Y===0&&(Xe.updateMultisampleRenderTarget(le),Xe.updateRenderTargetMipmap(le)),J&&z.end(F),w.isScene===!0&&w.onAfterRender(F,w,V),he.resetDefaultState(),X=-1,oe=null,T.pop(),T.length>0?(P=T[T.length-1],Xe.setTextureUnits(P.state.textureUnits),me===!0&&C.setGlobalState(F.clippingPlanes,P.state.camera)):P=null,_.pop(),_.length>0?I=_[_.length-1]:I=null,N!==null&&N.renderEnd()};function Nh(w,V,Q,J){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)Q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)P.pushLight(w),w.castShadow&&P.pushShadow(w);else if(w.isSprite){let Le=V.isArrayCamera?pe:ae;if(!w.frustumCulled||w.intersectsFrustum(Le)){J&&Ue.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ye);let ve=de.update(w),Ae=w.material;Ae.visible&&I.push(w,ve,Ae,Q,Ue.z,null,V)}}else if(w.isMesh||w.isLine||w.isPoints){let Le=V.isArrayCamera?pe:ae;if(!w.frustumCulled||w.intersectsFrustum(Le)){let ve=de.update(w),Ae=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ue.copy(w.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ue.copy(ve.boundingSphere.center)),Ue.applyMatrix4(w.matrixWorld).applyMatrix4(ye)),Array.isArray(Ae)){let Oe=ve.groups;for(let it=0,_t=Oe.length;it<_t;it++){let Ne=Oe[it],xt=Ae[Ne.materialIndex];xt&&xt.visible&&I.push(w,ve,xt,Q,Ue.z,Ne,V)}}else Ae.visible&&I.push(w,ve,Ae,Q,Ue.z,null,V)}}}let Se=w.children;for(let Le=0,ve=Se.length;Le<ve;Le++)Nh(Se[Le],V,Q,J)}function vf(w,V,Q,J){let{opaque:K,transmissive:Se,transparent:Le}=w;P.setupLightsView(Q),me===!0&&C.setGlobalState(F.clippingPlanes,Q),J&&xe.viewport(ie.copy(J)),K.length>0&&Qa(K,V,Q),Se.length>0&&Qa(Se,V,Q),Le.length>0&&Qa(Le,V,Q),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Mf(w,V,Q,J){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[J.id]===void 0){let Ne=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[J.id]=new Fn(1,1,{generateMipmaps:!0,type:Ne?_i:Nn,minFilter:Zn,samples:Math.max(4,Pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let Se=P.state.transmissionRenderTarget[J.id],Le=J.viewport||ie;Se.setSize(Le.z*F.transmissionResolutionScale,Le.w*F.transmissionResolutionScale);let ve=F.getRenderTarget(),Ae=F.getActiveCubeFace(),Oe=F.getActiveMipmapLevel();F.setRenderTarget(Se),F.getClearColor(te),be=F.getClearAlpha(),be<1&&F.setClearColor(16777215,.5),F.clear(),gt&&M.render(Q);let it=F.toneMapping;F.toneMapping=Ii;let _t=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),P.setupLightsView(J),me===!0&&C.setGlobalState(F.clippingPlanes,J),Qa(w,Q,J),Xe.updateMultisampleRenderTarget(Se),Xe.updateRenderTargetMipmap(Se),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let xt=0,Zt=V.length;xt<Zt;xt++){let zt=V[xt],{object:Bt,geometry:fn,material:De,group:bn}=zt;if(De.side===sn&&Bt.layers.test(J.layers)){let Rt=De.side;De.side=An,De.needsUpdate=!0,Sf(Bt,Q,J,fn,De,bn),De.side=Rt,De.needsUpdate=!0,Ne=!0}}Ne===!0&&(Xe.updateMultisampleRenderTarget(Se),Xe.updateRenderTargetMipmap(Se))}F.setRenderTarget(ve,Ae,Oe),F.setClearColor(te,be),_t!==void 0&&(J.viewport=_t),F.toneMapping=it}function Qa(w,V,Q){let J=V.isScene===!0?V.overrideMaterial:null;for(let K=0,Se=w.length;K<Se;K++){let Le=w[K],{object:ve,geometry:Ae,group:Oe}=Le,it=Le.material;it.allowOverride===!0&&J!==null&&(it=J),ve.layers.test(Q.layers)&&Sf(ve,V,Q,Ae,it,Oe)}}function Sf(w,V,Q,J,K,Se){N!==null&&K.isNodeMaterial&&N.setObject(w,K),w.onBeforeRender(F,V,Q,J,K,Se),w.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(F,V,Q,J,w,Se),K.transparent===!0&&K.side===sn&&K.forceSinglePass===!1?(K.side=An,K.needsUpdate=!0,F.renderBufferDirect(Q,V,J,K,w,Se),K.side=Ci,K.needsUpdate=!0,F.renderBufferDirect(Q,V,J,K,w,Se),K.side=sn):F.renderBufferDirect(Q,V,J,K,w,Se),w.onAfterRender(F,V,Q,J,K,Se)}function bf(w){let V=0;for(let Q of w)Q.texture!==null&&V++;return V}function yo(w,V,Q){V.isScene!==!0&&(V=at);let J=Be.get(w),K=P.state.lights,Se=P.state.shadowsArray,Le=K.state.version,ve=re.getParameters(w,K.state,Se,V,Q,P.state.lightProbeGridArray),Ae=re.getProgramCacheKey(ve),Oe=J.programs;J.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?V.environment:null,J.fog=V.fog;let it=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;J.envMap=U.get(w.envMap||J.environment,it),J.envMapRotation=J.environment!==null&&w.envMap===null?V.environmentRotation:w.envMapRotation,Oe===void 0&&(w.addEventListener("dispose",Lt),Oe=new Map,J.programs=Oe,J.programVariants=new Map);let _t=Oe.get(Ae);if(_t!==void 0){if(J.currentProgram===_t&&J.lightsStateVersion===Le)return Tf(w,ve),_t}else ve.uniforms=re.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,Q,ve),w.onBeforeCompile(ve,F),_t=re.acquireProgram(ve,Ae),Oe.set(Ae,_t),J.uniforms=ve.uniforms;let Ne=J.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ne.clippingPlanes=C.uniform),Tf(w,ve),J.needsLights=J0(w),J.lightsStateVersion=Le,J.needsLights&&(Ne.ambientLightColor.value=K.state.ambient,Ne.lightProbe.value=K.state.probe,Ne.sunLights.value=K.state.sun,Ne.sunLightShadows.value=K.state.sunShadow,Ne.directionalLights.value=K.state.directional,Ne.directionalLightShadows.value=K.state.directionalShadow,Ne.spotLights.value=K.state.spot,Ne.spotLightShadows.value=K.state.spotShadow,Ne.rectAreaLights.value=K.state.rectArea,Ne.ltc_1.value=K.state.rectAreaLTC1,Ne.ltc_2.value=K.state.rectAreaLTC2,Ne.pointLights.value=K.state.point,Ne.pointLightShadows.value=K.state.pointShadow,Ne.hemisphereLights.value=K.state.hemi,Ne.sunShadowMatrix.value=K.state.sunShadowMatrix,Ne.sunShadowCascade.value=K.state.sunShadowCascade,Ne.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ne.spotLightMatrix.value=K.state.spotLightMatrix,Ne.spotLightMap.value=K.state.spotLightMap,Ne.pointShadowMatrix.value=K.state.pointShadowMatrix),J.numLightProbeGrids=bf(P.state.lightProbeGridArray),J.currentProgram=_t,J.uniformsList=null,_t}function q0(w,V,Q,J,K){let Se=Be.get(w),Le=Se.currentProgram.id+","+J+","+K,ve=Se.programVariants.get(Le);return ve===void 0?(ve=yo(w,V,Q),Se.programVariants.set(Le,ve)):(Se.currentProgram=ve,Se.uniformsList=null,Se.outputColorSpace=J,Se.toneMapping=K),ve}function Ef(w){if(w.uniformsList===null){let V=w.currentProgram.getUniforms();w.uniformsList=no.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function Tf(w,V){let Q=Be.get(w);Q.outputColorSpace=V.outputColorSpace,Q.batching=V.batching,Q.batchingColor=V.batchingColor,Q.instancing=V.instancing,Q.instancingColor=V.instancingColor,Q.instancingMorph=V.instancingMorph,Q.skinning=V.skinning,Q.morphTargets=V.morphTargets,Q.morphNormals=V.morphNormals,Q.morphColors=V.morphColors,Q.morphTargetsCount=V.morphTargetsCount,Q.numClippingPlanes=V.numClippingPlanes,Q.numIntersection=V.numClipIntersection,Q.vertexAlphas=V.vertexAlphas,Q.vertexTangents=V.vertexTangents,Q.toneMapping=V.toneMapping}function $0(w,V,Q,J,K){V.isScene!==!0&&(V=at),Xe.resetTextureUnits();let Se=V.fog,Le=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?V.environment:null,ve=le===null?F.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:ft.workingColorSpace,Ae=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Oe=U.get(J.envMap||Le,Ae),it=J.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,_t=!!Q.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ne=!!Q.morphAttributes.position,xt=!!Q.morphAttributes.normal,Zt=!!Q.morphAttributes.color,zt=Ii;J.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(zt=F.toneMapping);let Bt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,fn=Bt!==void 0?Bt.length:0,De=Be.get(J),bn=P.state.lights;if(me===!0&&(Re===!0||w!==oe)){let Vt=w===oe&&J.id===X;C.setState(J,w,Vt)}let Rt=!1,Bs=!1;J.version===De.__version?De.needsLights&&De.lightsStateVersion!==bn.state.version||K.isBatchedMesh&&De.batching===!1||!K.isBatchedMesh&&De.batching===!0||K.isBatchedMesh&&De.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&De.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&De.instancing===!1||!K.isInstancedMesh&&De.instancing===!0||K.isSkinnedMesh&&De.skinning===!1||!K.isSkinnedMesh&&De.skinning===!0||K.isInstancedMesh&&De.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&De.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&De.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&De.instancingMorph===!1&&K.morphTexture!==null||De.envMap!==Oe||J.fog===!0&&De.fog!==Se||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==C.numPlanes||De.numIntersection!==C.numIntersection)||De.vertexAlphas!==it||De.vertexTangents!==_t||De.morphTargets!==Ne||De.morphNormals!==xt||De.morphColors!==Zt||De.morphTargetsCount!==fn||De.numLightProbeGrids!==bf(P.state.lightProbeGridArray)?Rt=!0:(De.outputColorSpace!==ve||De.toneMapping!==zt)&&(Bs=!0):(Rt=!0,De.__version=J.version);let pn=De.currentProgram;(Rt===!0||Bs===!0)&&(pn=Bs===!0?q0(J,V,K,ve,zt):yo(J,V,K),N&&J.isNodeMaterial&&N.onUpdateProgram(J,pn,De));let ec=!1,ps=!1,zs=!1,St=pn.getUniforms(),dn=De.uniforms;if(xe.useProgram(pn.program)&&(ec=!0,ps=!0,zs=!0),J.id!==X&&(X=J.id,ps=!0),ec||oe!==w){xe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),St.setValue(G,"projectionMatrix",w.projectionMatrix),St.setValue(G,"viewMatrix",w.matrixWorldInverse);let cn=St.map.cameraPosition;cn!==void 0&&cn.setValue(G,Qe.setFromMatrixPosition(w.matrixWorld)),Pt.logarithmicDepthBuffer&&St.setValue(G,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&St.setValue(G,"isOrthographic",w.isOrthographicCamera===!0),oe!==w&&(oe=w,ps=!0,zs=!0)}if(De.needsLights&&(bn.state.sunShadowMap.length>0&&St.setValue(G,"sunShadowMap",bn.state.sunShadowMap,Xe),bn.state.directionalShadowMap.length>0&&St.setValue(G,"directionalShadowMap",bn.state.directionalShadowMap,Xe),bn.state.spotShadowMap.length>0&&St.setValue(G,"spotShadowMap",bn.state.spotShadowMap,Xe),bn.state.pointShadowMap.length>0&&St.setValue(G,"pointShadowMap",bn.state.pointShadowMap,Xe)),K.isSkinnedMesh){St.setOptional(G,K,"bindMatrix"),St.setOptional(G,K,"bindMatrixInverse");let Vt=K.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),St.setValue(G,"boneTexture",Vt.boneTexture,Xe))}K.isBatchedMesh&&(St.setOptional(G,K,"batchingTexture"),St.setValue(G,"batchingTexture",K._matricesTexture,Xe),St.setOptional(G,K,"batchingIdTexture"),St.setValue(G,"batchingIdTexture",K._indirectTexture,Xe),St.setOptional(G,K,"batchingColorTexture"),K._colorsTexture!==null&&St.setValue(G,"batchingColorTexture",K._colorsTexture,Xe));let ai=Q.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&O.update(K,Q,pn),(ps||De.receiveShadow!==K.receiveShadow)&&(De.receiveShadow=K.receiveShadow,St.setValue(G,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&V.environment!==null&&(dn.envMapIntensity.value=V.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=uS()),ps){if(St.setValue(G,"toneMappingExposure",F.toneMappingExposure),De.needsLights&&Y0(dn,zs),Se&&J.fog===!0&&ge.refreshFogUniforms(dn,Se),ge.refreshMaterialUniforms(dn,J,fe,Ge,P.state.transmissionRenderTarget[w.id]),De.needsLights&&De.numLightProbeGrids>0){let Vt=v,cn=0;for(let Hi of P.state.lightProbeGridArray)Hi.texture!==null&&(Vt.textures[cn]=Hi.texture,Vt.min[cn]=Hi.boundingBox.min,Vt.max[cn]=Hi.boundingBox.max,Vt.resolution[cn]=Hi.resolution,cn++);for(let Hi in Vt)Vt[Hi].length=cn;dn.probesSH.value=Vt.textures,dn.probesMin.value=Vt.min,dn.probesMax.value=Vt.max,dn.probesResolution.value=Vt.resolution}no.upload(G,Ef(De),dn,Xe)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(no.upload(G,Ef(De),dn,Xe),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&St.setValue(G,"center",K.center),St.setValue(G,"modelViewMatrix",K.modelViewMatrix),St.setValue(G,"normalMatrix",K.normalMatrix),St.setValue(G,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){let Vt=J.uniformsGroups;for(let cn=0,Hi=Vt.length;cn<Hi;cn++){let Af=Vt[cn];Pe.update(Af,pn),Pe.bind(Af,pn)}}return pn}function Y0(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.sunLights.needsUpdate=V,w.sunLightShadows.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function J0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(w,V,Q){let J=Be.get(w);J.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Be.get(w.texture).__webglTexture=V,Be.get(w.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Q,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,V){let Q=Be.get(w);Q.__webglFramebuffer=V,Q.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(w,V=0,Q=0){le=w,q=V,Y=Q;let J=null,K=!1,Se=!1;if(w){let ve=Be.get(w);if(ve.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(G.FRAMEBUFFER,ve.__webglFramebuffer),ie.copy(w.viewport),Ie.copy(w.scissor),He=w.scissorTest,xe.viewport(ie),xe.scissor(Ie),xe.setScissorTest(He),X=-1;return}else if(ve.__webglFramebuffer===void 0)Xe.setupRenderTarget(w);else if(ve.__hasExternalTextures)Xe.rebindTextures(w,Be.get(w.texture).__webglTexture,Be.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let it=w.depthTexture;if(ve.__boundDepthTexture!==it){if(it!==null&&Be.has(it)&&(w.width!==it.image.width||w.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(w)}}let Ae=w.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Se=!0);let Oe=Be.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Oe[V])?J=Oe[V][Q]:J=Oe[V],K=!0):w.samples>0&&Xe.useMultisampledRTT(w)===!1?J=Be.get(w).__webglMultisampledFramebuffer:Array.isArray(Oe)?J=Oe[Q]:J=Oe,ie.copy(w.viewport),Ie.copy(w.scissor),He=w.scissorTest}else ie.copy(Ve).multiplyScalar(fe).floor(),Ie.copy(st).multiplyScalar(fe).floor(),He=rt;if(Q!==0&&(J=k),xe.bindFramebuffer(G.FRAMEBUFFER,J)&&xe.drawBuffers(w,J),xe.viewport(ie),xe.scissor(Ie),xe.setScissorTest(He),K){let ve=Be.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,ve.__webglTexture,Q)}else if(Se){let ve=V;for(let Ae=0;Ae<w.textures.length;Ae++){let Oe=Be.get(w.textures[Ae]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ae,Oe.__webglTexture,Q,ve)}}else if(w!==null&&Q!==0){let ve=Be.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ve.__webglTexture,Q)}X=-1};function wf(w){let V=Be.get(w);return(V.__readFormat!==w.format||V.__readType!==w.type)&&(V.__readFormat=w.format,V.__readType=w.type,V.__formatReadable=Pt.textureFormatReadable(w.format),V.__typeReadable=Pt.textureTypeReadable(w.type)),V}this.readRenderTargetPixels=function(w,V,Q,J,K,Se,Le,ve=0){if(!(w&&w.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Be.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Le!==void 0&&(Ae=Ae[Le],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){xe.bindFramebuffer(G.FRAMEBUFFER,Ae);try{let Oe=w.textures[ve],it=Oe.format,_t=Oe.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ve);let Ne=wf(Oe);if(Ne.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-J&&Q>=0&&Q<=w.height-K&&G.readPixels(V,Q,J,K,ne.convert(it),ne.convert(_t),Se)}finally{let Oe=le!==null?Be.get(le).__webglFramebuffer:null;xe.bindFramebuffer(G.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(w,V,Q,J,K,Se,Le,ve=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Be.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Le!==void 0&&(Ae=Ae[Le],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(V>=0&&V<=w.width-J&&Q>=0&&Q<=w.height-K){xe.bindFramebuffer(G.FRAMEBUFFER,Ae);let Oe=w.textures[ve],it=Oe.format,_t=Oe.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ve);let Ne=wf(Oe);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,xt),G.bufferData(G.PIXEL_PACK_BUFFER,Se.byteLength,G.STREAM_READ),G.readPixels(V,Q,J,K,ne.convert(it),ne.convert(_t),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Zt=le!==null?Be.get(le).__webglFramebuffer:null;xe.bindFramebuffer(G.FRAMEBUFFER,Zt);let zt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await nm(G,zt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,xt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Se),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(xt),G.deleteSync(zt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,V=null,Q=0){let J=Math.pow(2,-Q),K=Math.floor(w.image.width*J),Se=Math.floor(w.image.height*J),Le=V!==null?V.x:0,ve=V!==null?V.y:0;Xe.setTexture2D(w,0),G.copyTexSubImage2D(G.TEXTURE_2D,Q,0,0,Le,ve,K,Se),xe.unbindTexture()},this.copyTextureToTexture=function(w,V,Q=null,J=null,K=0,Se=0){let Le,ve,Ae,Oe,it,_t,Ne,xt,Zt,zt=w.isCompressedTexture?w.mipmaps[Se]:w.image;if(Q!==null)Le=Q.max.x-Q.min.x,ve=Q.max.y-Q.min.y,Ae=Q.isBox3?Q.max.z-Q.min.z:1,Oe=Q.min.x,it=Q.min.y,_t=Q.isBox3?Q.min.z:0;else{let St=Math.pow(2,-K);Le=Math.floor(zt.width*St),ve=Math.floor(zt.height*St),w.isDataArrayTexture?Ae=zt.depth:w.isData3DTexture?Ae=Math.floor(zt.depth*St):Ae=1,Oe=0,it=0,_t=0}J!==null?(Ne=J.x,xt=J.y,Zt=J.z):(Ne=0,xt=0,Zt=0);let Bt=ne.convert(V.format),fn=ne.convert(V.type),De;V.isData3DTexture?(Xe.setTexture3D(V,0),De=G.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Xe.setTexture2DArray(V,0),De=G.TEXTURE_2D_ARRAY):(Xe.setTexture2D(V,0),De=G.TEXTURE_2D),xe.activeTexture(G.TEXTURE0),xe.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),xe.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),xe.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment);let bn=xe.getParameter(G.UNPACK_ROW_LENGTH),Rt=xe.getParameter(G.UNPACK_IMAGE_HEIGHT),Bs=xe.getParameter(G.UNPACK_SKIP_PIXELS),pn=xe.getParameter(G.UNPACK_SKIP_ROWS),ec=xe.getParameter(G.UNPACK_SKIP_IMAGES);xe.pixelStorei(G.UNPACK_ROW_LENGTH,zt.width),xe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,zt.height),xe.pixelStorei(G.UNPACK_SKIP_PIXELS,Oe),xe.pixelStorei(G.UNPACK_SKIP_ROWS,it),xe.pixelStorei(G.UNPACK_SKIP_IMAGES,_t);let ps=w.isDataArrayTexture||w.isData3DTexture,zs=V.isDataArrayTexture||V.isData3DTexture;if(w.isDepthTexture){let St=Be.get(w),dn=Be.get(V),ai=Be.get(St.__renderTarget),Vt=Be.get(dn.__renderTarget);xe.bindFramebuffer(G.READ_FRAMEBUFFER,ai.__webglFramebuffer),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let cn=0;cn<Ae;cn++)ps&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Be.get(w).__webglTexture,K,_t+cn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Be.get(V).__webglTexture,Se,Zt+cn)),G.blitFramebuffer(Oe,it,Oe+Le,it+ve,Ne,xt,Ne+Le,xt+ve,G.DEPTH_BUFFER_BIT,G.NEAREST);xe.bindFramebuffer(G.READ_FRAMEBUFFER,null),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(K!==0||w.isRenderTargetTexture||Be.has(w)){let St=Be.get(w),dn=Be.get(V);xe.bindFramebuffer(G.READ_FRAMEBUFFER,D),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,W);for(let ai=0;ai<Ae;ai++)ps?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,St.__webglTexture,K,_t+ai):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,St.__webglTexture,K),zs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,dn.__webglTexture,Se,Zt+ai):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,dn.__webglTexture,Se),K!==0?G.blitFramebuffer(Oe,it,Oe+Le,it+ve,Ne,xt,Ne+Le,xt+ve,G.COLOR_BUFFER_BIT,G.NEAREST):zs?G.copyTexSubImage3D(De,Se,Ne,xt,Zt+ai,Oe,it,Le,ve):G.copyTexSubImage2D(De,Se,Ne,xt,Oe,it,Le,ve);xe.bindFramebuffer(G.READ_FRAMEBUFFER,null),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else zs?w.isDataTexture||w.isData3DTexture?G.texSubImage3D(De,Se,Ne,xt,Zt,Le,ve,Ae,Bt,fn,zt.data):V.isCompressedArrayTexture?G.compressedTexSubImage3D(De,Se,Ne,xt,Zt,Le,ve,Ae,Bt,zt.data):G.texSubImage3D(De,Se,Ne,xt,Zt,Le,ve,Ae,Bt,fn,zt):w.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Se,Ne,xt,Le,ve,Bt,fn,zt.data):w.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Se,Ne,xt,zt.width,zt.height,Bt,zt.data):G.texSubImage2D(G.TEXTURE_2D,Se,Ne,xt,Le,ve,Bt,fn,zt);xe.pixelStorei(G.UNPACK_ROW_LENGTH,bn),xe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Rt),xe.pixelStorei(G.UNPACK_SKIP_PIXELS,Bs),xe.pixelStorei(G.UNPACK_SKIP_ROWS,pn),xe.pixelStorei(G.UNPACK_SKIP_IMAGES,ec),Se===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&G.generateMipmap(De),xe.unbindTexture()},this.initRenderTarget=function(w){Be.get(w).__webglFramebuffer===void 0&&Xe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Xe.setTextureCube(w,0):w.isData3DTexture?Xe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Xe.setTexture2DArray(w,0):Xe.setTexture2D(w,0),xe.unbindTexture()},this.resetState=function(){q=0,Y=0,le=null,xe.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};function ro(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Xt;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Wm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let m=Wm(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function Wm(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new un(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function hd(i,e){if(e===zu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===eo||e===ba){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===eo)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function ih(i){let e=new Map,t=new Map,n=i.clone();return Xm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Xm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Xm(i.children[n],e.children[n],t)}var sh=class extends Ri{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new _d(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new rh(t,mt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new rh(t,mt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Pd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=os.extractUrlBase(e);o=os.resolveURL(l,this.path)}else o=os.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new qr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Km){try{o[mt.KHR_BINARY_GLTF]=new Ld(e)}catch(u){s&&s(u);return}r=JSON.parse(o[mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new zd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case mt.KHR_MATERIALS_UNLIT:o[u]=new md;break;case mt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Nd(r,this.dracoLoader);break;case mt.KHR_TEXTURE_TRANSFORM:o[u]=new Dd;break;case mt.KHR_MESH_QUANTIZATION:o[u]=new Ud;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function dS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function qt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},pd=class{constructor(e){this.parser=e,this.name=mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Te(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Tn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new mi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Kn(h),l.distance=u;break;case"spot":l=new ha(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ni(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},md=class{constructor(){this.name=mt.KHR_MATERIALS_UNLIT}getMaterialType(){return bt}extendParams(e,t,n){let s=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Tn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Nt))}return Promise.all(s)}},gd=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},_d=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ue(r,r)}return Promise.all(s)}},xd=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},yd=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},vd=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Md=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SHEEN}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Tn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Nt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Sd=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},bd=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_VOLUME}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(r[0],r[1],r[2],Tn),Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IOR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Td=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(r[0],r[1],r[2],Tn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Nt)),Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=mt.EXT_MATERIALS_BUMP}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return qt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Cd=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Id=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},rh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Pd=class{constructor(e){this.name=mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Qn.TRIANGLES&&l.mode!==Qn.TRIANGLE_STRIP&&l.mode!==Qn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let x=new je,p=new B,g=new hn,y=new B(1,1,1),S=new zn(m.geometry,m.material,f);for(let I=0;I<f;I++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,I),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,I),c.SCALE&&y.fromBufferAttribute(c.SCALE,I),S.setMatrixAt(I,x.compose(p,g,y));let v=null;for(let I in c)if(I==="_COLOR_0"){let P=c[I];S.instanceColor=new Zi(P.array,P.itemSize,P.normalized)}else if(I!=="TRANSLATION"&&I!=="ROTATION"&&I!=="SCALE"){if(v===null){let _=S.geometry;v=new Xt,v.name=_.name;for(let T in _.attributes)v.setAttribute(T,_.attributes[T]);for(let T in _.morphAttributes)v.morphAttributes[T]=_.morphAttributes[T];_.index!==null&&v.setIndex(_.index),v.morphTargetsRelative=_.morphTargetsRelative;for(let T of _.groups)v.addGroup(T.start,T.count,T.materialIndex);_.boundingBox!==null&&(v.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(v.boundingSphere=_.boundingSphere.clone()),v.drawRange.start=_.drawRange.start,v.drawRange.count=_.drawRange.count,v.userData=Object.assign({},_.userData),S.geometry=v}let P=c[I];v.setAttribute(I,new Zi(P.array,P.itemSize,P.normalized))}Ht.prototype.copy.call(S,m),this.parser.assignFinalMaterial(S),d.push(S)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Km="glTF",Ra=12,qm={JSON:1313821514,BIN:5130562},Ld=class{constructor(e){this.name=mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ra),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Km)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ra,r=new DataView(e,Ra),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===qm.JSON){let l=new Uint8Array(e,Ra+o,a);this.content=n.decode(l)}else if(c===qm.BIN){let l=Ra+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Nd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Fd[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Fd[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=oo[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],p=c[m];p!==void 0&&(x.normalized=p)}u(d)},a,l,Tn,f)})})}},Dd=class{constructor(){this.name=mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Ud=class{constructor(){this.name=mt.KHR_MESH_QUANTIZATION}},oh=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,m=e*l,x=m-l,p=-2*d+3*f,g=d-f,y=1-p,S=g-f+u;for(let v=0;v!==a;v++){let I=o[x+v+a],P=o[x+v+c]*h,_=o[m+v+a],T=o[m+v]*h;r[v]=y*I+S*P+p*_+g*T}return r}},fS=new hn,Od=class extends oh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return fS.fromArray(r).normalize().toArray(r),r}},Qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},oo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$m={9728:Kt,9729:en,9984:hl,9985:jr,9986:or,9987:Zn},Ym={33071:Yn,33648:Pr,10497:Ss},ud={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Fd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},pS={CUBICSPLINE:void 0,LINEAR:Ys,STEP:$s},dd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function mS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new es({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ci})),i.DefaultMaterial}function lr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ni(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function gS(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function _S(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function xS(i){let e,t=i.extensions&&i.extensions[mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+fd(t.attributes):e=i.indices+":"+fd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+fd(i.targets[n]);return e}function fd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Bd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function yS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var vS=new je,zd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new dS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new ca(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ua(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return lr(r,a,s),Ni(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[mt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(os.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=ud[s.type],a=oo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new un(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=ud[s.type],l=oo[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,p;if(d&&d!==u){let g=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,S=t.cache.get(y);S||(x=new l(a,g*d,s.count*d/h),S=new Fr(x,d/h),t.cache.add(y,S)),p=new Br(S,c,f%d/h,m)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),p=new un(x,c,m);if(s.sparse!==void 0){let g=ud.SCALAR,y=oo[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,I=new y(o[1],S,s.sparse.count*g),P=new l(o[2],v,s.sparse.count*c);a!==null&&(p=new un(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let _=0,T=I.length;_<T;_++){let z=I[_];if(p.setX(z,P[_*c]),c>=2&&p.setY(z,P[_*c+1]),c>=3&&p.setZ(z,P[_*c+2]),c>=4&&p.setW(z,P[_*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=$m[f.magFilter]||en,h.minFilter=$m[f.minFilter]||Zn,h.wrapS=Ym[f.wrapS]||Ss,h.wrapT=Ym[f.wrapT]||Ss,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Kt&&h.minFilter!==en,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,m){t.parse(f,d,m)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(f){return new Promise(function(d,m){let x=d;t.isImageBitmapLoader===!0&&(x=function(p){let g=new tn(p);g.needsUpdate=!0,d(g)}),t.load(os.resolveURL(f,r.path),x,void 0,m)})})}let u=h.then(function(f){return l===!0&&a.revokeObjectURL(c),Ni(f,o),f.userData.mimeType=o.mimeType||yS(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[mt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[mt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[mt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Gr,_n.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Hr,_n.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return es}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[mt.KHR_MATERIALS_UNLIT]){let u=s[mt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Te(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Tn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Nt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=sn);let h=r.alphaMode||dd.OPAQUE;if(h===dd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===dd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==bt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ue(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==bt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==bt){let u=r.emissiveFactor;a.emissive=new Te().setRGB(u[0],u[1],u[2],Tn)}return r.emissiveTexture!==void 0&&o!==bt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Nt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ni(u,r),t.associations.set(u,{materials:e}),r.extensions&&lr(s,u,r),u})}createUniqueName(e){let t=Ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Jm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=xS(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[mt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Jm(new Xt,l,t),l.mode===Qn.TRIANGLE_STRIP?f=f.then(d=>hd(d,ba)):l.mode===Qn.TRIANGLE_FAN&&(f=f.then(d=>hd(d,eo))),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?mS(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],p=o[d],g,y=l[d];if(p.mode===Qn.TRIANGLES||p.mode===Qn.TRIANGLE_STRIP||p.mode===Qn.TRIANGLE_FAN||p.mode===void 0){let S=r.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");S&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=S&&v?new Go(x,y):new Ft(x,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===Qn.LINES)g=new Wo(x,y);else if(p.mode===Qn.LINE_STRIP)g=new Zs(x,y);else if(p.mode===Qn.LINE_LOOP)g=new Xo(x,y);else if(p.mode===Qn.POINTS)g=new qo(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&_S(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Ni(g,r),p.extensions&&lr(s,g,p),t.assignFinalMaterial(g),u.push(g)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&lr(s,u[0],r),u[0];let f=new Ze;r.extensions&&lr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(Is.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new nr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ni(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new je;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Vo(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],x=d.target,p=x.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,y=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",y)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],p=u[4],g=[];for(let S=0,v=f.length;S<v;S++){let I=f[S],P=d[S],_=m[S],T=x[S],z=p[S];if(I===void 0)continue;I.updateMatrix&&I.updateMatrix();let F=n._createAnimationTracks(I,P,_,T,z);if(F)for(let L=0;L<F.length;L++)g.push(F[L])}let y=new er(r,void 0,g);return Ni(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,vS)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,m=u[0];h.pivot=new B().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new zr:l.length>1?h=new Ze:l.length===1?h=l[0]:h=new Ht,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ni(h,r),r.extensions&&lr(n,h,r),r.matrix!==void 0){let u=new je;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ze;n.name&&(r.name=s.createUniqueName(n.name)),Ni(r,n),n.extensions&&lr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++){let f=c[h];f.parent!==null?r.add(ih(f)):r.add(f)}let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof _n||f instanceof tn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Ps[r.path]===Ps.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let h;switch(Ps[r.path]){case Ps.weights:h=ns;break;case Ps.rotation:h=is;break;case Ps.translation:case Ps.scale:h=Rs;break;default:n.itemSize===1?h=ns:h=Rs;break}let u=s.interpolation!==void 0?pS[s.interpolation]:Ys,f=this._getArrayFromAccessor(n);for(let d=0,m=c.length;d<m;d++){let x=new h(c[d]+"."+Ps[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Bd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof is?Od:oh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function MS(i,e,t){let n=e.attributes,s=new nn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new B(c[0],c[1],c[2]),new B(l[0],l[1],l[2])),a.normalized){let h=Bd(oo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new B,c=new B;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=Bd(oo[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Pn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Jm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Fd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ft.workingColorSpace!==Tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),Ni(i,e),MS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?gS(i,e.targets,t):i})}function Zm(i){let t=.5263157894736842,n=t/2,s=L=>440*Math.pow(2,(L-69)/12),r=[[48,52,55],[43,47,50],[45,48,52],[41,45,48],[48,52,55],[41,45,48],[43,47,50],[48,52,55]],o=[[72,0,76,79,76,0,74,72],[71,0,74,0,79,77,76,74],[72,0,76,0,81,79,76,0],[77,76,74,72,74,0,0,0],[76,0,79,0,84,0,81,79],[81,0,77,0,76,74,72,0],[74,76,77,79,77,76,74,71],[72,0,79,0,72,0,0,0]],a=null,c=null,l=null,h=null,u=null,f=0,d=0,m=!1,x=!1,p=null,g=null;function y(L){if(!L)return!1;if(!a){a=L.createGain(),a.gain.value=.25;let N=L.createBiquadFilter();N.type="lowpass",N.frequency.value=3600,a.connect(N),N.connect(L.destination)}return c||(c=L.createGain(),c.gain.value=x?1e-4:.45,c.connect(L.destination)),!0}function S(L){if(!p){p=L.createBuffer(1,Math.floor(L.sampleRate*.25),L.sampleRate);let N=p.getChannelData(0);for(let k=0;k<N.length;k++)N[k]=Math.random()*2-1}return p}function v(L){if(h||!L)return;if(!g){let D=L.sampleRate*3;g=L.createBuffer(1,D,L.sampleRate);let W=g.getChannelData(0),q=0;for(let Y=0;Y<D;Y++){let le=Math.random()*2-1;q=(q+.03*le)/1.03,W[Y]=q*2.8}}let N=L.createBufferSource();N.buffer=g,N.loop=!0;let k=L.createBiquadFilter();k.type="bandpass",k.frequency.value=420,k.Q.value=.7,l=L.createGain(),l.gain.value=1e-4,N.connect(k),k.connect(l),l.connect(L.destination),N.start(),h=N}function I(L,N,k,D,W,q){let Y=i();if(!Y)return;let le=Y.createOscillator(),X=Y.createGain();le.type=D,le.frequency.value=N,X.gain.setValueAtTime(1e-4,L),X.gain.exponentialRampToValueAtTime(W,L+.014),X.gain.exponentialRampToValueAtTime(1e-4,L+k),le.connect(X),X.connect(q||a),le.start(L),le.stop(L+k+.05)}function P(L){let N=i(),k=N.createOscillator(),D=N.createGain();k.frequency.setValueAtTime(132,L),k.frequency.exponentialRampToValueAtTime(44,L+.12),D.gain.setValueAtTime(.42,L),D.gain.exponentialRampToValueAtTime(1e-4,L+.16),k.connect(D),D.connect(a),k.start(L),k.stop(L+.2)}function _(L,N){let k=i(),D=k.createBufferSource(),W=k.createBiquadFilter(),q=k.createGain();D.buffer=S(k),W.type="highpass",W.frequency.value=6800,q.gain.setValueAtTime(N,L),q.gain.exponentialRampToValueAtTime(1e-4,L+.045),D.connect(W),W.connect(q),q.connect(a),D.start(L),D.stop(L+.07)}function T(L,N){let k=Math.floor(L/8)%8,D=L%8,W=r[k];D%2===0&&I(N,s(W[0]-12+(D%4===2?12:0)),n*1.6,"triangle",.28),I(N,s(W[[0,1,2,1][D%4]]+12),n*.9,"sine",.055);let q=o[k][D];q&&(I(N,s(q),n*1.8,"triangle",.19),I(N,s(q+12),n*.6,"sine",.045)),(D===0||D===4)&&P(N),_(N,D%2?.038:.02)}function z(){let L=i();if(!(!L||L.state!=="running"))for(;f<L.currentTime+.25;)T(d,f),f+=n,d=(d+1)%64}return{start(){let L=i();L&&(y(L),x=!1,c.gain.setTargetAtTime(.45,L.currentTime,.1),v(L),!m&&(m=!0,a.gain.setTargetAtTime(.25,L.currentTime,.3),f=L.currentTime+.1,u=setInterval(z,60),z()))},stop(){x=!0;let L=i();c&&L&&c.gain.setTargetAtTime(1e-4,L.currentTime,.1),l&&L&&l.gain.setTargetAtTime(1e-4,L.currentTime,.15),m&&(m=!1,clearInterval(u),a&&L&&a.gain.setTargetAtTime(1e-4,L.currentTime,.15))},get on(){return m},sfx:{step(L=!1){let N=i();if(!N||x||!y(N))return;let k=N.currentTime;if(L){let D=N.createOscillator(),W=N.createGain();D.type="triangle",D.frequency.setValueAtTime(195+Math.random()*35,k),D.frequency.exponentialRampToValueAtTime(85,k+.055),W.gain.setValueAtTime(.22,k),W.gain.exponentialRampToValueAtTime(.001,k+.065),D.connect(W),W.connect(c),D.start(k),D.stop(k+.07)}else{let D=N.createBufferSource(),W=N.createBiquadFilter(),q=N.createGain();D.buffer=S(N),W.type="bandpass",W.frequency.value=1350+Math.random()*300,W.Q.value=1.4,q.gain.setValueAtTime(.09,k),q.gain.exponentialRampToValueAtTime(.001,k+.055),D.connect(W),W.connect(q),q.connect(c),D.start(k),D.stop(k+.06)}},jump(){let L=i();if(!L||x||!y(L))return;let N=L.currentTime,k=L.createOscillator(),D=L.createGain();k.type="sine",k.frequency.setValueAtTime(260,N),k.frequency.exponentialRampToValueAtTime(560,N+.14),D.gain.setValueAtTime(.22,N),D.gain.exponentialRampToValueAtTime(.001,N+.17),k.connect(D),D.connect(c),k.start(N),k.stop(N+.18)},land(){let L=i();if(!L||x||!y(L))return;let N=L.currentTime,k=L.createOscillator(),D=L.createGain();k.type="triangle",k.frequency.setValueAtTime(135,N),k.frequency.exponentialRampToValueAtTime(58,N+.08),D.gain.setValueAtTime(.18,N),D.gain.exponentialRampToValueAtTime(.001,N+.09),k.connect(D),D.connect(c),k.start(N),k.stop(N+.1)},swing(L=1){let N=i();if(!N||x||!y(N))return;let k=N.currentTime,D=N.createBufferSource(),W=N.createBiquadFilter(),q=N.createGain();D.buffer=S(N),W.type="bandpass",W.frequency.setValueAtTime(1900,k),W.frequency.exponentialRampToValueAtTime(420,k+.16),W.Q.value=1.8,q.gain.setValueAtTime(.26,k),q.gain.exponentialRampToValueAtTime(.001,k+.17),D.connect(W),W.connect(q),q.connect(c),D.start(k),D.stop(k+.18),L>=2&&I(k+.02,660+L*90,.18,"sine",.12,c)},chop(){let L=i();if(!L||x||!y(L))return;let N=L.currentTime,k=L.createOscillator(),D=L.createGain();k.type="square",k.frequency.setValueAtTime(220,N),k.frequency.exponentialRampToValueAtTime(75,N+.09),D.gain.setValueAtTime(.24,N),D.gain.exponentialRampToValueAtTime(.001,N+.1),k.connect(D),D.connect(c),k.start(N),k.stop(N+.11)},drop(){let L=i();if(!L||x||!y(L))return;let N=L.currentTime;[523,659,784].forEach((k,D)=>I(N+D*.07,k,.22,"triangle",.24,c))},wrong(){let L=i();if(!L||x||!y(L))return;let N=L.currentTime;I(N,270,.14,"triangle",.22,c),I(N+.11,210,.18,"triangle",.2,c)},setSeaProximity(L,N=0){let k=i();if(!k||!l)return;let D=!m||x?1e-4:Math.max(.002,Math.min(.11,L*(.065+Math.sin(N*.9)*.025)));l.gain.setTargetAtTime(D,k.currentTime,.25)}},prerender(L){let N=i();y(N);for(let k=0,D=.05;D<L;k++,D+=n)T(k%64,D)}}}var jm={},se=(i,e={})=>jm[i+JSON.stringify(e)]||=new Qt({color:i,...e}),hr=i=>jm["g"+i]||=new bt({color:i});function ee(i,e,t,n,s,r,o=0,a=0,c=0){let l=new Ft(i,e);return l.position.set(t,n,s),l.rotation.set(o,a,c),l.castShadow=!0,l.receiveShadow=!0,r.add(l),l}var $e=(i,e,t)=>new ke(i,e,t),Ye=(i,e,t,n=16)=>new Tt(i,e,t,n),kt=(i,e=16,t=12)=>new Gt(i,e,t);function ah(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new fi(n);return s.colorSpace=Nt,s}function kd(i,e,t,n="#111"){ee(kt(.28),se(e),0,.28,0,i).scale.set(1,.9,.9),ee(kt(.22),se(e),0,.62,0,i),[-1,1].forEach(s=>ee(kt(.08),se(t),s*.16,.8,0,i)),[-1,1].forEach(s=>ee(kt(.035),se(n),s*.08,.66,.19,i))}var lh=null;function Qm(i){lh={},i.children.forEach(e=>{lh[e.name]=e})}function ch(i,e,t=1,n=0,s=0){let r=lh&&lh[e];if(!r)return!1;let o=r.clone(!0);return o.position.set(0,s,0),o.rotation.y=n,o.scale.setScalar(t),o.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0)}),i.add(o),!0}var yi=(i,e,t,n)=>s=>ch(s,i,e,t,n),hh={bed_wood:{r:1.3,build(i){ch(i,"bed_single_A",1.15)||(ee($e(2,.45,3),se("#b07a45"),0,.3,0,i),ee($e(1.9,.22,2.85),se("#f8fafc"),0,.62,.05,i),ee($e(1.92,.12,1.9),se("#60a5fa"),0,.76,.48,i),ee($e(1.2,.2,.55),se("#ffffff"),0,.82,-1.05,i),ee($e(2.1,1.3,.16),se("#8b5a2b"),0,.65,-1.5,i))}},bed_rocket:{r:1.3,build(i){ee($e(2,.45,3),se("#e2e8f0"),0,.3,0,i),ee($e(1.9,.22,2.85),se("#f8fafc"),0,.62,.05,i),ee($e(1.92,.12,1.9),se("#1d4ed8"),0,.76,.48,i),ee($e(1.2,.2,.55),se("#fde047"),0,.82,-1.05,i);let e=ee(Ye(0,1.05,1.4,20),se("#ef4444"),0,1.2,-1.75,i);e.scale.z=.4,ee(Ye(1.05,1.05,.5,20),se("#e2e8f0"),0,.25,-1.75,i).scale.z=.4,ee(Ye(.32,.32,.1,18),hr("#7dd3fc"),0,.9,-1.55,i,Math.PI/2),[-1,1].forEach(t=>ee($e(.12,.7,.7),se("#ef4444"),t*1.08,.4,1.2,i)),ee(Ye(.3,.12,.35,12),hr("#fb923c"),0,.2,1.65,i,Math.PI/2)}},bed_dino:{r:1.3,build(i){ee($e(2,.45,3),se("#4ade80"),0,.3,0,i),ee($e(1.9,.22,2.85),se("#f0fdf4"),0,.62,.05,i),ee($e(1.92,.12,1.9),se("#16a34a"),0,.76,.48,i),ee($e(1.2,.2,.55),se("#fef08a"),0,.82,-1.05,i),ee($e(2.1,1,.3),se("#22c55e"),0,.8,-1.5,i),ee(kt(.55),se("#22c55e"),0,1.55,-1.5,i).scale.set(1.2,.9,.8),[-1,1].forEach(e=>{ee(kt(.1),se("#fff"),e*.25,1.7,-1.08,i),ee(kt(.05),se("#111"),e*.25,1.7,-.99,i)});for(let e=0;e<5;e++)ee(Ye(0,.16,.32,4),se("#fbbf24"),-.8+e*.4,1.38,-1.5,i)}},rug_round:{r:0,build(i){ee(Ye(2.2,2.2,.04,40),se("#fca5a5"),0,.02,0,i),ee(Ye(1.5,1.5,.05,40),se("#fde68a"),0,.025,0,i)}},rug_rainbow:{r:0,build(i){["#ef4444","#f97316","#facc15","#22c55e","#3b82f6","#a855f7"].forEach((e,t)=>ee(Ye(2.5-t*.38,2.5-t*.38,.04,40),se(e),0,.02+t*.004,0,i))}},rug_map:{r:0,build(i){let e=ah(256,192,(t,n,s)=>{t.fillStyle="#f2d39b",t.fillRect(0,0,n,s),t.strokeStyle="#8b5a2b",t.lineWidth=8,t.strokeRect(4,4,n-8,s-8),t.fillStyle="#86c06c",t.beginPath(),t.ellipse(110,100,70,48,.3,0,7),t.fill(),t.setLineDash([8,8]),t.strokeStyle="#b91c1c",t.lineWidth=4,t.beginPath(),t.moveTo(40,160),t.quadraticCurveTo(120,40,190,120),t.stroke(),t.setLineDash([]),t.lineWidth=7,t.beginPath(),t.moveTo(180,110),t.lineTo(200,130),t.moveTo(200,110),t.lineTo(180,130),t.stroke()});ee($e(4.4,.04,3.3),new Qt({map:e}),0,.02,0,i)}},desk_wood:{r:.9,build(i){ee($e(1.9,.1,1),se("#c18a52"),0,1,0,i),[[-.85,-.4],[.85,-.4],[-.85,.4],[.85,.4]].forEach(([e,t])=>ee($e(.1,1,.1),se("#8b5a2b"),e,.5,t,i)),ee($e(.6,.5,.9),se("#b07a45"),.6,.72,0,i),ee($e(.55,.1,.55),se("#f59e0b"),-.3,.55,.95,i),ee($e(.55,.7,.08),se("#f59e0b"),-.3,.9,1.2,i),ee(Ye(.04,.04,.55,8),se("#78350f"),-.3,.27,.95,i),ee(Ye(.05,.18,.5,10),se("#fef3c7"),-.6,1.3,-.25,i),ee($e(.5,.05,.36),se("#e0f2fe"),.05,1.07,.1,i)}},desk_globe:{r:0,build(i){ee(Ye(.12,.18,.06,14),se("#78350f"),0,.03,0,i),ee(Ye(.025,.025,.25,8),se("#78350f"),0,.16,0,i);let e=ee(kt(.24,20,14),se("#38bdf8"),0,.42,0,i);e.userData.spin=1;for(let t=0;t<4;t++)ee(kt(.1,8,6),se("#4ade80"),Math.cos(t*1.6)*.17,.42+Math.sin(t*2)*.08,Math.sin(t*1.6)*.17,e.parent)}},lamp_star:{r:.4,build(i){ee(Ye(.3,.35,.08,16),se("#475569"),0,.04,0,i),ee(Ye(.04,.04,2,8),se("#94a3b8"),0,1.04,0,i);let e=ee(new pi(.32),hr("#fde047"),0,2.25,0,i);e.userData.spin=1;let t=new Kn("#ffe08a",4,6);t.position.set(0,2.2,0),i.add(t)}},lamp_moon:{r:.4,build(i){ee(Ye(.3,.35,.08,16),se("#1e293b"),0,.04,0,i),ee(Ye(.04,.04,1.6,8),se("#94a3b8"),0,.84,0,i);let e=new ws(.34,.14,12,24,Math.PI*1.35),t=ee(e,hr("#fef9c3"),0,1.95,0,i,0,0,.6);t.userData.bob=1;let n=new Kn("#c7d2fe",4,6);n.position.set(0,1.9,.3),i.add(n)}},sofa_blue:{r:1.4,build(i){ch(i,"couch",1)||(ee($e(2.4,.5,1),se("#3b82f6"),0,.35,0,i),ee($e(2.4,.8,.3),se("#2563eb"),0,.8,-.45,i),[-1,1].forEach(e=>ee($e(.3,.7,1),se("#2563eb"),e*1.2,.5,0,i)),[-.55,.55].forEach(e=>ee($e(.95,.15,.85),se("#60a5fa"),e,.66,.05,i)),ee($e(.4,.4,.12),se("#fde047"),-.6,.9,-.22,i,.2,0,.2))}},sofa_bean:{r:.8,build(i){ee(kt(.75,20,14),se("#f97316"),0,.42,0,i).scale.set(1,.6,1),ee(kt(.55,16,12),se("#fb923c"),0,.72,-.35,i).scale.set(1.1,.8,.6)}},shelf_book:{r:.9,build(i){ee($e(1.8,2.4,.08),se("#713f12"),0,1.2,-.21,i),[-.86,.86].forEach(e=>ee($e(.09,2.4,.5),se("#a16207"),e,1.2,0,i)),ee($e(1.8,.09,.5),se("#a16207"),0,2.36,0,i),ee($e(1.8,.09,.5),se("#a16207"),0,.05,0,i);for(let e=0;e<3;e++){ee($e(1.65,.06,.44),se("#a16207"),0,.4+e*.72,.04,i);let t=-.72;for(let n=0;n<7;n++){let s=.12+(n*7+e)%3*.04,r=.42+(n+e)%3*.08;if(ee($e(s,r,.32),se(["#ef4444","#3b82f6","#22c55e","#f59e0b","#a855f7","#14b8a6"][(n+e)%6]),t+s/2,.43+e*.72+r/2,.06,i),t+=s+.04,t>.7)break}}}},plant_cactus:{r:.4,build(i){ch(i,"cactus_medium_A",1)||(ee(Ye(.3,.24,.45,14),se("#c2410c"),0,.22,0,i),ee(Ye(.16,.18,.9,10),se("#16a34a"),0,.85,0,i),ee(kt(.16,10,8),se("#16a34a"),0,1.3,0,i),ee(Ye(.08,.08,.35,8),se("#16a34a"),.22,.95,0,i,0,0,-.9),ee(Ye(.08,.08,.3,8),se("#16a34a"),.34,1.15,0,i),ee(kt(.07,8,6),se("#f472b6"),0,1.47,0,i))}},plant_sun:{r:.4,build(i){ee(Ye(.3,.24,.45,14),se("#2563eb"),0,.22,0,i),ee(Ye(.04,.05,1.3,8),se("#15803d"),0,1.05,0,i),[-1,1].forEach(t=>ee(kt(.14,8,6),se("#22c55e"),t*.16,.9,0,i).scale.set(1.4,.3,.7));let e=new Ze;e.position.set(0,1.75,.05),i.add(e),e.rotation.x=.25;for(let t=0;t<12;t++){let n=ee(kt(.1,8,6),se("#facc15"),Math.cos(t/12*6.28)*.27,Math.sin(t/12*6.28)*.27,0,e);n.scale.set(1.5,.7,.3),n.rotation.z=t/12*6.28}ee(Ye(.18,.18,.08,16),se("#78350f"),0,0,.02,e,Math.PI/2)}},poster_volcano:{r:0,wall:!0,build(i){let e=ah(256,320,(t,n,s)=>{let r=t.createLinearGradient(0,0,0,s);r.addColorStop(0,"#fdba74"),r.addColorStop(1,"#fde68a"),t.fillStyle=r,t.fillRect(0,0,n,s),t.fillStyle="#7c2d12",t.beginPath(),t.moveTo(20,300),t.lineTo(110,120),t.lineTo(150,120),t.lineTo(236,300),t.fill(),t.fillStyle="#ef4444",t.beginPath(),t.moveTo(110,120),t.quadraticCurveTo(130,40,150,120),t.fill(),t.fillStyle="#fff",t.font="900 34px PingFang SC,sans-serif",t.textAlign="center",t.fillText("\u6570\u5B66\u706B\u5C71",128,290)});ee($e(1.3,1.6,.04),se("#fff"),0,0,0,i),ee(new It(1.2,1.5),new bt({map:e}),0,0,.025,i)}},poster_space:{r:0,wall:!0,build(i){let e=ah(256,320,(t,n,s)=>{t.fillStyle="#1e1b4b",t.fillRect(0,0,n,s);for(let r=0;r<40;r++)t.fillStyle="#fff",t.fillRect(r*97%n,r*53%s,3,3);t.fillStyle="#f59e0b",t.beginPath(),t.arc(170,90,38,0,7),t.fill(),t.strokeStyle="#fde68a",t.lineWidth=6,t.beginPath(),t.ellipse(170,90,62,16,-.3,0,7),t.stroke(),t.fillStyle="#e2e8f0",t.beginPath(),t.moveTo(70,250),t.lineTo(90,170),t.lineTo(110,250),t.fill(),t.fillStyle="#fb923c",t.fillRect(80,250,20,24),t.fillStyle="#fff",t.font="900 34px PingFang SC,sans-serif",t.textAlign="center",t.fillText("\u98DE\u5411\u592A\u7A7A",128,305)});ee($e(1.3,1.6,.04),se("#fff"),0,0,0,i),ee(new It(1.2,1.5),new bt({map:e}),0,0,.025,i)}},scroll_poem:{r:0,wall:!0,build(i){let e=ah(200,420,(t,n,s)=>{t.fillStyle="#fdf6e3",t.fillRect(0,0,n,s),t.fillStyle="#1f2937",t.font="700 38px Kaiti SC,STKaiti,serif",t.textAlign="center",["\u767D\u65E5\u4F9D\u5C71\u5C3D","\u9EC4\u6CB3\u5165\u6D77\u6D41"].forEach((r,o)=>[...r].forEach((a,c)=>t.fillText(a,130-o*60,60+c*66))),t.fillStyle="#dc2626",t.fillRect(36,360,30,30)});ee(new It(.85,1.8),new bt({map:e,side:sn}),0,0,.02,i),[-.95,.95].forEach(t=>ee(Ye(.05,.05,1,8),se("#78350f"),0,t,.03,i,0,0,Math.PI/2))}},tv_game:{r:.9,act:"tv",build(i){ee($e(2,.6,.7),se("#78350f"),0,.3,0,i),ee($e(1.9,1.1,.12),se("#111827"),0,1.25,-.1,i);let e=ee(new It(1.75,.95),hr("#22d3ee"),0,1.25,-.035,i);e.userData.tv=1,ee($e(.5,.12,.3),se("#f8fafc"),.5,.66,.1,i),ee($e(.3,.08,.18),se("#ef4444"),-.4,.64,.2,i)}},piano:{r:1,act:"piano",build(i){ee($e(2,1.3,.6),se("#111827"),0,.85,-.1,i),ee($e(2,.12,.5),se("#111827"),0,.85,.42,i);for(let e=0;e<14;e++)ee($e(.13,.05,.42),se("#fff"),-.92+e*.142,.93,.43,i);for(let e=0;e<13;e++)[2,6,9].includes(e)||ee($e(.07,.06,.25),se("#000"),-.85+e*.142,.97,.36,i);[-.9,.9].forEach(e=>ee($e(.1,.8,.1),se("#111827"),e,.4,.55,i)),ee($e(.9,.08,.4),se("#7c2d12"),0,.5,1.1,i)}},drum:{r:.9,act:"drum",build(i){let e=ee(Ye(.5,.5,.55,20),se("#dc2626"),0,.55,0,i,Math.PI/2);e.scale.y=1,ee(Ye(.46,.46,.57,20),se("#f8fafc"),0,.55,0,i,Math.PI/2),[-.6,.6].forEach(t=>{ee(Ye(.28,.28,.25,16),se("#dc2626"),t,.85,.25,i),ee(Ye(.27,.27,.26,16),se("#f1f5f9"),t,.86,.25,i),ee(Ye(.03,.03,.8,6),se("#94a3b8"),t,.4,.25,i)}),ee(Ye(.4,.4,.03,18),se("#fbbf24"),.9,1.4,-.2,i),ee(Ye(.02,.02,1.4,6),se("#94a3b8"),.9,.7,-.2,i)}},dino_model:{r:.6,build(i){ee(Ye(.5,.55,.15,16),se("#64748b"),0,.08,0,i);let e=new Ze;e.position.y=.15,i.add(e),ee(kt(.32,14,10),se("#22c55e"),0,.65,0,e).scale.set(.8,.9,1.3),ee(kt(.22,14,10),se("#22c55e"),0,1.05,.35,e).scale.set(.9,.8,1.2),ee(Ye(.1,.02,.7,8),se("#22c55e"),0,.55,-.55,e,-1.1),[-1,1].forEach(t=>{ee(Ye(.08,.07,.4,8),se("#16a34a"),t*.15,.25,0,e),ee(kt(.04,6,4),se("#111"),t*.12,1.12,.55,e)}),ee($e(.24,.05,.16),se("#fff"),0,.97,.58,e)}},rocket_model:{r:.5,build(i){ee(Ye(.45,.5,.15,16),se("#64748b"),0,.08,0,i),ee(Ye(.22,.25,.9,16),se("#f8fafc"),0,.75,0,i),ee(Ye(0,.22,.45,16),se("#ef4444"),0,1.42,0,i),ee(Ye(.09,.09,.03,14),hr("#7dd3fc"),0,.95,.23,i,Math.PI/2);for(let e=0;e<3;e++)ee($e(.04,.35,.25),se("#ef4444"),Math.cos(e*2.1)*.25,.4,Math.sin(e*2.1)*.25,i,0,-e*2.1)}},telescope:{r:.6,act:"scope",build(i){[0,2.1,4.2].forEach(t=>ee(Ye(.03,.03,1.3,6),se("#475569"),Math.cos(t)*.3,.6,Math.sin(t)*.3,i,Math.sin(t)*.3,0,-Math.cos(t)*.3));let e=ee(Ye(.13,.18,1.3,14),se("#1d4ed8"),0,1.35,-.1,i,-1);e.userData.tube=1,ee(Ye(.19,.19,.06,14),se("#fbbf24"),0,1.65,-.55,i,-1)}},aquarium:{r:.9,act:"fish",build(i){ee($e(1.9,.8,1),se("#78350f"),0,.4,0,i),ee($e(1.8,1.1,.9),new As({color:"#7dd3fc",transparent:!0,opacity:.45,shininess:90}),0,1.35,0,i),ee($e(1.76,.12,.86),se("#fde68a"),0,.86,0,i),[[-.5,1],[.4,1.2]].forEach(([e,t])=>ee(Ye(.03,.05,t*.6,6),se("#16a34a"),e,.9+t*.3,-.2,i));for(let e=0;e<3;e++){let t=ee(kt(.1,10,8),se(["#f97316","#fff7ed","#ef4444"][e]),-.4+e*.4,1.2+e*.15,.05,i);t.scale.set(1.6,.8,.6),t.userData.fish=e+1}}},trophy_gold:{r:.4,build(i){ee($e(.6,.6,.6),se("#78350f"),0,.3,0,i),ee(Ye(.18,.22,.12,14),se("#fbbf24",{emissive:"#7c4a03"}),0,.66,0,i),ee(Ye(.05,.05,.3,8),se("#fbbf24",{emissive:"#7c4a03"}),0,.85,0,i);let e=ee(Ye(.32,.12,.45,18),se("#fbbf24",{emissive:"#7c4a03"}),0,1.2,0,i);[-1,1].forEach(n=>ee(new ws(.12,.03,8,14),se("#fbbf24",{emissive:"#7c4a03"}),n*.34,1.2,0,i,0,0,n*.3));let t=ee(new pi(.12),hr("#fff7cc"),0,1.6,0,i);t.userData.spin=1,e.userData.shine=1}},plush_panda:{r:0,build(i){kd(i,"#f8fafc","#111827"),[-1,1].forEach(e=>ee(kt(.06,8,6),se("#111827"),e*.09,.66,.17,i))}},plush_deer:{r:0,build(i){kd(i,"#c8834a","#e9c48a")}},plush_penguin:{r:0,build(i){kd(i,"#1f2a44","#1f2a44"),ee(kt(.16),se("#fff"),0,.3,.15,i),ee(Ye(0,.05,.1,8),se("#f59e0b"),0,.6,.24,i,Math.PI/2)}},bamboo:{r:.4,build(i){ee(Ye(.35,.3,.35,14),se("#334155"),0,.18,0,i),[[-.12,1.6],[.1,2],[.02,1.3]].forEach(([e,t])=>{for(let n=0;n<t/.4;n++)ee(Ye(.05,.05,.38,8),se("#65a30d"),e,.55+n*.4,e*.5,i);ee(kt(.18,8,6),se("#4ade80"),e+.15,.4+t,0,i).scale.set(1.5,.3,.6)})}},snow_globe:{r:0,build(i){ee(Ye(.2,.24,.14,16),se("#7c2d12"),0,.07,0,i),ee(kt(.24,18,14),new As({color:"#e0f2fe",transparent:!0,opacity:.45,shininess:100}),0,.36,0,i),ee(kt(.08,10,8),se("#1f2a44"),0,.27,0,i),ee(kt(.06,10,8),se("#fff"),0,.27,.04,i)}},bed_double:{r:1.6,build:yi("bed_double_A",1)},rug_oval:{r:0,build:yi("rug_oval_B",1.45)},rug_stripe:{r:0,build:yi("rug_rectangle_stripes_A",1.45)},lamp_warm:{r:.45,build:yi("lamp_standing",.9)},armchair_yellow:{r:.9,build:yi("armchair_pillows",1)},table_tea:{r:1,build:yi("table_low",1)},cabinet_deco:{r:.9,build:yi("cabinet_medium_decorated",1)},cactus_ball:{r:.35,build:yi("cactus_small_A",1.1)},lamp_desk:{r:0,build:yi("lamp_table",.6)},books_row:{r:0,build:yi("book_set",.9,0,.23)},chair_wood:{r:.45,build:yi("chair_A_wood",1)}},ao=null,Hd={};function uh(i){if(Hd[i])return Hd[i];let e=hh[i];if(!e)return"";try{ao||(ao=new io({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),ao.setSize(160,160),ao.outputColorSpace=Nt);let t=new Ki;t.add(new rs("#ffffff","#9a8a70",1.6));let n=new mi("#fff3d6",1.6);n.position.set(3,5,4),t.add(n);let s=new Ze;e.build(s),t.add(s);let r=new nn().setFromObject(s),o=r.getSize(new B),a=r.getCenter(new B),c=Math.max(o.x,o.y,o.z)||1,l=new Jt(32,1,.01,100);return l.position.set(a.x+c*1.25,a.y+c*.9,a.z+c*1.9),l.lookAt(a),ao.render(t,l),Hd[i]=ao.domElement.toDataURL("image/png")}catch{return""}}function e0(i){let{scene:e,hero:t,M:n,mesh:s,groundH:r,obstacles:o,label:a,api:c,toast:l,ding:h,speak:u,coinFly:f,$:d,esc:m}=i,x={get sfx(){return i.music.sfx}},p={inside:null,data:null,rooms:{},npcs:[],spots:[],scene:()=>p.inside?p.inside.scene:e},g=E=>E[Math.random()*E.length|0],y=E=>{E=E.slice();for(let R=E.length-1;R>0;R--){let C=Math.random()*(R+1)|0;[E[R],E[C]]=[E[C],E[R]]}return E},S=E=>new bt({color:E});function v(E,R,C,A){let M=new Qi;M.moveTo(-E/2,0),M.lineTo(E/2,0),M.lineTo(0,C),M.lineTo(-E/2,0);let O=new sa(M,{depth:R,bevelEnabled:!1});return O.translate(0,0,-R/2),new Ft(O,n(A))}function I(E,R,C,A=1.5,M=2.3,O="#ffd27a"){s(new ke(A+.4,M+.25,.2),n("#7a4a26"),R,M/2+.05,C,E),s(new It(A,M),S(O),R,M/2,C+.11,E,!1),s(new ke(A+.6,.06,.9),n("#b45309"),R,.03,C+.55,E)}function P(E,R,C,A,M=0){let O=new Ze;O.position.set(R,C,A),O.rotation.y=M,E.add(O),s(new ke(1.2,1,.14),n("#ffffff"),0,0,0,O),s(new It(1,.82),S("#fff1b8"),0,0,.08,O,!1),s(new ke(.06,.82,.05),n("#ffffff"),0,0,.1,O,!1),s(new ke(1.25,.25,.3),n("#c2410c"),0,-.55,.12,O),[-.35,0,.35].forEach((H,j)=>s(new Gt(.12,8,6),n(["#f472b6","#facc15","#a78bfa"][j]),H,-.38,.18,O,!1))}let _=i.HOME,T={home:{x:_.x,z:_.z+3.05,room:"home",name:"{名}\u7684\u5BB6"},shop:{x:-10,z:17.75,room:"shop",name:"\u718A\u8001\u677F\u6742\u8D27\u94FA"},lab:{x:999,z:999,room:"lab",name:"JARVIS \u7814\u53D1\u5BA4"}};{let E=new Ze;E.position.set(_.x,r(_.x,_.z),_.z),e.add(E),s(new ke(7,.45,5.6),n("#a8a29e"),0,.22,0,E),s(new ke(6.6,3.4,5),n("#fde8c8"),0,2.1,0,E),[-3.3,3.3].forEach(C=>s(new ke(.3,3.5,.3),n("#c18a52"),C,2.1,2.5,E));let R=v(7.6,6,2.6,"#e03131");R.position.set(0,3.8,0),R.castShadow=!0,E.add(R),s(new ke(7.8,.2,6.2),n("#b91c1c"),0,3.8,0,E),s(new ke(.8,1.8,.8),n("#9a3412"),2,5.3,-1,E),I(E,0,2.5),P(E,-2.1,2.3,2.52),P(E,2.1,2.3,2.52),s(new It(3,.9),i.sign("{名}\u7684\u5BB6","#ea6815"),0,3.25,2.53,E,!1),p.roofStar=s(new pi(.55,0),new es({color:"#fbbf24",emissive:"#f59e0b",emissiveIntensity:.5,roughness:.25,metalness:.7}),0,7,0,E,!1),p.roofStar.visible=!1;for(let C=0;C<4;C++)s(new Tt(.5,.55,.1,7),n("#eadbc0"),Math.sin(C*1.7)*.2,.05+r(_.x,_.z+3.6+C*1.1)-r(_.x,_.z),3.6+C*1.1,E);o.push({x:_.x-1.7,z:_.z,r:2.6},{x:_.x+1.7,z:_.z,r:2.6},{x:_.x,z:_.z-.6,r:2.4})}{let C=new Ze;C.position.set(-10,r(-10,15),15),e.add(C),s(new ke(5.4,3.2,3.6),n("#f8eed6"),0,1.6,0,C);let A=v(6,4.2,1.9,"#1971c2");A.position.set(0,3.2,0),A.castShadow=!0,C.add(A);for(let M=0;M<8;M++){let O=s(new ke(.7,.12,1.1),n(M%2?"#ffffff":"#ef4444"),-2.45+M*.7,2.75,2.25,C);O.rotation.x=.45}I(C,0,1.81,1.5,2.2),P(C,-1.75,1.5,1.82),s(new It(3.4,.85),i.sign("\u718A\u8001\u677F\u6742\u8D27\u94FA","#1971c2",600,150,70),0,3.55,2.13,C,!1),o.push({x:-10-1.3,z:15,r:1.95},{x:-10+1.3,z:15,r:1.95})}{let C=new Ze;C.position.set(999,-999,999),e.add(C),s(new Tt(2.9,3.1,2.2,28),n("#e2e8f0"),0,1.1,0,C),s(new Gt(2.9,28,14,0,Math.PI*2,0,Math.PI/2),n("#f8fafc"),0,2.2,0,C),s(new ws(2.95,.12,8,36),S("#38bdf8"),0,2.2,0,C,!1).rotation.x=Math.PI/2,s(new ke(2,2.6,1.6),n("#cbd5e1"),0,1.3,2.4,C),I(C,0,3.21,1.4,2.2,"#9be7ff"),s(new Tt(.06,.06,1.6,6),n("#64748b"),0,5.8,0,C),p.labBulb=s(new Gt(.22,12,8),S("#ff6fa8"),0,6.7,0,C,!1),s(new It(2.6,.75),i.sign("JARVIS","#d6336c"),0,3,3.22,C,!1),0}function z(E,R,C,A,M,O){let H=new Ki;H.background=new Te("#2a1f17"),H.add(new rs("#fff6e6","#6b4f35",1.35));let j=new mi("#fff1d0",1.7);j.position.set(4,12,7),j.castShadow=!0,j.shadow.mapSize.set(1024,1024),Object.assign(j.shadow.camera,{left:-R/2-1,right:R/2+1,top:C/2+1,bottom:-C/2-1,near:1,far:30}),j.shadow.bias=-8e-4,H.add(j,j.target);let ne=H;for(let ce=0;ce<Math.ceil(R/1);ce++)s(new ke(.98,.2,C),n(ce%2?A:new Te(A).offsetHSL(0,0,-.04).getStyle()),-R/2+.5+ce,-.1,0,ne,!1);let he=4.2;s(new ke(R+.6,he,.3),n(M),0,he/2,-C/2-.15,ne),[-1,1].forEach(ce=>s(new ke(.3,he,C+.3),n(M),ce*(R/2+.15),he/2,0,ne)),s(new ke(R,.9,.08),n(O),0,.45,-C/2+.02,ne),[-1,1].forEach(ce=>s(new ke(.08,.9,C),n(O),ce*(R/2-.02),.45,0,ne));let Pe=(R-2.4)/2;[-1,1].forEach(ce=>s(new ke(Pe,.7,.3),n(M),ce*(1.2+Pe/2),.35,C/2+.15,ne)),[-1.25,1.25].forEach(ce=>s(new ke(.26,.95,.36),n("#8b5a2b"),ce,.47,C/2+.15,ne)),s(new ke(2,.04,.9),n("#16a34a"),0,.02,C/2-.45,ne,!1);let et={id:E,scene:H,W:R,D:C,obs:[],spots:[],anim:[],slotObjs:{}};return et.backWin=(ce,ze=2.4,tt=1.8,Me=1.4)=>{s(new ke(tt+.3,Me+.3,.12),n("#ffffff"),ce,ze,-C/2+.02,ne),s(new It(tt,Me),S("#9ed8ff"),ce,ze,-C/2+.09,ne,!1),s(new ke(.08,Me,.06),n("#ffffff"),ce,ze,-C/2+.11,ne,!1),s(new It(tt*.5,Me*.3),S("#ffffff"),ce+tt*.18,ze+Me*.2,-C/2+.1,ne,!1)},p.rooms[E]=et,et}function F(E,R,C){if(R<-E.W/2+.45||R>E.W/2-.45||C<-E.D/2+.45||C>E.D/2-.5&&Math.abs(R)>.95||C>E.D/2+.6)return!0;for(let A of E.obs)if(Math.hypot(R-A.x,C-A.z)<A.r+.3)return!0;return!1}function L(E,R,C,A,M,O=1.2){let H=R.clone(!0);return H.position.set(C,0,A),H.rotation.y=M,H.scale.setScalar(O),H.traverse(ne=>{ne.isMesh&&(ne.castShadow=!0,ne.receiveShadow=!0)}),E.add(H),{obj:H,head:H.getObjectByName("Head"),armL:H.getObjectByName("ArmL"),armR:H.getObjectByName("ArmR"),ph:Math.random()*6,baseRy:M,wave:0}}let N=z("home",14,11,"#d8a26b","#fdf0d5","#e9b872");N.backWin(-1),N.backWin(4.3,2.6,1.4,1.1),[-1,1].forEach(E=>{let R=new Ze;R.position.set(E*6.98,2.4,-1.5),R.rotation.y=-E*Math.PI/2,N.scene.add(R),s(new ke(1.6,1.3,.12),n("#ffffff"),0,0,0,R),s(new It(1.35,1.05),S("#9ed8ff"),0,0,.07,R,!1)}),N.SLOTS={bed:{x:-4.6,z:-3.3,ry:0},rug:{x:.2,z:.6,ry:0},desk:{x:4.8,z:-4.2,ry:0},desktop:{x:4.2,y:1.05,z:-4.3,ry:.3},desktop2:{x:5.5,y:1.05,z:-4.3,ry:0},lamp:{x:-6.3,z:-4.7,ry:0},sofa:{x:-5.3,z:2.2,ry:Math.PI/2},shelf:{x:1.9,z:-5.05,ry:0},plant:{x:6.3,z:4.4,ry:0},plant2:{x:-6.3,z:4.4,ry:0},wall:{x:-4.6,y:2.75,z:-5.42,ry:0},wall2:{x:6.92,y:2.4,z:1.9,ry:-Math.PI/2},tv:{x:6.3,z:.2,ry:-Math.PI/2},music:{x:-6.2,z:-1.2,ry:Math.PI/2},toy:{x:3.4,z:2.8,ry:-.5},window:{x:-1,z:-4.1,ry:0},corner:{x:6,z:-2.2,ry:-Math.PI/2},trophy:{x:3.4,z:-4.8,ry:0},armchair:{x:-3,z:4.2,ry:Math.PI*.8},coffee:{x:-3.3,z:2.2,ry:Math.PI/2},cabinet:{x:6.45,z:2.6,ry:-Math.PI/2},plush1:{x:-5.3,y:.82,z:-3.9,ry:.2},plush2:{x:-4.6,y:.82,z:-3.95,ry:0},plush3:{x:-3.9,y:.82,z:-3.9,ry:-.2}};{let E=document.createElement("canvas");E.width=512,E.height=384,N.honorTex=new fi(E),N.honorTex.colorSpace=Nt,N.honorCv=E;let R=new Ze;R.position.set(-6.92,2.55,2.2),R.rotation.y=Math.PI/2,N.scene.add(R),s(new ke(2.5,1.95,.08),n("#8b5a2b"),0,0,0,R),s(new It(2.35,1.8),new bt({map:N.honorTex}),0,0,.05,R,!1),N.petsGroup=new Ze,N.scene.add(N.petsGroup),N.sparkles=new Ze,N.scene.add(N.sparkles)}N.spots.push({id:"deco",x:2.6,z:4.1,r:1.6,btn:"\u{1F6CB}\uFE0F \u6362\u5BB6\u5177",act:()=>Qe()},{id:"pets",x:.2,z:.6,r:1.7,btn:"\u{1F43E} \u9009\u966A\u6211\u8DD1\u7684\u4F19\u4F34",act:()=>i.openHome()});{let E=new Ze;E.position.set(2.6,0,4.3),N.scene.add(E),s(new Tt(.06,.1,1,8),n("#8b5a2b"),0,.5,0,E);let R=s(new ke(.8,.08,.6),n("#ec4899"),0,1.05,0,E);R.rotation.x=-.5,N.obs.push({x:2.6,z:4.3,r:.3})}function k(){let E=i.getS();if(!E)return;let R=N.honorCv.getContext("2d"),C=512,A=384;R.fillStyle="#fff8e7",R.fillRect(0,0,C,A),R.fillStyle="#9a3412",R.font="900 44px PingFang SC,sans-serif",R.textAlign="center",R.fillText("\u{1F3C6} {名}\u7684\u8363\u8A89\u5899",C/2,58);let M=[["\u{1F30B} \u6570\u5B66\u706B\u5C71",E.levels.\u6570\u5B66,"#dc2626"],["\u{1F333} \u8BED\u6587\u68EE\u6797",E.levels.\u8BED\u6587,"#15803d"],["\u{1F3DD}\uFE0F \u82F1\u8BED\u6D77\u5C9B",E.levels.\u82F1\u8BED,"#1d4ed8"]];R.textAlign="left",M.forEach(([H,j,ne],he)=>{R.fillStyle=ne,R.font="900 34px PingFang SC,sans-serif",R.fillText(`${H}  \u95EF\u8FC7 ${j} \u5173`,34,128+he*64)});let O=i.unlockedPetList().length;R.fillStyle="#7c2d12",R.font="800 30px PingFang SC,sans-serif",R.fillText(`\u{1F43E} \u4F19\u4F34 ${O} \u53EA    ${E.era}`,34,340),N.honorTex.needsUpdate=!0}let D={bed:{btn:"\u{1F634} \u8EBA\u4E0B\u7761\u4E2A\u5348\u89C9",act:()=>{i.fadeBlink(),h(),l("\u{1F634} \u547C\uFF5E\u547C\uFF5E<br>{名}\u7761\u4E86\u4E2A\u9999\u9999\u7684\u5348\u89C9\uFF0C\u7CBE\u795E\u6EE1\u6EE1\uFF01")}},tv_game:{btn:"\u{1F4FA} \u770B\u7535\u89C6",act:()=>{let E=i.getS();l(`\u{1F4FA} \u5192\u9669\u5C9B\u65B0\u95FB\uFF1A\u52C7\u58EB{名}\u5DF2\u7ECF\u95EF\u8FC7 <b>${E?.total||0}</b> \u5173\uFF01<br>\u4ECA\u5929\u8FD8\u6709 ${(E?.monsters||[]).length} \u53EA\u9519\u9898\u5C0F\u602A\u5728\u5C9B\u4E0A\u6363\u4E71\uFF5E`,3600),h()}},piano:{btn:"\u{1F3B9} \u5F39\u4E00\u9996\u5C0F\u661F\u661F",act:()=>W([0,0,7,7,9,9,7,-1,5,5,4,4,2,2,0])},drum:{btn:"\u{1F941} \u6253\u4E00\u6BB5\u9F13",act:()=>q()},telescope:{btn:"\u{1F52D} \u770B\u661F\u661F",act:()=>l("\u{1F52D} \u54C7\uFF01\u770B\u5230\u4E86\u4E00\u9897\u4EAE\u4EAE\u7684\u5927\u661F\u661F\uFF0C<br>\u8FD8\u6709\u4E00\u6761\u5F2F\u5F2F\u7684\u94F6\u6CB3\uFF5E")},aquarium:{btn:"\u{1F41F} \u5582\u5C0F\u9C7C",act:()=>{h(),l("\u{1F41F} \u5C0F\u9C7C\u4EEC\u62A2\u7740\u5403\uFF0C\u5C3E\u5DF4\u6447\u5F97\u597D\u5F00\u5FC3\uFF01")}},armchair_yellow:{btn:"\u{1F6CB}\uFE0F \u5750\u4E0B\u6B47\u4E00\u4F1A\u513F",act:()=>{h(),l("\u{1F6CB}\uFE0F \u8F6F\u8F6F\u7684\u6276\u624B\u6905\uFF0C\u5750\u7740\u597D\u8212\u670D\uFF5E<br>\u6B47\u591F\u4E86\u518D\u53BB\u95EF\u5173\u5427\uFF01")}},desk_globe:{btn:"\u{1F30D} \u8F6C\u8F6C\u5730\u7403\u4EEA",act:()=>{N.globeSpin=3,l("\u{1F30D} \u6211\u4EEC\u4F4F\u5728\u4E2D\u56FD\uFF0C\u82F1\u8BED\u662F\u82F1\u56FD\u3001\u7F8E\u56FD\u7684\u5C0F\u670B\u53CB\u8BF4\u7684\u8BDD\uFF5E")}}};function W(E){x.ensure?.();let R=i.getAC();if(!R)return l("\u5148\u70B9\u4E00\u4E0B\u58F0\u97F3\u6309\u94AE\u518D\u5F39\u54E6");E.forEach((C,A)=>{if(C<0)return;let M=R.createOscillator(),O=R.createGain();M.type="triangle",M.frequency.value=523.25*Math.pow(2,C/12),M.connect(O),O.connect(R.destination);let H=R.currentTime+A*.32;O.gain.setValueAtTime(1e-4,H),O.gain.exponentialRampToValueAtTime(.3,H+.02),O.gain.exponentialRampToValueAtTime(1e-4,H+.3),M.start(H),M.stop(H+.32)}),l("\u{1F3B9} \u4E00\u95EA\u4E00\u95EA\u4EAE\u6676\u6676\uFF5E",4800)}function q(){let E=i.getAC();E&&([0,1,2,2.5,3,4,5,6,6.5,7].forEach((R,C)=>{let A=E.currentTime+R*.22,M=E.createOscillator(),O=E.createGain();M.frequency.setValueAtTime(C%2?180:90,A),M.frequency.exponentialRampToValueAtTime(40,A+.15),M.connect(O),O.connect(E.destination),O.gain.setValueAtTime(.5,A),O.gain.exponentialRampToValueAtTime(1e-4,A+.2),M.start(A),M.stop(A+.22)}),l("\u{1F941} \u549A\u549A\u5693\uFF01\u549A\u549A\u5693\uFF01"))}function Y(){let E=p.data;if(!E)return;let R=JSON.stringify(E.use);if(N.furnKey===R)return;N.furnKey=R,Object.values(N.slotObjs).forEach(A=>N.scene.remove(A)),N.slotObjs={},N.obs=N.obs.filter(A=>!A.furn),N.spots=N.spots.filter(A=>!A.furn),N.anim=[];for(let[A,M]of Object.entries(E.use)){let O=N.SLOTS[A],H=hh[M];if(!O||!H)continue;let j=new Ze;j.position.set(O.x,O.y||0,O.z),j.rotation.y=O.ry||0,H.build(j),N.scene.add(j),N.slotObjs[A]=j,j.traverse(he=>{(he.userData.spin||he.userData.bob||he.userData.fish||he.userData.tv||he.userData.shine)&&N.anim.push(he)}),H.r&&N.obs.push({x:O.x,z:O.z,r:H.r,furn:1});let ne=D[M]||(M.startsWith("bed")?D.bed:null);ne&&N.spots.push({id:"f-"+M,x:O.x+Math.sin(O.ry||0)*1.4,z:O.z+Math.cos(O.ry||0)*1.6,r:1.7,btn:ne.btn,act:ne.act,furn:1})}N.sparkles.clear();let C=new Set(E.catalog.filter(A=>A.src==="shop").map(A=>A.slot));for(let A of C){if(E.use[A]||!N.SLOTS[A])continue;let M=N.SLOTS[A],O=new Ft(new pi(.18),S("#fde68a"));O.position.set(M.x,(M.y||0)+.9,M.z),O.userData.spark=Math.random()*6;let H=new Ft(new Ts(.5,.62,24).rotateX(-Math.PI/2),new bt({color:"#fde68a",transparent:!0,opacity:.55}));H.position.set(M.x,(M.y||0)+.03,M.z),N.sparkles.add(O,H)}}function le(){let E=i.unlockedPetList().filter(C=>C!==i.activePetId()),R=E.join(",");N.petKey!==R&&(N.petKey=R,N.petsGroup.clear(),E.slice(0,8).forEach((C,A)=>{let M=i.makeCutePet3D(i.metaForPet(C));M.scale.setScalar(1.25),M.userData={a:A/8*Math.PI*2,r:1.3+A%2*.6,sp:.25+A%3*.08,ph:A},N.petsGroup.add(M)}))}let X=z("shop",12,9,"#c9a27a","#e8f4ff","#93c5fd");X.backWin(-3.5),X.backWin(3.5);{let E=X.scene;s(new ke(5,1.1,1),n("#b45309"),0,.55,-2.4,E),s(new ke(5.2,.12,1.2),n("#fde68a"),0,1.15,-2.4,E),s(new ke(.5,.35,.4),n("#64748b"),1.8,1.38,-2.4,E),X.obs.push({x:-1.6,z:-2.4,r:.9},{x:0,z:-2.4,r:.9},{x:1.6,z:-2.4,r:.9});for(let A=0;A<2;A++)[-1,1].forEach(M=>{s(new ke(3,.1,.6),n("#92400e"),M*3.8,1.6+A*1.1,-4.15,E);for(let O=0;O<5;O++)s(O%2?new Tt(.2,.2,.45,12):new ke(.4,.45,.4),n(["#ef4444","#22c55e","#f59e0b","#3b82f6","#ec4899"][(O+A)%5]),M*3.8-1.1+O*.55,1.9+A*1.1,-4.15,E)});let R=new Ze;R.position.set(999,-999,999),R.rotation.y=.6,E.add(R),s(new ke(1.2,2.2,.9),n("#7c3aed"),0,1.1,0,R),X.arcade=s(new It(.9,.7),S("#22d3ee"),0,1.6,.46,R,!1),s(new ke(1,.15,.5),n("#facc15"),0,1.05,.5,R),0;let C=new Ze;C.position.set(4.6,0,-1),E.add(C),s(new Tt(.6,.7,1,16),n("#475569"),0,.5,0,C),X.swordStand=C,X.obs.push({x:4.6,z:-1,r:.8}),X.spots.push({id:"bear",x:0,z:-1.2,r:1.8,btn:"\u{1F43B} \u627E\u718A\u8001\u677F\u4E70\u5BB6\u5177",act:()=>ye()},{id:"arcade",x:999,z:.1,r:1.6,get btn(){let A=i.getS();return A?.play?.left>0?"\u{1F3AE} \u63A5\u7740\u73A9\u6A2A\u7248\u5927\u5192\u9669":`\u{1F3AE} \u6362 ${A?.price?.play_minutes||10} \u5206\u949F\u6E38\u620F`},act:()=>i.buyPlay()},{id:"sword",x:4.6,z:.3,r:1.6,get btn(){return`\u2694\uFE0F \u5B9D\u5251\u5347\u5230 +${(i.getS()?.sword||1)+1}`},act:()=>i.buySword()}),X.picks=new Ze,E.add(X.picks),[-2.4,0,2.4].forEach((A,M)=>{s(new Tt(.75,.85,.5,18),n("#fef3c7"),A,.25,1.4,E),X.obs.push({x:A,z:1.4,r:.8})})}function oe(){let E=p.data;if(!E)return;let R=new Date().getDate(),C=E.catalog.filter(O=>O.src==="shop"&&!E.owned.includes(O.id)),A=[0,1,2].map(O=>C[(R*3+O*5)%Math.max(1,C.length)]).filter((O,H,j)=>O&&j.indexOf(O)===H),M=A.map(O=>O.id).join(",");X.pickKey!==M&&(X.pickKey=M,X.picks.clear(),X.spots=X.spots.filter(O=>!O.pick),A.forEach((O,H)=>{let j=[-2.4,0,2.4][H],ne=new Ze;hh[O.id].build(ne);let he=new nn().setFromObject(ne),Pe=he.getSize(new B),et=Math.min(1,1.5/Math.max(Pe.x,Pe.z,Pe.y*.8));ne.scale.setScalar(et),ne.position.set(j,.5,1.4),ne.userData.turn=1,X.picks.add(ne),X.spots.push({id:"pick"+H,pick:1,x:j,z:2.6,r:1.2,btn:`\u{1F6CD}\uFE0F \u4E70${O.name}\uFF08${O.price} \u91D1\u5E01\uFF09`,act:()=>me(O)})}))}let ie=z("lab",12,9,"#94a3b8","#e2e8f0","#38bdf8");ie.scene.background=new Te("#0f172a");{let E=ie.scene,R=document.createElement("canvas");R.width=640,R.height=300,ie.scrCv=R,ie.scrTex=new fi(R),ie.scrTex.colorSpace=Nt,s(new ke(6.4,3.1,.2),n("#1e293b"),0,2.5,-4.38,E),s(new It(6.1,2.86),new bt({map:ie.scrTex}),0,2.5,-4.27,E,!1),[-1,1].forEach(C=>{let A=new Ze;A.position.set(C*4.4,0,-1.2),A.rotation.y=-C*Math.PI/2,E.add(A),s(new ke(2.6,1,1),n("#cbd5e1"),0,.5,0,A);for(let M=0;M<6;M++){let O=s(new ke(.16,.06,.16),S(["#22d3ee","#f472b6","#facc15"][M%3]),-1+M*.4,1.03,.2,A,!1);O.userData.blink=M,ie.anim.push(O)}ie.obs.push({x:C*4.4,z:-2.2,r:.7},{x:C*4.4,z:-.2,r:.7},{x:C*4.4,z:-1.2,r:.7})}),ie.spots.push({id:"jarvis",x:0,z:-1,r:2,btn:"\u{1F916} \u8DDF JARVIS \u8BF4\u6211\u7684\u70B9\u5B50",act:()=>i.openJarvisModal()})}function Ie(){let E=i.getS();if(!E)return;let R=JSON.stringify(E.orders?.slice(-1));if(ie.scrKey===R)return;ie.scrKey=R;let C=ie.scrCv.getContext("2d"),A=640,M=300;C.fillStyle="#0b1324",C.fillRect(0,0,A,M),C.strokeStyle="#1e3a5f";for(let H=0;H<A;H+=32)C.beginPath(),C.moveTo(H,0),C.lineTo(H,M),C.stroke();C.fillStyle="#22d3ee",C.font="900 40px PingFang SC,sans-serif",C.fillText("JARVIS \u7814\u53D1\u5927\u5C4F",28,56);let O=(E.orders||[]).slice(-1)[0];if(C.fillStyle="#e2e8f0",C.font="700 28px PingFang SC,sans-serif",!O)C.fillText("\u7B49小朋友\u7684\u65B0\u70B9\u5B50\u2026",28,130);else{let H={queued:"\u6392\u961F\u4E2D",looking:"\u5728\u770B\u70B9\u5B50",building:"\u6B63\u5728\u505A",checking:"\u5728\u68C0\u67E5",done:"\u505A\u597D\u5566 \u2705",failed:"\u6CA1\u505A\u6210\uFF0C\u91D1\u5E01\u9000\u56DE"}[O.stage]||O.stage;C.fillText(("\u6700\u65B0\uFF1A"+(O.idea||"")).slice(0,20),28,130),C.fillStyle="#facc15",C.fillText("\u8FDB\u5EA6\uFF1A"+H,28,180),C.fillStyle="#1e293b",C.fillRect(28,210,584,26),C.fillStyle="#ec4899",C.fillRect(28,210,5.84*(O.stage==="done"||O.stage==="failed"?100:O.pct||10),26)}ie.scrTex.needsUpdate=!0}let He=[{id:"panda",name:"\u56E2\u56E2",emoji:"\u{1F43C}",subj:"\u6570\u5B66",x:4.6,z:-9.5,color:"fire"},{id:"deer",name:"\u9E7F\u9E7F",emoji:"\u{1F98C}",subj:"\u8BED\u6587",x:-11,z:7.8,color:"forest"},{id:"penguin",name:"\u6CE2\u6CE2",emoji:"\u{1F427}",subj:"\u82F1\u8BED",x:36,z:7.4,color:"sea"}];p.loadNpcs=E=>{for(let R of He){let C=L(e,E[R.id],R.x,R.z,0,1.15);C.obj.position.y=r(R.x,R.z),Object.assign(R,C),o.push({x:R.x,z:R.z,r:.7}),R.lbl=a("v-"+R.id,R.color,()=>new B(R.x,r(R.x,R.z)+2.75,R.z)),p.npcs.push(R)}p.bear=L(X.scene,E.bear,0,-3.35,0,1.25),p.robot=L(ie.scene,E.robot,0,-2.6,0,1.45),ie.obs.push({x:0,z:-2.6,r:.8}),a("in-bear","blue",()=>new B(0,3.4,-3.35)).html="\u{1F43B} \u718A\u8001\u677F",te("in-bear","shop");for(let R of He)te("v-"+R.id,"out")};function te(E,R){i.labels[E].where=R}function be(){return He.filter(E=>E.obj).map(E=>({id:"v"+E.id,x:E.x,z:E.z+.3,r:2.8,btn:`\u{1F4AC} \u5E2E${E.name}\u7B54\u9898`,act:()=>b(E)}))}function Ce(E,R,C,A){if(!E?.obj)return;let M=E.obj;M.position.y=(E.baseY??=M.position.y)+Math.abs(Math.sin(R*2.2+E.ph))*.06,E.head&&(E.head.rotation.z=Math.sin(R*1.3+E.ph)*.12);let O=A?Math.sin(R*9)*.5-1.9:Math.sin(R*1.6+E.ph)*.12;E.armR&&(E.armR.rotation.x+=(O-E.armR.rotation.x)*Math.min(1,C*8)),E.armL&&(E.armL.rotation.x=-Math.sin(R*1.6+E.ph)*.12)}function Ge(E,R,C=7){let A=t.position.x-E.obj.position.x,M=t.position.z-E.obj.position.z,O=Math.hypot(A,M),j=(O<C?Math.atan2(A,M):E.baseRy+Math.sin(performance.now()/2600+E.ph)*.6)-E.obj.rotation.y;return j=Math.atan2(Math.sin(j),Math.cos(j)),E.obj.rotation.y+=j*Math.min(1,R*4),O}let fe={x:-5.2,z:10.6};{let E=new Ze;E.position.set(fe.x,r(fe.x,fe.z),fe.z),E.rotation.y=.5,e.add(E),[-1.3,1.3].forEach(C=>s(new Tt(.13,.16,3,8),n("#7a4a26"),C,1.5,0,E)),s(new ke(3,2,.16),n("#a16207"),0,1.95,0,E);let R=document.createElement("canvas");R.width=512,R.height=340,p.boardCv=R,p.boardTex=new fi(R),p.boardTex.colorSpace=Nt,s(new It(2.8,1.82),new bt({map:p.boardTex}),0,1.95,.09,E,!1),s(new Ei(1.9,.7,4),n("#b91c1c"),0,3.25,0,E).rotation.y=Math.PI/4,o.push({x:fe.x-.6,z:fe.z+.3,r:.5},{x:fe.x+.6,z:fe.z-.3,r:.5}),p.boardLbl=a("board","gold",()=>new B(fe.x,r(fe.x,fe.z)+4.1,fe.z)),te("board","out")}function We(){let E=p.data?.quests;if(!E)return;let R=JSON.stringify(E);if(p.boardKey===R)return;p.boardKey=R;let C=p.boardCv.getContext("2d"),A=512,M=340;C.fillStyle="#fff7e0",C.fillRect(0,0,A,M),C.fillStyle="#9a3412",C.font="900 40px PingFang SC,sans-serif",C.textAlign="center",C.fillText("\u{1F4DC} \u4ECA\u65E5\u4EFB\u52A1",A/2,50),C.textAlign="left",C.font="800 26px PingFang SC,sans-serif",E.list.forEach((H,j)=>{C.fillStyle=H.done?"#15803d":"#334155",C.fillText((H.done?"\u2705 ":"\u2B1C ")+H.text.replace(/（.*）/,""),22,104+j*52)}),C.fillStyle="#b45309",C.font="900 28px PingFang SC,sans-serif",C.fillText(E.claimed?"\u{1F381} \u4ECA\u5929\u7684\u5B9D\u7BB1\u5F00\u8FC7\u5566\uFF01":E.all_done?"\u{1F381} \u5168\u505A\u5B8C\uFF01\u5FEB\u6765\u5F00\u5B9D\u7BB1\uFF01":`\u{1F525} \u5DF2\u8FDE\u7EED ${E.streak} \u5929`,22,318),p.boardTex.needsUpdate=!0;let O=E.list.filter(H=>H.done).length;p.boardLbl.html=E.claimed?"\u{1F4DC} \u4ECA\u65E5\u4EFB\u52A1 \u2705":E.all_done?"\u{1F381} \u4EFB\u52A1\u505A\u5B8C\u5566\uFF01\u5F00\u5B9D\u7BB1":`\u{1F4DC} \u4ECA\u65E5\u4EFB\u52A1 ${O}/${E.list.length}`}function Ut(){let E=p.data?.quests;if(!E)return l("\u4EFB\u52A1\u677F\u8FD8\u5728\u52A0\u8F7D\uFF0C\u7B49\u4E00\u4E0B\u4E0B");i.closeAllModals(),d("q-list").innerHTML=E.list.map(C=>`<div class="qrow ${C.done?"done":""}"><span class="qk">${C.done?"\u2705":"\u2B1C"}</span>${m(C.text)}</div>`).join(""),d("q-streak").textContent=E.streak?`\u{1F525} \u5DF2\u7ECF\u8FDE\u7EED\u5B8C\u6210 ${E.streak} \u5929\uFF0C\u6BCF\u6EE1 7 \u5929\u5B9D\u7BB1\u591A\u9001 40 \u91D1\u5E01\uFF01`:"\u{1F525} \u4ECA\u5929\u505A\u5B8C\uFF0C\u5C31\u662F\u8FDE\u7EED\u7B2C 1 \u5929\uFF01";let R=d("q-claim");R.disabled=!E.all_done||E.claimed,R.textContent=E.claimed?"\u2705 \u4ECA\u5929\u7684\u5B9D\u7BB1\u5F00\u8FC7\u5566":E.all_done?"\u{1F381} \u6253\u5F00\u6BCF\u65E5\u5B9D\u7BB1\uFF01":"\u505A\u5B8C 4 \u4E2A\u4EFB\u52A1\u5C31\u80FD\u5F00\u5B9D\u7BB1",R.onclick=async()=>{let C=await pe({act:"claim"});if(!C?.ok)return l(C?.msg||"\u6CA1\u6253\u5F00\uFF0C\u518D\u8BD5\u4E00\u6B21");h(),f(`+${C.coins} \u91D1\u5E01`),i.closeAllModals(),l(`\u{1F381} \u6BCF\u65E5\u5B9D\u7BB1\u6253\u5F00\u5566\uFF01<br>+${C.coins} \u91D1\u5E01${C.dew?" +1 \u{1F4A7}\u9732\u6C34":""}${C.got?`<br>\u8FD8\u6709\u4E00\u4EF6\u65B0\u5BB6\u5177\uFF1A<b>${m(C.got.name)}</b>\uFF01\u56DE\u5BB6\u770B\u770B\uFF5E`:""}`,5200),i.refresh()},d("quest-modal").classList.add("on"),i.syncModalBodyClass()}p.spotsOut=()=>[...be(),{id:"board",x:fe.x,z:fe.z+1.2,r:2.6,get btn(){return p.data?.quests?.all_done&&!p.data.quests.claimed?"\u{1F381} \u5F00\u6BCF\u65E5\u5B9D\u7BB1":"\u{1F4DC} \u770B\u4ECA\u65E5\u4EFB\u52A1"},act:Ut},...Object.entries(T).map(([E,R])=>({id:"door-"+E,x:R.x,z:R.z+.6,r:2.2,btn:`\u{1F6AA} \u8FDB${R.name}`,act:()=>rt(E)}))];let Ve=0,st=new B;function rt(E){let R=T[E],C=p.rooms[R.room];!C||p.inside||i.fade(()=>{p.outPos={x:R.x,z:R.z+1.4},p.inside=C,i.moveActorsTo(C.scene),t.position.set(0,0,C.D/2-1.3),t.rotation.y=Math.PI,i.enterCam(),Ve=.8,E==="home"&&(k(),Y(),le()),E==="shop"&&oe(),E==="lab"&&Ie(),x.sfx.drop?.(),i.refresh()})}function ae(){p.inside&&i.fade(()=>{p.inside=null,i.moveActorsTo(e),t.position.set(p.outPos.x,r(p.outPos.x,p.outPos.z),p.outPos.z),t.rotation.y=0,i.exitCam(),Ve=.8})}p.enter=rt,p.exit=ae,p.blocked=(E,R)=>F(p.inside,E,R),p.clampIn=E=>{let R=p.inside;return R&&(E.x=Math.max(-R.W/2+.6,Math.min(R.W/2-.6,E.x)),E.z=Math.max(-R.D/2+.6,Math.min(R.D/2-.9,E.z))),E},p.spots=()=>p.inside?p.inside.spots:p.spotsOut(),p.update=(E,R)=>{Ve=Math.max(0,Ve-E);let C=t.position.x-st.x,A=t.position.z-st.z;if(st.copy(t.position),!Ve&&!i.overlayOpen()){if(p.inside)t.position.z>p.inside.D/2-.15&&A>0&&ae();else for(let[M,O]of Object.entries(T))if(Math.hypot(t.position.x-O.x,t.position.z-O.z)<.9&&A<-.002){rt(M);break}}if(p.labBulb&&p.labBulb.material.color.setHSL(R*.2%1,.9,.65),p.roofStar?.visible&&(p.roofStar.rotation.y=R*1.6),p.inside)p.inside===N?(N.anim.forEach(M=>{if(M.userData.spin&&(M.rotation.y+=E*(1.2+(N.globeSpin||0)*4)),M.userData.bob&&(M.position.y=1.95+Math.sin(R*1.5)*.06),M.userData.fish){let O=M.userData.fish;M.position.x=Math.sin(R*(.6+O*.2)+O*2)*.6,M.rotation.y=Math.cos(R*(.6+O*.2)+O*2)>0?0:Math.PI}M.userData.tv&&M.material.color.setHSL(R*.05%1,.7,.6)}),N.globeSpin=Math.max(0,(N.globeSpin||0)-E),N.sparkles.children.forEach(M=>{M.userData.spark!==void 0&&(M.rotation.y=R*2,M.position.y=.9+Math.sin(R*2+M.userData.spark)*.15)}),N.petsGroup.children.forEach(M=>{let O=M.userData;O.a+=E*O.sp,M.position.set(.2+Math.cos(O.a)*O.r*1.4,Math.abs(Math.sin(R*4+O.ph))*.18,.6+Math.sin(O.a)*O.r),M.rotation.y=-O.a})):p.inside===X?(p.bear&&(Ge(p.bear,E,9),Ce(p.bear,R,E,t.position.z<.5)),X.picks.children.forEach(M=>M.rotation.y=R*.6),X.arcade.material.color.setHSL(R*.15%1,.8,.6),X.swordStand&&i.swordModel&&!X.swordCopy&&(X.swordCopy=i.swordModel.clone(!0),X.swordCopy.position.set(0,1,0),X.swordCopy.scale.setScalar(1.6),X.swordStand.add(X.swordCopy)),X.swordCopy&&(X.swordCopy.rotation.y=R,X.swordCopy.position.y=1.1+Math.sin(R*2)*.08)):p.inside===ie&&(p.robot&&(Ge(p.robot,E,9),Ce(p.robot,R,E,t.position.z<1)),ie.anim.forEach(M=>M.visible=Math.sin(R*5+M.userData.blink*1.7)>-.3));else for(let M of p.npcs){let O=Ge(M,E);Ce(M,R,E,O<3.2)}};async function pe(E){try{let R=await c("/api/life",E);return R?.life&&(p.data=R.life,p.onData()),R}catch{return l("\u6CA1\u8FDE\u4E0A\uFF0C\u770B\u770B\u662F\u4E0D\u662F\u5728\u5BB6\u91CC\u7684 WiFi"),null}}p.setData=E=>{E&&!E.error&&(p.data=E,p.onData())},p.onData=()=>{We();let E=i.getS();for(let R of He){if(!R.lbl)continue;let C=p.data?.vill?.[R.id],A=C&&C.today<2;R.lbl.html=`${R.emoji} ${R.name}${A?' <b style="color:#fde047">\uFF1F</b>':""}<small>${"\u2764\uFE0F".repeat(Math.min(5,Math.ceil((C?.hearts||0)/2)))||"\u{1F90D} \u8FD8\u4E0D\u719F"}</small>`}p.inside===N&&(Y(),k(),le()),p.inside===X&&oe(),p.inside===ie&&Ie(),p.roofStar&&(p.roofStar.visible=(E?.total||0)>=20),d("furn-modal").classList.contains("on")&&Re()};async function me(E){let R=i.getS();if(p.data.owned.includes(E.id))return l("\u4F60\u5DF2\u7ECF\u6709\u300C"+E.name+"\u300D\u5566\uFF0C\u56DE\u5BB6\u770B\u770B\u5427\uFF01");if((R?.coins||0)<E.price)return l(`\u300C${E.name}\u300D\u8981 ${E.price} \u91D1\u5E01<br><small>\u53BB\u4E09\u79D1\u95EF\u5173\u3001\u5E2E\u5C9B\u6C11\u7B54\u9898\u5C31\u80FD\u6512\u5230\uFF01</small>`);if(!confirm(`\u7528 ${E.price} \u91D1\u5E01\u4E70\u300C${E.name}\u300D\uFF0C\u6446\u8FDB{名}\u7684\u5BB6\uFF1F`))return;let C=await pe({act:"buy",id:E.id});if(!C?.ok)return l(C?.msg||"\u6CA1\u4E70\u6210");h(),f(`-${E.price} \u91D1\u5E01`),l(`\u{1F389} \u4E70\u5230\u300C${m(E.name)}\u300D\u5566\uFF01<br>\u718A\u8001\u677F\u5DF2\u7ECF\u5E2E\u4F60\u642C\u56DE\u5BB6\u6446\u597D\u4E86\uFF5E`,3600),i.refresh()}function Re(){let E=p.data;if(!E)return;let R=i.getS();d("furn-coins").textContent=`\uFF08\u73B0\u6709 ${(R?.coins||0).toLocaleString()} \u91D1\u5E01\uFF09`;let C=E.catalog.filter(M=>M.src==="shop").sort((M,O)=>M.price-O.price),A=E.catalog.filter(M=>M.src==="quest"||M.src==="friend");d("furn-grid").innerHTML=C.map(M=>{let O=E.owned.includes(M.id);return`<div class="fcard ${O?"own":""}" data-id="${M.id}"><img src="${uh(M.id)}" alt=""><div class="fn">${m(M.name)}</div><div class="fp">${O?"\u2705 \u5DF2\u7ECF\u6709\u5566":M.price+" \u91D1\u5E01"}</div></div>`}).join("")+'<div class="fsec">\u{1F31F} \u4E70\u4E0D\u5230\u3001\u8981\u9760\u672C\u4E8B\u62FF\u7684</div>'+A.map(M=>{let O=E.owned.includes(M.id),H=M.src==="quest"?"\u505A\u5B8C\u6BCF\u65E5\u4EFB\u52A1\u5F00\u5B9D\u7BB1":"\u8DDF\u5C9B\u6C11\u4EA4\u670B\u53CB\u9001\u7684";return`<div class="fcard sp ${O?"own":""}"><img src="${uh(M.id)}" alt=""><div class="fn">${m(M.name)}</div><div class="fp">${O?"\u2705 \u62FF\u5230\u5566":H}</div></div>`}).join(""),d("furn-grid").querySelectorAll(".fcard[data-id]").forEach(M=>M.onclick=()=>me(E.catalog.find(O=>O.id===M.dataset.id)))}function ye(){if(!p.data)return l("\u718A\u8001\u677F\u5728\u627E\u8D27\uFF0C\u7B49\u4E00\u4E0B\u4E0B");i.closeAllModals(),Re(),d("furn-modal").classList.add("on"),i.syncModalBodyClass(),u("\u6B22\u8FCE\u5149\u4E34\uFF01\u60F3\u7ED9\u5BB6\u91CC\u6DFB\u70B9\u4EC0\u4E48\uFF1F")}function Qe(){let E=p.data;if(!E)return;i.closeAllModals();let R={bed:"\u5E8A",rug:"\u5730\u6BEF",lamp:"\u706F",sofa:"\u6C99\u53D1",plant:"\u76C6\u683D",wall:"\u6D77\u62A5",music:"\u4E50\u5668",toy:"\u6446\u4EF6",desktop:"\u684C\u4E0A",tv:"\u7535\u89C6"},C={};E.owned.forEach(M=>{let O=E.catalog.find(H=>H.id===M);O&&(C[O.slot]||=[]).push(O)});let A=Object.entries(C).filter(([,M])=>M.length>1);d("deco-body").innerHTML=(A.length?A.map(([M,O])=>`<div class="fsec">${R[M]||M}</div>`+O.map(H=>`<div class="fcard ${E.use[M]===H.id?"own":""}" data-use="${H.id}"><img src="${uh(H.id)}" alt=""><div class="fn">${m(H.name)}</div><div class="fp">${E.use[M]===H.id?"\u2705 \u6B63\u5728\u7528":"\u70B9\u6211\u6362\u4E0A"}</div></div>`).join("")).join(""):'<p style="font-size:18px;color:#52637a;grid-column:1/-1">\u540C\u4E00\u4E2A\u4F4D\u7F6E\u6709\u4E24\u4EF6\u4EE5\u4E0A\u7684\u5BB6\u5177\uFF0C\u624D\u80FD\u5728\u8FD9\u91CC\u6362\u7740\u6446\u3002<br>\u53BB<b>\u718A\u8001\u677F\u6742\u8D27\u94FA</b>\u591A\u4E70\u51E0\u4EF6\u5427\uFF01</p>')+`<p style="grid-column:1/-1;font-size:16px;color:#52637a;margin-top:6px">\u5BB6\u91CC\u4E00\u5171 <b>${E.owned.length}</b> \u4EF6\u5BB6\u5177\u3002\u5730\u4E0A\u5192\u5C0F\u661F\u661F\u7684\u5730\u65B9\uFF0C\u8FD8\u80FD\u518D\u6446\u4E1C\u897F\u54E6 \u2728</p>`,d("deco-body").querySelectorAll("[data-use]").forEach(M=>M.onclick=async()=>{(await pe({act:"use",id:M.dataset.use}))?.ok&&(h(),Qe())}),d("deco-modal").classList.add("on"),i.syncModalBodyClass()}let Ue={};async function at(E){let R=await(await fetch(E)).text(),C={};return new Function("window",R)(C),C}async function gt(E){if(Ue[E])return Ue[E];let R={\u6570\u5B66:"math",\u8BED\u6587:"chinese",\u82F1\u8BED:"english"}[E],[C,A]=await Promise.all([at(`/${R}/${E==="\u82F1\u8BED"?"curriculum":"data"}.js`),at(`/${R}/audio_manifest.js`)]);if(E==="\u82F1\u8BED"&&!window.getArt)try{window.getArt=(await at("/english/art.js")).getArt}catch{}return Ue[E]={d:C,audio:A.AUDIO_MAP||{},dir:R}}let yt=E=>{let R=[];return E.forEach(C=>Object.values(C).forEach(A=>Array.isArray(A)&&R.push(...A))),R},G=(E,R)=>{let C=new Set([E]),A=0;for(;C.size<3&&A++<40;){let M=E+g(R);M>=0&&C.add(M)}return[...C].map(String)};function $t(E){let R=String(E).match(/^(\d+)\s*([+\-×x*÷/])\s*(\d+)$/);if(!R)return null;let C=+R[1],A=+R[3];return{"+":C+A,"-":C-A,"\xD7":C*A,x:C*A,"*":C*A,"\xF7":C/A,"/":C/A}[R[2]]}function lt(E){let R=yt(E.d.MATH.units);for(let C=0;C<60;C++){let A=g(R),M=E.audio[A.say]?`/math/${E.audio[A.say]}`:null;if(A.type==="vertical")return{q:`${A.a} ${A.op==="-"?"\u2212":"+"} ${A.b} = ?`,opts:G(A.ans,[-10,10,-1,1,2]),ans:String(A.ans),say:A.say,audio:M,read:A.read};if(A.type==="choice")return{q:A.q,opts:A.opts.slice(),ans:A.opts[0],say:A.say,audio:M,read:A.read};if(A.type==="story"&&A.ans!=null){let O=(A.exprs||[]).map($t).filter(j=>j!=null&&j!==A.ans),H=[...new Set([A.ans,...O,A.ans+10])].slice(0,3);return{q:A.text,opts:H.map(j=>j+(A.unit||"")),ans:A.ans+(A.unit||""),say:A.say,audio:M,read:A.read}}if(A.type==="maxfill")return{q:A.say,opts:G(A.ans,[-1,1,-2]),ans:String(A.ans),say:A.say,audio:M,read:A.read};if(A.type==="array")return{q:`\u6BCF\u884C ${A.cols} \u4E2A\uFF0C\u6446 ${A.rows} \u884C\uFF0C\u4E00\u5171\u51E0\u4E2A\uFF1F`,opts:G(A.ans,[A.rows,-A.rows,A.cols+A.rows-A.ans,1]),ans:String(A.ans),say:`\u6BCF\u884C${A.cols}\u4E2A\uFF0C\u6446${A.rows}\u884C\uFF0C\u4E00\u5171\u51E0\u4E2A\uFF1F`,read:A.read};if(A.type==="share")return{q:`${A.total} \u4E2A${A.zh}\u5E73\u5747\u5206\u7ED9 ${A.n} \u53EA${A.who}\uFF0C\u6BCF\u53EA\u5206\u51E0\u4E2A\uFF1F`,opts:G(A.ans,[1,-1,2]),ans:String(A.ans),say:`${A.total}\u4E2A${A.zh}\u5E73\u5747\u5206\u7ED9${A.n}\u53EA${A.who}\uFF0C\u6BCF\u53EA\u5206\u51E0\u4E2A\uFF1F`,read:A.read};if(A.type==="shop")return{q:`${A.zh}${A.price} \u5143\u4E00\u4E2A\uFF0C\u4F60\u6709 ${A.money} \u5143\uFF0C\u6700\u591A\u80FD\u4E70\u51E0\u4E2A\uFF1F`,opts:G(A.ans,[1,-1,2]),ans:String(A.ans),say:`${A.zh}${A.price}\u5143\u4E00\u4E2A\uFF0C\u4F60\u6709${A.money}\u5143\uFF0C\u6700\u591A\u80FD\u4E70\u51E0\u4E2A\uFF1F`,read:A.read};if(A.type==="times")return{q:`${A.aName}\u6709 ${A.a} \u53EA\uFF0C${A.bName}\u662F${A.aName}\u7684 ${A.k} \u500D\uFF0C${A.bName}\u6709\u51E0\u53EA\uFF1F`,opts:G(A.ans,[A.a,-1,1]),ans:String(A.ans),say:`${A.aName}\u6709${A.a}\u53EA\uFF0C${A.bName}\u662F${A.aName}\u7684${A.k}\u500D\uFF0C${A.bName}\u6709\u51E0\u53EA\uFF1F`,read:A.read}}return null}function Pt(E){let R=yt(E.d.YUWEN.units);for(let C=0;C<60;C++){let A=g(R),M=E.audio[A.say]?`/chinese/${E.audio[A.say]}`:null;if(A.type==="pick"&&A.w&&A.py){let O=[...A.w].indexOf(A.ch),H=A.py.split(/\s+/)[O];if(O<0||!H)continue;return{q:[...A.w].map((j,ne)=>ne===O?`\uFF08${H}\uFF09`:j).join(""),sub:"\u62EC\u53F7\u91CC\u8BE5\u586B\u54EA\u4E2A\u5B57\uFF1F",opts:A.opts.slice(),ans:A.ch,say:A.say,audio:M,read:A.read}}if(A.type==="radical")return{q:`\u300C${A.right}\u300D\u52A0\u54EA\u4E2A\u504F\u65C1\uFF0C\u53D8\u6210\u300C${A.w}\u300D\u7684\u5B57\uFF1F`,opts:A.opts.slice(),ans:A.left,say:A.say,audio:M,read:A.read};if(A.type==="cloze")return{q:A.sent.replace("__","\uFF08\u3000\uFF09"),opts:A.opts.slice(),ans:A.ans,say:A.say,audio:M,read:A.read};if(A.type==="theater")return{q:A.q,sub:A.passage,opts:A.opts.slice(),ans:A.ans,say:A.qsay||A.q,audio:E.audio[A.qsay]?`/chinese/${E.audio[A.qsay]}`:null,read:A.read,long:!0}}return null}function xe(E){let R=E.d.CURRICULUM.units,C=g(R),A=g(C.words),M=y(R.flatMap(ne=>ne.words).filter(ne=>ne.en!==A.en)).slice(0,2),O=E.audio[`en_f|norm|${A.en.toLowerCase()}`],H=O?`/english/${O}`:null,j=window.getArt?(()=>{try{return window.getArt(A.art)}catch{return""}})():"";return Math.random()<.5?{q:"\u{1F50A} \u542C\u4E00\u542C\uFF0C\u8FD9\u4E2A\u82F1\u8BED\u662F\u4EC0\u4E48\u610F\u601D\uFF1F",opts:[A.zh,...M.map(ne=>ne.zh)],ans:A.zh,audio:H,say:A.en,autoplay:!0,read:`${A.en} \u662F ${A.zh}`}:{q:`\u300C${A.zh}\u300D\u7528\u82F1\u8BED\u600E\u4E48\u8BF4\uFF1F`,art:j,opts:[A.en,...M.map(ne=>ne.en)],ans:A.en,audio:H,say:A.en,read:`${A.zh} \u662F ${A.en}`,en:!0}}let Je=null,Be=!1,Xe=null;function U(E){try{Xe?.pause()}catch{}E?.audio?(Xe=new Audio(E.audio),Xe.play().catch(()=>u(E.say))):E?.say&&u(E.say)}async function b(E){i.closeAllModals(),d("quiz").classList.add("on"),i.syncModalBodyClass(),d("z-title").textContent=`${E.emoji} ${E.name}\u7684${E.subj}\u9898`,d("z-q").textContent="\u9898\u76EE\u51C6\u5907\u4E2D\u2026",d("z-opts").innerHTML="",d("z-sub").textContent="",d("z-art").innerHTML="",d("z-after").textContent="",d("z-next").innerHTML="";let R;try{R=await gt(E.subj)}catch{d("z-q").textContent="\u9898\u76EE\u6CA1\u52A0\u8F7D\u4E0A\uFF0C\u7B49\u4F1A\u513F\u518D\u6765\uFF5E";return}let C={\u6570\u5B66:lt,\u8BED\u6587:Pt,\u82F1\u8BED:xe}[E.subj],A=[],M=new Set;for(let H=0;H<30&&A.length<5;H++){let j=C(R);j&&!M.has(j.q+j.ans)&&j.opts.includes(j.ans)&&(M.add(j.q+j.ans),j.opts=y([...new Set(j.opts)]),A.push(j))}Je={v:E,qs:A,queue:A.map((H,j)=>j),first:new Set,missed:new Set,done:0};let O=p.data?.vill?.[E.id];u(O&&O.today>=2?"{名}\uFF0C\u4ECA\u5929\u5E2E\u8FC7\u6211\u597D\u591A\u6B21\u5566\uFF0C\u518D\u7EC3\u7EC3\u4E5F\u884C\uFF01":"{名}\u4F60\u597D\uFF01\u5E2E\u6211\u7B54\u4E94\u9053\u9898\u597D\u4E0D\u597D\uFF1F"),$()}function $(E){let{qs:R,queue:C,v:A}=Je;if(d("z-dots").innerHTML=R.map((H,j)=>`<span class="${Je.first.has(j)?"d":Je.missed.has(j)&&!C.includes(j)?"m":""}"></span>`).join(""),!C.length)return re();let M=C[0],O=R[M];E&&(O.opts=y(O.opts)),d("z-q").textContent=O.q,d("z-q").className="zq"+(O.long?" long":""),d("z-sub").textContent=O.sub||"",d("z-art").innerHTML=O.art||"",d("z-opts").className="opts"+(O.long?" long":""),d("z-opts").innerHTML=O.opts.map((H,j)=>`<button type="button" class="opt ${O.en?"en":""} ${Be?"cooling":""}" data-k="${j}">${m(H)}</button>`).join(""),[...d("z-opts").children].forEach((H,j)=>H.onclick=()=>de(H,O.opts[j])),E||(d("z-after").textContent="",d("z-next").innerHTML="",O.autoplay&&U(O))}function de(E,R){if(Be||!Je)return;let C=Je.queue[0],A=Je.qs[C];if(R!==A.ans){Je.missed.add(C),Be=!0,x.sfx.wrong?.(),E.classList.add("bad"),[...d("z-opts").children].forEach(M=>M.classList.add("cooling")),d("z-after").style.color="#c2410c",d("z-after").textContent="\u4E0D\u5BF9\u54E6\uFF0C\u518D\u8BFB\u4E00\u904D\u9898\uFF0C\u60F3\u4E00\u60F3\uFF5E",U(A),setTimeout(()=>{Be=!1,Je&&($(!0),d("z-after").textContent="\u9009\u9879\u6362\u4F4D\u7F6E\u5566\uFF0C\u770B\u51C6\u518D\u70B9\uFF01")},1500);return}E.classList.add("good"),[...d("z-opts").children].forEach(M=>M.onclick=null),h(),Je.missed.has(C)||Je.first.add(C),Je.queue.shift(),Je.missed.has(C)&&!Je.requeued?.has(C)&&((Je.requeued||=new Set).add(C),Je.queue.push(C)),d("z-after").style.color="#15803d",d("z-after").textContent="\u2714 "+(A.read||"\u7B54\u5BF9\u5566\uFF01"),d("z-next").innerHTML=`<button type="button" class="btn green" id="z-go">${Je.queue.length?"\u4E0B\u4E00\u9898 \u25B6":"\u5B8C\u6210\uFF01"}</button>`,d("z-go").onclick=()=>$(!1)}async function re(){let E=Je.v,R=Je.qs.length,C=Je.first.size;d("z-q").textContent=`\u7B54\u5B8C\u5566\uFF01\u4E00\u6B21\u5C31\u7B54\u5BF9 ${C} / ${R} \u9898`,d("z-sub").textContent="",d("z-art").innerHTML="",d("z-opts").innerHTML="",d("z-after").textContent="";let A=await pe({act:"villager",npc:E.id,n:R,ok:C}),M=C===R?`${E.name}\uFF1A\u592A\u5389\u5BB3\u4E86\uFF01\u5168\u5BF9\uFF01`:`${E.name}\uFF1A\u8C22\u8C22{名}\uFF01`;A?.ok&&(A.coins&&(f(`+${A.coins} \u91D1\u5E01`),M+=`<br>\u9001\u4F60 ${A.coins} \u91D1\u5E01`),A.heart&&(M+=`<br>\u2764\uFE0F \u8DDF${E.name}\u66F4\u719F\u4E86\uFF08${A.hearts} \u9897\u5FC3\uFF09`),A.gift&&(M+=`<br>\u{1F381} ${E.name}\u9001\u4F60\u4E00\u4EF6\u5BB6\u5177\uFF1A<b>${m(A.gift.name)}</b>\uFF01\u56DE\u5BB6\u770B\u770B`),A.heart||(M+="<br><small>\u4ECA\u5929\u7684\u5956\u52B1\u9886\u5B8C\u5566\uFF0C\u660E\u5929\u518D\u6765\u5E2E\u5FD9\u5427\uFF5E</small>")),d("z-after").style.color="#1e293b",d("z-after").innerHTML=M,u(M.replace(/<[^>]+>/g,"\uFF0C")),d("z-next").innerHTML='<button type="button" class="btn big" id="z-end">\u{1F3DD}\uFE0F \u7EE7\u7EED\u63A2\u9669</button>',d("z-end").onclick=ge,h(),i.refresh()}function ge(){Je=null,Be=!1;try{Xe?.pause()}catch{}d("quiz").classList.remove("on"),i.syncModalBodyClass()}return d("z-close").onclick=ge,d("z-spk").onclick=()=>Je&&U(Je.qs[Je.queue[0]]),p.quizOpen=()=>!!Je,p.openQuests=Ut,p.openFurnShop=ye,p.enter=rt,p}var SS=[{kind:"ShibaInu",name:"\u67F4\u72AC",icon:"\u{1F415}",home:[-9,27],r:6,h:1.1,shy:!1,walk:1.5,run:5.5},{kind:"Alpaca",name:"\u7F8A\u9A7C",icon:"\u{1F999}",home:[20,18],r:7,h:1.9,shy:!1,walk:1.1,run:4.5},{kind:"Alpaca",name:"\u7F8A\u9A7C",icon:"\u{1F999}",home:[24,10],r:7,h:1.7,shy:!1,walk:1.1,run:4.5},{kind:"Fox",name:"\u72D0\u72F8",icon:"\u{1F98A}",home:[-18,-21],r:7,h:1,shy:!0,walk:1.6,run:6.5},{kind:"Deer",name:"\u5C0F\u9E7F",icon:"\u{1F98C}",home:[-29,23],r:6,h:1.75,shy:!0,walk:1.3,run:6.5}],bS={ShibaInu:{Main:"#e39446",Main_Light:"#fff4e3",Black:"#3a2a22"},Alpaca:{Main:"#f1e2c6",Main_Light:"#fff9ee",Main_Dark:"#9b7752",Hooves:"#6b5a48",Muzzle:"#5a4636"},Fox:{Main:"#f17c2b",Main_Light:"#fff6ec",Black:"#33261f",Grey:"#6b5a52"},Deer:{Main:"#c98850",Main_Light:"#f6e8cf",Main_Dark:"#9a6640",Eye_Lighter:"#d79a68",Hooves:"#5b4a44"}},Gd=new Map;function t0(i,e){let t=i+"/"+e.name;if(!Gd.has(t)){let n=bS[i]?.[e.name];Gd.set(t,new Qt({name:e.name,color:n?new Te(n):e.color.clone(),side:e.side}))}return Gd.get(t)}var ES=[0,.5,-.5,1,-1,1.6,-1.6],TS=4.2,wS=9,n0=5.5,AS=2.7,RS=55;function i0({scene:i,gltf:e,groundH:t,blocked:n,hero:s}){let r=[],o={},a=(m,x)=>t(m,x)>.75&&!n(m,x);for(let m of SS){let x=e.scenes.find(z=>z.name===m.kind);if(!x)continue;let p=o[m.kind]?ih(x):x;o[m.kind]=!0,p.traverse(z=>{z.isMesh&&(z.castShadow=!0,z.receiveShadow=!1,z.frustumCulled=!1,z.material=Array.isArray(z.material)?z.material.map(F=>t0(m.kind,F)):t0(m.kind,z.material))});let g=new nn().setFromObject(p,!0),y=m.h/Math.max(.01,g.max.y-g.min.y),S=new Ze;p.scale.multiplyScalar(y),p.position.y-=g.min.y*y,S.add(p);let[v,I]=m.home;S.position.set(v,t(v,I),I),S.rotation.y=Math.random()*Math.PI*2,i.add(S);let P=new da(p),_={};for(let z of e.animations){let[F,L]=z.name.split("|");F===m.kind&&(_[L]=P.clipAction(z))}_.Idle_HitReact1&&(_.Idle_HitReact1.setLoop(Yl,1),_.Idle_HitReact1.clampWhenFinished=!0);let T={cfg:m,wrap:S,mixer:P,acts:_,cur:null,state:"idle",timer:1+Math.random()*3,tx:v,tz:I,speed:0,mixAcc:0,petT:0,id:`ani-${r.length}`};c(T,"Idle",0),T.mixer.update(Math.random()*3),r.push(T)}function c(m,x,p=.35){let g=m.acts[x]||m.acts.Idle;!g||m.cur===g||(g.reset().setEffectiveWeight(1).play(),m.cur&&m.cur.crossFadeTo(g,p,!1),m.cur=g)}function l(m,x){let[p,g]=m.cfg.home;for(let y=0;y<14;y++){let S,v;if(x){let I=m.wrap.position,P=Math.atan2(I.z-x.z,I.x-x.x)+(Math.random()-.5)*1.4,_=6+Math.random()*4;S=I.x+Math.cos(P)*_,v=I.z+Math.sin(P)*_;let T=Math.hypot(S-p,v-g);T>m.cfg.r*1.8&&(S=p+(S-p)/T*m.cfg.r*1.8,v=g+(v-g)/T*m.cfg.r*1.8)}else{let I=Math.random()*Math.PI*2,P=Math.sqrt(Math.random())*m.cfg.r;S=p+Math.cos(I)*P,v=g+Math.sin(I)*P}if(a(S,v))return m.tx=S,m.tz=v,!0}return m.tx=p,m.tz=g,!1}function h(m,x){m.state=x,x==="idle"?(m.timer=2+Math.random()*4,c(m,"Idle")):x==="eat"?(m.timer=4+Math.random()*5,c(m,"Eating")):x==="walk"?(l(m),m.timer=14,c(m,"Walk")):x==="flee"?(l(m,s.position),m.timer=5,c(m,"Gallop",.2)):x==="look"?(m.timer=1.6,c(m,"Idle_HitReact1",.2)):x==="watch"?(m.timer=3+Math.random()*2,c(m,"Idle")):x==="pet"&&(m.timer=1.8,c(m,"Idle_HitReact1",.15))}function u(m,x,p,g,y=5){let S=m.wrap.position,I=Math.atan2(x-S.x,p-S.z)-m.wrap.rotation.y;return I=Math.atan2(Math.sin(I),Math.cos(I)),m.wrap.rotation.y+=I*Math.min(1,g*y),Math.abs(I)}function f(m,x){if(x)return;let p=s.position;for(let g of r){let y=g.wrap.position,S=Math.hypot(p.x-y.x,p.z-y.z);if(S>RS)continue;g.timer-=m,g.petT=Math.max(0,g.petT-m),g.cfg.shy?S<TS&&g.state!=="flee"&&h(g,"flee"):S<n0&&g.state!=="look"&&g.state!=="watch"&&g.state!=="pet"&&h(g,"look");let v=0;if(g.state==="walk"||g.state==="flee"){let P=g.state==="flee"?g.cfg.run:g.cfg.walk,_=g.tx-y.x,T=g.tz-y.z,z=Math.hypot(_,T),F=u(g,g.tx,g.tz,m,g.state==="flee"?9:4);if(z<.4||g.timer<=0)g.state==="flee"&&S<wS?h(g,"flee"):h(g,Math.random()<.5?"eat":"idle");else if(F<1.2){let L=P*m*(1-F/1.2*.6),N=!a(y.x,y.z),k=!1;for(let D of ES){let W=g.wrap.rotation.y+D,q=y.x+Math.sin(W)*L,Y=y.z+Math.cos(W)*L,le=y.x+Math.sin(W)*.9,X=y.z+Math.cos(W)*.9;if(a(q,Y)&&a(le,X)||N&&t(q,Y)>.75){y.x=q,y.z=Y,v=L/m,D&&(g.wrap.rotation.y+=D*Math.min(1,m*6)),k=!0;break}}k||(g.state==="flee"?l(g,p):l(g))}}else if(g.state==="look"||g.state==="watch"||g.state==="pet")u(g,p.x,p.z,m,3),g.timer<=0&&(S<n0?h(g,"watch"):h(g,Math.random()<.6?"walk":"idle"));else if(g.timer<=0){let P=Math.random();h(g,P<.55?"walk":P<.8?"eat":"idle")}y.y=t(y.x,y.z),g.cur===g.acts.Walk&&(g.cur.timeScale=Is.clamp(v/g.cfg.walk,.5,1.3)||.6),g.mixAcc+=m;let I=S>28?.1:0;g.mixAcc>=I&&(g.mixer.update(g.mixAcc),g.mixAcc=0)}}function d(m){return r.filter(x=>!x.cfg.shy).map(x=>({get x(){return x.wrap.position.x},get z(){return x.wrap.position.z},get r(){return x.state==="walk"||x.petT>0?0:AS},btn:`${x.cfg.icon} \u6478\u6478${x.cfg.name}`,id:x.id,act:()=>{x.petT=3,h(x,"pet"),m(x)}}))}return{list:r,update:f,spots:d,okSpot:a}}var Z=i=>document.getElementById(i),Dn=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),CS=/[?&]mock=1/.test(location.search),Ia=null,vt=null,Ls={hero:'<svg viewBox="0 0 32 32">'+(window.G2&&G2.girl?'<circle cx="5" cy="19" r="4.5" fill="#4a2c1a"/><circle cx="27" cy="19" r="4.5" fill="#4a2c1a"/><circle cx="6" cy="13" r="3" fill="#ff9f1c"/><circle cx="26" cy="13" r="3" fill="#ff9f1c"/>':'')+'<circle cx="16" cy="17" r="10" fill="#eab382"/><path d="M6 15c1-7 6-11 10-11s9 4 10 11c-3-2-6-3-10-3s-7 1-10 3z" fill="#18181b"/><circle cx="12.5" cy="17.5" r="1.7" fill="#1e1b18"/><circle cx="19.5" cy="17.5" r="1.7" fill="#1e1b18"/><path d="M12.5 22c2 1.8 5 1.8 7 0" stroke="#7c2d12" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',coin:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#f59e0b" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="7" fill="#fbbf24"/><path d="M12 7.5l1.4 3 3.1.4-2.3 2.1.6 3-2.8-1.5-2.8 1.5.6-3-2.3-2.1 3.1-.4z" fill="#fff7ed"/></svg>',sword:window.G2&&G2.girl?'<svg viewBox="0 0 24 24"><path d="M4 21L13 12" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><path d="M15.5 2l1.9 4.2 4.6.5-3.4 3.1 1 4.5-4.1-2.3-4.1 2.3 1-4.5L9 6.7l4.6-.5z" fill="#ff7ac0" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>':'<svg viewBox="0 0 24 24"><path d="M14.5 17.5L4 7V4h3l10.5 10.5" fill="#bae6fd" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><path d="M13 19l6-6M16 16l4 4" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/></svg>',apple:'<svg viewBox="0 0 24 24"><path d="M12 6c-3.5-1-7 1.5-7 6 0 4.5 3.2 8.5 7 8.5s7-4 7-8.5c0-4.5-3.5-7-7-6z" fill="#f43f5e" stroke="#fff" stroke-width="1.5"/><path d="M12 6c0-2 1.5-3.5 3.5-3.5" stroke="#4ade80" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg>',dew:'<svg viewBox="0 0 24 24"><path d="M12 3c-4.5 6-7 9.5-7 13a7 7 0 0 0 14 0c0-3.5-2.5-7-7-13z" fill="#38bdf8" stroke="#fff" stroke-width="1.6"/><ellipse cx="9.5" cy="14.5" rx="1.4" ry="2.4" fill="#e0f2fe"/></svg>',wood:'<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="10" rx="5" fill="#b45309" stroke="#fff" stroke-width="1.6"/><circle cx="17" cy="12" r="3.5" fill="#fde68a"/></svg>',musicOn:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',musicOff:'<path d="M9 9v9"/><circle cx="6" cy="18" r="3"/><path d="M3 3l18 18"/><path d="M13 5l8-1.5v9.5"/>'},qn;try{qn=new io({antialias:!0,powerPreference:"high-performance"})}catch(i){throw location.replace("/classic"),i}qn.setPixelRatio(Math.min(devicePixelRatio||1,2));qn.setSize(innerWidth,innerHeight);qn.shadowMap.enabled=!0;qn.shadowMap.type=al;qn.outputColorSpace=Nt;qn.toneMapping=ga;qn.toneMappingExposure=1.02;Z("world").appendChild(qn.domElement);var ot=new Ki;ot.background=new Te("#88ccf7");ot.fog=new zo("#a9dcf9",72,155);var Vn=new Jt(48,innerWidth/innerHeight,.1,380);addEventListener("resize",()=>{qn.setSize(innerWidth,innerHeight),Vn.aspect=innerWidth/innerHeight,Vn.updateProjectionMatrix()});ot.add(new rs("#e6f4ff","#5d7c47",1.12));var hs=new mi("#fff3d6",2.05);hs.position.set(25,40,18);hs.castShadow=!0;hs.shadow.mapSize.set(1024,1024);Object.assign(hs.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:105});hs.shadow.bias=-8e-4;ot.add(hs,hs.target);var Sn=new ue(0,-36),Da=new ue(-32,2),At={x0:41,x1:58,z:4,w:3.2,y:.9},ka=-.6;function _0(i,e){return Math.sin(i*.21+1.3)*Math.cos(e*.17-.4)*.5+Math.sin(i*.07-e*.11)*.8+Math.cos(i*.43+e*.37)*.15}function x0(i){return 48+Math.sin(i*3+.5)*3.5+Math.cos(i*5-1)*2+Math.sin(i*9)*.8}function ct(i,e){let t=Math.hypot(i,e),n=Math.atan2(e,i),s=x0(n),r=1+_0(i,e)*.35,o=(t-(s-7))/9;o>0&&(r-=Math.min(1,o)**1.5*4.2);let a=Math.hypot(i-Sn.x,e-Sn.y);if(a<17){let l=1-a/17;r+=16*l**1.6,a<3.6&&(r-=(1-a/3.6)*5)}let c=Math.hypot(i,e-8);return c<10&&(r=Is.lerp(1,r,Math.min(1,c/10)**2)),r}var nf=(i,e)=>i>At.x0-1&&i<At.x1&&Math.abs(e-At.z)<At.w/2;function Jd(i,e){return nf(i,e)?Math.max(At.y,ct(i,e)):ct(i,e)}{let t=new It(170,170,170,170);t.rotateX(-Math.PI/2);let n=t.attributes.position,s=[],r=new Te,o=new Te("#f2ddb0"),a=new Te("#66b458"),c=new Te("#4f9746"),l=new Te("#7bc062"),h=new Te("#3b7d39"),u=new Te("#6e4e3e"),f=new Te("#3d2c28"),d=new Te("#d8c084");for(let x=0;x<n.count;x++){let p=n.getX(x),g=n.getZ(x),y=ct(p,g);n.setY(x,y);let S=Math.hypot(p-Sn.x,g-Sn.y),v=Math.hypot(p-Da.x,g-Da.y);y<.15?r.copy(d):y<.72?r.copy(o):(r.copy(a).lerp(c,(_0(p*1.8,g*1.8)+1)/2),Math.hypot(p,g-12)<18&&r.lerp(l,.35)),v<16&&y>.7&&r.lerp(h,.55*(1-v/16)+.15),S<17&&y>1.4&&r.copy(u).lerp(f,Math.min(1,(y-1.4)/10)),s.push(r.r,r.g,r.b)}t.setAttribute("color",new ht(s,3)),t.computeVertexNormals();let m=new Ft(t,new Qt({vertexColors:!0}));m.receiveShadow=!0,ot.add(m)}var sf=new Ft(new Es(260,64).rotateX(-Math.PI/2),new As({color:"#2b99d9",transparent:!0,opacity:.86,shininess:85,specular:"#d4f1ff"}));sf.position.y=ka;ot.add(sf);var xh=new Ft(new Ts(0,1,96).rotateX(-Math.PI/2),new bt({color:"#ffffff",transparent:!0,opacity:.35}));{let i=[];for(let t=0;t<=96;t++){let n=t/96*Math.PI*2,s=x0(n)+.2;i.push(new ue(Math.cos(n)*s,Math.sin(n)*s))}let e=new Qi(i.map(t=>new ue(t.x*1.03,t.y*1.03)));e.holes.push(new js(i.map(t=>new ue(t.x*.985,t.y*.985)))),xh.geometry=new ra(e,1).rotateX(Math.PI/2),xh.position.y=ka+.05,ot.add(xh)}var IS={},Et=(i,e={})=>IS[i+JSON.stringify(e)]||=new Qt({color:i,...e});function qe(i,e,t,n,s,r=ot,o=!0){let a=new Ft(i,e);return a.position.set(t,n,s),a.castShadow=o,a.receiveShadow=!0,r.add(a),a}var zi=[],y0=[],PS=qe(new Es(3.3,24).rotateX(-Math.PI/2),new bt({color:"#ff5a1f"}),Sn.x,13.2,Sn.y,ot,!1),rf=new Kn("#ff6a2a",28,30);rf.position.set(Sn.x,16,Sn.y);ot.add(rf);var v0=[];for(let i=0;i<7;i++){let e=qe(new Ti(1.4,1),new Qt({color:"#e2e8f0",transparent:!0,opacity:.68}),Sn.x,15,Sn.y,ot,!1);e.userData.t=i/7,v0.push(e)}var ti=(()=>{let i=7;return()=>(i=i*16807%2147483647)/2147483647})(),Rh=[],$a=[],_o=[];for(let i=0;i<70;i++){let e=ti()*Math.PI*2,t=3+ti()*14,n=Da.x+Math.cos(e)*t*1.1,s=Da.y+Math.sin(e)*t;if(Math.abs(s-2)<2.8&&n>Da.x-2||ct(n,s)<.8)continue;let r=.8+ti()*.6;i%3?Rh.push({x:n,z:s,s:r}):$a.push({x:n,z:s,s:r,col:"#4ca64c"})}[[14,28],[20,18],[-30,20],[4,36],[24,-12],[-16,-14],[16,-20]].forEach(([i,e],t)=>{$a.push({x:i,z:e,s:.9+t%3*.2,col:t%2?"#5ab552":"#70bc50"})});var M0=new Tt(.22,.3,1.4,6);M0.translate(0,.7,0);var LS=ro([new Ei(1.6,2.2,7).translate(0,1.9,0),new Ei(1.25,1.9,7).translate(0,3,0),new Ei(.85,1.6,7).translate(0,4,0)]),Ha=new zn(M0,Et("#7a4a26"),Rh.length),Ga=new zn(LS,Et("#2f853b"),Rh.length);Ha.castShadow=Ga.castShadow=!0;Ha.receiveShadow=Ga.receiveShadow=!0;ot.add(Ha,Ga);var S0=new Tt(.2,.3,1.6,6);S0.translate(0,.8,0);var NS=ro([new Ti(1.3,0).translate(0,2.3,0),new Ti(.9,0).translate(.7,2.8,.3)]),Va=new zn(S0,Et("#7a4a26"),$a.length),Ds=new zn(NS,new Qt({color:"#ffffff"}),$a.length);Va.castShadow=Ds.castShadow=!0;Va.receiveShadow=Ds.receiveShadow=!0;ot.add(Va,Ds);var Di=new je,Ua=new B,Oa=new hn,co=new B,Kd=new Bn,b0=new Te;function fr(i){let e=ct(i.x,i.z),t=i.deadT>0?Math.max(.18,1-Math.min(1,25-i.deadT<.3?0:.82)):1,n=i.s,s=i.s,r=i.s,o=0,a=0;if(i.deadT>0){let c=i.deadT<1.2?1-i.deadT/1.2:0,l=c?.2+.8*c:.22;n*=l,s*=c?l:.18,r*=l}else if(i.shakeT>0){let c=Math.sin(i.shakeT*42)*.16;o=c,a=-c*.7}i.occluded&&(n*=.01,s*=.01,r*=.01),Ua.set(i.x,e,i.z),Kd.set(o,i.rotY,a),Oa.setFromEuler(Kd),co.set(n,s,r),Di.compose(Ua,Oa,co),i.kind==="pine"?(Ha.setMatrixAt(i.idx,Di),Ga.setMatrixAt(i.idx,Di),Ha.instanceMatrix.needsUpdate=!0,Ga.instanceMatrix.needsUpdate=!0):(Va.setMatrixAt(i.idx,Di),i.deadT>1.2&&co.set(.001,.001,.001),Di.compose(Ua,Oa,co),Ds.setMatrixAt(i.idx,Di),Va.instanceMatrix.needsUpdate=!0,Ds.instanceMatrix.needsUpdate=!0)}Rh.forEach((i,e)=>{let t={kind:"pine",idx:e,x:i.x,z:i.z,s:i.s,rotY:e*1.1,hp:3,shakeT:0,deadT:0,occluded:!1};_o.push(t),zi.push({x:i.x,z:i.z,r:.38*i.s,treeRef:t}),fr(t)});$a.forEach((i,e)=>{let t={kind:"round",idx:e,x:i.x,z:i.z,s:i.s,rotY:e*.9,hp:3,shakeT:0,deadT:0,occluded:!1};_o.push(t),zi.push({x:i.x,z:i.z,r:.36*i.s,treeRef:t}),Ds.setColorAt(e,b0.set(i.col)),fr(t)});Ds.instanceColor&&(Ds.instanceColor.needsUpdate=!0);function DS(i,e,t=1){let n=new Ze;n.position.set(i,ct(i,e),e),n.scale.setScalar(t),ot.add(n);let s=new Qt({color:"#9c6b38",transparent:!0,opacity:1}),r=new Qt({color:"#855628",transparent:!0,opacity:1}),o=new Qt({color:"#3da84a",transparent:!0,opacity:1}),a=new Qt({color:"#6b3d1a",transparent:!0,opacity:1});for(let l=0;l<6;l++)qe(new Tt(.16,.21,.75,6),l%2?s:r,l*.07,.375+l*.72,0,n);for(let l=0;l<6;l++){let h=qe(new ke(2.5,.08,.65),o,.4,4.4,0,n);h.geometry.translate(1.25,0,0),h.rotation.set(0,l/6*Math.PI*2,-.45)}qe(new Gt(.22,8,6),a,.55,4.2,.2,n);let c={kind:"palm",group:n,x:i,z:e,s:t,hp:3,shakeT:0,deadT:0};_o.push(c),zi.push({x:i,z:e,r:.32*t,treeRef:c}),y0.push({x:i,z:e,r:3.4*t,mats:[s,r,o,a],alpha:1})}[[27,-6],[26,13],[36,16],[37,-8],[22,30],[10,42],[-30,30],[-42,-12],[32,-24]].forEach(([i,e])=>ct(i,e)>0&&DS(i,e,.9+ti()*.3));function US(i,e,t=1){qe(new Ko(.8*t,0),Et("#94a3b8"),i,ct(i,e)+.28*t,e).rotation.set(i,e,0),zi.push({x:i,z:e,r:.62*t})}[[-10,-8],[11,-4],[6,26],[-26,16],[18,34],[-12,40]].forEach(([i,e],t)=>US(i,e,.6+t%3*.3));{let i=[];for(let o=0;o<60;o++){let a=(ti()-.5)*70,c=(ti()-.5)*60+8;ct(a,c)>.8&&Math.hypot(a,c-8)>7&&i.push({x:a,z:c,col:["#f472b6","#facc15","#ffffff","#a78bfa"][o%4]})}let e=new Tt(.03,.04,.26,5);e.translate(0,.13,0);let t=[new Gt(.09,6,5).translate(0,.27,0)];for(let o=0;o<5;o++){let a=o/5*Math.PI*2;t.push(new Gt(.085,6,5).scale(1,.45,1).translate(Math.cos(a)*.13,.26,Math.sin(a)*.13))}let n=ro(t),s=new zn(e,Et("#3da84a"),i.length),r=new zn(n,new Qt({color:"#ffffff"}),i.length);i.forEach((o,a)=>{Di.makeTranslation(o.x,ct(o.x,o.z),o.z),s.setMatrixAt(a,Di),r.setMatrixAt(a,Di),r.setColorAt(a,b0.set(o.col))}),r.instanceColor&&(r.instanceColor.needsUpdate=!0),ot.add(s,r)}for(let i=0;i<Math.PI*2;i+=Math.PI/10)zi.push({x:Sn.x+Math.cos(i)*9.5,z:Sn.y+Math.sin(i)*9.5,r:3.2});{let i=[];for(let[n,s,r,o]of[[0,4,0,-16],[-3,8,-17,2.5],[4,8,At.x0-1,At.z],[-3,12,-15,29]]){let a=Math.ceil(Math.hypot(r-n,o-s)/1.2);for(let c=0;c<=a;c++){let l=c/a,h=n+(r-n)*l,u=s+(o-s)*l;i.push({x:h+Math.sin(c*1.7)*.25,z:u,s:.95+c%2*.16,ry:c})}}let e=new Tt(.56,.62,.12,7),t=new zn(e,Et("#eadbc0"),i.length);t.receiveShadow=!0,i.forEach((n,s)=>{Ua.set(n.x,ct(n.x,n.z)+.04,n.z),Oa.setFromEuler(Kd.set(0,n.ry,0)),co.set(n.s,1,n.s),t.setMatrixAt(s,Di.compose(Ua,Oa,co))}),ot.add(t)}function Ch(i,e,t=512,n=160,s=76){let r=document.createElement("canvas");r.width=t,r.height=n;let o=r.getContext("2d");o.fillStyle=e,o.beginPath(),o.roundRect(6,6,t-12,n-12,32),o.fill(),o.lineWidth=10,o.strokeStyle="#fff",o.stroke(),o.fillStyle="#fff",o.font=`900 ${s}px "PingFang SC","Hiragino Sans GB",sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillText(i,t/2,n/2+3);let a=new fi(r);return a.colorSpace=Nt,a.anisotropy=4,new bt({map:a,transparent:!0})}var E0=[];function of(i,e,t,n,s,r){let o=new Ze;o.position.set(i,ct(i,e),e),o.rotation.y=t,ot.add(o);let a=Et(r.post);[-2.1,2.1].forEach(u=>{qe(new Tt(.32,.4,4.4,8),a,u,2.2,0,o),zi.push({x:i+Math.cos(t)*u,z:e-Math.sin(t)*u,r:.48})}),qe(new ke(5.4,.5,.6),Et(r.beam),0,4.45,0,o);let l=qe(new It(3.8,1.2),Ch(n,s),0,3.55,.33,o,!1).clone();l.rotation.y=Math.PI,l.position.z=-.33,o.add(l);let h=qe(new Es(1.5,32),new bt({color:r.glow,transparent:!0,opacity:.55,side:sn}),0,1.65,0,o,!1);return h.scale.y=1.05,E0.push(h),o}of(0,-17,0,"\u6570\u5B66\u706B\u5C71","#dc4c28",{post:"#5b3a2e",beam:"#3b2a26",glow:"#ff8a3d"});of(-17.5,2.5,Math.PI/2,"\u8BED\u6587\u68EE\u6797","#2b8a3e",{post:"#7a4a26",beam:"#5b3a1e",glow:"#7cf08a"});{let i=new Ze;i.position.set(-2.3,ct(-2.3,6.8),6.8),ot.add(i),qe(new Tt(.13,.16,2.5,8),Et("#7a4a26"),0,1.25,0,i);let e=(t,n,s,r)=>{let o=qe(new It(1.95,.52),Ch(t,n,416,112,52),0,s,.16,i,!1);o.rotation.y=r;let a=qe(new It(1.95,.52),o.material,0,s,-.16,i,!1);a.rotation.y=r+Math.PI};e("\u2191 \u6570\u5B66 \xB7 \u82F1\u8BED \u2192","#1971c2",2.25,.15),e("\u2190 \u8BED\u6587 \xB7 \u83DC\u56ED \u2199","#ea6815",1.68,-.2),zi.push({x:-2.3,z:6.8,r:.35})}for(let i=At.x0;i<At.x1;i+=1.1)qe(new ke(1,.18,At.w),Et((i*10|0)%2?"#b07a45":"#c18a52"),i,At.y-.09,At.z);for(let i=At.x0+2;i<At.x1;i+=4)[-1,1].forEach(e=>qe(new Tt(.15,.15,2.4,6),Et("#7a4a26"),i,At.y-.6,At.z+e*(At.w/2+.05)));var ls=new Ze;ls.position.set(At.x1+2.2,ka+.2,At.z);ot.add(ls);qe(new ke(4.6,.9,2),Et("#d9534f"),0,.3,0,ls),qe(new ke(4.8,.2,2.2),Et("#ffffff"),0,.8,0,ls),qe(new Tt(.1,.1,4,6),Et("#7a4a26"),0,2.6,0,ls),qe(new It(2.2,2.6),new Qt({color:"#fff",side:sn}),.05,2.9,0,ls),qe(new It(3.2,1),Ch("\u82F1\u8BED\u6D77\u5C9B","#1f7fd0"),0,1.5,0,ls,!1).position.set(-.2,1.75,1.15);of(At.x0-.5,At.z,-Math.PI/2,"\u82F1\u8BED\u6D77\u5C9B","#1f7fd0",{post:"#c18a52",beam:"#7a4a26",glow:"#6fd3ff"});var Yt={x:-17,z:22.5},Ya=[{x:-21.5,z:31},{x:-17,z:31.5},{x:-12.5,z:31}],uo=null,Vd=[],yh=new Qt({color:"#fff7ed"});{let i=new Ze;i.position.set(Yt.x,ct(Yt.x,Yt.z),Yt.z),ot.add(i);let e=-24.5,t=-9.5,n=28.5,s=34.5;for(let r=e;r<=t;r+=1.25)[s].forEach(o=>{Math.abs(r- -17)>1.6&&Vd.push(qe(new ke(.18,.9,.18),yh,r,ct(r,o)+.45,o))});for(let r=n;r<=s;r+=1.25)[e,t].forEach(o=>Vd.push(qe(new ke(.18,.9,.18),yh,o,ct(o,r)+.45,r)));[[e,s,t,s],[e,n,e,s],[t,n,t,s]].forEach(([r,o,a,c])=>{let l=Math.hypot(a-r,c-o);Vd.push(qe(new ke(a===r?.1:l,.1,a===r?l:.1),yh,(r+a)/2,ct((r+a)/2,(o+c)/2)+.65,(o+c)/2,ot,!1))}),qe(new ke(.5,.4,.7),Et("#3b82f6"),Yt.x+4.6,ct(Yt.x+4.6,Yt.z+3.2)+1.1,Yt.z+3.2),qe(new Tt(.06,.06,1,6),Et("#7a4a26"),Yt.x+4.6,ct(Yt.x+4.6,Yt.z+3.2)+.5,Yt.z+3.2),qe(new Tt(.35,.28,.5,12),Et("#38bdf8"),-10.6,ct(-10.6,29.4)+.25,29.4)}var Zd=Ya.map(i=>{let e=new Ze;e.position.set(i.x,ct(i.x,i.z),i.z),ot.add(e),qe(new Tt(1.5,1.6,.22,16),Et("#7c4a2a"),0,.08,0,e);for(let n=0;n<6;n++)qe(new ke(2.4,.06,.12),Et("#5c3317"),0,.2,-1+n*.4,e,!1).scale.x=Math.cos(Math.asin(Math.min(1,Math.abs(-1+n*.4)/1.5)));let t=new Ze;return e.add(t),{...i,g:e,tree:t,data:void 0,key:""}}),Wd=Et("#4caf50"),s0=Et("#3f9a43"),r0=Et("#8b5a2b"),OS=Et("#e11d48",{emissive:"#3b0010"});function FS(i,e){let t=e?`${e.stage}-${e.fruit}`:"none";if(i.key===t||(i.key=t,i.tree.clear(),!e))return;let n=i.tree;if(e.stage===0)qe(new Gt(.35,10,6),Et("#6b3d1a"),0,.2,0,n).scale.y=.5,qe(new Gt(.1,8,6),Et("#fbbf24"),0,.38,0,n,!1);else if(e.stage===1)qe(new Tt(.04,.05,.5,6),Wd,0,.45,0,n),[-1,1].forEach(s=>{let r=qe(new Gt(.18,8,6),Wd,s*.17,.7,0,n);r.scale.set(1.3,.35,.8),r.rotation.z=s*.4});else{let s=[0,0,1,1.8,2.4][e.stage],r=[0,0,.55,1,1.4][e.stage];qe(new Tt(.08*e.stage,.12*e.stage,s,7),r0,0,.2+s/2,0,n),qe(new Ti(r,1),Wd,0,.2+s+r*.6,0,n),e.stage>=3&&(qe(new Ti(r*.7,1),s0,r*.6,.2+s+r*.3,.2,n),qe(new Ti(r*.65,1),s0,-r*.55,.2+s+r*.4,-.15,n));for(let o=0;o<e.fruit;o++){let a=o*2.1+.5,c=qe(new Gt(.22,12,8),OS,Math.cos(a)*r*.85,.2+s+r*.25,Math.sin(a)*r*.85+.2,n);qe(new Tt(.02,.02,.15,4),r0,0,.22,0,c,!1)}}}var o0={m1:{name:"\u7194\u5CA9\u5C0F\u706B\u7403",subj:"\u6570\u5B66",color:"#f97316",ear:"#fde047"},m2:{name:"\u91CF\u5C3A\u5C0F\u7CBE\u7075",subj:"\u6570\u5B66",color:"#eab308",ear:"#38bdf8"},m3:{name:"\u70B9\u5B50\u5C0F\u523A\u732C",subj:"\u6570\u5B66",color:"#fb7185",ear:"#fde047"},m4:{name:"\u53E3\u8BC0\u5C0F\u4ED9\u9E64",subj:"\u6570\u5B66",color:"#38bdf8",ear:"#ffffff"},m5:{name:"\u679C\u56ED\u5C0F\u871C\u737E",subj:"\u6570\u5B66",color:"#a855f7",ear:"#fde047"},m6:{name:"\u534E\u5BB9\u5C0F\u673A\u7532",subj:"\u6570\u5B66",color:"#06b6d4",ear:"#f43f5e"},m7:{name:"\u5927\u5723\u5C0F\u91D1\u7334",subj:"\u6570\u5B66",color:"#d97706",ear:"#fef08a"},m8:{name:"\u706B\u5C71\u5C0F\u9F99\u738B",subj:"\u6570\u5B66",color:"#ef4444",ear:"#fbbf24"},c1:{name:"\u8377\u53F6\u5C0F\u9752\u86D9",subj:"\u8BED\u6587",color:"#22c55e",ear:"#bbf7d0"},c2:{name:"\u677E\u679C\u5C0F\u677E\u9F20",subj:"\u8BED\u6587",color:"#b45309",ear:"#fde68a"},e1:{name:"\u6D77\u6D6A\u5C0F\u6D77\u8C5A",subj:"\u82F1\u8BED",color:"#0ea5e9",ear:"#e0f2fe"},c_u1:{name:"\u6D77\u5C9B\u5C0F\u6D77\u661F",subj:"\u82F1\u8BED",color:"#38bdf8",ear:"#fde047"}};function bh(i){return o0[i]?o0[i]:i.startsWith("c")?{name:`\u68EE\u6797\u4F19\u4F34 ${i}`,subj:"\u8BED\u6587",color:"#22c55e",ear:"#fef08a"}:i.startsWith("m")?{name:`\u706B\u5C71\u4F19\u4F34 ${i}`,subj:"\u6570\u5B66",color:"#f97316",ear:"#fde047"}:{name:`\u6D77\u5C9B\u4F19\u4F34 ${i}`,subj:"\u82F1\u8BED",color:"#0ea5e9",ear:"#bae6fd"}}function jd(i){let e=new Ze,t=Et(i.color),n=Et(i.ear),s=Et("#111827"),r=Et("#fda4af");return qe(new Gt(.34,14,10),t,0,.36,0,e),[-.18,.18].forEach(o=>{let a=qe(new Ei(.11,.24,8),n,o,.68,0,e);a.rotation.z=o<0?.25:-.25}),[-.11,.11].forEach(o=>{qe(new Gt(.05,8,6),s,o,.42,.29,e,!1),qe(new Gt(.045,8,6),r,o*1.55,.33,.27,e,!1)}),e}var yn=localStorage.getItem("xr_follow_pet")||"",ni=null,a0="",Eh=new Ze;ot.add(Eh);var c0="";function af(){if(!_e?.pets)return[];let i=[..._e.pets.math||[],..._e.pets.chinese||[],..._e.pets.english||[]];return[...new Set(i)]}function T0(){let i=af();!yn&&i.length&&(yn=i[0],localStorage.setItem("xr_follow_pet",yn)),yn&&!i.includes(yn)&&(yn=i[0]||""),a0!==yn&&(ni&&(ot.remove(ni),ni=null),a0=yn,yn&&(ni=jd(bh(yn)),ni.position.copy(Ee.position).add(new B(-1,0,.9)),(vt?vt.scene():ot).add(ni)));let e=i.join(",")+"|"+yn;c0!==e&&(c0=e,Eh.clear(),i.filter(t=>t!==yn).slice(0,6).forEach((t,n)=>{let s=jd(bh(t)),r=Yt.x-5.2+n%3*1.4,o=Yt.z+2+Math.floor(n/3)*1.4;s.position.set(r,ct(r,o),o),s.userData.baseY=ct(r,o),s.userData.ph=n*1.3,Eh.add(s)}))}var cf=[];for(let i=0;i<6;i++){let e=new Ze,t=["#f472b6","#facc15","#a78bfa","#38bdf8"][i%4];[-1,1].forEach(s=>{let r=qe(new Es(.22,8),new bt({color:t,side:sn}),s*.18,0,0,e,!1);r.rotation.x=-Math.PI/2,r.userData.sn=s});let n=i<3?{x:-17+(i-1)*4,z:33}:{x:(i-4)*9,z:18+i%2*6};e.userData={kind:"fly",cx:n.x,cz:n.z,ph:i*1.7},ot.add(e),cf.push(e)}for(let i=0;i<3;i++){let e=new Ze;[-1,1].forEach(t=>{let n=qe(new ke(1.1,.05,.3),Et("#ffffff"),t*.55,0,0,e,!1);n.userData.sn=t}),qe(new Gt(.18,8,6),Et("#f8fafc"),0,0,0,e,!1).scale.z=2,e.userData={kind:"gull",r:52+i*6,h:9+i*2,sp:.12+i*.03,ph:i*2},ot.add(e),cf.push(e)}var w0=[];for(let i=0;i<8;i++){let e=new Ze;e.position.set((ti()-.5)*160,26+ti()*8,(ti()-.5)*120-20);let t=[];for(let n=0;n<4;n++)t.push(new Gt(2+ti()*1.5,8,6).translate(n*2.2-3,ti(),ti()));qe(ro(t),Et("#ffffff"),0,0,0,e,!1),ot.add(e),w0.push(e)}function Ih(i,e=new Set){let t=new Set([i]);i.traverse(n=>{e.has(n.name)&&t.add(n)}),t.forEach(n=>{n.updateMatrixWorld(!0);let s=new je().copy(n.matrixWorld).invert(),r=[];function o(a){for(let c of[...a.children])t.has(c)||(c.isMesh&&c.geometry&&!c.isSkinnedMesh&&r.push(c),c.children.length&&o(c))}if(o(n),!(r.length<=1))try{let a=[],c=[];for(let h of r){let u=h.geometry.clone();u.index&&(u=u.toNonIndexed());for(let d of Object.keys(u.attributes))d!=="position"&&d!=="normal"&&u.deleteAttribute(d);u.attributes.normal||u.computeVertexNormals();let f=new je().multiplyMatrices(s,h.matrixWorld);u.applyMatrix4(f),a.push(u),c.push(Array.isArray(h.material)?h.material[0]:h.material)}let l=ro(a,!0);if(l){r.forEach(u=>u.parent&&u.parent.remove(u));let h=new Ft(l,c);h.castShadow=!0,h.receiveShadow=!0,n.add(h)}}catch{}})}var A0=new sh,R0=i=>new Promise((e,t)=>A0.load(i,n=>e(n.scene),void 0,t)),[C0,BS,I0,zS,P0,...l0]=await Promise.all([(window.G2&&G2.girl?"hero_girl":"hero"),"monster","chest",(window.G2&&G2.girl?"wand":"sword"),"koi","npc_panda","npc_deer","npc_penguin","npc_bear","npc_robot"].map(i=>R0(`/island/${i}.glb`)));try{Qm(await R0("/island/kaykit.glb"))}catch(i){console.warn("kaykit",i)}var Qd=null;try{Qd=await A0.loadAsync("/island/animals.glb")}catch(i){console.warn("animals",i)}var L0={};["panda","deer","penguin","bear","robot"].forEach((i,e)=>{Ih(l0[e],new Set(["Head","ArmL","ArmR","LegL","LegR"])),L0[i]=l0[e]});var Ja=i=>i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)});Ih(C0,new Set(["LegL","LegR","ArmL","ArmR","HandR","Head"]));Ih(I0,new Set(["Lid"]));Ih(P0,new Set(["Tail"]));var Ee=new Ze;ot.add(Ee);var lf=C0;Ja(lf);Ee.add(lf);var Ka=i=>lf.getObjectByName(i),h0=Ka("LegL"),kS=Ka("LegR"),HS=Ka("ArmL"),vh=Ka("ArmR"),GS=Ka("HandR"),Us=zS;Ja(Us);Us.rotation.x=(window.G2&&G2.girl)?.55:Math.PI/2+.2;Us.rotation.z=(window.G2&&G2.girl)?.6:0;Us.scale.setScalar(.88);(GS||vh).add(Us);var fo=new Ft(new Ts(.75,1.55,18,1,-Math.PI*.45,Math.PI*.9).rotateX(-Math.PI/2),new bt({color:"#fde047",transparent:!0,opacity:0,side:sn}));fo.position.set(0,1,.45);Ee.add(fo);var Wn=P0;Ja(Wn);Wn.scale.setScalar(1.3);ot.add(Wn);var u0=Wn.getObjectByName("Tail"),Ca=new B,Xd=new B,Th=new Kn("#ffd84a",0,3.5);Us.add(Th);Th.position.y=.8;function VS(i){let e=[{blade:(window.G2&&G2.girl?"#ff5fae":"#d9a46c"),emit:"#000000",glow:"#ffd84a",slash:"#fde68a"},{blade:"#cbd5e1",emit:"#1e293b",glow:"#93c5fd",slash:"#bae6fd"},{blade:"#fbbf24",emit:"#78350f",glow:"#fde047",slash:"#fde047"},{blade:"#38bdf8",emit:"#0369a1",glow:"#38bdf8",slash:"#7dd3fc"},{blade:"#e879f9",emit:"#701a75",glow:"#f0abfc",slash:"#f5d0fe"}],t=e[Math.min(e.length-1,Math.max(0,(i||1)-1))];Us.traverse(n=>{n.isMesh&&n.material&&(n.material.name==="Blade"||n.material.name==="BladeEdge"||n.name==="BladeMesh"||n.name==="Tip")&&(n.material=n.material.clone(),n.material.color.set(t.blade),n.material.emissive&&n.material.emissive.set(t.emit))}),Th.color.set(t.glow),Th.intensity=Math.min(5.5,Math.max(0,(i||1)-1)*1.3),fo.material.color.set(t.slash),Us.scale.setScalar(.84+Math.min(i||1,8)*.035)}var ii={x:999,z:999},pr=I0;Ja(pr);pr.position.set(ii.x,ct(ii.x,ii.z),ii.z);pr.scale.setScalar(1.3);ot.add(pr);var d0=pr.getObjectByName("Lid");zi.push({x:ii.x,z:ii.z,r:1.25});var hf=new Kn("#ffd84a",0,8);hf.position.set(ii.x,2,ii.z);ot.add(hf);var Pa={x:0,z:11,r:Math.PI},lo=null;try{lo=JSON.parse(localStorage.getItem("xr_island_pos")||"null")}catch{}Ee.position.set(lo?.x??Pa.x,ct(lo?.x??Pa.x,lo?.z??Pa.z),lo?.z??Pa.z);Ee.rotation.y=lo?.r??Pa.r;localStorage.removeItem("xr_island_pos");var _e=null,dt=null,ef=!0,Oi="idle",f0=new Set;async function In(i,e){return CS?fb(i,e):(await fetch(i,e?{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}:{})).json()}async function Za(){if(!(document.hidden&&!ef)){try{_e=await In("/api/state")}catch{}try{dt=await In("/api/garden")}catch{}try{vt?.setData(await In("/api/life"))}catch{}ki()}}setInterval(Za,4e3);document.addEventListener("visibilitychange",()=>{document.hidden||Za()});var mo={\u6570\u5B66:{cap:"#dc2626",face:"\u{1F30B}",home:new ue(0,-13),url:"/math/"},\u8BED\u6587:{cap:"#9333ea",face:"\u{1F333}",home:new ue(-14,2),url:"/chinese/"},\u82F1\u8BED:{cap:"#0ea5e9",face:"\u{1F3DD}\uFE0F",home:new ue(32,9),url:"/english/"}},Rn=new Map;function WS(i,e){let t=(mo[i]||mo.\u6570\u5B66).home,n=e*2.4+.6,s=3.2+e%3*1.6;return[t.x+Math.cos(n)*s,t.y+Math.sin(n)*s*.8]}function XS(i,e){let t=BS.clone(!0);Ja(t);let n=new Te((mo[i.subject]||mo.\u6570\u5B66).cap);t.traverse(o=>{o.isMesh&&o.material?.name==="Cap"&&(o.material=o.material.clone(),o.material.color.copy(n))});let[s,r]=WS(i.subject,e);return t.position.set(s,ct(s,r),r),t.scale.setScalar(1.25),t.userData.phase=Math.random()*6,ot.add(t),t}function qS(){let i=new Set((_e.monsters||[]).map(t=>t.id));for(let[t,n]of Rn)!i.has(t)&&!n.dying&&(ot.remove(n.obj),Rn.delete(t));let e={};(_e.monsters||[]).forEach(t=>{let n=mo[t.subject]?t.subject:"\u6570\u5B66",s=e[n]=(e[n]??-1)+1;Rn.has(t.id)?Rn.get(t.id).data=t:Rn.set(t.id,{obj:XS(t,s),data:t})})}function ki(){if(!_e)return;let i=dt?.apples??0,e=dt?.dew??_e.dew??0,t=dt?.wood??_e.wood??0;Z("hud").innerHTML=`
    <div class="av">${Ls.hero}</div>
    <div class="chip">{名} \xB7 Lv ${_e.total+1}</div>
    <div class="chip g">${Ls.coin} ${_e.coins.toLocaleString()}</div>
    <div class="chip sword-c">${Ls.sword} \u5B9D\u5251 +${_e.sword}</div>
    <div class="chip apple">${Ls.apple} ${i}</div>
    ${e>0?`<div class="chip dew">${Ls.dew} ${e}</div>`:""}
    ${t>0?`<div class="chip wood">${Ls.wood} ${t}</div>`:""}
    <div class="chip era">${Dn(_e.era)} <span class="bar"><i style="width:${_e.era_progress/_e.per_era*100}%"></i></span></div>`,qS(),VS(_e.sword),T0(),uo&&(uo.visible=(_e.total||0)>=20);let n=dt?.fence_lv||0;yh.color.set(["#fff7ed","#fef08a","#bae6fd","#fbcfe8"][Math.min(3,n)]);let s=(_e.orders||[]).some(c=>["queued","looking","building","checking"].includes(c.stage));Z("jarvisbtn").classList.toggle("alert",s);let r=(_e.subs||[]).filter(c=>c.status==="done"&&!c.claimed),o=(_e.subs||[]).filter(c=>c.status==="checking");r.forEach(c=>{f0.has(c.id)||(f0.add(c.id),ef||(ds(),Mn("\u{1F381} \u53EE\uFF01小助手\u9274\u5B9A\u597D\u4F5C\u4E1A\u5566\uFF01<br>\u70B9\u5B9D\u7BB1\u5C31\u80FD\u542C\u8BED\u97F3\u9886\u91D1\u5E01")))}),Oi=r.length?"ready":o.length?"checking":"idle",Cn.chest.html=Oi==="ready"?"\u{1F381} \u9274\u5B9A\u597D\u5566\uFF01\u9886\u91D1\u5E01":Oi==="checking"?"\u{1F381} 小助手\u9274\u5B9A\u4E2D\u2026":"\u{1F381} \u4E0A\u4EA4\u6218\u5229\u54C1",Cn.math.html=`\u{1F30B} \u6570\u5B66\u706B\u5C71<small>\u7B2C ${_e.levels.\u6570\u5B66+1} \u5173</small>`,Cn.chinese.html=`\u{1F333} \u8BED\u6587\u68EE\u6797<small>\u7B2C ${_e.levels.\u8BED\u6587+1} \u5173</small>`,Cn.english.html=`\u{1F3DD}\uFE0F \u82F1\u8BED\u6D77\u5C9B<small>\u7B2C ${_e.levels.\u82F1\u8BED+1} \u5173</small>`;let a=(_e.monsters||[]).length;Z("moncount").style.display=a?"":"none",Z("moncount").textContent=`\u{1F47E} \u5C9B\u4E0A\u8FD8\u6709 ${a} \u53EA\u9519\u9898\u5C0F\u602A`,YS(),Z("shop-modal").classList.contains("on")&&pf(),Z("jarvis-modal").classList.contains("on")&&Xa(),ef=!1}function $S(i){return i?i.fruit?`${i.name}<small>\u{1F34E}\xD7${i.fruit} \u53EF\u4EE5\u6458\u5566</small>`:i.watered?i.fed?(dt?.dew||0)>0&&!i.dewed?`${i.name}<small>\u{1F4A7} \u6D47\u9633\u5149\u9732\u6C34</small>`:`${i.name}<small>\u{1F33F} \u660E\u5929\u518D\u957F\u9AD8</small>`:`${i.name}<small>\u{1F9EA} \u53EF\u65BD\u80A5\u957F\u9AD8</small>`:`${i.name}<small>\u{1F4A7} \u70B9\u6211\u6D47\u6C34</small>`:"\u{1F331} \u7A7A\u5730\u53EF\u79CD\u6811"}function YS(){dt&&Zd.forEach((i,e)=>{i.data=dt.plots[e],FS(i,i.data),Cn["plot"+e]&&(Cn["plot"+e].html=$S(i.data))})}var Cn={};function us(i,e,t){let n=document.createElement("div");return n.className="lbl "+e,Z("labels").appendChild(n),Cn[i]={el:n,getPos:t,set html(s){n._h!==s&&(n._h=s,n.innerHTML=s)}}}us("math","fire",()=>new B(0,ct(0,-17)+5.5,-17));us("chinese","forest",()=>new B(-17.5,ct(-17.5,2.5)+5.5,2.5));us("english","sea",()=>new B(At.x0-.5,At.y+5.1,At.z));us("chest","gold",()=>new B(5,-999,5));us("shop","blue",()=>new B(-10,ct(-10,15)+5.6,15)).html="\u{1F43B} \u718A\u8001\u677F\u6742\u8D27\u94FA";us("jarvis","pink",()=>new B(10,-999,15)).html="\u{1F916} JARVIS \u7814\u53D1\u5BA4";us("home","orange",()=>new B(Yt.x,ct(Yt.x,Yt.z)+7.9,Yt.z)).html="\u{1F3E0} {名}\u7684\u5BB6<small>\u8D70\u8FDB\u95E8\u5C31\u80FD\u8FDB\u5C4B</small>";Ya.forEach((i,e)=>us("plot"+e,"green",()=>new B(i.x,ct(i.x,i.z)+(Zd[e].data?[1.1,1.3,2.2,3.6,4.6][Zd[e].data.stage]:.9),i.z)));var qd=null;vt=e0({scene:ot,hero:Ee,M:Et,mesh:qe,groundH:ct,obstacles:zi,label:us,labels:Cn,api:In,toast:Mn,ding:ds,speak:ja,coinFly:xo,$:Z,esc:Dn,sign:Ch,HOME:Yt,get music(){return Xn},get swordModel(){return Us},getS:()=>_e,getAC:()=>(oi(),vn),refresh:()=>Za(),overlayOpen:()=>si(),closeAllModals:()=>Os(),syncModalBodyClass:()=>ri(),openHome:()=>wh(),openJarvisModal:()=>Ph(),buyPlay:()=>Z("sh-card-play").onclick(),buySword:()=>Z("sh-card-sword").onclick(),unlockedPetList:()=>af(),activePetId:()=>yn,makeCutePet3D:jd,metaForPet:bh,fade(i){Z("fade").classList.add("on"),setTimeout(()=>{i(),setTimeout(()=>Z("fade").classList.remove("on"),80)},280)},fadeBlink(){Z("fade").classList.add("on"),setTimeout(()=>Z("fade").classList.remove("on"),1100)},moveActorsTo(i){i.add(Ee),i.add(Wn),ni&&(i.add(ni),ni.position.copy(Ee.position))},enterCam(){qd={...wt},Object.assign(wt,{yaw:0,tilt:.98,zoom:1}),go(),dr.set(0,0,.5).add(qa),Ah.set(0,1.2,.5),Wn.position.copy(Ee.position)},exitCam(){qd&&Object.assign(wt,qd),go(),dr.copy(Ee.position).add(qa),Ah.copy(Ee.position),Wn.position.copy(Ee.position)}});/[?&]dbg=1/.test(location.search)&&(window.__lifeDbg=vt);vt.loadNpcs(L0);uo=vt.roofStar;for(let i in Cn)Cn[i].where||="out";var dh=new Map,vi=new B;function JS(){let i=innerWidth,e=innerHeight,t=112,n=(r,o,a=58)=>{let c=Vn.position.distanceTo(o);if(vi.copy(o).project(Vn),!(vi.z<1&&c<a&&Math.abs(vi.x)<1.05&&Math.abs(vi.y)<1.05)||si()){r.style.display="none";return}let h=(vi.x+1)/2*i,u=(1-vi.y)/2*e;h=Math.max(76,Math.min(i-76,h));let f=c>a-10?(a-c)/10:1;u<126&&(f*=Math.max(0,(u-106)/20)),r.style.display=f>.15?"":"none",r.style.opacity=f.toFixed(2),r.style.transform=`translate(-50%,-100%) translate(${h.toFixed(1)}px,${u.toFixed(1)}px)`},s=vt?.inside?.id||"out";for(let r in Cn){if((Cn[r].where||"out")!==s){Cn[r].el.style.display="none";continue}n(Cn[r].el,Cn[r].getPos(),r.startsWith("plot")?32:62)}for(let[r,o]of Rn){let a=dh.get(r);if(a||(a=document.createElement("div"),a.className="lbl mon",a.textContent=o.data.topic||"\u5C0F\u602A",Z("labels").appendChild(a),dh.set(r,a)),s!=="out"){a.style.display="none";continue}n(a,vi.copy(o.obj.position).add(new B(0,2.15,0)),48)}for(let[r,o]of dh)Rn.has(r)||(o.remove(),dh.delete(r))}var Fa=null,KS=[{id:"eh-chest",getShow:()=>Oi==="ready",pos:new B(ii.x,2,ii.z),txt:"\u{1F381} \u9274\u5B9A\u597D\u5566",cls:"gold"},{id:"eh-apple",getShow:()=>dt?.plots?.some(i=>i&&i.fruit>0),pos:new B(Yt.x,2,31),txt:"\u{1F34E} \u82F9\u679C\u719F\u5566",cls:"gold"},{id:"eh-home",getShow:()=>!dt?.plots?.some(i=>i&&i.fruit>0),pos:new B(Yt.x,2,Yt.z),txt:"\u{1F3E0} \u5BB6\u4E0E\u83DC\u56ED",cls:""}],$d=new Map;function ZS(){if(si()||vt?.inside){Z("edge-hints").innerHTML="",$d.clear();return}let i=innerWidth,e=innerHeight;for(let t of KS){let n=$d.get(t.id);if(!t.getShow()){n&&(n.style.display="none");continue}if(vi.copy(t.pos).project(Vn),vi.z<1&&Math.abs(vi.x)<.88&&Math.abs(vi.y)<.85){n&&(n.style.display="none");continue}n||(n=document.createElement("button"),n.type="button",n.className="ehint "+t.cls,n.onclick=()=>{oi(),Fa=Math.atan2(Ee.position.x-t.pos.x,Ee.position.z-t.pos.z)},Z("edge-hints").appendChild(n),$d.set(t.id,n));let r=t.pos.x-Ee.position.x,o=t.pos.z-Ee.position.z,c=Math.atan2(r,o)-(wt.yaw+Math.PI);c=Math.atan2(Math.sin(c),Math.cos(c));let l=c>0;n.style.display="inline-flex",n.textContent=l?`\u25C0 ${t.txt}`:`${t.txt} \u25B6`,n.style.left=l?"18px":"",n.style.right=l?"":"18px";let h=t.id==="eh-chest"?0:1;n.style.top=250+h*50+"px"}}var ur={x:0,y:0},Gn=new Set,La=0,fh=0,Ns=!0;function uf(){if(!si()&&(oi(),Ns)){La=9.2,Ns=!1,Xn.sfx.jump();for(let i=0;i<6;i++){let e=qe(new Gt(.1,6,4),new bt({color:"#ffffff"}),Ee.position.x+(Math.random()-.5)*.6,Ee.position.y+.1,Ee.position.z+(Math.random()-.5)*.6,vt.scene(),!1);e.userData.v=new B((Math.random()-.5)*2.5,1.5+Math.random()*1.5,(Math.random()-.5)*2.5),e.userData.life=.45,Ui.push(e)}}}function N0(){if(vt?.inside)return null;let i=Ee.position.x,e=Ee.position.z,t=null,n=2.85;for(let s of _o){if(s.deadT>0)continue;let r=Math.hypot(s.x-i,s.z-e);r<n&&(n=r,t=s)}return t}function df(){if(si()||za>.15)return;oi(),G0(),Xn.sfx.swing(_e?.sword||1);let i=N0();if(!i)return;Ee.rotation.y=Math.atan2(i.x-Ee.position.x,i.z-Ee.position.z),i.hp--,i.shakeT=.36,Xn.sfx.chop();let e=ct(i.x,i.z);for(let t=0;t<8;t++){let n=qe(new ke(.14,.05,.14),new bt({color:t%2?"#4ade80":"#a16207"}),i.x+(Math.random()-.5)*1.1,e+1.8,i.z+(Math.random()-.5)*1.1,ot,!1);n.userData.v=new B((Math.random()-.5)*4,2+Math.random()*3,(Math.random()-.5)*4),n.userData.life=.7,Ui.push(n)}if(i.hp<=0){i.deadT=25,i.hp=3,i.kind==="palm"?i.group.scale.set(i.s*.25,i.s*.16,i.s*.25):fr(i),Xn.sfx.drop();for(let t=0;t<10;t++){let n=qe(new Tt(.1,.1,.36,6),new bt({color:t<4?"#b45309":"#fde047"}),i.x,e+.9,i.z,ot,!1);n.userData.v=new B((Math.random()-.5)*5,4+Math.random()*3.5,(Math.random()-.5)*5),n.userData.life=.95,Ui.push(n)}xo("+2 \u{1FAB5}"),In("/api/garden",{act:"chop",n:2}).then(t=>{t?.garden&&(dt=t.garden,_e&&(_e.wood=dt.wood),ki())}).catch(()=>{})}else i.kind!=="palm"&&fr(i)}Z("btn-jump").addEventListener("click",uf);Z("btn-swing").addEventListener("click",df);addEventListener("keydown",i=>{if(i.target.tagName==="INPUT")return;let e=i.key.toLowerCase();Gn.add(e),e===" "&&!si()?(i.preventDefault(),uf()):e==="j"&&!si()?(i.preventDefault(),df()):e==="enter"&&ei&&!si()&&(i.preventDefault(),ei.act())});addEventListener("keyup",i=>Gn.delete(i.key.toLowerCase()));addEventListener("blur",()=>Gn.clear());var Na=null;{let i=Z("stick"),e=Z("knob"),t=0,n=0,s=58,r=(a,c)=>{let l=a-t,h=c-n,u=Math.hypot(l,h);u>s&&(l*=s/u,h*=s/u),e.style.transform=`translate(${l}px,${h}px)`,ur.x=l/s,ur.y=h/s};window.__startDynamicStick=(a,c)=>{if(Na=a.pointerId,c)i.style.left=a.clientX-81+"px",i.style.bottom=innerHeight-a.clientY-81+"px",t=a.clientX,n=a.clientY;else{let l=i.getBoundingClientRect();t=l.left+l.width/2,n=l.top+l.height/2}r(a.clientX,a.clientY),i.classList.add("on"),gf(),oi()},i.addEventListener("pointerdown",a=>{a.stopPropagation(),i.setPointerCapture(a.pointerId),window.__startDynamicStick(a,!1)}),addEventListener("pointermove",a=>{a.pointerId===Na&&r(a.clientX,a.clientY)});let o=a=>{a.pointerId===Na&&(Na=null,ur.x=ur.y=0,e.style.transform="",i.classList.remove("on"),i.style.left="",i.style.bottom="")};addEventListener("pointerup",o),addEventListener("pointercancel",o)}document.addEventListener("gesturestart",i=>i.preventDefault());function ho(i,e,t){vt?.inside&&(e=vt.outPos.x,t=vt.outPos.z),localStorage.setItem("xr_island_pos",JSON.stringify({x:e,z:t,r:Math.atan2(0-e,8-t),t:Date.now()})),Z("fade").classList.add("on"),setTimeout(()=>location.href=i,300)}var ff=["home","shop-modal","chest-modal","jarvis-modal","eye-modal","quest-modal","furn-modal","deco-modal","quiz"];function ri(){let i=!!Mt||ff.some(e=>Z(e).classList.contains("on"));document.body.classList.toggle("modal-open",i)}var si=()=>!!Mt||ff.some(i=>Z(i).classList.contains("on"));function Os(){ff.forEach(i=>Z(i).classList.remove("on")),ri()}document.querySelectorAll("[data-close]").forEach(i=>i.addEventListener("click",()=>{Z(i.dataset.close).classList.remove("on"),ri()}));var D0=[{id:"math",x:0,z:-15.5,r:3.3,btn:"\u{1F30B} \u8FDB\u6570\u5B66\u706B\u5C71",act:()=>ho("/math/",0,-12.5)},{id:"chinese",x:-16,z:2.5,r:3.3,btn:"\u{1F333} \u8FDB\u8BED\u6587\u68EE\u6797",act:()=>ho("/chinese/",-13,2.5)},{id:"english",x:At.x1-2,z:At.z,r:3.5,btn:"\u26F5 \u5750\u8239\u53BB\u82F1\u8BED\u6D77\u5C9B",act:()=>ho("/english/",At.x1-5,At.z)},{id:"english2",x:At.x0+.5,z:At.z,r:2.8,btn:"\u{1F3DD}\uFE0F \u8FDB\u82F1\u8BED\u6D77\u5C9B",act:()=>ho("/english/",At.x0-3,At.z)},{id:"chest",x:999,z:999,r:3.3,get btn(){return Oi==="ready"?"\u{1F381} \u9886\u9274\u5B9A\u91D1\u5E01\uFF01":Oi==="checking"?"\u{1F381} \u770B\u9274\u5B9A\u8FDB\u5EA6":"\u{1F4F8} \u4E0A\u4EA4\u6218\u5229\u54C1"},act:()=>z0()},...Ya.map((i,e)=>({id:"plot"+e,x:i.x,z:i.z,r:2.15,get btn(){return jS(e)},act:()=>O0(e)}))];if(Qd)try{Ia=i0({scene:ot,gltf:Qd,groundH:ct,blocked:Sh,hero:Ee}),D0.push(...Ia.spots(i=>{ds(),xo(`${i.cfg.icon} \u2764\uFE0F`),Mn(`${i.cfg.icon} ${i.cfg.name}\u597D\u5F00\u5FC3\uFF0C\u8E6D\u4E86\u8E6D\u4F60\uFF01`,1800)})),/[?&]dbg=1/.test(location.search)&&(window.__animals=Ia,window.__hero=Ee)}catch(i){console.warn("animals",i),Ia=null}function U0(i){let e=dt?.plots[i];return dt?e?e.fruit?"pick":e.watered?e.fed?(dt.dew||0)>0&&!e.dewed?"dew":"rest":"fert":"water":"plant":null}function jS(i){let e=dt?.plots[i],t=U0(i);return t==="plant"?`\u{1F331} \u79CD\u82F9\u679C\u6811\uFF08${dt?.price.seed} \u91D1\u5E01\uFF09`:t==="pick"?`\u{1F34E} \u6458 ${e?.fruit} \u4E2A\u82F9\u679C`:t==="water"?"\u{1F4A7} \u7ED9\u5C0F\u6811\u6D47\u6C34":t==="fert"?(dt?.wood||0)>=10?"\u{1FAB5} \u7528 10 \u6728\u5934\u514D\u8D39\u65BD\u80A5":`\u{1F9EA} \u65BD\u80A5\uFF08${dt?.price.fert} \u91D1\u5E01\uFF09`:t==="dew"?"\u{1F4A7} \u6D47\u9633\u5149\u9732\u6C34\uFF08\u957F\u9AD8\u4E00\u7EA7\uFF09":t==="rest"?"\u{1F33F} \u4ECA\u5929\u7167\u987E\u597D\u5566":"\u2026"}var Yd=!1;async function O0(i){let e=U0(i);if(!e||Yd)return;if(e==="rest"){Mn("\u4ECA\u5929\u6D47\u8FC7\u6C34\u4E5F\u65BD\u8FC7\u80A5\u5566\uFF01<br><small>\u53BB\u8BED\u6570\u82F1\u62FF\u4E09\u661F\u6216\u6253\u5012\u9519\u9898\u602A\uFF0C\u6389\u9633\u5149\u9732\u6C34\u{1F4A7}\u80FD\u518D\u957F\u4E00\u7EA7\u54E6</small>",3400);return}let t=e==="fert"&&(dt?.wood||0)>=10;if(!(e==="plant"&&!confirm(`\u7528 ${dt.price.seed} \u91D1\u5E01\u4E70\u4E00\u9897\u82F9\u679C\u6811\u79CD\u5B50\uFF0C\u79CD\u5728\u8FD9\u91CC\uFF1F`))&&!(e==="fert"&&!t&&!confirm(`\u7528 ${dt.price.fert} \u91D1\u5E01\u4E70\u4E00\u888B\u80A5\u6599\uFF08\u6216\u53BB\u780D\u6811\u6512\u6EE1 10 \u5757\u6728\u5934\u514D\u8D39\u65BD\uFF09\uFF0C\u73B0\u5728\u4E70\u5417\uFF1F`))){Yd=!0;try{let n=await In("/api/garden",{act:e,plot:i,use_wood:t});if(!n.ok){Mn(n.msg||"\u6CA1\u6210\u529F\uFF0C\u518D\u8BD5\u4E00\u6B21");return}dt=n.garden,_e&&(_e.coins=dt.coins,_e.wood=dt.wood,_e.dew=dt.dew),QS(e,Ya[i],n.res),ki()}catch{Mn("\u6CA1\u8FDE\u4E0A\uFF0C\u770B\u770B\u662F\u4E0D\u662F\u5728\u5BB6\u91CC\u7684 WiFi")}finally{Yd=!1}}}function QS(i,e,t){let n=ct(e.x,e.z),s={water:"#38bdf8",dew:"#22d3ee",fert:"#fde047",plant:"#a16207",pick:"#f43f5e"}[i]||"#fde047";for(let o=0;o<14;o++){let a=qe(new Gt(i==="water"||i==="dew"?.09:.12,6,4),new bt({color:s}),e.x+(Math.random()-.5)*1.4,n+(i==="water"||i==="dew"?3:.6),e.z+(Math.random()-.5)*1.4,ot,!1);a.userData.v=new B((Math.random()-.5)*2,i==="water"||i==="dew"?-2.2:3+Math.random()*3,(Math.random()-.5)*2),a.userData.life=.9,Ui.push(a)}ds();let r=i==="plant"?"\u{1F331} \u79CD\u4E0B\u5566\uFF01\u6BCF\u5929\u6765\u6D47\u6C34\u5B83\u5C31\u957F\u9AD8\u4E00\u7EA7":i==="pick"?`\u{1F34E} \u6458\u5230\u82F9\u679C\u5566\uFF01\u7BEE\u91CC\u6709 ${dt.apples} \u4E2A<br><small>\u95EF\u5173\u6309\u9519\u65F6\u81EA\u52A8\u62A4\u76FE 1 \u6B21\uFF0C\u661F\u661F\u4E0D\u4F1A\u5C11</small>`:t==="grow"?`${i==="dew"?"\u{1F4A7} \u559D\u4E86\u9633\u5149\u9732\u6C34\uFF01":"\u{1F33F}"} \u957F\u6210\u300C${dt.plots[Ya.indexOf(e)].name}\u300D\u5566\uFF01`:t==="fruit"?"\u{1F34E} \u7ED3\u51FA\u4E00\u9897\u7EA2\u82F9\u679C\uFF01\u5FEB\u6458\u4E0B\u6765\u5427":"\u6811\u4E0A\u7684\u82F9\u679C\u6302\u6EE1\u5566\uFF0C\u5148\u6458\u4E0B\u6765\u5427";Mn(r,3e3)}function wh(){Os(),Z("home-apples").textContent=dt?.apples??0,Z("home-dew").textContent=dt?.dew??_e?.dew??0;let i=dt?.wood??_e?.wood??0;Z("home-wood").textContent=i;let e=Z("home-fence-btn");e.style.display=i>=10&&(dt?.fence_lv||0)<3?"":"none",e.onclick=async()=>{let n=await In("/api/garden",{act:"fence"});n?.ok?(dt=n.garden,_e&&(_e.wood=dt.wood),ds(),Mn("\u2728 \u83DC\u56ED\u6362\u4E0A\u6F02\u4EAE\u7684\u65B0\u5F69\u6F06\u7BF1\u7B06\u5566\uFF01"),ki(),wh()):Mn(n?.msg||"\u6728\u5934\u8FD8\u4E0D\u591F\u54E6")};let t=af();Z("home-pets").innerHTML=t.length?t.map(n=>{let s=bh(n),r=n===yn;return`<button type="button" class="pet-pill ${r?"active":""}" data-pid="${Dn(n)}">${r?"\u2705 \u8DDF\u8DD1\u4E2D\uFF1A":"\u{1F43E} \u70B9\u6211\u966A\u8DD1\uFF1A"}${Dn(s.name)}\uFF08${s.subj}\uFF09</button>`}).join(""):'<span style="color:var(--muted);font-size:15px">\u53BB\u6570\u5B66\u706B\u5C71\u3001\u8BED\u6587\u68EE\u6797\u3001\u82F1\u8BED\u6D77\u5C9B\u6253\u8D62\u6BCF\u7AE0\u5B88\u5173\u602A\uFF0C\u5C31\u80FD\u6536\u670D\u5C0F\u4F19\u4F34\u56DE\u5BB6\uFF01</span>',Z("home-pets").querySelectorAll(".pet-pill").forEach(n=>n.onclick=()=>{yn=n.dataset.pid,localStorage.setItem("xr_follow_pet",yn),T0(),wh(),Xn.sfx.drop()}),Z("home").classList.add("on"),ri()}Z("home-close").onclick=Z("home-ok").onclick=()=>{Z("home").classList.remove("on"),ri()};function pf(){if(!_e)return;let i=_e.price;Z("shop-coins").textContent=`\uFF08\u73B0\u6709 ${_e.coins.toLocaleString()} \u91D1\u5E01\uFF09`,Z("sh-play-n").textContent=_e.play.left>0?`\u25B6 \u63A5\u7740\u73A9\uFF08\u5269 ${Math.ceil(_e.play.left/60)} \u5206\uFF09`:`\u73A9 ${i.play_minutes} \u5206\u949F\u5927\u5192\u9669`,Z("sh-play-d").innerHTML=`\u4ECA\u5929\u8FD8\u80FD\u6362 <b>${Math.max(0,_e.play.max-_e.play.today)}</b> \u6B21<br>\uFF08\u65F6\u95F4\u5230\u4F1A\u81EA\u52A8\u63D0\u9192\u62A4\u773C\u4F11\u606F\uFF09`,Z("sh-play-p").textContent=_e.play.left>0?"\u5DF2\u6362\u597D\uFF0C\u70B9\u6211\u8FDB":`${i.play_cost} \u91D1\u5E01`,Z("sh-sword-n").textContent=`\u5B9D\u5251\u5347\u5230 +${_e.sword+1}`,Z("sh-sword-p").textContent=`${i.sword_cost} \u91D1\u5E01`,Z("sh-j-p").textContent=`${i.jarvis_cost} \u91D1\u5E01 / \u5355`}function F0(){Os(),pf(),Z("shop-modal").classList.add("on"),ri()}Z("shopbtn").onclick=()=>{oi(),F0()};Z("sh-card-play").onclick=async()=>{if(!_e)return;if(_e.play.left>0){ho("/game/",Ee.position.x,Ee.position.z);return}if(!confirm(`\u7528 ${_e.price.play_cost} \u91D1\u5E01\u6362 ${_e.price.play_minutes} \u5206\u949F\u300A\u5947\u5E7B\u5927\u5192\u9669\u300B\u6E38\u620F\uFF1F`))return;let i=await In("/api/buy",{item:"play"});if(!i.ok)return Mn(i.msg||"\u6CA1\u6362\u6210");ho("/game/",Ee.position.x,Ee.position.z)};Z("sh-card-sword").onclick=async()=>{if(!_e||!confirm(`\u7528 ${_e.price.sword_cost} \u91D1\u5E01\u628A\u5B9D\u5251\u5347\u5230 +${_e.sword+1}\uFF1F`))return;let i=await In("/api/buy",{item:"sword"});if(!i.ok)return Mn(i.msg||"\u6CA1\u6362\u6210");_e=i.state,ds(),ki(),pf(),Mn(`\u2694\uFE0F \u5B9D\u5251\u5347\u5230 +${_e.sword} \u5566\uFF01\u5FEB\u6325\u4E00\u5251\u770B\u770B\u65B0\u5251\u5149\uFF01`)};Z("sh-card-jarvis").onclick=()=>Ph();var Fi=[],B0=null;function eb(i){return new Promise(e=>{let t=URL.createObjectURL(i),n=new Image;n.onload=()=>{let s=Math.min(1,1600/Math.max(n.width,n.height)),r=document.createElement("canvas");r.width=n.width*s,r.height=n.height*s,r.getContext("2d").drawImage(n,0,0,r.width,r.height),URL.revokeObjectURL(t),e(r.toDataURL("image/jpeg",.85))},n.src=t})}function mf(){Z("ch-cam").innerHTML=Fi.length?Fi.map(i=>`<img src="${i}">`).join(""):"\u{1F4F7}",Z("ch-send").disabled=!Fi.length,Z("ch-more").textContent=Fi.length?"\u{1F4F7} \u518D\u62CD\u4E00\u9875":"\u{1F4F7} \u62CD\u4E00\u9875\u7167\u7247"}Z("ch-cam").onclick=Z("ch-more").onclick=()=>{Fi.length<8&&Z("ch-file").click()};Z("ch-file").addEventListener("change",async i=>{for(let e of i.target.files)Fi.push(await eb(e));i.target.value="",mf()});Z("ch-send").onclick=async()=>{if(Fi.length){Z("ch-send").disabled=!0,Z("ch-send").textContent="\u23F3 \u6B63\u5728\u4E0A\u4EA4\u2026";try{let i=await In("/api/submit",{pages:Fi});i.ok?(B0=i.id,Fi=[],Wa("checking"),Za()):Mn(i.msg||"\u6CA1\u4EA4\u4E0A\uFF0C\u518D\u8BD5\u4E00\u6B21")}catch{Mn("\u6CA1\u4EA4\u4E0A\uFF0C\u770B\u770B\u662F\u4E0D\u662F\u8FDE\u7740\u5BB6\u91CC WiFi")}Z("ch-send").textContent="\u{1F381} \u4EA4\u7ED9小助手\u9274\u5B9A"}};function Wa(i){Z("ch-upload-view").style.display=i==="upload"?"":"none",Z("ch-checking-view").style.display=i==="checking"?"":"none",Z("ch-result-view").style.display=i==="result"?"":"none"}function tb(i){B0=i.id,Wa("result"),Z("ch-title").textContent="\u{1F381} \u9274\u5B9A\u7ED3\u679C \xB7 "+(i.title||"");let e=s=>{Z("ch-r-img").src=i.pages?.[s]?`/sub/${i.id}/${i.pages[s]}`:"",[...Z("ch-r-pg").children].forEach((r,o)=>r.classList.toggle("on",o===s))};Z("ch-r-pg").innerHTML=i.pages?.length>1?i.pages.map((s,r)=>`<button type="button">\u7B2C${r+1}\u9875</button>`).join(""):"",[...Z("ch-r-pg").children].forEach((s,r)=>s.onclick=()=>e(r)),i.pages?.length&&e(0),Z("ch-r-marks").innerHTML=(i.items||[]).length?i.items.map(s=>`${Dn(s.text)} <b style="color:${s.unclear?"#64748b":s.ok?"#16a34a":"#dc2626"}">${s.unclear?"\uFF1F":s.ok?"\u2713":"\u2717"}</b>`).join("<br>"):"\uFF08\u6A21\u62DF\u6F14\u793A\u6218\u5229\u54C1\uFF1A\u5168\u5BF9\u5956\u52B1\uFF09",Z("ch-r-say").innerHTML=(i.say_py||[]).length?i.say_py.map(([s,r])=>r?`<ruby>${Dn(s)}<rt>${r}</rt></ruby>`:Dn(s)).join(""):Dn(i.say||"\u592A\u68D2\u5566\uFF01\u8BA4\u771F\u5B8C\u6210\u7684\u6BCF\u4E00\u9875\u4F5C\u4E1A\u90FD\u662F\u95EA\u95EA\u53D1\u5149\u7684\u6218\u5229\u54C1\uFF01");let t=Z("ch-r-audio");i.audio?(t.src=`/sub/${i.id}/${i.audio}`,Z("ch-r-vlabel").textContent="\u70B9\u6309\u94AE\u542C小助手\u8BED\u97F3\u70B9\u8BC4"):(t.removeAttribute("src"),Z("ch-r-vlabel").textContent="\u8BED\u97F3\u6717\u8BFB\u5C31\u7EEA"),Z("ch-r-play").onclick=()=>{i.audio?t.paused?t.play():t.pause():ja(i.say||Z("ch-r-say").textContent)},Z("ch-r-coins").textContent=i.coins?`+${i.coins} \u91D1\u5E01\uFF08\u7B54\u5BF9 ${i.n_ok||0} \u9898\uFF09`:"",Z("ch-r-list").innerHTML=i.monsters?.length?i.monsters.map(s=>`\u{1F47E} \u300C${Dn(s)}\u300D\u53D8\u6210\u4E86\u5C9B\u4E0A\u7684\u5C0F\u602A\uFF0C\u53BB\u6253\u5012\u5B83\u8FD8\u80FD\u62FF\u91D1\u5E01\u548C\u9633\u5149\u9732\u6C34\uFF01`).join("<br>"):"\u{1F389} \u6CA1\u6709\u65B0\u9519\u9898\u5C0F\u602A\uFF0C\u6F02\u4EAE\uFF01";let n=s=>{Z("ch-r-btns").innerHTML=!s.claimed&&s.status==="done"?'<button type="button" class="btn big" id="ch-claim-btn">\u{1FA99} \u6536\u4E0B\u91D1\u5E01\uFF01</button><button type="button" class="btn light" id="ch-new-up">\u{1F4F7} \u518D\u62CD\u4E00\u4EFD\u4F5C\u4E1A</button>':'<button type="button" class="btn light" id="ch-new-up">\u{1F4F7} \u62CD\u65B0\u4F5C\u4E1A</button><button type="button" class="btn green" id="ch-go-out">\u{1F3DD}\uFE0F \u53BB\u5C0F\u5C9B\u73A9</button>';let r=Z("ch-claim-btn");r&&(r.onclick=async()=>{let c=await In("/api/claim",{id:s.id});c.state&&(_e=c.state),s.coins&&xo(`+${s.coins} \u91D1\u5E01`),ds(),ki();let l=(_e.subs||[]).find(h=>h.id===s.id)||{...s,claimed:!0};n(l)});let o=Z("ch-new-up");o&&(o.onclick=()=>{Z("ch-title").textContent="\u{1F381} \u4E0A\u4EA4\u65B0\u6218\u5229\u54C1",Fi=[],mf(),Wa("upload")});let a=Z("ch-go-out");a&&(a.onclick=Os)};n(i)}function z0(){Os();let i=(_e?.subs||[]).filter(t=>t.status==="done"&&!t.claimed),e=(_e?.subs||[]).filter(t=>t.status==="checking");i.length?tb(i[i.length-1]):e.length?(Z("ch-title").textContent="\u{1F381} 小助手\u9274\u5B9A\u4E2D",Wa("checking")):(Z("ch-title").textContent="\u{1F381} \u4E0A\u4EA4\u6218\u5229\u54C1",mf(),Wa("upload")),Z("chest-modal").classList.add("on"),ri()}var nb={queued:"\u6392\u961F\u4E2D",looking:"JARVIS \u5728\u770B\u4F60\u7684\u70B9\u5B50",building:"\u6B63\u5728\u6539\u6A2A\u7248\u6E38\u620F\u4EE3\u7801",checking:"\u6B63\u5728\u68C0\u67E5\u6709\u6CA1\u6709\u5199\u9519",done:"\u505A\u597D\u5566\uFF01\u53BB\u5546\u5E97\u6362\u65F6\u95F4\u5C31\u80FD\u73A9",failed:"\u8FD9\u6B21\u6CA1\u505A\u6210\uFF0C\u91D1\u5E01\u9000\u56DE\u5566"},po="";function Xa(){if(!_e)return;Z("j-coins").textContent=`\uFF08\u73B0\u6709 ${_e.coins.toLocaleString()} \u91D1\u5E01\uFF09`;let i=JSON.stringify([_e.chat,_e.orders,_e.jarvis_busy]);if(i===po)return;po=i;let e=(_e.orders||[]).some(s=>["queued","looking","building","checking"].includes(s.stage)),t=(_e.chat||[]).map((s,r)=>{let o=`<div class="jm ${s.who}">${Dn(s.text)}<small>${Dn(s.t||"")}</small></div>`;return s.who==="j"&&s.order&&r===_e.chat.length-1&&!e&&(o+=`<button type="button" class="btn pink" data-order-idx="${r}" style="align-self:flex-start;font-size:17px">\u{1F6D2} \u786E\u8BA4\u4E0B\u5355\uFF1A${Dn(s.order)}\uFF08${_e.price.jarvis_cost} \u91D1\u5E01\uFF09</button>`),o}).join("");t+=(_e.orders||[]).slice(-3).map(s=>{let r=s.stage==="done"||s.stage==="failed"?100:s.pct||5;return`<div class="j-job">${s.stage==="done"?"\u2705":s.stage==="failed"?"\u{1F635}":"\u{1F528}"} <b>${nb[s.stage]||s.stage}</b>\uFF1A${Dn(s.idea)}<div class="j-prog"><i style="width:${r}%"></i></div></div>`}).join(""),_e.jarvis_busy&&(t+='<div class="jm j">JARVIS \u6B63\u5728\u60F3\u70B9\u5B50\u2026</div>');let n=Z("j-chat");n.innerHTML=t,n.scrollTop=n.scrollHeight,n.querySelectorAll("[data-order-idx]").forEach(s=>s.onclick=async()=>{let r=_e.chat[+s.dataset.orderIdx]?.order;if(!r||!confirm(`\u82B1 ${_e.price.jarvis_cost} \u91D1\u5E01\uFF0C\u8BA9 JARVIS \u7ED9\u6A2A\u7248\u5927\u5192\u9669\u505A\uFF1A\u300C${r}\u300D\uFF1F`))return;let o=await In("/api/jarvis/order",{idea:r});if(!o.ok)return Mn(o.msg||"\u6CA1\u4E0B\u6210");_e=o.state,po="",ki(),Xa()})}function Ph(){Os(),po="",Xa(),Z("jarvis-modal").classList.add("on"),ri()}Z("jarvisbtn").onclick=()=>{oi(),Ph()};Z("j-form").addEventListener("submit",async i=>{i.preventDefault();let e=Z("j-in").value.trim();if(!(!e||!_e)){Z("j-in").value="",Z("j-in").blur(),_e.chat=_e.chat||[],_e.chat.push({who:"r",t:"\u521A\u521A",text:e}),_e.jarvis_busy=!0,po="",Xa();try{let t=await In("/api/jarvis/say",{text:e});t.state&&(_e=t.state)}catch{Mn("JARVIS \u6CA1\u542C\u6E05\uFF0C\u518D\u53D1\u4E00\u6B21\u8BD5\u8BD5")}_e.jarvis_busy=!1,po="",ki(),Xa()}});var ph=Number(sessionStorage.getItem("xr_eye_sec")||0);setInterval(()=>{document.hidden||Z("eye-modal").classList.contains("on")||(ph+=5,sessionStorage.setItem("xr_eye_sec",String(ph)),ph>=1200&&(ph=0,sessionStorage.setItem("xr_eye_sec","0"),ib()))},5e3);function ib(){if(Mt)return;Os(),Z("eye-modal").classList.add("on"),ri();let i=20,e=Z("eye-done"),t=Z("eye-count");e.disabled=!0,e.textContent="\u{1F440} \u6B63\u5728\u671B\u8FDC\u4F11\u606F\u4E2D\u2026",t.textContent=i+" \u79D2",ja("{名}\u52C7\u58EB\uFF0C\u8FDE\u7EED\u63A2\u9669\u4E8C\u5341\u5206\u949F\u5566\uFF01\u62AC\u8D77\u5934\u770B\u770B\u7A97\u5916\u8FDC\u5904\u7684\u7EFF\u6811\u4E8C\u5341\u79D2\uFF0C\u56DE\u6765\u9001\u4F60\u4E00\u6EF4\u9633\u5149\u9732\u6C34\u54E6\uFF01");let n=setInterval(()=>{if(i--,i>0){t.textContent=i+" \u79D2";return}clearInterval(n),t.textContent="\u2728 \u773C\u775B\u4EAE\u6676\u6676\uFF01",e.disabled=!1,e.textContent="\u{1F4A7} \u9886 1 \u6EF4\u9633\u5149\u9732\u6C34\u7EE7\u7EED\u73A9\uFF01"},1e3);e.onclick=async()=>{Z("eye-modal").classList.remove("on"),ri();let s=await In("/api/garden",{act:"eyerest"});s?.garden&&(dt=s.garden,_e&&(_e.dew=dt.dew),ki()),ds(),s?.dew_got&&xo("+1 \u{1F4A7}\u9732\u6C34")}}var ei=null;function sb(){let i=null,e=1e9,t=Ee.position.x,n=Ee.position.z;if(vt.inside){for(let s of vt.spots()){let r=Math.hypot(s.x-t,s.z-n);r<s.r&&r<e&&(e=r,i={btn:s.btn,act:s.act,key:s.id})}return i}for(let[s,r]of Rn){if(r.dying)continue;let o=Math.hypot(r.obj.position.x-t,r.obj.position.z-n);o<3.3&&o<e&&(e=o,i={btn:`\u2694\uFE0F \u6253\u300C${r.data.topic||"\u5C0F\u602A"}\u300D`,act:()=>k0(s),key:"m"+s})}if(!i)for(let s of[...D0,...vt.spots()]){let r=Math.hypot(s.x-t,s.z-n);r<s.r&&r<e&&(e=r,i={btn:s.btn,act:s.act,key:s.id})}return i}Z("act").addEventListener("click",()=>{oi(),ei&&ei.act()});var Mt=null,Ba=!1;function p0(i){let e=(i||[]).slice();for(let t=e.length-1;t>0;t--){let n=Math.random()*(t+1)|0;[e[t],e[n]]=[e[n],e[t]]}return e}function k0(i){let e=Rn.get(i);if(!e)return;Os();let t=e.data;Mt={id:i,m:t,i:0,mistakes:0,phase:"step",mid:new B().addVectors(Ee.position,e.obj.position).multiplyScalar(.5)},Ee.rotation.y=Math.atan2(e.obj.position.x-Ee.position.x,e.obj.position.z-Ee.position.z),Z("fight").classList.add("on"),ri(),Mh()}function Mh(i=!1){let{m:e,i:t}=Mt,n=(e.steps?.length||0)+1,s=Mt.phase==="win"?n:t;if(Z("f-title").textContent=`${(mo[e.subject]||{}).face||"\u2694\uFE0F"} ${e.subject||""} \xB7 ${e.topic||"\u5C0F\u602A"}`,Z("f-hp").style.width=(n-s)/n*100+"%",Z("f-left").textContent=Mt.phase==="win"?"\u6253\u5012\u5566\uFF01":`\u8FD8\u8981\u6253 ${n-s} \u4E0B`,Z("f-steps").innerHTML=Array.from({length:n},(c,l)=>`<span class="${l<s?"d":l===s?"c":""}"></span>`).join(""),Z("f-q").textContent=e.question||"",i||(Z("f-after").textContent=""),Z("f-next").innerHTML="",Z("f-close").style.display=Mt.phase==="win"?"none":"",Mt.phase==="win"){let c=Mt.mistakes===0?"\uFF08\u{1F3AF} \u4E00\u6B21\u5168\u5BF9\u989D\u5916 +5 \u91D1\u5E01 +1 \u{1F4A7}\u9732\u6C34\uFF01\uFF09":"\uFF08+1 \u{1F4A7}\u9633\u5149\u9732\u6C34\uFF09";Z("f-hint").textContent=`\u{1F389} \u4F60\u6253\u5012\u4E86\u300C${e.topic||"\u5C0F\u602A"}\u300D\uFF01\u91D1\u5E01 +${Mt.gotCoins||_e.price.coin_per_monster} ${c}`,Z("f-opts").innerHTML="",Z("f-next").innerHTML='<button type="button" class="btn big" id="f-done">\u{1F3DD}\uFE0F \u7EE7\u7EED\u63A2\u9669</button>',Z("f-done").onclick=H0;return}let r,o,a=!1;if(t<(e.steps?.length||0)){let c=e.steps[t];r=`\u{1F4A1} \u7B2C ${t+1} \u6B65\uFF1A${c.hint}`,o=i?p0(c.options):c.options}else r="\u{1F5E3}\uFE0F \u6700\u540E\u4E00\u4E0B\uFF1A"+(e.explain?.ask||"\u7528\u4F60\u81EA\u5DF1\u7684\u8BDD\u8BB2\u4E00\u904D\uFF0C\u54EA\u53E5\u8BB2\u5F97\u5BF9\uFF1F"),o=i?p0(e.explain?.options):e.explain?.options||[],a=!0;Z("f-hint").textContent=r,Z("f-opts").className="opts"+(a?" long":""),Z("f-opts").innerHTML=(o||[]).map((c,l)=>`<button type="button" class="opt ${Ba?"cooling":""}" data-k="${l}">${Dn(c)}</button>`).join(""),[...Z("f-opts").children].forEach((c,l)=>c.onclick=()=>rb(c,o[l]))}async function rb(i,e){if(Ba||!Mt)return;let{m:t,i:n}=Mt,s=t.steps?.length||0,r=n<s?t.steps[n].correct:t.explain?.correct;if(String(e).trim()!==String(r).trim()){Mt.mistakes++,Ba=!0,Xn.sfx.wrong(),i.classList.remove("bad"),i.offsetWidth,i.classList.add("bad"),[...Z("f-opts").children].forEach(o=>o.classList.add("cooling")),Z("f-after").style.color="#ffb199",Z("f-after").textContent="\u5148\u522B\u6025\u7740\u8FDE\u70B9\uFF5E\u542C\u542C\u63D0\u793A\u60F3 1 \u79D2\u949F\u518D\u9009\uFF01",ob(),ja(Z("f-hint").textContent),setTimeout(()=>{Ba=!1,Mt&&Mt.phase!=="win"&&(Mh(!0),Z("f-after").style.color="#fde047",Z("f-after").textContent="\u9009\u9879\u6362\u4F4D\u7F6E\u5566\uFF0C\u770B\u51C6\u5BF9\u7684\u518D\u70B9\u54E6\uFF01")},1500);return}if(i.classList.add("good"),[...Z("f-opts").children].forEach(o=>o.onclick=null),G0(),Xn.sfx.swing(_e?.sword||1),Z("f-after").style.color="#9ff0a8",n<s)Z("f-after").textContent=t.steps[n].after||"\u6253\u4E2D\u4E86\uFF01",Mt.i++,Z("f-next").innerHTML='<button type="button" class="btn" id="f-go">\u2694\uFE0F \u4E0B\u4E00\u5251</button>',Z("f-go").onclick=()=>Mh(!1);else{Mt.phase="win";let o=Mt.mistakes===0,a=await In("/api/defeat",{id:t.id,flawless:o});a.state&&(_e=a.state),a.dew&&dt&&(dt.dew=(dt.dew||0)+a.dew),Mt.gotCoins=a.reward||_e.price.coin_per_monster+(o?5:0),ab(Mt.id),xo(`+${Mt.gotCoins} \u91D1\u5E01`),ds(),Mh(!1),ki()}}function H0(){Mt=null,Ba=!1,Z("fight").classList.remove("on"),ri()}Z("f-close").onclick=H0;Z("f-spk").onclick=()=>ja(Z("f-hint").textContent);var za=0;function G0(){if(za=.42,Mt){let i=Rn.get(Mt.id);i&&(i.hitT=.4)}}function ob(){if(Mt){let i=Rn.get(Mt.id);i&&(i.tauntT=.6)}}var Ui=[];function ab(i){let e=Rn.get(i);if(e){e.dying=.001;for(let t=0;t<18;t++){let n=qe(new pi(.18),new bt({color:t%3?"#ffd84a":"#ffffff"}),e.obj.position.x,e.obj.position.y+1,e.obj.position.z,ot,!1);n.userData.v=new B((Math.random()-.5)*8,4+Math.random()*5,(Math.random()-.5)*8),n.userData.life=1,Ui.push(n)}}}var vn=null,Xn=Zm(()=>vn),Bi=localStorage.getItem("xr_music")!=="off";function V0(){Z("ic-music").innerHTML=Bi?Ls.musicOn:Ls.musicOff,Z("txt-music").textContent=Bi?"\u58F0\u97F3":"\u9759\u97F3",Z("musicbtn").style.opacity=Bi?"1":"0.68"}function oi(){if(!vn)try{vn=new(window.AudioContext||window.webkitAudioContext)}catch{}vn&&vn.state==="suspended"&&vn.resume(),vn&&Bi&&!document.hidden&&Xn.start()}addEventListener("pointerdown",oi,!0);addEventListener("keydown",oi,!0);document.addEventListener("visibilitychange",()=>{vn&&(document.hidden?vn.suspend():Bi&&vn.resume())});Z("musicbtn").addEventListener("click",i=>{i.stopPropagation(),Bi=!Bi,localStorage.setItem("xr_music",Bi?"on":"off"),Bi?oi():Xn.stop(),V0()});V0();function ds(){!vn||!Bi||[880,1320].forEach((i,e)=>{let t=vn.createOscillator(),n=vn.createGain();t.frequency.value=i,t.connect(n),n.connect(vn.destination);let s=vn.currentTime+e*.16;n.gain.setValueAtTime(1e-4,s),n.gain.exponentialRampToValueAtTime(.32,s+.02),n.gain.exponentialRampToValueAtTime(1e-4,s+.55),t.start(s),t.stop(s+.6)})}function ja(i){try{speechSynthesis.cancel();let e=String(i||"").replace(/[💡🔊🗣️🎯🎉]/g,"").trim();if(!e)return;let t=new SpeechSynthesisUtterance(e);t.lang=/^[A-Za-z0-9\s.,?!'":-]+$/.test(e)?"en-US":"zh-CN",t.rate=.92,speechSynthesis.speak(t)}catch{}}function Mn(i,e=2800){let t=Z("toast");t.innerHTML=i,t.style.display="block",clearTimeout(t._t),t._t=setTimeout(()=>t.style.display="none",e)}function xo(i){let e=document.createElement("div");e.className="coinfly",e.textContent=typeof i=="number"?`+${i} \u91D1\u5E01`:i,document.body.appendChild(e),setTimeout(()=>e.remove(),1550)}function Sh(i,e){if(vt?.inside)return vt.blocked(i,e);let t=Jd(i,e);if(!nf(i,e)&&t<.05||Math.hypot(i-Sn.x,e-Sn.y)<12)return!0;for(let n of zi)if(!(n.treeRef&&n.treeRef.deadT>0)&&Math.hypot(i-n.x,e-n.z)<n.r+.32)return!0;return!1}var cb=7.6,wt={yaw:0,tilt:.58,zoom:1};try{Object.assign(wt,JSON.parse(localStorage.getItem("xr_island_cam")||"{}"))}catch{}var qa=new B,dr=new B,mh=new B;function go(){wt.tilt=Math.min(1.22,Math.max(.26,wt.tilt)),wt.zoom=Math.min(1.65,Math.max(.55,wt.zoom)),vt?.inside&&(wt.yaw=Math.max(-.5,Math.min(.5,wt.yaw)),wt.tilt=Math.max(.72,Math.min(1.15,wt.tilt)),wt.zoom=Math.min(1.2,Math.max(.75,wt.zoom)));let i=(vt?.inside?14:16.5)*wt.zoom,e=Math.sin(wt.tilt)*i,t=Math.cos(wt.tilt)*i;qa.set(Math.sin(wt.yaw)*t,e,Math.cos(wt.yaw)*t)}go();{let i=qn.domElement,e=new Map,t=0,n=1;i.style.touchAction="none",i.addEventListener("pointerdown",r=>{if(gf(),Fa=null,!si()&&Na===null&&e.size===0&&r.clientX<innerWidth*.43&&r.clientY>innerHeight*.38){window.__startDynamicStick(r,!0);return}if(i.setPointerCapture(r.pointerId),e.set(r.pointerId,{x:r.clientX,y:r.clientY}),oi(),e.size===2){let[o,a]=[...e.values()];t=Math.hypot(o.x-a.x,o.y-a.y),n=wt.zoom}}),i.addEventListener("pointermove",r=>{let o=e.get(r.pointerId);if(o){if(e.size===1&&(wt.yaw-=(r.clientX-o.x)*.008,wt.tilt+=(r.clientY-o.y)*.005),o.x=r.clientX,o.y=r.clientY,e.size===2&&t){let[a,c]=[...e.values()];wt.zoom=n*t/Math.max(20,Math.hypot(a.x-c.x,a.y-c.y))}go()}});let s=r=>{e.has(r.pointerId)&&(e.delete(r.pointerId),t=0,vt?.inside||localStorage.setItem("xr_island_cam",JSON.stringify(wt)))};i.addEventListener("pointerup",s),i.addEventListener("pointercancel",s),i.addEventListener("wheel",r=>{r.preventDefault(),wt.zoom*=1+r.deltaY*.001,go()},{passive:!1})}function m0(i,e,t,n,s,r){let o=s-t,a=r-n,c=i-t,l=e-n,h=o*o+a*a,u=h>.001?Math.max(.05,Math.min(.95,(c*o+l*a)/h)):.5;return Math.hypot(i-(t+u*o),e-(n+u*a))}function lb(i){let e=Vn.position.x,t=Vn.position.z,n=Mt?Mt.mid.x:Ee.position.x,s=Mt?Mt.mid.z:Ee.position.z;for(let r of y0){let c=m0(r.x,r.z,e,t,n,s)<(Mt?r.r*1.15:r.r*.72)?.16:1;Math.abs(r.alpha-c)>.01&&(r.alpha+=(c-r.alpha)*Math.min(1,i*10),r.mats.forEach(l=>{l.opacity=r.alpha,l.depthWrite=r.alpha>.85}))}for(let r of _o){if(r.kind==="palm")continue;let o=!!Mt&&m0(r.x,r.z,e,t,n,s)<2.6;r.occluded!==o&&(r.occluded=o,fr(r))}}dr.copy(Ee.position).add(qa);Wn.position.copy(Ee.position).add(new B(.9,1.7,.9));var hb=new B(6,4.5,7),Ah=new B().copy(Ee.position),ub=new B,gh=0,_h=0,tf=new fa,g0=null;function db(i){if(Fa!==null){let x=Fa-wt.yaw;x=Math.atan2(Math.sin(x),Math.cos(x)),wt.yaw+=x*Math.min(1,i*7),Math.abs(x)<.03&&(Fa=null)}let e=ur.x,t=ur.y;si()?e=t=0:((Gn.has("a")||Gn.has("arrowleft"))&&(e-=1),(Gn.has("d")||Gn.has("arrowright"))&&(e+=1),(Gn.has("w")||Gn.has("arrowup"))&&(t-=1),(Gn.has("s")||Gn.has("arrowdown"))&&(t+=1)),Gn.has("q")&&(wt.yaw+=i*1.8),Gn.has("e")&&(wt.yaw-=i*1.8);{let x=Math.cos(wt.yaw),p=Math.sin(wt.yaw),g=e*x+t*p,y=-e*p+t*x;e=g,t=y}let n=Math.hypot(e,t);n>1&&(e/=n,t/=n);let s=n>.08;if(s){let x=cb*Math.min(1,n)*i,p=Ee.position.x+e*x,g=Ee.position.z+t*x;Sh(p,g)?Sh(p,Ee.position.z)?Sh(Ee.position.x,g)||(Ee.position.z=g):Ee.position.x=p:(Ee.position.x=p,Ee.position.z=g);let S=Math.atan2(e,t)-Ee.rotation.y;S=Math.atan2(Math.sin(S),Math.cos(S)),Ee.rotation.y+=S*Math.min(1,i*12),gh+=i*11*Math.min(1,n),Ns&&(_h+=i*Math.min(1,n),_h>.31&&(_h=0,Xn.sfx.step(nf(Ee.position.x,Ee.position.z))))}else gh*=.85,_h=.25;(!Ns||La>0)&&(fh+=La*i,La-=24*i,fh<=0&&(fh=0,La=0,Ns=!0,Xn.sfx.land()));let r=Math.sin(gh)*(s?.7:0);if(h0&&(h0.rotation.x=Ns?r:.45,kS.rotation.x=Ns?-r:-.35,HS.rotation.x=-r*.8),vh)if(za>0){za-=i;let x=1-Math.max(0,za)/.42;vh.rotation.x=-2.45*Math.sin(x*Math.PI),fo.material.opacity=Math.sin(x*Math.PI)*.78,fo.rotation.z=-.8+x*2.2}else vh.rotation.x=r*.5,fo.material.opacity=0;let o=vt.inside?0:Jd(Ee.position.x,Ee.position.z);Ee.position.y=o+fh+(s&&Ns?Math.abs(Math.sin(gh))*.11:0);let a=tf.elapsedTime,c=Ee.rotation.y,l=Ee.position.x-Math.sin(c)*.9+Math.cos(c)*-.95,h=Ee.position.z-Math.cos(c)*.9-Math.sin(c)*-.95;Ca.set(l+Math.sin(a*1.3)*.25,o+1.65+Math.sin(a*2.1)*.15,h+Math.cos(a*1.1)*.25),vt.clampIn(Ca);let u=Ca.x-Wn.position.x,f=Ca.z-Wn.position.z;if(Wn.position.lerp(Ca,Math.min(1,i*3.2)),Math.hypot(u,f)>.05){let x=Math.atan2(u,f)-Wn.rotation.y;x=Math.atan2(Math.sin(x),Math.cos(x)),Wn.rotation.y+=x*Math.min(1,i*5)}if(u0&&(u0.rotation.z=Math.sin(a*8)*.4),ni){let x=Ee.position.x-Math.sin(c)*1.05+Math.cos(c)*.95,p=Ee.position.z-Math.cos(c)*1.05-Math.sin(c)*.95,g=(vt.inside?0:Jd(x,p))+(s?Math.abs(Math.sin(a*7))*.24:Math.abs(Math.sin(a*2.4))*.08);Xd.set(x,g,p),vt.clampIn(Xd),ni.position.lerp(Xd,Math.min(1,i*4.2)),ni.rotation.y=Ee.rotation.y}let d=Math.hypot(Ee.position.x,Ee.position.z);Xn.sfx.setSeaProximity(vt.inside?0:Math.max(0,Math.min(1,(d-22)/26)),a);let m=!si()&&N0();Z("btn-swing").classList.toggle("chop-ready",!!m),Z("swing-lbl").textContent=m?"\u780D\u6811":"\u6325\u5251"}function W0(){let i=Math.min(.05,tf.getDelta()),e=tf.elapsedTime;db(i);let t=Mt?.mid;go();let n=vt.inside?ub.set(Ee.position.x*.55,0,Ee.position.z*.45-1.4):Ee.position;if(dr.lerp(t?mh.copy(t).add(hb):mh.copy(n).add(qa),Math.min(1,i*4.2)),Vn.position.copy(dr),!vt.inside){let o=ct(dr.x,dr.z)+1.5;Vn.position.y<o&&(Vn.position.y=o)}Ah.lerp(t?mh.set(t.x+1.1,t.y-.4,t.z+1.5):mh.set(n.x,(vt.inside?0:Ee.position.y)+1.2,n.z),Math.min(1,i*4.2)),Vn.lookAt(Ah),hs.position.set(Ee.position.x+25,40,Ee.position.z+18),hs.target.position.copy(Ee.position),vt.inside||lb(i),vt.update(i,e),Ia?.update(i,vt.inside);for(let o of _o)if(o.shakeT>0&&(o.shakeT=Math.max(0,o.shakeT-i),o.kind==="palm"?o.group.rotation.z=Math.sin(o.shakeT*42)*.12:fr(o)),o.deadT>0){let a=o.deadT;if(o.deadT=Math.max(0,o.deadT-i),o.deadT<1.2||a>=24.9)if(o.kind==="palm"){let c=o.deadT===0?1:.2+.8*(1-o.deadT/1.2);o.group.scale.setScalar(o.s*c)}else fr(o)}sf.position.y=ka+Math.sin(e*.8)*.06,xh.material.opacity=.25+Math.sin(e*1.3)*.1,ls.position.y=ka+.2+Math.sin(e*1.4)*.12,ls.rotation.z=Math.sin(e*1.1)*.04,PS.material.color.setHSL(.04+Math.sin(e*2)*.015,1,.55),rf.intensity=24+Math.sin(e*3)*7,v0.forEach(o=>{let a=(o.userData.t+e*.08)%1;o.position.set(Sn.x+Math.sin(a*6+o.userData.t*9)*1.5,14+a*12,Sn.y-a*3),o.scale.setScalar(.6+a*1.8),o.material.opacity=.68*(1-a)}),E0.forEach((o,a)=>o.material.opacity=.42+Math.sin(e*3+a)*.14),w0.forEach((o,a)=>{o.position.x+=i*(.55+a*.05),o.position.x>90&&(o.position.x=-90)}),uo&&uo.visible&&(uo.rotation.y=e*1.6),Eh.children.forEach(o=>{o.position.y=o.userData.baseY+Math.abs(Math.sin(e*3.2+o.userData.ph))*.18});let s=Oi==="ready"?Math.abs(Math.sin(e*4))*.25:0;pr.position.y=ct(ii.x,ii.z)+s,pr.rotation.z=Oi==="checking"?Math.sin(e*20)*.04:0,d0&&(d0.rotation.x=Oi==="ready"?-.5-Math.sin(e*4)*.15:0),hf.intensity=Oi==="ready"?12+Math.sin(e*5)*5:0;for(let[o,a]of Rn){let c=a.obj,l=c.userData.phase;if(a.dying){a.dying+=i;let g=a.dying/.5;c.scale.set(1.25*(1+g),1.25*Math.max(.01,1-g),1.25*(1+g)),g>=1&&(ot.remove(c),Rn.delete(o));continue}let h=ct(c.position.x,c.position.z);c.position.y=h+Math.abs(Math.sin(e*3+l))*.34;let d=(Math.hypot(Ee.position.x-c.position.x,Ee.position.z-c.position.z)<9?Math.atan2(Ee.position.x-c.position.x,Ee.position.z-c.position.z):Math.sin(e*.5+l)*1.2)-c.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d)),c.rotation.y+=d*Math.min(1,i*4);let m=1+Math.sin(e*6+l)*.04,x=1.25*m,p=1.25/m;a.hitT>0&&(a.hitT-=i,x*=1.25,p*=.7,c.position.y=h),a.tauntT>0&&(a.tauntT-=i,c.position.y=h+Math.abs(Math.sin(e*18))*.55),c.scale.set(x,p,x)}cf.forEach(o=>{let a=o.userData;if(a.kind==="fly"){let c=e*.7+a.ph;o.position.set(a.cx+Math.sin(c)*2.2,ct(a.cx,a.cz)+1.1+Math.sin(e*3+a.ph)*.35,a.cz+Math.sin(c*1.3)*1.6),o.rotation.y=c+Math.PI/2,o.children.forEach(l=>{l.rotation.z=l.userData.sn*Math.sin(e*18+a.ph)*.9})}else{let c=e*a.sp+a.ph;o.position.set(Math.cos(c)*a.r,a.h+Math.sin(e+a.ph)*.6,Math.sin(c)*a.r),o.rotation.y=-c,o.children.forEach(l=>{l.userData.sn&&(l.rotation.z=l.userData.sn*Math.sin(e*4+a.ph)*.35)})}}),Ui.forEach(o=>{o.userData.v.y-=14*i,o.position.addScaledVector(o.userData.v,i),o.rotation.x+=i*7,o.userData.life-=i,o.scale.setScalar(Math.max(.01,o.userData.life))});for(let o=Ui.length-1;o>=0;o--)if(Ui[o].userData.life<=0){let a=Ui[o];a.parent?.remove(a),a.geometry?.dispose(),a.material?.dispose(),Ui.splice(o,1)}ei=si()?null:sb();let r=ei?.key||null;(r!==g0||ei&&Z("act").textContent!==ei.btn)&&(g0=r,Z("act").style.display=ei?"":"none",ei&&(Z("act").textContent=ei.btn,Z("act").classList.remove("pop"),Z("act").offsetWidth,Z("act").classList.add("pop"))),qn.render(vt.scene(),Vn),JS(),ZS(),requestAnimationFrame(W0)}function fb(i,e){window.__mock||={coins:1260,sword:3,levels:{\u6570\u5B66:8,\u8BED\u6587:17,\u82F1\u8BED:19},total:44,era:"\u{1F31F} \u661F\u661F\u65F6\u4EE3",next_era:"\u{1F31F} \u661F\u661F\u65F6\u4EE3",era_progress:4,per_era:10,pets:{math:["m1","m2"],chinese:["c1"],english:["e1"]},wood:10,dew:2,subs:[{id:"x1",t:"12-04 20:00",title:"\u6570\u5B66\u53E3\u7B97 \u7B2C28\u9875",status:"done",claimed:!1,coins:160,n_ok:8,pages:[],items:[{text:"36 + 27 = 63",ok:!0},{text:"82 - 19 = 63",ok:!0}],say:"{名}\u8FD9\u9875\u7AD6\u5F0F\u8FDB\u4F4D\u6807\u5F97\u7279\u522B\u5DE5\u6574\uFF0C\u516B\u9053\u5168\u5BF9\uFF01\u5FEB\u6536\u4E0B\u91D1\u5E01\u5427\uFF01",monsters:[]}],chat:[{who:"j",t:"19:45",text:"小朋友\u4F60\u597D\uFF013D \u5C0F\u5C9B\u5DF2\u7ECF\u88C5\u597D\u300C\u8DF3\u300D\u548C\u300C\u6325\u5251\u780D\u6811\u300D\u5566\uFF01\u4F60\u60F3\u7ED9\u5546\u5E97\u91CC\u7684\u6A2A\u7248\u300A\u5947\u5E7B\u5927\u5192\u9669\u300B\u52A0\u4EC0\u4E48\u65B0\u673A\u5173\uFF0C\u968F\u65F6\u8DDF\u6211\u8BF4\uFF01"}],orders:[],jarvis_busy:!1,play:{left:0,today:1,max:2},price:{play_cost:300,play_minutes:10,sword_cost:500,jarvis_cost:800,coin_per_monster:20,coin_per_correct:20},monsters:[{id:"a1",subject:"\u6570\u5B66",topic:"\u8FDB\u4F4D\u52A0\u6CD5",question:"18 + 35 = ?",steps:[{hint:"\u5148\u7B97\u4E2A\u4F4D\uFF1A8 + 5 \u7B49\u4E8E\u51E0\uFF1F",options:["12","13","3"],correct:"13",after:"\u5BF9\uFF01\u4E2A\u4F4D\u6EE1\u5341\u5411\u5341\u4F4D\u8FDB 1\u3002"},{hint:"\u5341\u4F4D 1 + 3 \u518D\u52A0\u8FDB\u6765\u7684 1\uFF0C\u4E00\u5171\u51E0\u4E2A\u5341\uFF1F",options:["5","4","6"],correct:"5",after:"\u592A\u51C6\u5566\uFF01"}],explain:{ask:"\u54EA\u53E5\u8BB2\u5F97\u5BF9\uFF1F",options:["\u4E2A\u4F4D 8 \u52A0 5 \u5F97 13 \u5199 3 \u8FDB 1\uFF0C\u5341\u4F4D\u5F97 5\uFF0C\u7B54\u6848 53","8 \u52A0 5 \u5F97 13\uFF0C\u5341\u4F4D 1 \u52A0 3 \u5F97 4\uFF0C\u7B54\u6848 43","\u76F4\u63A5\u5199 50"],correct:"\u4E2A\u4F4D 8 \u52A0 5 \u5F97 13 \u5199 3 \u8FDB 1\uFF0C\u5341\u4F4D\u5F97 5\uFF0C\u7B54\u6848 53"}},{id:"a2",subject:"\u8BED\u6587",topic:"\u751F\u5B57\u504F\u65C1",question:"\u201C\u6674\u201D\u662F\u4EC0\u4E48\u504F\u65C1\uFF1F",steps:[{hint:"\u5927\u6674\u5929\u5929\u4E0A\u6709\u4EC0\u4E48\uFF1F",options:["\u65E5\u5B57\u65C1","\u76EE\u5B57\u65C1","\u7AD6\u5FC3\u65C1"],correct:"\u65E5\u5B57\u65C1"}],explain:{options:["\u6674\u5929\u6709\u592A\u9633\uFF0C\u6240\u4EE5\u662F\u65E5\u5B57\u65C1","\u6674\u5929\u8981\u7528\u773C\u775B\u770B\uFF0C\u6240\u4EE5\u662F\u76EE\u5B57\u65C1"],correct:"\u6674\u5929\u6709\u592A\u9633\uFF0C\u6240\u4EE5\u662F\u65E5\u5B57\u65C1"}},{id:"a3",subject:"\u82F1\u8BED",topic:"rabbit",question:"\u5154\u5B50\u7528\u82F1\u8BED\u600E\u4E48\u8BF4\uFF1F",steps:[{hint:"\u542C\u4E00\u542C\u5F00\u5934\u97F3\uFF0Cr \u5F00\u5934\u957F\u8033\u6735\u7684\u662F\uFF1F",options:["rabbit","robot","ruler"],correct:"rabbit"}],explain:{options:["\u5C0F\u5154\u5B50\u662F rabbit","\u673A\u5668\u4EBA\u662F rabbit"],correct:"\u5C0F\u5154\u5B50\u662F rabbit"}}]},window.__g||={plots:[{kind:"apple",stage:4,name:"\u82F9\u679C\u6811",fruit:2,watered:!1,fed:!1,dewed:!1},{kind:"apple",stage:2,name:"\u5C0F\u6811\u82D7",fruit:0,watered:!0,fed:!0,dewed:!1},null],apples:1,dew:2,wood:10,fence_lv:0,coins:1260,price:{seed:100,fert:40,wood_fert:10}};let t=window.__mock,n=window.__g;if(i==="/api/garden"&&!e)return Promise.resolve(JSON.parse(JSON.stringify(n)));if(i==="/api/garden"&&e){if(e.act==="chop")return n.wood=Math.min(99,(n.wood||0)+(e.n||2)),t.wood=n.wood,Promise.resolve({ok:!0,garden:JSON.parse(JSON.stringify(n))});if(e.act==="fence")return n.wood<10?Promise.resolve({ok:!1,msg:"\u8981 10 \u5757\u6728\u5934\u54E6"}):(n.wood-=10,n.fence_lv=(n.fence_lv||0)+1,Promise.resolve({ok:!0,res:"fence",garden:JSON.parse(JSON.stringify(n))}));if(e.act==="eyerest")return n.dew=(n.dew||0)+1,t.dew=n.dew,Promise.resolve({ok:!0,dew_got:1,garden:JSON.parse(JSON.stringify(n))});let s=n.plots[e.plot];if(e.act==="plant")return n.coins=t.coins-=100,n.plots[e.plot]={kind:"apple",stage:0,name:"\u79CD\u5B50",fruit:0,watered:!1,fed:!1,dewed:!1},Promise.resolve({ok:!0,res:"plant",garden:JSON.parse(JSON.stringify(n))});if(s&&e.act==="pick")return n.apples+=s.fruit,s.fruit=0,Promise.resolve({ok:!0,res:"pick",garden:JSON.parse(JSON.stringify(n))});if(s&&(e.act==="water"||e.act==="fert"||e.act==="dew")){e.act==="water"&&(s.watered=!0),e.act==="fert"&&(s.fed=!0,e.use_wood?n.wood-=10:n.coins=t.coins-=40),e.act==="dew"&&(s.dewed=!0,n.dew=Math.max(0,n.dew-1));let r=["\u79CD\u5B50","\u5C0F\u82BD","\u5C0F\u6811\u82D7","\u5C0F\u6811","\u82F9\u679C\u6811"],o="grow";return s.stage<4?(s.stage++,s.name=r[s.stage]):(s.fruit=Math.min(3,(s.fruit||0)+1),o="fruit"),Promise.resolve({ok:!0,res:o,garden:JSON.parse(JSON.stringify(n))})}return Promise.resolve({ok:!0,garden:JSON.parse(JSON.stringify(n))})}if(i==="/api/life"){window.__life||={coins:1260,owned:["bed_wood","rug_round","desk_wood","sofa_blue","plant_sun","bed_rocket"],use:{bed:"bed_rocket",rug:"rug_round",desk:"desk_wood",sofa:"sofa_blue",plant:"plant_sun"},catalog:[["bed_wood","\u5C0F\u6728\u5E8A","bed",0,"start"],["bed_rocket","\u706B\u7BAD\u5E8A","bed",380,"shop"],["bed_dino","\u6050\u9F99\u5E8A","bed",380,"shop"],["rug_round","\u5706\u5706\u5730\u6BEF","rug",0,"start"],["rug_rainbow","\u5F69\u8679\u5730\u6BEF","rug",80,"shop"],["desk_wood","\u5C0F\u4E66\u684C","desk",0,"start"],["desk_globe","\u5730\u7403\u4EEA","desktop",100,"shop"],["lamp_star","\u661F\u661F\u843D\u5730\u706F","lamp",90,"shop"],["sofa_blue","\u84DD\u8272\u5C0F\u6C99\u53D1","sofa",150,"shop"],["shelf_book","\u4E66\u67B6","shelf",120,"shop"],["plant_sun","\u5411\u65E5\u8475","plant",60,"shop"],["poster_space","\u592A\u7A7A\u6D77\u62A5","wall",40,"shop"],["tv_game","\u7535\u89C6\u6E38\u620F\u673A","tv",350,"shop"],["piano","\u5C0F\u94A2\u7434","music",320,"shop"],["dino_model","\u9738\u738B\u9F99\u6A21\u578B","toy",220,"shop"],["telescope","\u5929\u6587\u671B\u8FDC\u955C","window",280,"shop"],["aquarium","\u9526\u9CA4\u9C7C\u7F38","corner",0,"quest"],["plush_panda","\u56E2\u56E2\u62B1\u6795","plush1",0,"friend"]].map(([r,o,a,c,l])=>({id:r,name:o,slot:a,price:c,src:l})),quests:{date:"mock",list:[{id:"math",text:"\u{1F30B} \u53BB\u6570\u5B66\u706B\u5C71\u95EF 1 \u5173",done:!0},{id:"chinese",text:"\u{1F333} \u53BB\u8BED\u6587\u68EE\u6797\u95EF 1 \u5173",done:!1},{id:"villager",text:"\u{1F43C} \u5E2E\u5C9B\u6C11\u7B54\u4E00\u7EC4\u9898",done:!1},{id:"garden",text:"\u{1F4A7} \u7ED9\u5BB6\u95E8\u53E3\u7684\u82F9\u679C\u6811\u6D47\u6C34",done:!0}],all_done:!1,claimed:!1,streak:2},vill:{panda:{name:"\u56E2\u56E2",hearts:2,today:0},deer:{name:"\u9E7F\u9E7F",hearts:0,today:0},penguin:{name:"\u6CE2\u6CE2",hearts:5,today:2}}};let s=window.__life;if(e?.act==="buy"){let r=s.catalog.find(o=>o.id===e.id);return s.owned.push(r.id),s.use[r.slot]=r.id,t.coins-=r.price,Promise.resolve({ok:!0,got:{id:r.id,name:r.name},life:JSON.parse(JSON.stringify(s))})}if(e?.act==="use"){let r=s.catalog.find(o=>o.id===e.id);return s.use[r.slot]=r.id,Promise.resolve({ok:!0,life:JSON.parse(JSON.stringify(s))})}if(e?.act==="villager"){let r=s.vill[e.npc];return r.hearts++,r.today++,s.quests.list[2].done=!0,Promise.resolve({ok:!0,coins:4*e.ok,heart:!0,hearts:r.hearts,gift:r.hearts===3?{id:"plush_panda",name:"\u56E2\u56E2\u62B1\u6795"}:null,life:JSON.parse(JSON.stringify(s))})}return Promise.resolve(JSON.parse(JSON.stringify(s)))}if(i==="/api/defeat"){let s=20+(e.flawless?5:0);return t.monsters=t.monsters.filter(r=>r.id!==e.id),t.coins+=s,n.coins=t.coins,n.dew=(n.dew||0)+1,t.dew=n.dew,Promise.resolve({ok:!0,reward:s,dew:1,state:JSON.parse(JSON.stringify(t))})}if(i==="/api/buy"&&e?.item==="sword")return t.coins<500?Promise.resolve({ok:!1,msg:"\u91D1\u5E01\u4E0D\u591F\u54E6"}):(t.coins-=500,n.coins=t.coins,t.sword++,Promise.resolve({ok:!0,state:JSON.parse(JSON.stringify(t))}));if(i==="/api/claim"){let s=t.subs.find(r=>r.id===e.id);return s&&!s.claimed&&(s.claimed=!0,t.coins+=s.coins,n.coins=t.coins),Promise.resolve({ok:!0,state:JSON.parse(JSON.stringify(t))})}return i==="/api/jarvis/say"?(t.chat.push({who:"j",t:"\u521A\u521A",text:`\u6536\u5230小朋友\u7684\u70B9\u5B50\uFF1A\u300C${e.text}\u300D\uFF01\u60F3\u8981\u505A\u8FDB\u6A2A\u7248\u300A\u5947\u5E7B\u5927\u5192\u9669\u300B\u7B2C\u51E0\u5173\u5462\uFF1F`,order:`\u5728\u6A2A\u7248\u6E38\u620F\u91CC\u52A0\uFF1A${e.text}`}),Promise.resolve({ok:!0,state:JSON.parse(JSON.stringify(t))})):Promise.resolve(JSON.parse(JSON.stringify(t)))}function gf(){let i=Z("onboard");i&&i.classList.contains("on")&&i.classList.remove("on")}window.__island={life:()=>vt,G:()=>dt,plotAct:O0,openHome:wh,openShopModal:F0,openChestModal:z0,openJarvisModal:Ph,doJump:uf,doSwingOrChop:df,hero:Ee,monsters:Rn,get S(){return _e},input:ur,fight:k0,near:()=>ei,camera:Vn,renderer:qn,scene:ot};await Za();Z("loading").remove();W0();localStorage.getItem("xr_island_cam")||(Z("onboard").classList.add("on"),setTimeout(gf,4200));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
