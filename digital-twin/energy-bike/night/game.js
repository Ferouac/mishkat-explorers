var lx=Object.defineProperty;var hx=(i,e)=>{for(var t in e)lx(i,t,{get:e[t],enumerable:!0})};var i0=0,wd=1,s0=2;var Lr=1,r0=2,ka=3,ns=0,Rn=1,tn=2,Dr=0,Oa=1,ii=2,Td=3,Ed=4,a0=5;var Nr=100,o0=101,c0=102,l0=103,h0=104,u0=200,d0=201,f0=202,p0=203,Ad=204,Rd=205,m0=206,g0=207,b0=208,x0=209,v0=210,_0=211,y0=212,M0=213,S0=214,vl=0,_l=1,yl=2,va=3,Ml=4,Sl=5,wl=6,Tl=7,Yl=0,w0=1,T0=2,di=0,Cd=1,Pd=2,Id=3,Ld=4,Dd=5,Nd=6,Fd=7,ld="attached",E0="detached",Ud=300,Is=301,Xs=302,js=303,$o=304,An=1e3,$n=1001,_a=1002,kt=1003,Ba=1004;var Qo=1005;var hn=1006,Jl=1007;var _i=1008;var si=1009,kd=1010,Od=1011,za=1012,Zl=1013,Di=1014,kn=1015,xn=1016,$l=1017,Ql=1018,Fr=1020,Bd=35902,zd=35899,Hd=1021,Gd=1022,Kn=1023,Ji=1026,is=1027,eh=1028,th=1029,Ks=1030,nh=1031;var ih=1033,ec=33776,tc=33777,nc=33778,ic=33779,sh=35840,rh=35841,ah=35842,oh=35843,ch=36196,lh=37492,hh=37496,uh=37488,dh=37489,sc=37490,fh=37491,ph=37808,mh=37809,gh=37810,bh=37811,xh=37812,vh=37813,_h=37814,yh=37815,Mh=37816,Sh=37817,wh=37818,Th=37819,Eh=37820,Ah=37821,Rh=36492,Ch=36494,Ph=36495,Ih=36283,Lh=36284,rc=36285,Dh=36286;var pr=2300,mr=2301,bl=2302,hd=2303,ud=2400,dd=2401,fd=2402,A0=2500;var Vd=0,ac=1,Ha=2,R0=3200;var oc=0,C0=1,Ni="",Ft="srgb",wn="srgb-linear",wo="linear",Dt="srgb";var xl=7680;var P0=519,I0=512,L0=513,D0=514,Wd=515,N0=516,F0=517,qd=518,Xd=519,jd=35044;var Kd="300 es",gi=2e3,ya=2001;function ux(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var dx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(dx.Float16Array=Float16Array);function fx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function U0(){let i=Ma("canvas");return i.style.display="block",i}var am={},Sa=null;function To(...i){let e="THREE."+i.shift();Sa?Sa("log",e,...i):console.log(e,...i)}function k0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=k0(i);let e="THREE."+i.shift();if(Sa)Sa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=k0(i);let e="THREE."+i.shift();if(Sa)Sa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function bi(...i){let e=i.join(" ");e in am||(am[e]=!0,Ke(...i))}function O0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var B0={[vl]:vl,[yl]:wl,[Ml]:Ml,[va]:Sl,[_l]:_l,[wl]:yl,[Tl]:Tl,[Sl]:va},Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],om=1234567,_o=Math.PI/180,gr=180/Math.PI;function Fi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Yd(i,e){return(i%e+e)%e}function px(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function mx(i,e,t){return i!==e?(t-i)/(e-i):0}function yo(i,e,t){return(1-t)*i+t*e}function gx(i,e,t,n){return yo(i,e,1-Math.exp(-t*n))}function bx(i,e=1){return e-Math.abs(Yd(i,e*2)-e)}function xx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function vx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function _x(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yx(i,e){return i+Math.random()*(e-i)}function Mx(i){return i*(.5-Math.random())}function Sx(i){i!==void 0&&(om=i);let e=om+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wx(i){return i*_o}function Tx(i){return i*gr}function Ex(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ax(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function cc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rx(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*f,o*h,o*l);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Zd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ss={DEG2RAD:_o,RAD2DEG:gr,generateUUID:Fi,clamp:ut,euclideanModulo:Yd,mapLinear:px,inverseLerp:mx,lerp:yo,damp:gx,pingpong:bx,smoothstep:xx,smootherstep:vx,randInt:_x,randFloat:yx,randFloatSpread:Mx,seededRandom:Sx,degToRad:wx,radToDeg:Tx,isPowerOfTwo:Ex,ceilPowerOfTwo:Ax,floorPowerOfTwo:cc,setQuaternionFromProperEuler:Rx,normalize:Zd,denormalize:Jd},pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],b=r[a+3];if(u!==b||c!==d||l!==f||h!==m){let g=c*d+l*f+h*m+u*b;g<0&&(d=-d,f=-f,m=-m,b=-b,g=-g);let p=1-o;if(g<.9995){let x=Math.acos(g),y=Math.sin(x);p=Math.sin(p*x)/y,o=Math.sin(o*x)/y,c=c*p+d*o,l=l*p+f*o,h=h*p+m*o,u=u*p+b*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+m*o,u=u*p+b*o;let x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-o*f,e[t+2]=l*m+h*f+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Du.copy(this).projectOnVector(e),this.sub(Du)}reflect(e){return this.sub(Du.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Du=new L,cm=new ft,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],b=s[0],g=s[3],p=s[6],x=s[1],y=s[4],_=s[7],w=s[2],M=s[5],v=s[8];return r[0]=a*b+o*x+c*w,r[3]=a*g+o*y+c*M,r[6]=a*p+o*_+c*v,r[1]=l*b+h*x+u*w,r[4]=l*g+h*y+u*M,r[7]=l*p+h*_+u*v,r[2]=d*b+f*x+m*w,r[5]=d*g+f*y+m*M,r[8]=d*p+f*_+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=u*b,e[1]=(s*l-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nu.makeScale(e,t)),this}rotate(e){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nu.makeRotation(-e)),this}translate(e,t){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nu=new at,lm=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hm=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cx(){let i={enabled:!0,workingColorSpace:wn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Dt&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Dt&&(s.r=xa(s.r),s.g=xa(s.g),s.b=xa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wn]:{primaries:e,whitePoint:n,transfer:wo,toXYZ:lm,fromXYZ:hm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:lm,fromXYZ:hm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var mt=Cx();function Ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ea,El=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ea===void 0&&(ea=Ma("canvas")),ea.width=e.width,ea.height=e.height;let s=ea.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ea}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ma("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ms(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ms(t[n]/255)*255):t[n]=Ms(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Px=0,br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=Fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fu(s[a].image)):r.push(Fu(s[a]))}else r=Fu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?El.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var Ix=0,Uu=new L,gn=class i extends Zi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$n,s=$n,r=hn,a=_i,o=Kn,c=si,l=i.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=Fi(),this.name="",this.source=new br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uu).x}get height(){return this.source.getSize(Uu).y}get depth(){return this.source.getSize(Uu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ud)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case An:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case _a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case An:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case _a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Ud;gn.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],b=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(f+1)/2,w=(p+1)/2,M=(h+d)/4,v=(u+b)/4,T=(m+g)/4;return y>_&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=v/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=T/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=T/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-b)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Al=class extends Zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new br(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends Al{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Eo=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ge=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,m,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,b,g)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,b,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ta.setFromMatrixColumn(e,0).length(),r=1/ta.setFromMatrixColumn(e,1).length(),a=1/ta.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,b=l*u;t[0]=d+b*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,b=l*u;t[0]=d-b*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,b=o*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+b,t[1]=c*u,t[5]=b*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,m=o*c,b=o*l;t[0]=c*h,t[4]=b-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*c,f=a*l,m=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lx,e,Dx)}lookAt(e,t,n){let s=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Us.crossVectors(n,ai),Us.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Us.crossVectors(n,ai)),Us.normalize(),Uc.crossVectors(ai,Us),s[0]=Us.x,s[4]=Uc.x,s[8]=ai.x,s[1]=Us.y,s[5]=Uc.y,s[9]=ai.y,s[2]=Us.z,s[6]=Uc.z,s[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],b=n[6],g=n[10],p=n[14],x=n[3],y=n[7],_=n[11],w=n[15],M=s[0],v=s[4],T=s[8],C=s[12],R=s[1],P=s[5],D=s[9],U=s[13],z=s[2],W=s[6],Y=s[10],k=s[14],ie=s[3],O=s[7],G=s[11],K=s[15];return r[0]=a*M+o*R+c*z+l*ie,r[4]=a*v+o*P+c*W+l*O,r[8]=a*T+o*D+c*Y+l*G,r[12]=a*C+o*U+c*k+l*K,r[1]=h*M+u*R+d*z+f*ie,r[5]=h*v+u*P+d*W+f*O,r[9]=h*T+u*D+d*Y+f*G,r[13]=h*C+u*U+d*k+f*K,r[2]=m*M+b*R+g*z+p*ie,r[6]=m*v+b*P+g*W+p*O,r[10]=m*T+b*D+g*Y+p*G,r[14]=m*C+b*U+g*k+p*K,r[3]=x*M+y*R+_*z+w*ie,r[7]=x*v+y*P+_*W+w*O,r[11]=x*T+y*D+_*Y+w*G,r[15]=x*C+y*U+_*k+w*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],b=e[7],g=e[11],p=e[15],x=c*f-l*d,y=o*f-l*u,_=o*d-c*u,w=a*f-l*h,M=a*d-c*h,v=a*u-o*h;return t*(b*x-g*y+p*_)-n*(m*x-g*w+p*M)+s*(m*y-b*w+p*v)-r*(m*_-b*M+g*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],b=e[13],g=e[14],p=e[15],x=t*o-n*a,y=t*c-s*a,_=t*l-r*a,w=n*c-s*o,M=n*l-r*o,v=s*l-r*c,T=h*b-u*m,C=h*g-d*m,R=h*p-f*m,P=u*g-d*b,D=u*p-f*b,U=d*p-f*g,z=x*U-y*D+_*P+w*R-M*C+v*T;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/z;return e[0]=(o*U-c*D+l*P)*W,e[1]=(s*D-n*U-r*P)*W,e[2]=(b*v-g*M+p*w)*W,e[3]=(d*M-u*v-f*w)*W,e[4]=(c*R-a*U-l*C)*W,e[5]=(t*U-s*R+r*C)*W,e[6]=(g*_-m*v-p*y)*W,e[7]=(h*v-d*_+f*y)*W,e[8]=(a*D-o*R+l*T)*W,e[9]=(n*R-t*D-r*T)*W,e[10]=(m*M-b*_+p*x)*W,e[11]=(u*_-h*M-f*x)*W,e[12]=(o*C-a*P-c*T)*W,e[13]=(t*P-n*C+s*T)*W,e[14]=(b*y-m*w-g*x)*W,e[15]=(h*w-u*y+d*x)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,b=a*h,g=a*u,p=o*u,x=c*l,y=c*h,_=c*u,w=n.x,M=n.y,v=n.z;return s[0]=(1-(b+p))*w,s[1]=(f+_)*w,s[2]=(m-y)*w,s[3]=0,s[4]=(f-_)*M,s[5]=(1-(d+p))*M,s[6]=(g+x)*M,s[7]=0,s[8]=(m+y)*v,s[9]=(g-x)*v,s[10]=(1-(d+b))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ta.set(s[0],s[1],s[2]).length(),o=ta.set(s[4],s[5],s[6]).length(),c=ta.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ei.copy(this);let l=1/a,h=1/o,u=1/c;return Ei.elements[0]*=l,Ei.elements[1]*=l,Ei.elements[2]*=l,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,t.setFromRotationMatrix(Ei),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=gi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,b;if(c)m=r/(a-r),b=a*r/(a-r);else if(o===gi)m=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===ya)m=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=gi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,b;if(c)m=1/(a-r),b=a/(a-r);else if(o===gi)m=-2/(a-r),b=-(a+r)/(a-r);else if(o===ya)m=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ta=new L,Ei=new Ge,Lx=new L(0,0,0),Dx=new L(1,1,1),Us=new L,Uc=new L,ai=new L,um=new Ge,dm=new ft,Yt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return um.makeRotationFromQuaternion(e),this.setFromRotationMatrix(um,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dm.setFromEuler(this),this.setFromQuaternion(dm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yt.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nx=0,fm=new L,na=new ft,ms=new Ge,kc=new L,ro=new L,Fx=new L,Ux=new ft,pm=new L(1,0,0),mm=new L(0,1,0),gm=new L(0,0,1),bm={type:"added"},kx={type:"removed"},ia={type:"childadded",child:null},ku={type:"childremoved",child:null},Ou=!0,Bu=!0,Jt=class i extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Yt,n=new ft,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new at}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=Ou,this.matrixWorldAutoUpdate=Bu,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return na.setFromAxisAngle(e,t),this.quaternion.multiply(na),this}rotateOnWorldAxis(e,t){return na.setFromAxisAngle(e,t),this.quaternion.premultiply(na),this}rotateX(e){return this.rotateOnAxis(pm,e)}rotateY(e){return this.rotateOnAxis(mm,e)}rotateZ(e){return this.rotateOnAxis(gm,e)}translateOnAxis(e,t){return fm.copy(e).applyQuaternion(this.quaternion),this.position.add(fm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pm,e)}translateY(e){return this.translateOnAxis(mm,e)}translateZ(e){return this.translateOnAxis(gm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?kc.copy(e):kc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(ro,kc,this.up):ms.lookAt(kc,ro,this.up),this.quaternion.setFromRotationMatrix(ms),s&&(ms.extractRotation(s.matrixWorld),na.setFromRotationMatrix(ms),this.quaternion.premultiply(na.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bm),ia.child=e,this.dispatchEvent(ia),ia.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kx),ku.child=e,this.dispatchEvent(ku),ku.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ms.multiply(e.parent.matrixWorld)),e.applyMatrix4(ms),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bm),ia.child=e,this.dispatchEvent(ia),ia.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,e,Fx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,Ux,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ou}static set DEFAULT_MATRIX_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ou=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bu=e}};Jt.DEFAULT_UP=new L(0,1,0);var it=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ox={type:"move"},wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),p=this._getHandJoint(l,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ox)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new it;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},z0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},cr={h:0,s:0,l:0};function zu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=Yd(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=zu(a,r,e+1/3),this.g=zu(a,r,e),this.b=zu(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=z0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=xa(e.r),this.g=xa(e.g),this.b=xa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return mt.workingToColorSpace(Dn.copy(this),e),Math.round(ut(Dn.r*255,0,255))*65536+Math.round(ut(Dn.g*255,0,255))*256+Math.round(ut(Dn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(Dn.copy(this),t);let n=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=Ft){mt.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,n=Dn.g,s=Dn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(cr),Ai.s===0&&(Ai.h=cr.h),cr.s===0&&(cr.h=Ai.h);let n=yo(Ai.h,cr.h,t),s=yo(Ai.s,cr.s,t),r=yo(Ai.l,cr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Ie;Ie.NAMES=z0;var Ta=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ci=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yt,this.environmentIntensity=1,this.environmentRotation=new Yt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ri=new L,gs=new L,Hu=new L,bs=new L,sa=new L,ra=new L,xm=new L,Gu=new L,Vu=new L,Wu=new L,qu=new gt,Xu=new gt,ju=new gt,Ea=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ri.subVectors(e,t),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ri.subVectors(s,t),gs.subVectors(n,t),Hu.subVectors(e,t);let a=Ri.dot(Ri),o=Ri.dot(gs),c=Ri.dot(Hu),l=gs.dot(gs),h=gs.dot(Hu),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,bs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bs.x),c.addScaledVector(a,bs.y),c.addScaledVector(o,bs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return qu.setScalar(0),Xu.setScalar(0),ju.setScalar(0),qu.fromBufferAttribute(e,t),Xu.fromBufferAttribute(e,n),ju.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(qu,r.x),a.addScaledVector(Xu,r.y),a.addScaledVector(ju,r.z),a}static isFrontFacing(e,t,n,s){return Ri.subVectors(n,t),gs.subVectors(e,t),Ri.cross(gs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),Ri.cross(gs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;sa.subVectors(s,n),ra.subVectors(r,n),Gu.subVectors(e,n);let c=sa.dot(Gu),l=ra.dot(Gu);if(c<=0&&l<=0)return t.copy(n);Vu.subVectors(e,s);let h=sa.dot(Vu),u=ra.dot(Vu);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(sa,a);Wu.subVectors(e,r);let f=sa.dot(Wu),m=ra.dot(Wu);if(m>=0&&f<=m)return t.copy(r);let b=f*l-c*m;if(b<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(ra,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return xm.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(xm,o);let p=1/(g+b+d);return a=b*p,o=d*p,t.copy(n).addScaledVector(sa,a).addScaledVector(ra,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},li=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ci):Ci.fromBufferAttribute(r,a),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oc.copy(n.boundingBox)),Oc.applyMatrix4(e.matrixWorld),this.union(Oc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ao),Bc.subVectors(this.max,ao),aa.subVectors(e.a,ao),oa.subVectors(e.b,ao),ca.subVectors(e.c,ao),!Ku(Bx,aa,oa,ca,Bc)))return!1;ks.subVectors(oa,aa),Os.subVectors(ca,oa),lr.subVectors(aa,ca);let t=[0,-ks.z,ks.y,0,-Os.z,Os.y,0,-lr.z,lr.y,ks.z,0,-ks.x,Os.z,0,-Os.x,lr.z,0,-lr.x,-ks.y,ks.x,0,-Os.y,Os.x,0,-lr.y,lr.x,0];return Ku(t,aa,oa,ca,Bc)?(zc.crossVectors(ks,Os),t=[zc.x,zc.y,zc.z],Ku(t,aa,oa,ca,Bc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xs=[new L,new L,new L,new L,new L,new L,new L,new L],Ci=new L,Oc=new li,aa=new L,oa=new L,ca=new L,ks=new L,Os=new L,lr=new L,ao=new L,Bc=new L,zc=new L,hr=new L,Bx=[1,0,0,0,1,0,0,0,1];function Ku(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hr.fromArray(i,r);let o=s.x*Math.abs(hr.x)+s.y*Math.abs(hr.y)+s.z*Math.abs(hr.z),c=e.dot(hr),l=t.dot(hr),h=n.dot(hr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var mn=new L,Hc=new pe,zx=0,ln=class extends Zi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jd,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=e!==void 0?Nh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hc.fromBufferAttribute(this,t),Hc.applyMatrix3(e),this.setXY(t,Hc.x,Hc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zd(e,this.array)}};var xr=class extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vr=class extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Be=class extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hx=new li,oo=new L,Yu=new L,Qn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(oo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(Yu)),this.expandByPoint(oo.copy(e.center).sub(Yu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gx=0,mi=new Ge,Ju=new Jt,la=new L,oi=new li,co=new li,ji=new L,Gc=new L,Vc=new L,ht=class i extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ux(e)?vr:xr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,n){return mi.makeTranslation(e,t,n),this.applyMatrix4(mi),this}scale(e,t,n){return mi.makeScale(e,t,n),this.applyMatrix4(mi),this}lookAt(e){return Ju.lookAt(e),Ju.updateMatrix(),this.applyMatrix4(Ju.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(la).negate(),this.translate(la.x,la.y,la.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Be(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(Gc.addVectors(this.boundingBox.min,oi.min),Vc.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Gc),this.boundingBox.expandByPoint(Vc)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];co.setFromBufferAttribute(o),this.morphTargetsRelative?(Gc.addVectors(oi.min,co.min),Vc.addVectors(oi.max,co.max),oi.expandByPoint(Gc),oi.expandByPoint(Vc)):(oi.expandByPoint(co.min),oi.expandByPoint(co.max))}oi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ji.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ji));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ji.fromBufferAttribute(o,l),c&&(la.fromBufferAttribute(e,l),ji.add(la)),s=Math.max(s,n.distanceToSquared(ji))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new L,c[C]=new L;let h=new L,u=new L,d=new L,f=new pe,m=new pe,b=new pe,g=new L,p=new L;function x(C,R,P){l[C]=l[R]=l[P]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,R),b.fromBufferAttribute(r,P),u.sub(h),d.sub(h),m.sub(f),b.sub(f);let D=1/(m.x*b.y-b.x*m.y);isFinite(D)&&(g.copy(u).multiplyScalar(b.y).addScaledVector(d,-m.y).multiplyScalar(D),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-b.x).multiplyScalar(D),o[C].add(g),o[R].add(g),o[P].add(g),c[C].add(p),c[R].add(p),c[P].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,R=y.length;C<R;++C){let P=y[C],D=P.start,U=P.count;for(let z=D,W=Math.min(e.count,D+U);z<W;z+=3)x(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let _=new L,w=new L,M=new L,v=new L;function T(C){M.fromBufferAttribute(s,C),v.copy(M);let R=o[C];_.copy(R),_.sub(M.multiplyScalar(M.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(v.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(v,_).normalize()),w.crossVectors(v,R);let D=w.dot(c[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,D)}for(let C=0,R=n.count;C<R;++C)l[C]&&T(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ji.fromBufferAttribute(e,t),ji.normalize(),e.setXYZ(t,ji.x,ji.y,ji.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new ln(d,h,u)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jd,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Fi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var jn=new L,Hs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Nh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.applyMatrix4(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.applyNormalMatrix(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.transformDirection(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){To("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ln(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){To("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zd(e,this.data.array)}},Zu=new L,Vx=new L,Wx=new at,Pi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zu.subVectors(n,t).cross(Vx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Zu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wx.getNormalMatrix(e),s=this.coplanarPoint(Zu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qx=0,Nn=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=Oa,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ad,this.blendDst=Rd,this.blendEquation=Nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=P0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xl,this.stencilZFail=xl,this.stencilZPass=xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Pi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gs=class extends Nn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ha,lo=new L,ua=new L,da=new L,fa=new pe,ho=new pe,H0=new Ge,Wc=new L,uo=new L,qc=new L,_m=new pe,$u=new pe,ym=new pe,yr=class extends Jt{constructor(e=new Gs){if(super(),this.isSprite=!0,this.type="Sprite",ha===void 0){ha=new ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _r(t,5);ha.setIndex([0,1,2,0,2,3]),ha.setAttribute("position",new Hs(n,3,0,!1)),ha.setAttribute("uv",new Hs(n,2,3,!1))}this.geometry=ha,this.material=e,this.center=new pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&et('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ua.setFromMatrixScale(this.matrixWorld),H0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),da.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ua.multiplyScalar(-da.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Xc(Wc.set(-.5,-.5,0),da,a,ua,s,r),Xc(uo.set(.5,-.5,0),da,a,ua,s,r),Xc(qc.set(.5,.5,0),da,a,ua,s,r),_m.set(0,0),$u.set(1,0),ym.set(1,1);let o=e.ray.intersectTriangle(Wc,uo,qc,!1,lo);if(o===null&&(Xc(uo.set(-.5,.5,0),da,a,ua,s,r),$u.set(0,1),o=e.ray.intersectTriangle(Wc,qc,uo,!1,lo),o===null))return;let c=e.ray.origin.distanceTo(lo);c<e.near||c>e.far||t.push({distance:c,point:lo.clone(),uv:Ea.getInterpolation(lo,Wc,uo,qc,_m,$u,ym,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Xc(i,e,t,n,s,r){fa.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ho.x=r*fa.x-s*fa.y,ho.y=s*fa.x+r*fa.y):ho.copy(fa),i.copy(e),i.x+=ho.x,i.y+=ho.y,i.applyMatrix4(H0)}var vs=new L,Qu=new L,jc=new L,Kc=new L,Mr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vs.copy(this.origin).addScaledVector(this.direction,t),vs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qu.copy(e).add(t).multiplyScalar(.5),jc.copy(t).sub(e).normalize(),Kc.copy(this.origin).sub(Qu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(jc),o=Kc.dot(this.direction),c=-Kc.dot(jc),l=Kc.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Qu).addScaledVector(jc,d),f}intersectSphere(e,t){if(e.radius<0)return null;vs.subVectors(e.center,this.origin);let n=vs.dot(this.direction),s=vs.dot(vs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vs)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,b=t.y-a.y,g=t.z-a.z,p=n.x-a.x,x=n.y-a.y,y=n.z-a.z,_=Math.abs(c),w=Math.abs(l),M=Math.abs(h),v,T,C,R,P,D,U,z,W,Y,k,ie;if(_>=w&&_>=M?(C=c,D=u,W=m,ie=p,c>=0?(v=l,T=h,R=d,P=f,U=b,z=g,Y=x,k=y):(v=h,T=l,R=f,P=d,U=g,z=b,Y=y,k=x)):w>=M?(C=l,D=d,W=b,ie=x,l>=0?(v=h,T=c,R=f,P=u,U=g,z=m,Y=y,k=p):(v=c,T=h,R=u,P=f,U=m,z=g,Y=p,k=y)):(C=h,D=f,W=g,ie=y,h>=0?(v=c,T=l,R=u,P=d,U=m,z=b,Y=p,k=x):(v=l,T=c,R=d,P=u,U=b,z=m,Y=x,k=p)),C===0)return null;let O=v/C,G=T/C,K=1/C,fe=R-O*D,he=P-G*D,q=U-O*W,xe=z-G*W,we=Y-O*ie,Ae=k-G*ie,_e=we*xe-Ae*q,ze=fe*Ae-he*we,ct=q*he-xe*fe;if(s){if(_e<0||ze<0||ct<0)return null}else if((_e<0||ze<0||ct<0)&&(_e>0||ze>0||ct>0))return null;let Fe=_e+ze+ct;if(Fe===0)return null;let Je=K*(_e*D+ze*W+ct*ie);return(Fe>0?Je<0:Je>0)?null:this.at(Je/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Mm=new Ge,ur=new Mr,Yc=new Qn,Sm=new L,Jc=new L,Zc=new L,$c=new L,wm=new L,Tm=new L,Em=new L,Qc=new pe,el=new pe,tl=new pe,ed=new gt,nl=new gt,Am=new L,il=new L,Xe=class extends Jt{constructor(e=new ht,t=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){nl.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(ed.fromBufferAttribute(a[l],t),o?nl.addScaledVector(ed,u):nl.addScaledVector(ed.sub(n),u))}n.add(nl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yc.copy(n.boundingSphere),Yc.applyMatrix4(r),ur.copy(e.ray).recast(e.near),!(Yc.containsPoint(ur.origin)===!1&&(ur.intersectSphere(Yc,Sm)===null||ur.origin.distanceToSquared(Sm)>(e.far-e.near)**2))&&(Mm.copy(r).invert(),ur.copy(e.ray).applyMatrix4(Mm),!(n.boundingBox!==null&&ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ur)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=x,w=y;_<w;_+=3){let M=o.getX(_),v=o.getX(_+1),T=o.getX(_+2);s=sl(this,p,e,n,l,h,u,M,v,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let x=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);s=sl(this,a,e,n,l,h,u,x,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=x,w=y;_<w;_+=3){let M=_,v=_+1,T=_+2;s=sl(this,p,e,n,l,h,u,M,v,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let x=g,y=g+1,_=g+2;s=sl(this,a,e,n,l,h,u,x,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Xx(i,e,t,n,s,r,a,o){let c;if(e.side===Rn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ns,o),c===null)return null;il.copy(o),il.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(il);return l<t.near||l>t.far?null:{distance:l,point:il.clone(),object:i}}function sl(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Jc),i.getVertexAttribute("position",c,Zc),i.getVertexAttribute("position",l,$c);let h=Xx(i,e,t,n,Jc,Zc,$c,Am);if(h){let u=new L;Ea.getBarycoord(Am,Jc,Zc,$c,u),s&&(i.getVertexAttribute("uv",o,Qc),i.getVertexAttribute("uv",c,el),i.getVertexAttribute("uv",l,tl),h.uv=new pe().addScaledVector(Qc,u.x).addScaledVector(el,u.y).addScaledVector(tl,u.z)),r&&(i.getVertexAttribute("uv1",o,Qc),i.getVertexAttribute("uv1",c,el),i.getVertexAttribute("uv1",l,tl),h.uv1=new pe().addScaledVector(Qc,u.x).addScaledVector(el,u.y).addScaledVector(tl,u.z)),a&&(i.getVertexAttribute("normal",o,wm),i.getVertexAttribute("normal",c,Tm),i.getVertexAttribute("normal",l,Em),h.normal=new L().addScaledVector(wm,u.x).addScaledVector(Tm,u.y).addScaledVector(Em,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new L,materialIndex:0};Ea.getNormal(Jc,Zc,$c,d.normal),h.face=d,h.barycoord=u}return h}var fo=new gt,Rm=new gt,Cm=new gt,Pm=new gt,po=new gt,rl=new L,td=new Qn,Im=new Ge,nd=new Mr,Ro=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ld,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rl),this.boundingBox.expandByPoint(rl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rl),this.boundingSphere.expandByPoint(rl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),td.copy(this.boundingSphere),td.applyMatrix4(s),e.ray.intersectsSphere(td)!==!1&&(Im.copy(s).invert(),nd.copy(e.ray).applyMatrix4(Im),!(this.boundingBox!==null&&nd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,nd)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(po.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,po),n.x=po.x,n.y=po.y,n.z=po.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ld?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===E0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Rm.fromBufferAttribute(s.attributes.skinIndex,e),Cm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(fo.copy(t),t.set(0,0,0,0)):(fo.set(t.x,t.y,t.z,1),t.set(0,0,0)),fo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Cm.getComponent(r);if(a!==0){let o=Rm.getComponent(r);Pm.copy(fo).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Pm,a)}}return t.isVector4&&(t.w=fo.w),t.applyMatrix4(this.bindMatrixInverse)}},Aa=class extends Jt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ss=class extends gn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=kt,h=kt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Lm=new Ge,jx=new Ge,Co=class i{constructor(e=[],t=[]){this.uuid=Fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:jx;Lm.multiplyMatrices(o,t[r]),Lm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ss(t,e,e,Kn,kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ke("Skeleton: No bone found with UUID:",r),a=new Aa),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Tn=class extends ln{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pa=new Ge,Dm=new Ge,al=[],Nm=new li,Kx=new Ge,mo=new Xe,go=new Qn,Ii=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pa),Nm.copy(e.boundingBox).applyMatrix4(pa),this.boundingBox.union(Nm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pa),go.copy(e.boundingSphere).applyMatrix4(pa),this.boundingSphere.union(go)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(mo.geometry=this.geometry,mo.material=this.material,mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),go.copy(this.boundingSphere),go.applyMatrix4(n),e.ray.intersectsSphere(go)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pa),Dm.multiplyMatrices(n,pa),mo.matrixWorld=Dm,mo.raycast(e,al);for(let a=0,o=al.length;a<o;a++){let c=al[a];c.instanceId=r,c.object=this,t.push(c)}al.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ss(new Float32Array(s*this.count),s,this.count,eh,kn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},dr=new Qn,Yx=new pe(.5,.5),ol=new L,Vs=class{constructor(e=new Pi,t=new Pi,n=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],b=r[9],g=r[10],p=r[11],x=r[12],y=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-a,f-h,p-m,w-x).normalize(),s[1].setComponents(l+a,f+h,p+m,w+x).normalize(),s[2].setComponents(l+o,f+u,p+b,w+y).normalize(),s[3].setComponents(l-o,f-u,p-b,w-y).normalize(),n)s[4].setComponents(c,d,g,_).normalize(),s[5].setComponents(l-c,f-d,p-g,w-_).normalize();else if(s[4].setComponents(l-c,f-d,p-g,w-_).normalize(),t===gi)s[5].setComponents(l+c,f+d,p+g,w+_).normalize();else if(t===ya)s[5].setComponents(c,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){dr.center.set(0,0,0);let t=Yx.distanceTo(e.center);return dr.radius=.7071067811865476+t,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ol.x=s.normal.x>0?e.max.x:e.min.x,ol.y=s.normal.y>0?e.max.y:e.min.y,ol.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fm=new Ge,Cl=class i{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Fm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vs),n[s].setFromProjectionMatrix(Fm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ra=class extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pl=new L,Il=new L,Um=new Ge,bo=new Mr,cl=new Qn,id=new L,km=new L,Sr=class extends Jt{constructor(e=new ht,t=new Ra){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Pl.fromBufferAttribute(t,s-1),Il.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Pl.distanceTo(Il);e.setAttribute("lineDistance",new Be(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,e.ray.intersectsSphere(cl)===!1)return;Um.copy(s).invert(),bo.copy(e.ray).applyMatrix4(Um);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let b=f,g=m-1;b<g;b+=l){let p=h.getX(b),x=h.getX(b+1),y=ll(this,e,bo,c,p,x,b);y&&t.push(y)}if(this.isLineLoop){let b=h.getX(m-1),g=h.getX(f),p=ll(this,e,bo,c,b,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let b=f,g=m-1;b<g;b+=l){let p=ll(this,e,bo,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=ll(this,e,bo,c,m-1,f,m-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ll(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Pl.fromBufferAttribute(o,s),Il.fromBufferAttribute(o,r),t.distanceSqToSegment(Pl,Il,id,km)>n)return;id.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(id);if(!(l<e.near||l>e.far))return{distance:l,point:km.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Om=new L,Bm=new L,Po=class extends Sr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Om.fromBufferAttribute(t,s),Bm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Om.distanceTo(Bm);e.setAttribute("lineDistance",new Be(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Io=class extends Sr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ca=class extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zm=new Ge,pd=new Mr,hl=new Qn,ul=new L,wr=class extends Jt{constructor(e=new ht,t=new Ca){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,e.ray.intersectsSphere(hl)===!1)return;zm.copy(s).invert(),pd.copy(e.ray).applyMatrix4(zm);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,b=f;m<b;m++){let g=l.getX(m);ul.fromBufferAttribute(u,g),Hm(ul,g,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,b=f;m<b;m++)ul.fromBufferAttribute(u,m),Hm(ul,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hm(i,e,t,n,s,r,a){let o=pd.distanceSqToPoint(i);if(o<t){let c=new L;pd.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Lo=class extends gn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=kt,this.minFilter=kt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new br(Object.assign({},e.image)),this}};var Do=class extends gn{constructor(e=[],t=Is,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hi=class extends gn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ws=class extends gn{constructor(e,t,n=Di,s,r,a,o=kt,c=kt,l,h=Ji,u=1){if(h!==Ji&&h!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},No=class extends ws{constructor(e,t=Di,n=Is,s,r,a=kt,o=kt,c,l=Ji){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fo=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xi=class i extends ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2));function m(b,g,p,x,y,_,w,M,v,T,C){let R=_/v,P=w/T,D=_/2,U=w/2,z=M/2,W=v+1,Y=T+1,k=0,ie=0,O=new L;for(let G=0;G<Y;G++){let K=G*P-U;for(let fe=0;fe<W;fe++){let he=fe*R-D;O[b]=he*x,O[g]=K*y,O[p]=z,l.push(O.x,O.y,O.z),O[b]=0,O[g]=0,O[p]=M>0?1:-1,h.push(O.x,O.y,O.z),u.push(fe/v),u.push(1-G/T),k+=1}}for(let G=0;G<T;G++)for(let K=0;K<v;K++){let fe=d+K+W*G,he=d+K+W*(G+1),q=d+(K+1)+W*(G+1),xe=d+(K+1)+W*G;c.push(fe,he,xe),c.push(he,q,xe),ie+=6}o.addGroup(f,ie,C),f+=ie,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Uo=class i extends ht{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,m=n*2+r,b=s+1,g=new L,p=new L;for(let x=0;x<=m;x++){let y=0,_=0,w=0,M=0;if(x<=n){let C=x/n,R=C*Math.PI/2;_=-h-e*Math.cos(R),w=e*Math.sin(R),M=-e*Math.cos(R),y=C*u}else if(x<=n+r){let C=(x-n)/r;_=-h+C*t,w=e,M=0,y=u+C*d}else{let C=(x-n-r)/n,R=C*Math.PI/2;_=h+e*Math.sin(R),w=e*Math.cos(R),M=e*Math.sin(R),y=u+d+C*u}let v=Math.max(0,Math.min(1,y/f)),T=0;x===0?T=-.5/s:x===m&&(T=.5/s);for(let C=0;C<=s;C++){let R=C/s,P=R*Math.PI*2,D=Math.sin(P),U=Math.cos(P);p.x=-w*U,p.y=_,p.z=w*D,o.push(p.x,p.y,p.z),g.set(-w*U,M,w*D),g.normalize(),c.push(g.x,g.y,g.z),l.push(R+T,v)}if(x>0){let C=(x-1)*b;for(let R=0;R<s;R++){let P=C+R,D=C+R+1,U=x*b+R,z=x*b+R+1;a.push(P,D,U),a.push(D,z,U)}}}this.setIndex(a),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ko=class i extends ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new L,h=new pe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(o,3)),this.setAttribute("uv",new Be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},En=class i extends ht{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,b=[],g=n/2,p=0;x(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(f,2));function x(){let _=new L,w=new L,M=0,v=(t-e)/n;for(let T=0;T<=r;T++){let C=[],R=T/r,P=R*(t-e)+e;for(let D=0;D<=s;D++){let U=D/s,z=U*c+o,W=Math.sin(z),Y=Math.cos(z);w.x=P*W,w.y=-R*n+g,w.z=P*Y,u.push(w.x,w.y,w.z),_.set(W,v,Y).normalize(),d.push(_.x,_.y,_.z),f.push(U,1-R),C.push(m++)}b.push(C)}for(let T=0;T<s;T++)for(let C=0;C<r;C++){let R=b[C][T],P=b[C+1][T],D=b[C+1][T+1],U=b[C][T+1];(e>0||C!==0)&&(h.push(R,P,U),M+=3),(t>0||C!==r-1)&&(h.push(P,D,U),M+=3)}l.addGroup(p,M,0),p+=M}function y(_){let w=m,M=new pe,v=new L,T=0,C=_===!0?e:t,R=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),m++;let P=m;for(let D=0;D<=s;D++){let z=D/s*c+o,W=Math.cos(z),Y=Math.sin(z);v.x=C*Y,v.y=g*R,v.z=C*W,u.push(v.x,v.y,v.z),d.push(0,R,0),M.x=W*.5+.5,M.y=Y*.5*R+.5,f.push(M.x,M.y),m++}for(let D=0;D<s;D++){let U=w+D,z=P+D;_===!0?h.push(z,z+1,U):h.push(z+1,z,U),T+=3}l.addGroup(p,T,_===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$i=class i extends En{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ll=class i extends ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(r.slice(),3)),this.setAttribute("uv",new Be(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let y=new L,_=new L,w=new L;for(let M=0;M<t.length;M+=3)f(t[M+0],y),f(t[M+1],_),f(t[M+2],w),c(y,_,w,x)}function c(x,y,_,w){let M=w+1,v=[];for(let T=0;T<=M;T++){v[T]=[];let C=x.clone().lerp(_,T/M),R=y.clone().lerp(_,T/M),P=M-T;for(let D=0;D<=P;D++)D===0&&T===M?v[T][D]=C:v[T][D]=C.clone().lerp(R,D/P)}for(let T=0;T<M;T++)for(let C=0;C<2*(M-T)-1;C++){let R=Math.floor(C/2);C%2===0?(d(v[T][R+1]),d(v[T+1][R]),d(v[T][R])):(d(v[T][R+1]),d(v[T+1][R+1]),d(v[T+1][R]))}}function l(x){let y=new L;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(x),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let x=new L;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let _=g(x)/2/Math.PI+.5,w=p(x)/Math.PI+.5;a.push(_,1-w)}m(),u()}function u(){for(let x=0;x<a.length;x+=6){let y=a[x+0],_=a[x+2],w=a[x+4],M=Math.max(y,_,w),v=Math.min(y,_,w);M>.9&&v<.1&&(y<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,y){let _=x*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function m(){let x=new L,y=new L,_=new L,w=new L,M=new pe,v=new pe,T=new pe;for(let C=0,R=0;C<r.length;C+=9,R+=6){x.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),M.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),T.set(a[R+4],a[R+5]),w.copy(x).add(y).add(_).divideScalar(3);let P=g(w);b(M,R+0,x,P),b(v,R+2,y,P),b(T,R+4,_,P)}}function b(x,y,_,w){w<0&&x.x===1&&(a[y]=x.x-1),_.x===0&&_.z===0&&(a[y]=w/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new pe:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],a=[],o=new L,c=new Ge;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ut(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ut(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Pa=class extends ui{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Dl=class extends Pa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $d(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Gm=new L,Vm=new L,sd=new $d,rd=new $d,ad=new $d,Un=class extends ui{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Vm.subVectors(s[0],s[1]).add(s[0]),l=Vm);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Gm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Gm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),m<1e-4&&(m=b),g<1e-4&&(g=b),sd.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,b,g),rd.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,b,g),ad.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,b,g)}else this.curveType==="catmullrom"&&(sd.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),rd.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ad.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(sd.calc(c),rd.calc(c),ad.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Jx(i,e){let t=1-i;return t*t*e}function Zx(i,e){return 2*(1-i)*i*e}function $x(i,e){return i*i*e}function Mo(i,e,t,n){return Jx(i,e)+Zx(i,t)+$x(i,n)}function Qx(i,e){let t=1-i;return t*t*t*e}function ev(i,e){let t=1-i;return 3*t*t*i*e}function tv(i,e){return 3*(1-i)*i*i*e}function nv(i,e){return i*i*i*e}function So(i,e,t,n,s){return Qx(i,e)+ev(i,t)+tv(i,n)+nv(i,s)}var Oo=class extends ui{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(So(e,s.x,r.x,a.x,o.x),So(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nl=class extends ui{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(So(e,s.x,r.x,a.x,o.x),So(e,s.y,r.y,a.y,o.y),So(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends ui{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fl=class extends ui{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends ui{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Mo(e,s.x,r.x,a.x),Mo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends ui{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Mo(e,s.x,r.x,a.x),Mo(e,s.y,r.y,a.y),Mo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Wm(o,c.x,l.x,h.x,u.x),Wm(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},Ul=Object.freeze({__proto__:null,ArcCurve:Dl,CatmullRomCurve3:Un,CubicBezierCurve:Oo,CubicBezierCurve3:Nl,EllipseCurve:Pa,LineCurve:Bo,LineCurve3:Fl,QuadraticBezierCurve:zo,QuadraticBezierCurve3:Ho,SplineCurve:Go}),kl=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ul[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ul[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Vo=class extends kl{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Bo(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new zo(this.currentPoint.clone(),new pe(e,t),new pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Oo(this.currentPoint.clone(),new pe(e,t),new pe(n,s),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Go(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Pa(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ia=class extends Vo{constructor(e){super(e),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Vo().fromJSON(s))}return this}};function iv(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=G0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=cv(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<o&&(o=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Wo(r,a,t,o,c,l,0),a}function G0(i,e,t,n,s){let r;if(s===vv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=qm(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=qm(a/n|0,i[a],i[a+1],r);return r&&La(r,r.next)&&(Xo(r),r=r.next),r}function Tr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(La(t,t.next)||sn(t.prev,t,t.next)===0)){if(Xo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Wo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&fv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?rv(i,n,s,r):sv(i)){e.push(c.i,i.i,l.i),Xo(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=av(Tr(i),e),Wo(i,e,t,n,s,r,2)):a===2&&ov(i,e,t,n,s,r):Wo(Tr(i),e,t,n,s,r,1);break}}}function sv(i){let e=i.prev,t=i,n=i.next;if(sn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&xo(s,o,r,c,a,l,m.x,m.y)&&sn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function rv(i,e,t,n){let s=i.prev,r=i,a=i.next;if(sn(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),m=Math.min(h,u,d),b=Math.max(o,c,l),g=Math.max(h,u,d),p=md(f,m,e,t,n),x=md(b,g,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=x;){if(y.x>=f&&y.x<=b&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&xo(o,h,c,u,l,d,y.x,y.y)&&sn(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=b&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&xo(o,h,c,u,l,d,_.x,_.y)&&sn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=b&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&xo(o,h,c,u,l,d,y.x,y.y)&&sn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=b&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&xo(o,h,c,u,l,d,_.x,_.y)&&sn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function av(i,e){let t=i;do{let n=t.prev,s=t.next.next;!La(n,s)&&W0(n,t,t.next,s)&&qo(n,s)&&qo(s,n)&&(e.push(n.i,t.i,s.i),Xo(t),Xo(t.next),t=i=s),t=t.next}while(t!==i);return Tr(t)}function ov(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gv(a,o)){let c=q0(a,o);a=Tr(a,a.next),c=Tr(c,c.next),Wo(a,e,t,n,s,r,0),Wo(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function cv(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=G0(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(mv(l))}s.sort(lv);for(let r=0;r<s.length;r++)t=hv(s[r],t);return t}function lv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function hv(i,e){let t=uv(i,e);if(!t)return e;let n=q0(t,i);return Tr(n,n.next),Tr(t,t.next)}function uv(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(La(i,t))return t;do{if(La(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&V0(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);qo(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&dv(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function dv(i,e){return sn(i.prev,i,e.prev)<0&&sn(e.next,i,i.next)<0}function fv(i,e,t,n){let s=i;do s.z===0&&(s.z=md(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pv(s)}function pv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function md(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function mv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function V0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function xo(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&V0(i,e,t,n,s,r,a,o)}function gv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!bv(i,e)&&(qo(i,e)&&qo(e,i)&&xv(i,e)&&(sn(i.prev,i,e.prev)||sn(i,e.prev,e))||La(i,e)&&sn(i.prev,i,i.next)>0&&sn(e.prev,e,e.next)>0)}function sn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function La(i,e){return i.x===e.x&&i.y===e.y}function W0(i,e,t,n){let s=fl(sn(i,e,t)),r=fl(sn(i,e,n)),a=fl(sn(t,n,i)),o=fl(sn(t,n,e));return!!(s!==r&&a!==o||s===0&&dl(i,t,e)||r===0&&dl(i,n,e)||a===0&&dl(t,i,n)||o===0&&dl(t,e,n))}function dl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fl(i){return i>0?1:i<0?-1:0}function bv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&W0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function qo(i,e){return sn(i.prev,i,i.next)<0?sn(i,e,i.next)>=0&&sn(i,i.prev,e)>=0:sn(i,e,i.prev)<0||sn(i,i.next,e)<0}function xv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function q0(i,e){let t=gd(i.i,i.x,i.y),n=gd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qm(i,e,t,n){let s=gd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var bd=class{static triangulate(e,t,n=2){return iv(e,t,n)}},fr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Xm(e),jm(n,e);let a=e.length;t.forEach(Xm);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,jm(n,t[c]);let o=bd.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Xm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function jm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var jo=class i extends ht{constructor(e=new Ia([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Be(s,3)),this.setAttribute("uv",new Be(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:_v,y,_=!1,w,M,v,T;if(p){y=p.getSpacedPoints(h),_=!0,d=!1;let Z=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(h,Z),M=new L,v=new L,T=new L}d||(g=0,f=0,m=0,b=0);let C=o.extractPoints(l),R=C.shape,P=C.holes;!fr.isClockWise(R)&&(R=R.reverse());for(let Z=0,oe=P.length;Z<oe;Z++){let se=P[Z];fr.isClockWise(se)&&(P[Z]=se.reverse())}function U(Z){let se=10000000000000001e-36,me=Z[0];for(let ce=1;ce<=Z.length;ce++){let Ne=ce%Z.length,Te=Z[Ne],He=Te.x-me.x,je=Te.y-me.y,Qe=He*He+je*je,B=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(me.x),Math.abs(me.y)),At=se*B*B;if(Qe<=At){Z.splice(Ne,1),ce--;continue}me=Te}}U(R),P.forEach(U);let z=P.length,W=R;for(let Z=0;Z<z;Z++){let oe=P[Z];R=R.concat(oe)}function Y(Z,oe,se){return oe||et("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(oe,se)}let k=R.length;function ie(Z,oe,se){let me,ce,Ne,Te=Z.x-oe.x,He=Z.y-oe.y,je=se.x-Z.x,Qe=se.y-Z.y,B=Te*Te+He*He,At=Te*Qe-He*je;if(Math.abs(At)>Number.EPSILON){let Ye=Math.sqrt(B),Tt=Math.sqrt(je*je+Qe*Qe),X=oe.x-He/Ye,ue=oe.y+Te/Ye,ae=se.x-Qe/Tt,de=se.y+je/Tt,E=((ae-X)*Qe-(de-ue)*je)/(Te*Qe-He*je);me=X+Te*E-Z.x,ce=ue+He*E-Z.y;let S=me*me+ce*ce;if(S<=2)return new pe(me,ce);Ne=Math.sqrt(S/2)}else{let Ye=!1;Te>Number.EPSILON?je>Number.EPSILON&&(Ye=!0):Te<-Number.EPSILON?je<-Number.EPSILON&&(Ye=!0):Math.sign(He)===Math.sign(Qe)&&(Ye=!0),Ye?(me=-He,ce=Te,Ne=Math.sqrt(B)):(me=Te,ce=He,Ne=Math.sqrt(B/2))}return new pe(me/Ne,ce/Ne)}let O=[];for(let Z=0,oe=W.length,se=oe-1,me=Z+1;Z<oe;Z++,se++,me++)se===oe&&(se=0),me===oe&&(me=0),O[Z]=ie(W[Z],W[se],W[me]);let G=[],K,fe=O.concat();for(let Z=0,oe=z;Z<oe;Z++){let se=P[Z];K=[];for(let me=0,ce=se.length,Ne=ce-1,Te=me+1;me<ce;me++,Ne++,Te++)Ne===ce&&(Ne=0),Te===ce&&(Te=0),K[me]=ie(se[me],se[Ne],se[Te]);G.push(K),fe=fe.concat(K)}let he;if(g===0)he=fr.triangulateShape(W,P);else{let Z=[],oe=[];for(let se=0;se<g;se++){let me=se/g,ce=f*Math.cos(me*Math.PI/2),Ne=m*Math.sin(me*Math.PI/2)+b;for(let Te=0,He=W.length;Te<He;Te++){let je=Y(W[Te],O[Te],Ne);ze(je.x,je.y,-ce),me===0&&Z.push(je)}for(let Te=0,He=z;Te<He;Te++){let je=P[Te];K=G[Te];let Qe=[];for(let B=0,At=je.length;B<At;B++){let Ye=Y(je[B],K[B],Ne);ze(Ye.x,Ye.y,-ce),me===0&&Qe.push(Ye)}me===0&&oe.push(Qe)}}he=fr.triangulateShape(Z,oe)}let q=he.length,xe=m+b;for(let Z=0;Z<k;Z++){let oe=d?Y(R[Z],fe[Z],xe):R[Z];_?(v.copy(w.normals[0]).multiplyScalar(oe.x),M.copy(w.binormals[0]).multiplyScalar(oe.y),T.copy(y[0]).add(v).add(M),ze(T.x,T.y,T.z)):ze(oe.x,oe.y,0)}for(let Z=1;Z<=h;Z++)for(let oe=0;oe<k;oe++){let se=d?Y(R[oe],fe[oe],xe):R[oe];_?(v.copy(w.normals[Z]).multiplyScalar(se.x),M.copy(w.binormals[Z]).multiplyScalar(se.y),T.copy(y[Z]).add(v).add(M),ze(T.x,T.y,T.z)):ze(se.x,se.y,u/h*Z)}for(let Z=g-1;Z>=0;Z--){let oe=Z/g,se=f*Math.cos(oe*Math.PI/2),me=m*Math.sin(oe*Math.PI/2)+b;for(let ce=0,Ne=W.length;ce<Ne;ce++){let Te=Y(W[ce],O[ce],me);ze(Te.x,Te.y,u+se)}for(let ce=0,Ne=P.length;ce<Ne;ce++){let Te=P[ce];K=G[ce];for(let He=0,je=Te.length;He<je;He++){let Qe=Y(Te[He],K[He],me);_?ze(Qe.x,Qe.y+y[h-1].y,y[h-1].x+se):ze(Qe.x,Qe.y,u+se)}}}we(),Ae();function we(){let Z=s.length/3;if(d){let oe=0,se=k*oe;for(let me=0;me<q;me++){let ce=he[me];ct(ce[2]+se,ce[1]+se,ce[0]+se)}oe=h+g*2,se=k*oe;for(let me=0;me<q;me++){let ce=he[me];ct(ce[0]+se,ce[1]+se,ce[2]+se)}}else{for(let oe=0;oe<q;oe++){let se=he[oe];ct(se[2],se[1],se[0])}for(let oe=0;oe<q;oe++){let se=he[oe];ct(se[0]+k*h,se[1]+k*h,se[2]+k*h)}}n.addGroup(Z,s.length/3-Z,0)}function Ae(){let Z=s.length/3,oe=0;_e(W,oe),oe+=W.length;for(let se=0,me=P.length;se<me;se++){let ce=P[se];_e(ce,oe),oe+=ce.length}n.addGroup(Z,s.length/3-Z,1)}function _e(Z,oe){let se=Z.length;for(;--se>=0;){let me=se,ce=se-1;ce<0&&(ce=Z.length-1);for(let Ne=0,Te=h+g*2;Ne<Te;Ne++){let He=k*Ne,je=k*(Ne+1),Qe=oe+me+He,B=oe+ce+He,At=oe+ce+je,Ye=oe+me+je;Fe(Qe,B,At,Ye)}}}function ze(Z,oe,se){c.push(Z),c.push(oe),c.push(se)}function ct(Z,oe,se){Je(Z),Je(oe),Je(se);let me=s.length/3,ce=x.generateTopUV(n,s,me-3,me-2,me-1);Me(ce[0]),Me(ce[1]),Me(ce[2])}function Fe(Z,oe,se,me){Je(Z),Je(oe),Je(me),Je(oe),Je(se),Je(me);let ce=s.length/3,Ne=x.generateSideWallUV(n,s,ce-6,ce-3,ce-2,ce-1);Me(Ne[0]),Me(Ne[1]),Me(Ne[3]),Me(Ne[1]),Me(Ne[2]),Me(Ne[3])}function Je(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function Me(Z){r.push(Z.x),r.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return yv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ul[s.type]().fromJSON(s)),new i(n,e.options)}},_v={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new pe(r,a),new pe(o,c),new pe(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],b=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new pe(a,1-c),new pe(l,1-u),new pe(d,1-m),new pe(b,1-p)]:[new pe(o,1-c),new pe(h,1-u),new pe(f,1-m),new pe(g,1-p)]}};function yv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Er=class i extends Ll{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ws=class i extends ht{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new L,d=new pe,f=new L,m=new L,b=new L,g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,b.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:b.normalize(),c.push(b.x,b.y,b.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),c.push(f.x,f.y,f.z),b.copy(m)}for(let x=0;x<=t;x++){let y=n+x*h*s,_=Math.sin(y),w=Math.cos(y);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*_,u.y=e[M].y,u.z=e[M].x*w,a.push(u.x,u.y,u.z),d.x=x/t,d.y=M/(e.length-1),o.push(d.x,d.y);let v=c[3*M+0]*_,T=c[3*M+1],C=c[3*M+0]*w;l.push(v,T,C)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let _=y+x*e.length,w=_,M=_+e.length,v=_+e.length+1,T=_+1;r.push(w,M,T),r.push(v,T,M)}this.setIndex(r),this.setAttribute("position",new Be(a,3)),this.setAttribute("uv",new Be(o,2)),this.setAttribute("normal",new Be(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Qt=class i extends ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],m=[],b=[],g=[];for(let p=0;p<h;p++){let x=p*d-a;for(let y=0;y<l;y++){let _=y*u-r;m.push(_,-x,0),b.push(0,0,1),g.push(y/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let y=x+l*p,_=x+l*(p+1),w=x+1+l*(p+1),M=x+1+l*p;f.push(y,_,M),f.push(_,w,M)}this.setIndex(f),this.setAttribute("position",new Be(m,3)),this.setAttribute("normal",new Be(b,3)),this.setAttribute("uv",new Be(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Li=class i extends ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new L,d=new L,f=[],m=[],b=[],g=[];for(let p=0;p<=n;p++){let x=[],y=p/n,_=a+y*o,w=e*Math.cos(_),M=Math.sqrt(e*e-w*w),v=0;p===0&&a===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let C=T/t,R=s+C*r;u.x=-M*Math.cos(R),u.y=w,u.z=M*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),g.push(C+v,1-y),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let y=h[p][x+1],_=h[p][x],w=h[p+1][x],M=h[p+1][x+1];(p!==0||a>0)&&f.push(y,_,M),(p!==n-1||c<Math.PI)&&f.push(_,w,M)}this.setIndex(f),this.setAttribute("position",new Be(m,3)),this.setAttribute("normal",new Be(b,3)),this.setAttribute("uv",new Be(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fn=class i extends ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new L,f=new L,m=new L;for(let b=0;b<=n;b++){let g=a+b/n*o;for(let p=0;p<=s;p++){let x=p/s*r;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),l.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(p/s),u.push(b/n)}}for(let b=1;b<=n;b++)for(let g=1;g<=s;g++){let p=(s+1)*b+g-1,x=(s+1)*(b-1)+g-1,y=(s+1)*(b-1)+g,_=(s+1)*b+g;c.push(p,x,_),c.push(x,y,_)}this.setIndex(c),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ei=class i extends ht{constructor(e=new Ho(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,c=new L,l=new pe,h=new L,u=[],d=[],f=[],m=[];b(),this.setIndex(m),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(f,2));function b(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),x(),p()}function g(y){h=e.getPointAt(y/t,h);let _=a.normals[y],w=a.binormals[y];for(let M=0;M<=s;M++){let v=M/s*Math.PI*2,T=Math.sin(v),C=-Math.cos(v);c.x=C*_.x+T*w.x,c.y=C*_.y+T*w.y,c.z=C*_.z+T*w.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let w=(s+1)*(y-1)+(_-1),M=(s+1)*y+(_-1),v=(s+1)*y+_,T=(s+1)*(y-1)+_;m.push(w,M,T),m.push(M,v,T)}}function x(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)l.x=y/t,l.y=_/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ul[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ur(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Km(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Km(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function On(i){let e={};for(let t=0;t<i.length;t++){let n=Ur(i[t]);for(let s in n)e[s]=n[s]}return e}function Km(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Mv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var X0={clone:Ur,merge:On},Sv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ht=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sv,this.fragmentShader=wv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=Mv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new at().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ol=class extends Ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rt=class extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},en=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Qi=class extends Nn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=Yl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bl=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=R0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zl=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function vo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Tv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ym(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Ev(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var es=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hl=class extends es{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ud,endingEnd:ud}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dd:r=e,o=2*t-n;break;case fd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case dd:a=e,c=2*n-t;break;case fd:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),b=m*m,g=b*m,p=-d*g+2*d*b-d*m,x=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*b+.5*m,_=f*g-f*b;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+x*a[l+w]+y*a[c+w]+_*a[u+w];return r}},Gl=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Vl=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wl=class extends es{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),b=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*b+a[c+g]*m;return r}let d=o*2,f=e-1;for(let m=0;m!==o;++m){let b=a[l+m],g=a[c+m],p=f*d+m*2,x=u[p],y=u[p+1],_=e*d+m*2,w=h[_],M=h[_+1],v=Rv(n,t,x,w,s);r[m]=j0(v,b,y,M,g)}return r}};function j0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Av(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Rv(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=j0(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Av(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ti=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zs(t,this.TimeBufferType),this.values=zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zs(e.times,Array),values:zs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),vo(e.settings)&&(n.settings={inTangents:zs(e.settings.inTangents,Array),outTangents:zs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case mr:t=this.InterpolantFactoryMethodLinear;break;case bl:t=this.InterpolantFactoryMethodSmooth;break;case hd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return mr;case this.InterpolantFactoryMethodSmooth:return bl;case this.InterpolantFactoryMethodBezier:return hd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;vo(this.settings)&&(Jm(this.settings.inTangents,e),Jm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;vo(this.settings)&&(Zm(this.settings.inTangents,e),Zm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){et("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){et("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&fx(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){et("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let b=t[u+m];if(b!==t[d+m]||b!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,vo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=mr;var Ts=class extends ti{constructor(e,t,n){super(e,t,n)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=pr;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends ti{constructor(e,t,n,s){super(e,t,n,s)}};Ko.prototype.ValueTypeName="color";var Es=class extends ti{constructor(e,t,n,s){super(e,t,n,s)}};Es.prototype.ValueTypeName="number";var ql=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)ft.slerpFlat(r,0,a,l-o,a,l,c);return r}},As=class extends ti{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ql(this.times,this.values,this.getValueSize(),e)}};As.prototype.ValueTypeName="quaternion";As.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends ti{constructor(e,t,n){super(e,t,n)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=pr;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends ti{constructor(e,t,n,s){super(e,t,n,s)}};qs.prototype.ValueTypeName="vector";var Yo=class{constructor(e="",t=-1,n=[],s=A0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Pv(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ti.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Tv(c);c=Ym(c,1,h),l=Ym(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Es(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Cv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Es;case"vector":case"vector2":case"vector3":case"vector4":return qs;case"color":return Ko;case"quaternion":return As;case"bool":case"boolean":return Ts;case"string":return Rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Pv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Cv(i.type);if(i.times===void 0){let n=[],s=[];Ev(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),vo(i.settings)&&(t.settings={inTangents:zs(i.settings.inTangents,Float32Array),outTangents:zs(i.settings.outTangents,Float32Array)}),t}var Yi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&($m(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!$m(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function $m(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Xl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},K0=new Xl,ts=class{constructor(e){this.manager=e!==void 0?e:K0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ts.DEFAULT_MATERIAL_NAME="__DEFAULT";var _s={},xd=class extends Error{constructor(e,t){super(e),this.response=t}},Da=class extends ts{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Yi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(_s[e]!==void 0){_s[e].push({onLoad:t,onProgress:n,onError:s});return}_s[e]=[],_s[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=_s[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,b=0,g=new ReadableStream({start(p){x();function x(){u.read().then(({done:y,value:_})=>{if(y)p.close();else{b+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:b,total:f});for(let M=0,v=h.length;M<v;M++){let T=h[M];T.onProgress&&T.onProgress(w)}p.enqueue(_),x()}},y=>{p.error(y)})}}});return new Response(g)}else throw new xd(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Yi.add(`file:${e}`,l);let h=_s[e];delete _s[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=_s[e];if(h===void 0)throw this.manager.itemError(e),l;delete _s[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ma=new WeakMap,jl=class extends ts{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Yi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ma.get(a);u===void 0&&(u=[],ma.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Ma("img");function c(){h(),t&&t(this);let u=ma.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}ma.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Yi.remove(`image:${e}`);let d=ma.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}ma.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Yi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ar=class extends ts{constructor(e){super(e)}load(e,t,n,s){let r=new gn,a=new jl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Rr=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Cr=class extends Rr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},od=new Ge,Qm=new L,e0=new L,Na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Qm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qm),e0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(e0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){od.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(od,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ya||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(od)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pl=new L,ml=new ft,Ki=new L,Jo=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pl,ml,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,Ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(pl,ml,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,Ki.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Bs=new L,t0=new pe,n0=new pe,cn=class extends Jo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,t){return this.getViewBounds(e,t0,n0),t.subVectors(n0,t0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_o*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vd=class extends Na{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=gr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Pr=class extends Rr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new vd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_d=class extends Na{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},Ir=class extends Rr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _d}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ni=class extends Jo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yd=class extends Na{constructor(){super(new ni(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vi=class extends Rr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new yd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Cs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ps=class extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var cd=new WeakMap,Zo=class extends ts{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Yi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{cd.has(a)===!0?(s&&s(cd.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Yi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),cd.set(c,l),Yi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Yi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ga=-90,ba=1,Fa=class extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(ga,ba,e,t);s.layers=this.layers,this.add(s);let r=new cn(ga,ba,e,t);r.layers=this.layers,this.add(r);let a=new cn(ga,ba,e,t);a.layers=this.layers,this.add(a);let o=new cn(ga,ba,e,t);o.layers=this.layers,this.add(o);let c=new cn(ga,ba,e,t);c.layers=this.layers,this.add(c);let l=new cn(ga,ba,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Kl=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ef="\\[\\]\\.:\\/",Iv=new RegExp("["+ef+"]","g"),tf="[^"+ef+"]",Lv="[^"+ef.replace("\\.","")+"]",Dv=/((?:WC+[\/:])*)/.source.replace("WC",tf),Nv=/(WCOD+)?/.source.replace("WCOD",Lv),Fv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tf),Uv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tf),kv=new RegExp("^"+Dv+Nv+Fv+Uv+"$"),Ov=["material","materials","bones","map"],gl=["__proto__","constructor","prototype"],Md=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Iv,"")}static parseTrackName(e){let t=kv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ov.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(gl.includes(n)||gl.includes(t.objectIndex)||gl.includes(s)||gl.includes(r)){et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;et("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Md;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iT=new Float32Array(1);var Sd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var ys=Bv();function Bv(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function zv(i){Math.abs(i)>65504&&Ke("DataUtils.toHalfFloat(): Value out of range."),i=ut(i,-65504,65504),ys.floatView[0]=i;let e=ys.uint32View[0],t=e>>23&511;return ys.baseTable[t]+((e&8388607)>>ys.shiftTable[t])}function Hv(i){let e=i>>10;return ys.uint32View[0]=ys.mantissaTable[ys.offsetTable[e]+(i&1023)]+ys.exponentTable[e],ys.floatView[0]}var Ua=class{static toHalfFloat(e){return zv(e)}static fromHalfFloat(e){return Hv(e)}};function nf(i,e,t,n){let s=Gv(n);switch(t){case Hd:return i*e;case eh:return i*e/s.components*s.byteLength;case th:return i*e/s.components*s.byteLength;case Ks:return i*e*2/s.components*s.byteLength;case nh:return i*e*2/s.components*s.byteLength;case Gd:return i*e*3/s.components*s.byteLength;case Kn:return i*e*4/s.components*s.byteLength;case ih:return i*e*4/s.components*s.byteLength;case ec:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nc:case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rh:case oh:return Math.max(i,16)*Math.max(e,8)/4;case sh:case ah:return Math.max(i,8)*Math.max(e,8)/2;case ch:case lh:case uh:case dh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hh:case sc:case fh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ph:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case gh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _h:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Mh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Th:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ah:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Rh:case Ch:case Ph:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ih:case Lh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case rc:case Dh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gv(i){switch(i){case si:case kd:return{byteLength:1,components:1};case za:case Od:case xn:return{byteLength:2,components:1};case $l:case Ql:return{byteLength:2,components:4};case Di:case Zl:case kn:return{byteLength:4,components:1};case Bd:case zd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function gg(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Wv(i){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let b=d[f],g=d[m];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++f,d[f]=g)}d.length=f+1;for(let m=0,b=d.length;m<b;m++){let g=d[m];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var qv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xv=`#ifdef USE_ALPHAHASH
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
#endif`,jv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zv=`#ifdef USE_AOMAP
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
#endif`,$v=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qv=`#ifdef USE_BATCHING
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
#endif`,e_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s_=`#ifdef USE_IRIDESCENCE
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
#endif`,r_=`#ifdef USE_BUMPMAP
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
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,u_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,d_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,f_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,p_=`#define PI 3.141592653589793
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
} // validated`,m_=`vec3 transformedNormal = objectNormal;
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
#endif`,g_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,__="gl_FragColor = linearToOutputTexel( gl_FragColor );",y_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M_=`#ifdef USE_ENVMAP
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
#endif`,S_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,w_=`#ifdef USE_ENVMAP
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
#endif`,T_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E_=`#ifdef USE_ENVMAP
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
#endif`,A_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I_=`#ifdef USE_GRADIENTMAP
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
}`,L_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,U_=`#ifdef USE_ANISOTROPY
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
material.diffuseColor = diffuseColor.rgb;`,O_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H_=`PhysicalMaterial material;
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
#endif`,G_=`uniform sampler2D dfgLUT;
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
}`,V_=`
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
#endif`,W_=`#if defined( RE_IndirectDiffuse )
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
#endif`,q_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,j_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Z_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ey=`#if defined( USE_POINTS_UV )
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
#endif`,ty=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ny=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sy=`#if defined( USE_MORPHCOLORS )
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
#endif`,ry=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ay=`#ifdef USE_MORPHTARGETS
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
#endif`,oy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ly=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fy=`#ifdef USE_NORMALMAP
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
#endif`,py=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,my=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,by=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_y=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,My=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ry=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cy=`float getShadowMask() {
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
}`,Py=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Iy=`#ifdef USE_SKINNING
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
#endif`,Ly=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dy=`#ifdef USE_SKINNING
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
#endif`,Ny=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ky=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Oy=`#ifdef USE_TRANSMISSION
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
#endif`,By=`#ifdef USE_TRANSMISSION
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
#endif`,zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qy=`uniform sampler2D t2D;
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
}`,Xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jy=`uniform float backgroundBlurriness;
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`#include <common>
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
}`,Zy=`#if DEPTH_PACKING == 3200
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
}`,$y=`#define DISTANCE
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
}`,Qy=`#define DISTANCE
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`uniform float scale;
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 diffuse;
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
}`,a1=`#define LAMBERT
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
}`,o1=`#define LAMBERT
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
}`,c1=`#define MATCAP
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
}`,l1=`#define MATCAP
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
}`,h1=`#define NORMAL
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
}`,u1=`#define NORMAL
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
}`,d1=`#define PHONG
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
}`,f1=`#define PHONG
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
}`,p1=`#define STANDARD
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
}`,m1=`#define STANDARD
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
}`,g1=`#define TOON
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
}`,b1=`#define TOON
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
}`,x1=`uniform float size;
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
}`,v1=`uniform vec3 diffuse;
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
}`,_1=`#include <common>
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
}`,y1=`uniform vec3 color;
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
}`,M1=`uniform float rotation;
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
}`,S1=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:qv,alphahash_pars_fragment:Xv,alphamap_fragment:jv,alphamap_pars_fragment:Kv,alphatest_fragment:Yv,alphatest_pars_fragment:Jv,aomap_fragment:Zv,aomap_pars_fragment:$v,batching_pars_vertex:Qv,batching_vertex:e_,begin_vertex:t_,beginnormal_vertex:n_,bsdfs:i_,iridescence_fragment:s_,bumpmap_pars_fragment:r_,clipping_planes_fragment:a_,clipping_planes_pars_fragment:o_,clipping_planes_pars_vertex:c_,clipping_planes_vertex:l_,color_fragment:h_,color_pars_fragment:u_,color_pars_vertex:d_,color_vertex:f_,common:p_,defaultnormal_vertex:m_,displacementmap_pars_vertex:g_,displacementmap_vertex:b_,emissivemap_fragment:x_,emissivemap_pars_fragment:v_,colorspace_fragment:__,colorspace_pars_fragment:y_,envmap_fragment:M_,envmap_common_pars_fragment:S_,envmap_pars_fragment:w_,envmap_pars_vertex:T_,envmap_physical_pars_fragment:U_,envmap_vertex:E_,fog_vertex:A_,fog_pars_vertex:R_,fog_fragment:C_,fog_pars_fragment:P_,gradientmap_pars_fragment:I_,lightmap_pars_fragment:L_,lights_lambert_fragment:D_,lights_lambert_pars_fragment:N_,lights_pars_begin:F_,lights_toon_fragment:k_,lights_toon_pars_fragment:O_,lights_phong_fragment:B_,lights_phong_pars_fragment:z_,lights_physical_fragment:H_,lights_physical_pars_fragment:G_,lights_fragment_begin:V_,lights_fragment_maps:W_,lights_fragment_end:q_,lightprobes_pars_fragment:X_,logdepthbuf_fragment:j_,logdepthbuf_pars_fragment:K_,logdepthbuf_pars_vertex:Y_,logdepthbuf_vertex:J_,map_fragment:Z_,map_pars_fragment:$_,map_particle_fragment:Q_,map_particle_pars_fragment:ey,metalnessmap_fragment:ty,metalnessmap_pars_fragment:ny,morphinstance_vertex:iy,morphcolor_vertex:sy,morphnormal_vertex:ry,morphtarget_pars_vertex:ay,morphtarget_vertex:oy,normal_fragment_begin:cy,normal_fragment_maps:ly,normal_pars_fragment:hy,normal_pars_vertex:uy,normal_vertex:dy,normalmap_pars_fragment:fy,clearcoat_normal_fragment_begin:py,clearcoat_normal_fragment_maps:my,clearcoat_pars_fragment:gy,iridescence_pars_fragment:by,opaque_fragment:xy,packing:vy,premultiplied_alpha_fragment:_y,project_vertex:yy,dithering_fragment:My,dithering_pars_fragment:Sy,roughnessmap_fragment:wy,roughnessmap_pars_fragment:Ty,shadowmap_pars_fragment:Ey,shadowmap_pars_vertex:Ay,shadowmap_vertex:Ry,shadowmask_pars_fragment:Cy,skinbase_vertex:Py,skinning_pars_vertex:Iy,skinning_vertex:Ly,skinnormal_vertex:Dy,specularmap_fragment:Ny,specularmap_pars_fragment:Fy,tonemapping_fragment:Uy,tonemapping_pars_fragment:ky,transmission_fragment:Oy,transmission_pars_fragment:By,uv_pars_fragment:zy,uv_pars_vertex:Hy,uv_vertex:Gy,worldpos_vertex:Vy,background_vert:Wy,background_frag:qy,backgroundCube_vert:Xy,backgroundCube_frag:jy,cube_vert:Ky,cube_frag:Yy,depth_vert:Jy,depth_frag:Zy,distance_vert:$y,distance_frag:Qy,equirect_vert:e1,equirect_frag:t1,linedashed_vert:n1,linedashed_frag:i1,meshbasic_vert:s1,meshbasic_frag:r1,meshlambert_vert:a1,meshlambert_frag:o1,meshmatcap_vert:c1,meshmatcap_frag:l1,meshnormal_vert:h1,meshnormal_frag:u1,meshphong_vert:d1,meshphong_frag:f1,meshphysical_vert:p1,meshphysical_frag:m1,meshtoon_vert:g1,meshtoon_frag:b1,points_vert:x1,points_frag:v1,shadow_vert:_1,shadow_frag:y1,sprite_vert:M1,sprite_frag:S1},uc=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Do(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xi(5,5,5),r=new Ht({name:"CubemapFromEquirect",uniforms:Ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Dr});r.uniforms.tEquirect.value=t;let a=new Xe(s,r),o=t.minFilter;return t.minFilter===_i&&(t.minFilter=hn),new Fa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},kh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Fa(1,10,null),this._boxMesh=new Xe(new xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Is||e.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=J0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Y0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=J0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Y0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oh(i,e,t){return new uc(i,{minFilter:_i,generateMipmaps:e,type:xn,colorSpace:wn,depthBuffer:t})}function Va(i,e,t){return new Ht({name:i,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:Rn,blending:Dr,depthTest:!1,depthWrite:!1})}function Y0(i){return Va(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function J0(i){return Va(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var w1=256,Z0=256,T1=512,af=class{constructor(e){this._cubeMapGenerator=new kh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(cc(6/r),16),w1),o=Math.min(2*a,Z0),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Oh(a,!1,!1),n.texture.minFilter=hn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=E1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Is||e.mapping===Xs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(cc(s),Z0),T1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function E1(){return Va("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ue={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},as={basic:{uniforms:On([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:On([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:On([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:On([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:On([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Ie(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:On([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:On([Ue.points,Ue.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:On([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:On([Ue.common,Ue.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:On([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:On([Ue.sprite,Ue.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:On([Ue.common,Ue.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:On([Ue.lights,Ue.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};as.physical={uniforms:On([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Fh={r:0,b:0,g:0},A1=new Ge,bg=new at;bg.set(-1,0,0,0,1,0,0,0,1);function R1(i,e,t,n,s,r){let a=new Ie(0),o=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,m=null;function b(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let v=M.mapping;(v===Is||v===Xs||v===js||v===$o)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(w):M=e.get(M)}return M}function g(w){let M=w.background,v=f.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(w,v));let T=w.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==T){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new af(i)),v.renderTarget=m.fromTexture(M,T,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=T}return v.renderTarget.texture}function p(w){let M=!1,v=b(w);v===null?y(a,o):v&&v.isColor&&(y(v,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,M){let v=b(M);v&&v.isCubeTexture?(l===void 0&&(l=new Xe(new xi(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:Ur(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(A1.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bg),l.material.toneMapped=mt.getTransfer(v.colorSpace)!==Dt,(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Xe(new Qt(2,2),new Ht({name:"BackgroundMaterial",uniforms:Ur(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=mt.getTransfer(v.colorSpace)!==Dt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function y(w,M){w.getRGB(Fh,Qd(i)),t.buffers.color.setClear(Fh.r,Fh.g,Fh.b,M,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,y(a,o)},render:p,addToRenderList:x,dispose:_}}function C1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,D,U,z,W){let Y=!1,k=u(P,z,U,D);r!==k&&(r=k,l(r.object)),Y=f(P,z,U,W),Y&&m(P,z,U,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,_(P,D,U,z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,D,U,z){let W=z.wireframe===!0,Y=n[D.id];Y===void 0&&(Y={},n[D.id]=Y);let k=P.isInstancedMesh===!0?P.id:0,ie=Y[k];ie===void 0&&(ie={},Y[k]=ie);let O=ie[U.id];O===void 0&&(O={},ie[U.id]=O);let G=O[W];return G===void 0&&(G=d(c()),O[W]=G),G}function d(P){let D=[],U=[],z=[];for(let W=0;W<t;W++)D[W]=0,U[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:z,object:P,attributes:{},index:null}}function f(P,D,U,z){let W=r.attributes,Y=D.attributes,k=0,ie=U.getAttributes();for(let O in ie)if(ie[O].location>=0){let K=W[O],fe=Y[O];if(fe===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(fe=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(fe=P.instanceColor)),K===void 0||K.attribute!==fe||fe&&K.data!==fe.data)return!0;k++}return r.attributesNum!==k||r.index!==z}function m(P,D,U,z){let W={},Y=D.attributes,k=0,ie=U.getAttributes();for(let O in ie)if(ie[O].location>=0){let K=Y[O];K===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(K=P.instanceColor));let fe={};fe.attribute=K,K&&K.data&&(fe.data=K.data),W[O]=fe,k++}r.attributes=W,r.attributesNum=k,r.index=z}function b(){let P=r.newAttributes;for(let D=0,U=P.length;D<U;D++)P[D]=0}function g(P){p(P,0)}function p(P,D){let U=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;U[P]=1,z[P]===0&&(i.enableVertexAttribArray(P),z[P]=1),W[P]!==D&&(i.vertexAttribDivisor(P,D),W[P]=D)}function x(){let P=r.newAttributes,D=r.enabledAttributes;for(let U=0,z=D.length;U<z;U++)D[U]!==P[U]&&(i.disableVertexAttribArray(U),D[U]=0)}function y(P,D,U,z,W,Y,k){k===!0?i.vertexAttribIPointer(P,D,U,W,Y):i.vertexAttribPointer(P,D,U,z,W,Y)}function _(P,D,U,z){b();let W=z.attributes,Y=U.getAttributes(),k=D.defaultAttributeValues;for(let ie in Y){let O=Y[ie];if(O.location>=0){let G=W[ie];if(G===void 0&&(ie==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),ie==="instanceColor"&&P.instanceColor&&(G=P.instanceColor)),G!==void 0){let K=G.normalized,fe=G.itemSize,he=e.get(G);if(he===void 0)continue;let q=he.buffer,xe=he.type,we=he.bytesPerElement,Ae=xe===i.INT||xe===i.UNSIGNED_INT||G.gpuType===Zl;if(G.isInterleavedBufferAttribute){let _e=G.data,ze=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,ct=G.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Fe=0;Fe<O.locationSize;Fe++)p(O.location+Fe,_e.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Fe=0;Fe<O.locationSize;Fe++)g(O.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Fe=0;Fe<O.locationSize;Fe++)y(O.location+Fe,fe/O.locationSize,xe,K,ze*we,(ct+fe/O.locationSize*Fe)*we,Ae)}else{if(G.isInstancedBufferAttribute){for(let _e=0;_e<O.locationSize;_e++)p(O.location+_e,G.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let _e=0;_e<O.locationSize;_e++)g(O.location+_e);i.bindBuffer(i.ARRAY_BUFFER,q);for(let _e=0;_e<O.locationSize;_e++)y(O.location+_e,fe/O.locationSize,xe,K,fe*we,fe/O.locationSize*_e*we,Ae)}}else if(k!==void 0){let K=k[ie];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(O.location,K);break;case 3:i.vertexAttrib3fv(O.location,K);break;case 4:i.vertexAttrib4fv(O.location,K);break;default:i.vertexAttrib1fv(O.location,K)}}}}x()}function w(){C();for(let P in n){let D=n[P];for(let U in D){let z=D[U];for(let W in z){let Y=z[W];for(let k in Y)h(Y[k].object),delete Y[k];delete z[W]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let D=n[P.id];for(let U in D){let z=D[U];for(let W in z){let Y=z[W];for(let k in Y)h(Y[k].object),delete Y[k];delete z[W]}}delete n[P.id]}function v(P){for(let D in n){let U=n[D];for(let z in U){let W=U[z];if(W[P.id]===void 0)continue;let Y=W[P.id];for(let k in Y)h(Y[k].object),delete Y[k];delete W[P.id]}}}function T(P){for(let D in n){let U=n[D],z=P.isInstancedMesh===!0?P.id:0,W=U[z];if(W!==void 0){for(let Y in W){let k=W[Y];for(let ie in k)h(k[ie].object),delete k[ie];delete W[Y]}delete U[z],Object.keys(U).length===0&&delete n[D]}}}function C(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:g,disableUnusedAttributes:x}}function P1(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function I1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Kn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let T=v===xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==si&&v!==kn&&!T&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,maxSamples:w,samples:M}}function L1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Pi,o=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let x=r?0:n,y=x*4,_=p.clippingState||null;c.value=_,_=h(m,d,y,f);for(let w=0;w!==y;++w)_[w]=t[w];p.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=c.value,m!==!0||g===null){let p=f+b*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=f;y!==b;++y,_+=4)a.copy(u[y]).applyMatrix4(x,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var $0=256,D1=3,N1=20,xg=256,vg=16,F1=3,U1=new L,k1=new Ie,Ys=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new kh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=U1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(k1));let g=new Fa(n,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($0,cc(e))}_fromTexture(e,t){e.mapping===Is||e.mapping===Xs?this._setSize(e.image.length===0?$0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Oh(e,!1,!1),n=Math.log2(e)-D1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=O1(),this._integrationMaterial=B1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vg);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-F1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(xg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=z1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function O1(){return Va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xg}u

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
	`)}function B1(){return Va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vg}},`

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
	`)}function z1(){return Va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N1}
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
	`)}function H1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===js||f===$o)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let b=new uc(m.height);return b.fromEquirectangularTexture(i,d),e.set(d,b),d.addEventListener("dispose",l),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===js||f===$o,b=f===Is||f===Xs;if(m||b){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Ys(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return m&&x&&x.height>0||b&&x&&c(x)?(n===null&&(n=new Ys(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===js?d.mapping=Is:f===$o&&(d.mapping=Xs),d}function c(d){let f=0,m=6;for(let b=0;b<m;b++)d[b]!==void 0&&f++;return f===m}function l(d){let f=d.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function G1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&bi("WebGLRenderer: "+n+" extension not supported."),s}}}function V1(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let b=r.get(m);b&&(e.remove(b),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(m){let b=m.attributes;for(let g in b)e.update(b[g],i.ARRAY_BUFFER)}function u(m){let b=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let x=b!==null?b.count:g.count-1,y=g.count>=65535?vr:xr,_=new y(Math.ceil(x/3)*6,1),w=_.array;if(b!==null){let v=b.array;p=b.version;for(let T=0,C=0;T<x;T+=3){let R=v[T+0],P=v[T+1],D=v[T+2];w[C++]=R,w[C++]=P,w[C++]=P,w[C++]=D,w[C++]=D,w[C++]=R}}else{p=g.version;for(let v=0,T=0;v<x;v+=3){let C=v+0,R=v+1,P=v+2;w[T++]=C,w[T++]=R,w[T++]=R,w[T++]=P,w[T++]=P,w[T++]=C}}_.version=p;let M=r.get(m);M&&e.remove(M),r.set(m,_)}function d(m){let b=r.get(m);if(b){let g=m.index;g!==null&&b.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let b=s[m].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function W1(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let b=0;for(let g=0;g<f;g++)b+=d[g];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function q1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function X1(i,e,t){let n=new WeakMap,s=new gt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let C=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),b===!0&&(y=3);let _=o.attributes.position.count*y,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*w*4*u),v=new Eo(M,_,w,u);v.type=kn,v.needsUpdate=!0;let T=y*4;for(let R=0;R<u;R++){let P=g[R],D=p[R],U=x[R],z=_*w*4*R;for(let W=0;W<P.count;W++){let Y=W*T;f===!0&&(s.fromBufferAttribute(P,W),M[z+Y+0]=s.x,M[z+Y+1]=s.y,M[z+Y+2]=s.z,M[z+Y+3]=0),m===!0&&(s.fromBufferAttribute(D,W),M[z+Y+4]=s.x,M[z+Y+5]=s.y,M[z+Y+6]=s.z,M[z+Y+7]=0),b===!0&&(s.fromBufferAttribute(U,W),M[z+Y+8]=s.x,M[z+Y+9]=s.y,M[z+Y+10]=s.z,M[z+Y+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new pe(_,w)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function j1(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var K1={[Cd]:"LINEAR_TONE_MAPPING",[Pd]:"REINHARD_TONE_MAPPING",[Id]:"CINEON_TONE_MAPPING",[Ld]:"ACES_FILMIC_TONE_MAPPING",[Nd]:"AGX_TONE_MAPPING",[Fd]:"NEUTRAL_TONE_MAPPING",[Dd]:"CUSTOM_TONE_MAPPING"};function Y1(i,e,t,n,s,r){let a=new qt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new ht;h.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Be([0,2,0,0,2,0],2));let u=new Ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Xe(h,u),f=new ni(-1,1,1,-1,0,1),m=null,b=null,g=!1,p,x=null,y=[],_=!1,w=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),c!==null&&c.setSize(M,v);for(let T=0;T<y.length;T++){let C=y[T];C.setSize&&C.setSize(M,v)}},this.setEffects=function(M){y=M,_=y.length>0&&y[0].isRenderPass===!0;let v=a.width,T=a.height;y.length>0&&o===null&&(o=new qt(v,T,{type:xn,depthBuffer:!1,stencilBuffer:!1}),c=new qt(v,T,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&y.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new ws(v,T),r===!0&&(l.format=is,l.type=Fr)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<y.length;R++){let P=y[R];P.setSize&&P.setSize(v,T),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(M,v){if(g||M.toneMapping===di&&y.length===0)return!1;if(x=v,v!==null){let T=v.width,C=v.height;(a.width!==T||a.height!==C)&&this.setSize(T,C)}return _===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=di,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=p,g=!0;let v=performance.now(),T=(v-w)/1e3;w=v;let C=a,R=o;for(let P=0;P<y.length;P++){let D=y[P];D.enabled!==!1&&(D.render(M,R,C,T),D.needsSwap!==!1&&(C=R,R=R===o?c:o))}if(m!==M.outputColorSpace||b!==M.toneMapping){m=M.outputColorSpace,b=M.toneMapping,u.defines={},mt.getTransfer(m)===Dt&&(u.defines.SRGB_TRANSFER="");let P=K1[b];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(x),M.render(d,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var _g=new gn,yg=new ws(1,1),Mg=new No(1),Sg=new Eo,wg=new Rl,Tg=new Do,Q0=[],eg=[],tg=new Float32Array(16),ng=new Float32Array(9),ig=new Float32Array(4);function Wa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Q0[s];if(r===void 0&&(r=new Float32Array(s),Q0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zh(i,e){let t=eg[e];t===void 0&&(t=new Int32Array(e),eg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function J1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function $1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function Q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function eM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,n))return;ig.set(n),i.uniformMatrix2fv(this.addr,!1,ig),_n(t,n)}}function tM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,n))return;ng.set(n),i.uniformMatrix3fv(this.addr,!1,ng),_n(t,n)}}function nM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,n))return;tg.set(n),i.uniformMatrix4fv(this.addr,!1,tg),_n(t,n)}}function iM(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function sM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function rM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function aM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function oM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function cM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function lM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function hM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function Hh(i){return i.version===0&&(i.compareFunction=Xd,i.needsUpdate=!0),i}function uM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Hh(yg):r=_g,t.setTexture2D(e||r,s)}function dM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wg,s)}function fM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Hh(Mg):r=Tg,t.setTextureCube(e||r,s)}function pM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Sg,s)}function mM(i){switch(i){case 5126:return J1;case 35664:return Z1;case 35665:return $1;case 35666:return Q1;case 35674:return eM;case 35675:return tM;case 35676:return nM;case 5124:case 35670:return iM;case 35667:case 35671:return sM;case 35668:case 35672:return rM;case 35669:case 35673:return aM;case 5125:return oM;case 36294:return cM;case 36295:return lM;case 36296:return hM;case 35678:case 36198:case 36298:case 36306:case 35682:return uM;case 35679:case 36299:case 36307:return dM;case 35680:case 36300:case 36308:case 36293:return fM;case 36289:case 36303:case 36311:case 36292:return pM}}function gM(i,e){i.uniform1fv(this.addr,e)}function bM(i,e){let t=Wa(e,this.size,2);i.uniform2fv(this.addr,t)}function xM(i,e){let t=Wa(e,this.size,3);i.uniform3fv(this.addr,t)}function vM(i,e){let t=Wa(e,this.size,4);i.uniform4fv(this.addr,t)}function _M(i,e){let t=Wa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function yM(i,e){let t=Wa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function MM(i,e){let t=Wa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function SM(i,e){i.uniform1iv(this.addr,e)}function wM(i,e){i.uniform2iv(this.addr,e)}function TM(i,e){i.uniform3iv(this.addr,e)}function EM(i,e){i.uniform4iv(this.addr,e)}function AM(i,e){i.uniform1uiv(this.addr,e)}function RM(i,e){i.uniform2uiv(this.addr,e)}function CM(i,e){i.uniform3uiv(this.addr,e)}function PM(i,e){i.uniform4uiv(this.addr,e)}function IM(i,e,t){let n=this.cache,s=e.length,r=zh(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Hh(yg):a=_g;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function LM(i,e,t){let n=this.cache,s=e.length,r=zh(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wg,r[a])}function DM(i,e,t){let n=this.cache,s=e.length,r=zh(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Hh(Mg):a=Tg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function NM(i,e,t){let n=this.cache,s=e.length,r=zh(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Sg,r[a])}function FM(i){switch(i){case 5126:return gM;case 35664:return bM;case 35665:return xM;case 35666:return vM;case 35674:return _M;case 35675:return yM;case 35676:return MM;case 5124:case 35670:return SM;case 35667:case 35671:return wM;case 35668:case 35672:return TM;case 35669:case 35673:return EM;case 5125:return AM;case 36294:return RM;case 36295:return CM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return LM;case 35680:case 36300:case 36308:case 36293:return DM;case 36289:case 36303:case 36311:case 36292:return NM}}var of=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mM(t.type)}},cf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=FM(t.type)}},lf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},sf=/(\w+)(\])?(\[|\.)?/g;function sg(i,e){i.seq.push(e),i.map[e.id]=e}function UM(i,e,t){let n=i.name,s=n.length;for(sf.lastIndex=0;;){let r=sf.exec(n),a=sf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){sg(t,l===void 0?new of(o,i,e):new cf(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new lf(o),sg(t,u)),t=u}}}var Ga=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);UM(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function rg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var kM=37297,OM=0;function BM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ag=new at;function zM(i){mt._getMatrix(ag,mt.workingColorSpace,i);let e=`mat3( ${ag.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case wo:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function og(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+BM(i.getShaderSource(e),o)}else return r}function HM(i,e){let t=zM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var GM={[Cd]:"Linear",[Pd]:"Reinhard",[Id]:"Cineon",[Ld]:"ACESFilmic",[Nd]:"AgX",[Fd]:"Neutral",[Dd]:"Custom"};function VM(i,e){let t=GM[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uh=new L;function WM(){mt.getLuminanceCoefficients(Uh);let i=Uh.x.toFixed(4),e=Uh.y.toFixed(4),t=Uh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hc).join(`
`)}function XM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function hc(i){return i!==""}function cg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var KM=/^[ \t]*#include +<([\w\d./]+)>/gm;function hf(i){return i.replace(KM,YM)}function YM(i,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hf(t)}var JM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hg(i){return i.replace(JM,ZM)}function ZM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ug(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var $M={[Lr]:"SHADOWMAP_TYPE_PCF",[ka]:"SHADOWMAP_TYPE_VSM"};function QM(i){return $M[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var eS={[Xs]:"ENVMAP_MODE_REFRACTION"};function tS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":eS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nS={[Yl]:"ENVMAP_BLENDING_MULTIPLY",[w0]:"ENVMAP_BLENDING_MIX",[T0]:"ENVMAP_BLENDING_ADD"};function iS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":nS[i.combine]||"ENVMAP_BLENDING_NONE"}function sS(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=QM(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=tS(t),u=iS(t),d=qM(t),f=XM(r),m=s.createProgram(),b,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(hc).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(hc).join(`
`),g.length>0&&(g+=`
`)):(b=[ug(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hc).join(`
`),g=[ug(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?dt.tonemapping_pars_fragment:"",t.toneMapping!==di?VM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,HM("linearToOutputTexel",t.outputColorSpace),WM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hc).join(`
`)),a=hf(a),a=cg(a,t),a=lg(a,t),o=hf(o),o=cg(o,t),o=lg(o,t),a=hg(a),o=hg(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===Kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=p+b+a,y=p+g+o,_=rg(s,s.VERTEX_SHADER,x),w=rg(s,s.FRAGMENT_SHADER,y);s.attachShader(m,_),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(_)||"",U=s.getShaderInfoLog(w)||"",z=P.trim(),W=D.trim(),Y=U.trim(),k=!0,ie=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,w);else{let O=og(s,_,"vertex"),G=og(s,w,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+O+`
`+G)}else z!==""?Ke("WebGLProgram: Program Info Log:",z):(W===""||Y==="")&&(ie=!1);ie&&(R.diagnostics={runnable:k,programLog:z,vertexShader:{log:W,prefix:b},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(_),s.deleteShader(w),v=new Ga(s,m),T=jM(s,m)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,kM)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=OM++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=w,this}var rS=0,uf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new df(e),t.set(e,n)),n}},df=class{constructor(e){this.id=rS++,this.code=e,this.usedTimes=0}};function aS(i){return i===Ks||i===sc||i===rc}function oS(i,e,t,n,s,r){let a=new Ao,o=new uf,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,T,C,R,P,D){let U=R.fog,z=P.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=e.get(v.envMap||W,Y),ie=d[v.type],O=n.precision;v.precision!==null&&(O=n.getMaxPrecision(v.precision),O!==v.precision&&Ke("WebGLProgram.getParameters:",v.precision,"not supported, using",O,"instead."));let G=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,K=G!==void 0?G.length:0,fe=0;z.morphAttributes.position!==void 0&&(fe=1),z.morphAttributes.normal!==void 0&&(fe=2),z.morphAttributes.color!==void 0&&(fe=3);let he,q,xe,we;if(ie){let Pe=as[ie];he=Pe.vertexShader,q=Pe.fragmentShader}else{he=v.vertexShader,q=v.fragmentShader;let Pe=o.getVertexShaderStage(v),lt=o.getFragmentShaderStage(v);o.update(v,Pe,lt),xe=Pe.id,we=lt.id}let Ae=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),ze=P.isInstancedMesh===!0,ct=P.isBatchedMesh===!0,Fe=!!v.map,Je=!!v.matcap,Me=!!k,Z=Me&&k.isPMREMTexture===!0,oe=!!v.aoMap,se=!!v.lightMap,me=!!v.bumpMap&&v.wireframe===!1,ce=!!v.normalMap,Ne=!!v.displacementMap,Te=!!v.emissiveMap,He=!!v.metalnessMap,je=!!v.roughnessMap,Qe=v.anisotropy>0,B=v.clearcoat>0,At=v.diffuseRoughness>0,Ye=v.dispersion>0,Tt=v.retroreflectivity>0,X=v.iridescence>0,ue=v.sheen>0,ae=v.transmission>0,de=Qe&&!!v.anisotropyMap,E=B&&!!v.clearcoatMap,S=B&&!!v.clearcoatNormalMap,N=B&&!!v.clearcoatRoughnessMap,J=At&&!!v.diffuseRoughnessMap,j=X&&!!v.iridescenceMap,re=X&&!!v.iridescenceThicknessMap,le=ue&&!!v.sheenColorMap,V=ue&&!!v.sheenRoughnessMap,ee=!!v.specularMap,be=!!v.specularColorMap,Re=!!v.specularIntensityMap,F=ae&&!!v.transmissionMap,$=ae&&!!v.thicknessMap,ge=!!v.gradientMap,Se=!!v.alphaMap,Ee=v.alphaTest>0,Ce=!!v.alphaHash,Ze=!!v.extensions,ve=di;v.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(ve=i.toneMapping);let nt=Z?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ke={shaderID:ie,shaderType:v.type,shaderName:v.name,vertexShader:he,fragmentShader:q,defines:v.defines,customVertexShaderID:xe,customFragmentShaderID:we,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:O,batching:ct,batchingColor:ct&&P._colorsTexture!==null,instancing:ze,instancingColor:ze&&P.instanceColor!==null,instancingMorph:ze&&P.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Fe,matcap:Je,envMap:Me,envMapMode:Me&&k.mapping,envMapPMREM:Z,envMapMaxLod:Z?nt.length-1:null,envMapSize:Z?nt[0].width:null,aoMap:oe,lightMap:se,bumpMap:me,normalMap:ce,displacementMap:Ne,emissiveMap:Te,normalMapObjectSpace:ce&&v.normalMapType===C0,normalMapTangentSpace:ce&&v.normalMapType===oc,packedNormalMap:ce&&v.normalMapType===oc&&aS(v.normalMap.format),metalnessMap:He,roughnessMap:je,anisotropy:Qe,anisotropyMap:de,clearcoat:B,clearcoatMap:E,clearcoatNormalMap:S,clearcoatRoughnessMap:N,diffuseRoughness:At,diffuseRoughnessMap:J,dispersion:Ye,retroreflection:Tt,iridescence:X,iridescenceMap:j,iridescenceThicknessMap:re,sheen:ue,sheenColorMap:le,sheenRoughnessMap:V,specularMap:ee,specularColorMap:be,specularIntensityMap:Re,transmission:ae,transmissionMap:F,thicknessMap:$,gradientMap:ge,opaque:v.transparent===!1&&v.blending===Oa&&v.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ee,alphaHash:Ce,combine:v.combine,mapUv:Fe&&f(v.map.channel),aoMapUv:oe&&f(v.aoMap.channel),lightMapUv:se&&f(v.lightMap.channel),bumpMapUv:me&&f(v.bumpMap.channel),normalMapUv:ce&&f(v.normalMap.channel),displacementMapUv:Ne&&f(v.displacementMap.channel),emissiveMapUv:Te&&f(v.emissiveMap.channel),metalnessMapUv:He&&f(v.metalnessMap.channel),roughnessMapUv:je&&f(v.roughnessMap.channel),anisotropyMapUv:de&&f(v.anisotropyMap.channel),clearcoatMapUv:E&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:re&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:le&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:V&&f(v.sheenRoughnessMap.channel),specularMapUv:ee&&f(v.specularMap.channel),specularColorMapUv:be&&f(v.specularColorMap.channel),specularIntensityMapUv:Re&&f(v.specularIntensityMap.channel),transmissionMapUv:F&&f(v.transmissionMap.channel),thicknessMapUv:$&&f(v.thicknessMap.channel),alphaMapUv:Se&&f(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ce||Qe),vertexNormals:!!z.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(Fe||Se),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||z.attributes.normal===void 0&&ce===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:fe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:Fe&&v.map.isVideoTexture===!0&&mt.getTransfer(v.map.colorSpace)===Dt,decodeVideoTextureEmissive:Te&&v.emissiveMap.isVideoTexture===!0&&mt.getTransfer(v.emissiveMap.colorSpace)===Dt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===tn,flipSided:v.side===Rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ze&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&v.extensions.multiDraw===!0||ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function b(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)T.push(C),T.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(g(T,v),p(T,v)),T.push(v.customProgramCacheKey),T.join()}function g(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function p(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let T=d[v.type],C;if(T){let R=as[T];C=X0.clone(R.uniforms)}else C=v.uniforms;return C}function y(v,T){let C=h.get(T);return C!==void 0?++C.usedTimes:(C=new sS(i,T,v,s),l.push(C),h.set(T,C)),C}function _(v){if(--v.usedTimes===0){let T=l.indexOf(v);l[T]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:x,acquireProgram:y,releaseProgram:_,releaseShaderCache:w,programs:l,dispose:M}}function cS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function lS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function dg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,b,g,p){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:g,group:p},i[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=m,x.materialVariant=a(d),x.groupOrder=b,x.renderOrder=d.renderOrder,x.z=g,x.group=p),e++,x}function c(d,f,m,b,g,p,x){x.reversedDepth===!0&&(g=-g);let y=o(d,f,m,b,g,p);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):t.push(y)}function l(d,f,m,b,g,p){let x=o(d,f,m,b,g,p);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function h(d,f){t.length>1&&t.sort(d||lS),n.length>1&&n.sort(f||dg),s.length>1&&s.sort(f||dg)}function u(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function hS(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new fg,i.set(n,[a])):s>=r.length?(a=new fg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function uS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ie};break;case"SpotLight":t={position:new L,direction:new L,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function dS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var fS=0;function pS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mS(i){let e=new uS,t=dS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new Ge,a=new Ge;function o(l){let h=0,u=0,d=0,f=0,m=0,b=0,g=0,p=0,x=0,y=0,_=0,w=0,M=0,v=0,T=0,C=0;l.sort(pS);for(let P=0,D=l.length;P<D;P++){let U=l[P],z=U.color,W=U.intensity,Y=U.distance,k=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ks?k=U.shadow.map.texture:k=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=z.r*W,u+=z.g*W,d+=z.b*W;else if(U.isSunLight){let ie=e.get(U);if(ie.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let O=U.shadow,G=t.get(U);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[m]=G,n.sunShadowMap[m]=k;let K=O.getViewportCount();for(let fe=0;fe<K;fe++)n.sunShadowMatrix[b+fe]=O.getMatrix(fe),n.sunShadowCascade[b+fe]=O._cascadeData[fe];b+=K,m++}n.sun[f]=ie,f++}else if(U.isDirectionalLight){let ie=e.get(U);if(ie.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let O=U.shadow,G=t.get(U);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,n.directionalShadow[g]=G,n.directionalShadowMap[g]=k,n.directionalShadowMatrix[g]=U.shadow.matrix,w++}n.directional[g]=ie,g++}else if(U.isSpotLight){let ie=e.get(U);ie.position.setFromMatrixPosition(U.matrixWorld),ie.color.copy(z).multiplyScalar(W),ie.distance=Y,ie.coneCos=Math.cos(U.angle),ie.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ie.decay=U.decay,n.spot[x]=ie;let O=U.shadow;if(U.map&&(n.spotLightMap[T]=U.map,T++,O.updateMatrices(U),U.castShadow&&C++),n.spotLightMatrix[x]=O.matrix,U.castShadow){let G=t.get(U);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=k,v++}x++}else if(U.isRectAreaLight){let ie=e.get(U);ie.color.copy(z).multiplyScalar(W),ie.halfWidth.set(U.width*.5,0,0),ie.halfHeight.set(0,U.height*.5,0),n.rectArea[y]=ie,y++}else if(U.isPointLight){let ie=e.get(U);if(ie.color.copy(U.color).multiplyScalar(U.intensity),ie.distance=U.distance,ie.decay=U.decay,U.castShadow){let O=U.shadow,G=t.get(U);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,G.shadowCameraNear=O.camera.near,G.shadowCameraFar=O.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=k,n.pointShadowMatrix[p]=U.shadow.matrix,M++}n.point[p]=ie,p++}else if(U.isHemisphereLight){let ie=e.get(U);ie.skyColor.copy(U.color).multiplyScalar(W),ie.groundColor.copy(U.groundColor).multiplyScalar(W),n.hemi[_]=ie,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==y||R.hemiLength!==_||R.numSunShadows!==m||R.numDirectionalShadows!==w||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=g,n.spot.length=x,n.rectArea.length=y,n.point.length=p,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+T-C,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=g,R.pointLength=p,R.spotLength=x,R.rectAreaLength=y,R.hemiLength=_,R.numSunShadows=m,R.numDirectionalShadows=w,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=T,n.version=fS++)}function c(l,h){let u=0,d=0,f=0,m=0,b=0,g=0,p=h.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){let _=l[x];if(_.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),u++}else if(_.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(_.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let w=n.rectArea[b];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),b++}else if(_.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function pg(i){let e=new mS(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function gS(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new pg(i),e.set(s,[o])):r>=a.length?(o=new pg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var bS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xS=`uniform sampler2D shadow_pass;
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
}`,vS=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],_S=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],mg=new Ge,lc=new L,rf=new L;function yS(i,e,t){let n=new Vs,s=new pe,r=new pe,a=new gt,o=new Bl,c=new zl,l={},h=t.maxTextureSize,u={[ns]:Rn,[Rn]:ns,[tn]:tn},d=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:bS,fragmentShader:xS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ht;m.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Xe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let p=this.type;this.render=function(M,v,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===r0&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lr);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Dr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=p!==this.type;U&&v.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(W=>W.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,W=M.length;z<W;z++){let Y=M[z],k=Y.shadow;if(k===void 0){Ke("WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let ie=k.getFrameExtents();s.multiply(ie),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,k.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=O,k.map===null||U===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ka){if(Y.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new qt(s.x,s.y,{format:Ks,type:xn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),k.map.texture.name=Y.name+".shadowMap",k.map.depthTexture=new ws(s.x,s.y,kn),k.map.depthTexture.name=Y.name+".shadowMapDepth",k.map.depthTexture.format=Ji,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=kt,k.map.depthTexture.magFilter=kt}else Y.isPointLight?(k.map=new uc(s.x),k.map.depthTexture=new No(s.x,Di)):(k.map=new qt(s.x,s.y),k.map.depthTexture=new ws(s.x,s.y,Di)),k.map.depthTexture.name=Y.name+".shadowMap",k.map.depthTexture.format=Ji,this.type===Lr?(k.map.depthTexture.compareFunction=O?qd:Wd,k.map.depthTexture.minFilter=hn,k.map.depthTexture.magFilter=hn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=kt,k.map.depthTexture.magFilter=kt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let G=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();Y.isPointLight!==!0&&k.updateMatrices(Y,T);let K=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:T.layers;for(let fe=0;fe<G;fe++){let he=k.getCamera(fe);if(Y.isPointLight){let q=k.camera,xe=k.matrix,we=Y.distance||q.far;we!==q.far&&(q.far=we,q.updateProjectionMatrix()),lc.setFromMatrixPosition(Y.matrixWorld),q.position.copy(lc),rf.copy(q.position),rf.add(vS[fe]),q.up.copy(_S[fe]),q.lookAt(rf),q.updateMatrixWorld(),xe.makeTranslation(-lc.x,-lc.y,-lc.z),mg.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(mg,q.coordinateSystem,q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(k.map),i.clear());let q=k.getViewport(fe);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),D.viewport(a)}n=k.getFrustum(fe),_(v,T,he,Y,K,this.type)}k.isPointLightShadow!==!0&&this.type===ka&&x(k,T),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(C,R,P)};function x(M,v){let T=e.update(b);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new qt(s.x,s.y,{format:Ks,type:xn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(v,null,T,d,b,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(v,null,T,f,b,null)}function y(M,v,T,C){let R=null,P=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)R=P;else if(R=T.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let D=R.uuid,U=v.uuid,z=l[D];z===void 0&&(z={},l[D]=z);let W=z[U];W===void 0&&(W=R.clone(),z[U]=W,v.addEventListener("dispose",w)),R=W}if(R.visible=v.visible,R.wireframe=v.wireframe,C===ka?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=i.properties.get(R);D.light=T}return R}function _(M,v,T,C,R,P){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===ka)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let z=e.update(M),W=M.material;if(Array.isArray(W)){let Y=z.groups;for(let k=0,ie=Y.length;k<ie;k++){let O=Y[k],G=W[O.materialIndex];if(G&&G.visible){let K=y(M,G,C,P);M.onBeforeShadow(i,M,v,T,z,K,O),i.renderBufferDirect(T,null,z,K,M,O),M.onAfterShadow(i,M,v,T,z,K,O)}}}else if(W.visible){let Y=y(M,W,C,P);M.onBeforeShadow(i,M,v,T,z,Y,null),i.renderBufferDirect(T,null,z,Y,M,null),M.onAfterShadow(i,M,v,T,z,Y,null)}}let U=M.children;for(let z=0,W=U.length;z<W;z++)_(U[z],v,T,C,R,P)}function w(M){M.target.removeEventListener("dispose",w);for(let T in l){let C=l[T],R=M.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function MS(i,e){function t(){let F=!1,$=new gt,ge=null,Se=new gt(0,0,0,0);return{setMask:function(Ee){ge!==Ee&&!F&&(i.colorMask(Ee,Ee,Ee,Ee),ge=Ee)},setLocked:function(Ee){F=Ee},setClear:function(Ee,Ce,Ze,ve,nt){nt===!0&&(Ee*=ve,Ce*=ve,Ze*=ve),$.set(Ee,Ce,Ze,ve),Se.equals($)===!1&&(i.clearColor(Ee,Ce,Ze,ve),Se.copy($))},reset:function(){F=!1,ge=null,Se.set(-1,0,0,0)}}}function n(){let F=!1,$=!1,ge=null,Se=null,Ee=null;return{setReversed:function(Ce){if($!==Ce){let Ze=e.get("EXT_clip_control");Ce?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),$=Ce;let ve=Ee;Ee=null,this.setClear(ve)}},getReversed:function(){return $},setTest:function(Ce){Ce?_e(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(Ce){ge!==Ce&&!F&&(i.depthMask(Ce),ge=Ce)},setFunc:function(Ce){if($&&(Ce=B0[Ce]),Se!==Ce){switch(Ce){case vl:i.depthFunc(i.NEVER);break;case _l:i.depthFunc(i.ALWAYS);break;case yl:i.depthFunc(i.LESS);break;case va:i.depthFunc(i.LEQUAL);break;case Ml:i.depthFunc(i.EQUAL);break;case Sl:i.depthFunc(i.GEQUAL);break;case wl:i.depthFunc(i.GREATER);break;case Tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Ce}},setLocked:function(Ce){F=Ce},setClear:function(Ce){Ee!==Ce&&(Ee=Ce,$&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){F=!1,ge=null,Se=null,Ee=null,$=!1}}}function s(){let F=!1,$=null,ge=null,Se=null,Ee=null,Ce=null,Ze=null,ve=null,nt=null;return{setTest:function(ke){F||(ke?_e(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(ke){$!==ke&&!F&&(i.stencilMask(ke),$=ke)},setFunc:function(ke,Pe,lt){(ge!==ke||Se!==Pe||Ee!==lt)&&(i.stencilFunc(ke,Pe,lt),ge=ke,Se=Pe,Ee=lt)},setOp:function(ke,Pe,lt){(Ce!==ke||Ze!==Pe||ve!==lt)&&(i.stencilOp(ke,Pe,lt),Ce=ke,Ze=Pe,ve=lt)},setLocked:function(ke){F=ke},setClear:function(ke){nt!==ke&&(i.clearStencil(ke),nt=ke)},reset:function(){F=!1,$=null,ge=null,Se=null,Ee=null,Ce=null,Ze=null,ve=null,nt=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],b=null,g=!1,p=null,x=null,y=null,_=null,w=null,M=null,v=null,T=new Ie(0,0,0),C=0,R=!1,P=null,D=null,U=null,z=null,W=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,ie=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(O)[1]),k=ie>=1):O.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),k=ie>=2);let G=null,K={},fe=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),q=new gt().fromArray(fe),xe=new gt().fromArray(he);function we(F,$,ge,Se){let Ee=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(F,Ce),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<ge;Ze++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D($+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return Ce}let Ae={};Ae[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(va),ce(!1),Ne(wd),_e(i.CULL_FACE),se(Dr);function _e(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function ze(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function ct(F,$){return F===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[F]===$?!1:(i.bindFramebuffer(F,$),d[F]=$,!0)}function Fe(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),d[F]||null}function Je(F,$){let ge=m,Se=!1;if(F){ge=f.get($),ge===void 0&&(ge=[],f.set($,ge));let Ee=F.textures;if(ge.length!==Ee.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,Ze=Ee.length;Ce<Ze;Ce++)ge[Ce]=i.COLOR_ATTACHMENT0+Ce;ge.length=Ee.length,Se=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ge)}function Me(F){return b!==F?(i.useProgram(F),b=F,!0):!1}let Z={[Nr]:i.FUNC_ADD,[o0]:i.FUNC_SUBTRACT,[c0]:i.FUNC_REVERSE_SUBTRACT};Z[l0]=i.MIN,Z[h0]=i.MAX;let oe={[u0]:i.ZERO,[d0]:i.ONE,[f0]:i.SRC_COLOR,[Ad]:i.SRC_ALPHA,[v0]:i.SRC_ALPHA_SATURATE,[b0]:i.DST_COLOR,[m0]:i.DST_ALPHA,[p0]:i.ONE_MINUS_SRC_COLOR,[Rd]:i.ONE_MINUS_SRC_ALPHA,[x0]:i.ONE_MINUS_DST_COLOR,[g0]:i.ONE_MINUS_DST_ALPHA,[_0]:i.CONSTANT_COLOR,[y0]:i.ONE_MINUS_CONSTANT_COLOR,[M0]:i.CONSTANT_ALPHA,[S0]:i.ONE_MINUS_CONSTANT_ALPHA};function se(F,$,ge,Se,Ee,Ce,Ze,ve,nt,ke){if(F===Dr){g===!0&&(ze(i.BLEND),g=!1);return}if(g===!1&&(_e(i.BLEND),g=!0),F!==a0){if(F!==p||ke!==R){if((x!==Nr||w!==Nr)&&(i.blendEquation(i.FUNC_ADD),x=Nr,w=Nr),ke)switch(F){case Oa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ii:i.blendFunc(i.ONE,i.ONE);break;case Td:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ed:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",F);break}else switch(F){case Oa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Td:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ed:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",F);break}y=null,_=null,M=null,v=null,T.set(0,0,0),C=0,p=F,R=ke}return}Ee=Ee||$,Ce=Ce||ge,Ze=Ze||Se,($!==x||Ee!==w)&&(i.blendEquationSeparate(Z[$],Z[Ee]),x=$,w=Ee),(ge!==y||Se!==_||Ce!==M||Ze!==v)&&(i.blendFuncSeparate(oe[ge],oe[Se],oe[Ce],oe[Ze]),y=ge,_=Se,M=Ce,v=Ze),(ve.equals(T)===!1||nt!==C)&&(i.blendColor(ve.r,ve.g,ve.b,nt),T.copy(ve),C=nt),p=F,R=!1}function me(F,$){F.side===tn?ze(i.CULL_FACE):_e(i.CULL_FACE);let ge=F.side===Rn;$&&(ge=!ge),ce(ge),F.blending===Oa&&F.transparent===!1?se(Dr):se(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Se=F.stencilWrite;o.setTest(Se),Se&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),He(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(F){P!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),P=F)}function Ne(F){F!==i0?(_e(i.CULL_FACE),F!==D&&(F===wd?i.cullFace(i.BACK):F===s0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),D=F}function Te(F){F!==U&&(k&&i.lineWidth(F),U=F)}function He(F,$,ge){F?(_e(i.POLYGON_OFFSET_FILL),(z!==$||W!==ge)&&(z=$,W=ge,a.getReversed()&&($=-$,ge=-ge),i.polygonOffset($,ge))):ze(i.POLYGON_OFFSET_FILL)}function je(F){F?_e(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function Qe(F){F===void 0&&(F=i.TEXTURE0+Y-1),G!==F&&(i.activeTexture(F),G=F)}function B(F,$,ge){ge===void 0&&(G===null?ge=i.TEXTURE0+Y-1:ge=G);let Se=K[ge];Se===void 0&&(Se={type:void 0,texture:void 0},K[ge]=Se),(Se.type!==F||Se.texture!==$)&&(G!==ge&&(i.activeTexture(ge),G=ge),i.bindTexture(F,$||Ae[F]),Se.type=F,Se.texture=$)}function At(){let F=K[G];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ye(){try{i.compressedTexImage2D(...arguments)}catch(F){et("WebGLState:",F)}}function Tt(){try{i.compressedTexImage3D(...arguments)}catch(F){et("WebGLState:",F)}}function X(){try{i.texSubImage2D(...arguments)}catch(F){et("WebGLState:",F)}}function ue(){try{i.texSubImage3D(...arguments)}catch(F){et("WebGLState:",F)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(F){et("WebGLState:",F)}}function de(){try{i.compressedTexSubImage3D(...arguments)}catch(F){et("WebGLState:",F)}}function E(){try{i.texStorage2D(...arguments)}catch(F){et("WebGLState:",F)}}function S(){try{i.texStorage3D(...arguments)}catch(F){et("WebGLState:",F)}}function N(){try{i.texImage2D(...arguments)}catch(F){et("WebGLState:",F)}}function J(){try{i.texImage3D(...arguments)}catch(F){et("WebGLState:",F)}}function j(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function re(F,$){u[F]!==$&&(i.pixelStorei(F,$),u[F]=$)}function le(F){q.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),q.copy(F))}function V(F){xe.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),xe.copy(F))}function ee(F,$){let ge=l.get($);ge===void 0&&(ge=new WeakMap,l.set($,ge));let Se=ge.get(F);Se===void 0&&(Se=i.getUniformBlockIndex($,F.name),i.uniformBlockBinding($,Se,Se),ge.set(F,Se))}function be(F,$,ge){let Ee=l.get($).get(F);c[Ee]!==ge&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ee,ge),c[Ee]=ge)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},G=null,K={},d={},c={},f=new WeakMap,m=[],b=null,g=!1,p=null,x=null,y=null,_=null,w=null,M=null,v=null,T=new Ie(0,0,0),C=0,R=!1,P=null,D=null,U=null,z=null,W=null,q.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:ze,bindFramebuffer:ct,getBoundFramebuffer:Fe,drawBuffers:Je,useProgram:Me,setBlending:se,setMaterial:me,setFlipSided:ce,setCullFace:Ne,setLineWidth:Te,setPolygonOffset:He,setScissorTest:je,activeTexture:Qe,bindTexture:B,unbindTexture:At,compressedTexImage2D:Ye,compressedTexImage3D:Tt,texImage2D:N,texImage3D:J,pixelStorei:re,getParameter:j,updateUBOMapping:ee,uniformBlockBinding:be,texStorage2D:E,texStorage3D:S,texSubImage2D:X,texSubImage3D:ue,compressedTexSubImage2D:ae,compressedTexSubImage3D:de,scissor:le,viewport:V,reset:Re}}function SS(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pe,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,b=new FinalizationRegistry(E=>m.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,S){return g?new OffscreenCanvas(E,S):Ma("canvas")}function x(E,S,N){let J=1,j=de(E);if((j.width>N||j.height>N)&&(J=N/Math.max(j.width,j.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let re=Math.floor(J*j.width),le=Math.floor(J*j.height);d===void 0&&(d=p(re,le));let V=S?p(re,le):d;return V.width=re,V.height=le,V.getContext("2d").drawImage(E,0,0,re,le),Ke("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+re+"x"+le+")."),V}else return"data"in E&&Ke("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function y(E){return E.type===kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function _(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,S,N,J,j,re=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let le;J&&(le=e.get("EXT_texture_norm16"),le||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=S;if(S===i.RED&&(N===i.FLOAT&&(V=i.R32F),N===i.HALF_FLOAT&&(V=i.R16F),N===i.UNSIGNED_BYTE&&(V=i.R8),N===i.UNSIGNED_SHORT&&le&&(V=le.R16_EXT),N===i.SHORT&&le&&(V=le.R16_SNORM_EXT)),S===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(V=i.R8UI),N===i.UNSIGNED_SHORT&&(V=i.R16UI),N===i.UNSIGNED_INT&&(V=i.R32UI),N===i.BYTE&&(V=i.R8I),N===i.SHORT&&(V=i.R16I),N===i.INT&&(V=i.R32I)),S===i.RG&&(N===i.FLOAT&&(V=i.RG32F),N===i.HALF_FLOAT&&(V=i.RG16F),N===i.UNSIGNED_BYTE&&(V=i.RG8),N===i.UNSIGNED_SHORT&&le&&(V=le.RG16_EXT),N===i.SHORT&&le&&(V=le.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(V=i.RG8UI),N===i.UNSIGNED_SHORT&&(V=i.RG16UI),N===i.UNSIGNED_INT&&(V=i.RG32UI),N===i.BYTE&&(V=i.RG8I),N===i.SHORT&&(V=i.RG16I),N===i.INT&&(V=i.RG32I)),S===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(V=i.RGB8UI),N===i.UNSIGNED_SHORT&&(V=i.RGB16UI),N===i.UNSIGNED_INT&&(V=i.RGB32UI),N===i.BYTE&&(V=i.RGB8I),N===i.SHORT&&(V=i.RGB16I),N===i.INT&&(V=i.RGB32I)),S===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),N===i.UNSIGNED_INT&&(V=i.RGBA32UI),N===i.BYTE&&(V=i.RGBA8I),N===i.SHORT&&(V=i.RGBA16I),N===i.INT&&(V=i.RGBA32I)),S===i.RGB&&(N===i.UNSIGNED_SHORT&&le&&(V=le.RGB16_EXT),N===i.SHORT&&le&&(V=le.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(V=i.R11F_G11F_B10F)),S===i.RGBA){let ee=re?wo:mt.getTransfer(j);N===i.FLOAT&&(V=i.RGBA32F),N===i.HALF_FLOAT&&(V=i.RGBA16F),N===i.UNSIGNED_BYTE&&(V=ee===Dt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&le&&(V=le.RGBA16_EXT),N===i.SHORT&&le&&(V=le.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function v(E,S){let N;return E?S===null||S===Di||S===Fr?N=i.DEPTH24_STENCIL8:S===kn?N=i.DEPTH32F_STENCIL8:S===za&&(N=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Di||S===Fr?N=i.DEPTH_COMPONENT24:S===kn?N=i.DEPTH_COMPONENT32F:S===za&&(N=i.DEPTH_COMPONENT16),N}function T(E,S){return y(E)===!0||E.isFramebufferTexture&&E.minFilter!==kt&&E.minFilter!==hn?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function C(E){let S=new WeakRef(E);n.get(E).__ref=S,m.add(S),b.register(E,S,S)}function R(E){let S=n.get(E).__ref;S!==void 0&&(m.delete(S),b.unregister(S))}function P(E){U(E.target)}function D(E){z(E.target)}function U(E){E.removeEventListener("dispose",P),R(E),Y(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function z(E){E.removeEventListener("dispose",D),R(E),ie(E)}function W(){for(let E of m){let S=E.deref();S!==void 0&&(S.isRenderTarget===!0?z(S):U(S))}m.clear(),u.clear()}function Y(E){let S=n.get(E);if(S.__webglInit===void 0)return;let N=E.source,J=f.get(N);if(J){let j=J[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(E),Object.keys(J).length===0&&f.delete(N)}n.remove(E)}function k(E){let S=n.get(E);i.deleteTexture(S.__webglTexture);let N=E.source,J=f.get(N);delete J[S.__cacheKey],a.memory.textures--}function ie(E){let S=n.get(E);S.__depthDisposeCallback&&S.__depthDisposeCallback();let N=E.depthTexture;if(N&&N.renderTarget===E&&U(N),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let re=0;re<S.__webglFramebuffer[j].length;re++)i.deleteFramebuffer(S.__webglFramebuffer[j][re]);else i.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)i.deleteFramebuffer(S.__webglFramebuffer[j]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let J=E.textures;for(let j=0,re=J.length;j<re;j++){let le=n.get(J[j]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),n.remove(J[j])}n.remove(E)}let O=0;function G(){O=0}function K(){return O}function fe(E){O=E}function he(){let E=O;return E>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,E}function q(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.mipmapsAutoUpdate),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function xe(E,S){let N=n.get(E);if(E.isVideoTexture&&ue(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&N.__version!==E.version){let J=E.image;if(J===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{se(N,E,S);return}}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+S)}function we(E,S){let N=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){se(N,E,S);return}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+S)}function Ae(E,S){let N=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){se(N,E,S);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+S)}function _e(E,S){let N=n.get(E);if(E.version>0&&N.__version!==E.version){me(N,E,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+S)}let ze={[An]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[_a]:i.MIRRORED_REPEAT},ct={[kt]:i.NEAREST,[Ba]:i.NEAREST_MIPMAP_NEAREST,[Qo]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[Jl]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},Fe={[I0]:i.NEVER,[Xd]:i.ALWAYS,[L0]:i.LESS,[Wd]:i.LEQUAL,[D0]:i.EQUAL,[qd]:i.GEQUAL,[N0]:i.GREATER,[F0]:i.NOTEQUAL};function Je(E,S){let N=S.magFilter,J=S.minFilter;if(S.type===kn&&S.format!==Ji&&S.format!==is&&e.has("OES_texture_float_linear")===!1&&((N!==kt||J!==kt&&J!==Ba)&&bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=kt,J=J!==kt&&J!==hn&&S.mipmaps.length>0?Ba:kt),i.texParameteri(E,i.TEXTURE_WRAP_S,ze[S.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ze[S.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ze[S.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ct[N]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ct[J]),S.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Fe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===kt||S.minFilter!==Qo&&S.minFilter!==_i||S.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Me(E,S){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",P),C(S));let J=S.source,j=f.get(J);j===void 0&&(j={},f.set(J,j));let re=q(S);if(re!==E.__cacheKey){j[re]===void 0&&(j[re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),j[re].usedTimes++;let le=j[E.__cacheKey];le!==void 0&&(j[E.__cacheKey].usedTimes--,le.usedTimes===0&&k(S)),E.__cacheKey=re,E.__webglTexture=j[re].texture}return N}function Z(E,S,N){return Math.floor(Math.floor(E/N)/S)}function oe(E,S,N,J){let re=E.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,N,J,S.data);else{re.sort((Re,F)=>Re.start-F.start);let le=0;for(let Re=1;Re<re.length;Re++){let F=re[le],$=re[Re],ge=F.start+F.count,Se=Z($.start,S.width,4),Ee=Z(F.start,S.width,4);$.start<=ge+1&&Se===Ee&&Z($.start+$.count-1,S.width,4)===Se?F.count=Math.max(F.count,$.start+$.count-F.start):(++le,re[le]=$)}re.length=le+1;let V=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Re=0,F=re.length;Re<F;Re++){let $=re[Re],ge=Math.floor($.start/4),Se=Math.ceil($.count/4),Ee=ge%S.width,Ce=Math.floor(ge/S.width),Ze=Se,ve=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,Ee,Ce,Ze,ve,N,J,S.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,V),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function se(E,S,N){let J=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=i.TEXTURE_3D);let j=Me(E,S),re=S.source;t.bindTexture(J,E.__webglTexture,i.TEXTURE0+N);let le=n.get(re);if(re.version!==le.__version||j===!0){if(t.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ve=mt.getPrimaries(mt.workingColorSpace),nt=S.colorSpace===Ni?null:mt.getPrimaries(S.colorSpace),ke=S.colorSpace===Ni||ve===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ee=x(S.image,!1,s.maxTextureSize);ee=ae(S,ee);let be=r.convert(S.format,S.colorSpace),Re=r.convert(S.type),F=M(S.internalFormat,be,Re,S.normalized,S.colorSpace,S.isVideoTexture);Je(J,S);let $,ge=S.mipmaps,Se=S.isVideoTexture!==!0,Ee=le.__version===void 0||j===!0,Ce=re.dataReady,Ze=T(S,ee);if(S.isDepthTexture)F=v(S.format===is,S.type),Ee&&(Se?t.texStorage2D(i.TEXTURE_2D,1,F,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,F,ee.width,ee.height,0,be,Re,null));else if(S.isDataTexture)if(ge.length>0){Se&&Ee&&t.texStorage2D(i.TEXTURE_2D,Ze,F,ge[0].width,ge[0].height);for(let ve=0,nt=ge.length;ve<nt;ve++)$=ge[ve],Se?Ce&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,$.width,$.height,be,Re,$.data):t.texImage2D(i.TEXTURE_2D,ve,F,$.width,$.height,0,be,Re,$.data);S.generateMipmaps=!1}else Se?(Ee&&t.texStorage2D(i.TEXTURE_2D,Ze,F,ee.width,ee.height),Ce&&oe(S,ee,be,Re)):t.texImage2D(i.TEXTURE_2D,0,F,ee.width,ee.height,0,be,Re,ee.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Se&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,F,ge[0].width,ge[0].height,ee.depth);for(let ve=0,nt=ge.length;ve<nt;ve++)if($=ge[ve],S.format!==Kn)if(be!==null)if(Se){if(Ce)if(S.layerUpdates.size>0){let ke=nf($.width,$.height,S.format,S.type);for(let Pe of S.layerUpdates){let lt=$.data.subarray(Pe*ke/$.data.BYTES_PER_ELEMENT,(Pe+1)*ke/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,Pe,$.width,$.height,1,be,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,$.width,$.height,ee.depth,be,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,F,$.width,$.height,ee.depth,0,$.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,$.width,$.height,ee.depth,be,Re,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,F,$.width,$.height,ee.depth,0,be,Re,$.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Se&&Ee&&t.texStorage2D(i.TEXTURE_2D,Ze,F,ge[0].width,ge[0].height);for(let ve=0,nt=ge.length;ve<nt;ve++)$=ge[ve],S.format!==Kn?be!==null?Se?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,$.width,$.height,be,$.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,F,$.width,$.height,0,$.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Ce&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,$.width,$.height,be,Re,$.data):t.texImage2D(i.TEXTURE_2D,ve,F,$.width,$.height,0,be,Re,$.data)}else if(S.isDataArrayTexture)if(Se){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,F,ee.width,ee.height,ee.depth),Ce)if(S.layerUpdates.size>0){let ve=nf(ee.width,ee.height,S.format,S.type);for(let nt of S.layerUpdates){let ke=ee.data.subarray(nt*ve/ee.data.BYTES_PER_ELEMENT,(nt+1)*ve/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,ee.width,ee.height,1,be,Re,ke)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,be,Re,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,ee.width,ee.height,ee.depth,0,be,Re,ee.data);else if(S.isData3DTexture)Se?(Ee&&t.texStorage3D(i.TEXTURE_3D,Ze,F,ee.width,ee.height,ee.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,be,Re,ee.data)):t.texImage3D(i.TEXTURE_3D,0,F,ee.width,ee.height,ee.depth,0,be,Re,ee.data);else if(S.isFramebufferTexture){if(Ee)if(Se)t.texStorage2D(i.TEXTURE_2D,Ze,F,ee.width,ee.height);else{let ve=ee.width,nt=ee.height;for(let ke=0;ke<Ze;ke++)t.texImage2D(i.TEXTURE_2D,ke,F,ve,nt,0,be,Re,null),ve>>=1,nt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ve=i.canvas;if(ve.getAttribute("content")!=="drawable"&&ve.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==ve){ve.appendChild(ee),u.add(S),ve.onpaint=lt=>{let jt=lt.changedElements;for(let wi of u)jt.includes(wi.image)&&(wi.needsUpdate=!0)},ve.requestPaint();return}let nt;try{nt=ve.getElementImageDefaultSize(ee)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;ve.requestPaint();return}let ke=Math.ceil(nt.width),Pe=Math.ceil(nt.height);if(ke===0||Pe===0)return;(Ee||E.__width!==ke||E.__height!==Pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ke,Pe,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=ke,E.__height=Pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:ke,height:Pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ge.length>0){if(Se&&Ee){let ve=de(ge[0]);t.texStorage2D(i.TEXTURE_2D,Ze,F,ve.width,ve.height)}for(let ve=0,nt=ge.length;ve<nt;ve++)$=ge[ve],Se?Ce&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,be,Re,$):t.texImage2D(i.TEXTURE_2D,ve,F,be,Re,$);S.generateMipmaps=!1}else if(Se){if(Ee){let ve=de(ee);t.texStorage2D(i.TEXTURE_2D,Ze,F,ve.width,ve.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Re,ee)}else t.texImage2D(i.TEXTURE_2D,0,F,be,Re,ee);y(S)&&S.mipmapsAutoUpdate===!0&&_(J),le.__version=re.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function me(E,S,N){if(S.image.length!==6)return;let J=Me(E,S),j=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+N);let re=n.get(j);if(j.version!==re.__version||J===!0){t.activeTexture(i.TEXTURE0+N);let le=mt.getPrimaries(mt.workingColorSpace),V=S.colorSpace===Ni?null:mt.getPrimaries(S.colorSpace),ee=S.colorSpace===Ni||le===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let be=S.isCompressedTexture||S.image[0].isCompressedTexture,Re=S.image[0]&&S.image[0].isDataTexture,F=[];for(let Pe=0;Pe<6;Pe++)!be&&!Re?F[Pe]=x(S.image[Pe],!0,s.maxCubemapSize):F[Pe]=Re?S.image[Pe].image:S.image[Pe],F[Pe]=ae(S,F[Pe]);let $=F[0],ge=r.convert(S.format,S.colorSpace),Se=r.convert(S.type),Ee=M(S.internalFormat,ge,Se,S.normalized,S.colorSpace),Ce=S.isVideoTexture!==!0,Ze=re.__version===void 0||J===!0,ve=j.dataReady,nt=T(S,$);Je(i.TEXTURE_CUBE_MAP,S);let ke;if(S.isDepthTexture){if(Ee=v(S.format===is,S.type),Ze)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ee,$.width,$.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ee,$.width,$.height,0,ge,Se,null)}else if(be){Ce&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Ee,$.width,$.height);for(let Pe=0;Pe<6;Pe++){ke=F[Pe].mipmaps;for(let lt=0;lt<ke.length;lt++){let jt=ke[lt];S.format!==Kn?ge!==null?Ce?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt,0,0,jt.width,jt.height,ge,jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt,Ee,jt.width,jt.height,0,jt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt,0,0,jt.width,jt.height,ge,Se,jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt,Ee,jt.width,jt.height,0,ge,Se,jt.data)}}}else{if(ke=S.mipmaps,Ce&&Ze){ke.length>0&&nt++;let Pe=de(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Ee,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(Re){Ce?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,F[Pe].width,F[Pe].height,ge,Se,F[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ee,F[Pe].width,F[Pe].height,0,ge,Se,F[Pe].data);for(let lt=0;lt<ke.length;lt++){let wi=ke[lt].image[Pe].image;Ce?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt+1,0,0,wi.width,wi.height,ge,Se,wi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt+1,Ee,wi.width,wi.height,0,ge,Se,wi.data)}}else{Ce?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ge,Se,F[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ee,ge,Se,F[Pe]);for(let lt=0;lt<ke.length;lt++){let jt=ke[lt];Ce?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt+1,0,0,ge,Se,jt.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt+1,Ee,ge,Se,jt.image[Pe])}}}y(S)&&S.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),re.__version=j.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function ce(E,S,N,J,j,re){let le=r.convert(N.format,N.colorSpace),V=r.convert(N.type),ee=M(N.internalFormat,le,V,N.normalized,N.colorSpace),be=n.get(S),Re=n.get(N);if(Re.__renderTarget=S,!be.__hasExternalTextures){let F=Math.max(1,S.width>>re),$=Math.max(1,S.height>>re);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,re,ee,F,$,S.depth,0,le,V,null):t.texImage2D(j,re,ee,F,$,0,le,V,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),X(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,j,Re.__webglTexture,0,Tt(S)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,j,Re.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(E,S,N){if(i.bindRenderbuffer(i.RENDERBUFFER,E),S.depthBuffer){let J=S.depthTexture,j=J&&J.isDepthTexture?J.type:null,re=v(S.stencilBuffer,j),le=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;X(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(S),re,S.width,S.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(S),re,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,re,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,E)}else{let J=S.textures;for(let j=0;j<J.length;j++){let re=J[j],le=r.convert(re.format,re.colorSpace),V=r.convert(re.type),ee=M(re.internalFormat,le,V,re.normalized,re.colorSpace);X(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(S),ee,S.width,S.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(S),ee,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ee,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(E,S,N){let J=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(S.depthTexture);j.__renderTarget=S;let re=J?S.depthTexture.image[0]:S.depthTexture.image;(!j.__webglTexture||re.width!==S.width||re.height!==S.height)&&(re.width=S.width,re.height=S.height,S.depthTexture.needsUpdate=!0),J?_e(S.depthTexture,0):xe(S.depthTexture,0);let le=j.__webglTexture,V=Tt(S),ee=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,be=S.depthTexture.format===is?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ji)X(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ee,le,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,be,ee,le,0);else if(S.depthTexture.format===is)X(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ee,le,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,be,ee,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function He(E){let S=n.get(E),N=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let J=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",j)};J.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=J}if(E.depthTexture&&!S.__autoAllocateDepthBuffer)if(N)for(let J=0;J<6;J++)Te(S.__webglFramebuffer[J],E,J);else E.texture.mipmaps.length>0?Te(S.__webglFramebuffer[0],E,0):Te(S.__webglFramebuffer,E,0);else if(N){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=i.createRenderbuffer(),Ne(S.__webglDepthbuffer[J],E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,re)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ne(S.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(E,S,N){let J=n.get(E);S!==void 0&&ce(J.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&He(E)}function Qe(E){let S=E.texture,N=n.get(E),J=n.get(S);E.addEventListener("dispose",D),C(E);let j=E.textures,re=E.isWebGLCubeRenderTarget===!0,le=j.length>1;if(le||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=S.version,a.memory.textures++),re){N.__webglFramebuffer=[];for(let V=0;V<6;V++)if(S.mipmaps.length>0){N.__webglFramebuffer[V]=[];for(let ee=0;ee<S.mipmaps.length;ee++)N.__webglFramebuffer[V][ee]=i.createFramebuffer()}else N.__webglFramebuffer[V]=i.createFramebuffer()}else{if(S.mipmaps.length>0){N.__webglFramebuffer=[];for(let V=0;V<S.mipmaps.length;V++)N.__webglFramebuffer[V]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(le)for(let V=0,ee=j.length;V<ee;V++){let be=n.get(j[V]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&X(E)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let V=0;V<j.length;V++){let ee=j[V];N.__webglColorRenderbuffer[V]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[V]);let be=r.convert(ee.format,ee.colorSpace),Re=r.convert(ee.type),F=M(ee.internalFormat,be,Re,ee.normalized,ee.colorSpace,E.isXRRenderTarget===!0),$=Tt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,F,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,N.__webglColorRenderbuffer[V])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Ne(N.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Je(i.TEXTURE_CUBE_MAP,S);for(let V=0;V<6;V++)if(S.mipmaps.length>0)for(let ee=0;ee<S.mipmaps.length;ee++)ce(N.__webglFramebuffer[V][ee],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,ee);else ce(N.__webglFramebuffer[V],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);y(S)?_(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(le){for(let V=0,ee=j.length;V<ee;V++){let be=j[V],Re=n.get(be),F=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(F=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,Re.__webglTexture),Je(F,be),ce(N.__webglFramebuffer,E,be,i.COLOR_ATTACHMENT0+V,F,0),y(be)&&_(F)}t.unbindTexture()}else{let V=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(V=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(V,J.__webglTexture),Je(V,S),S.mipmaps.length>0)for(let ee=0;ee<S.mipmaps.length;ee++)ce(N.__webglFramebuffer[ee],E,S,i.COLOR_ATTACHMENT0,V,ee);else ce(N.__webglFramebuffer,E,S,i.COLOR_ATTACHMENT0,V,0);y(S)?_(V):S.mipmaps.length>0&&i.texParameteri(V,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&He(E)}function B(E){let S=E.textures;for(let N=0,J=S.length;N<J;N++){let j=S[N];if(y(j)&&j.mipmapsAutoUpdate===!0){let re=w(E),le=n.get(j).__webglTexture;t.bindTexture(re,le),_(re),t.unbindTexture()}}}let At=[];function Ye(E){if(E.samples>0){if(X(E)===!1){let S=E.textures,N=E.width,J=E.height,j=i.COLOR_BUFFER_BIT,re=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(E),V=S.length>1;if(V)for(let be=0;be<S.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let be=0;be<S.length;be++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),V){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[be]);let Re=n.get(S[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,N,J,0,0,N,J,j,i.NEAREST),c===!0&&(At.length=0,At.push(i.COLOR_ATTACHMENT0+be),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&At.push(re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,At))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),V)for(let be=0;be<S.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,le.__webglColorRenderbuffer[be]);let Re=n.get(S[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let S=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Tt(E){return Math.min(s.maxSamples,E.samples)}function X(E){let S=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ue(E){let S=a.render.frame;h.get(E)!==S&&(h.set(E,S),E.update())}function ae(E,S){let N=E.colorSpace,J=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==wn&&N!==Ni&&(mt.getTransfer(N)===Dt?(J!==Kn||j!==si)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",N)),S}function de(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=he,this.resetTextureUnits=G,this.getTextureUnits=K,this.setTextureUnits=fe,this.setTexture2D=xe,this.setTexture2DArray=we,this.setTexture3D=Ae,this.setTextureCube=_e,this.rebindTextures=je,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=X,this.dispose=W}function wS(i,e){function t(n,s=Ni){let r,a=mt.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===$l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kd)return i.BYTE;if(n===Od)return i.SHORT;if(n===za)return i.UNSIGNED_SHORT;if(n===Zl)return i.INT;if(n===Di)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===Hd)return i.ALPHA;if(n===Gd)return i.RGB;if(n===Kn)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===is)return i.DEPTH_STENCIL;if(n===eh)return i.RED;if(n===th)return i.RED_INTEGER;if(n===Ks)return i.RG;if(n===nh)return i.RG_INTEGER;if(n===ih)return i.RGBA_INTEGER;if(n===ec||n===tc||n===nc||n===ic)if(a===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ec)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ec)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ic)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sh||n===rh||n===ah||n===oh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ch||n===lh||n===hh||n===uh||n===dh||n===sc||n===fh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ch||n===lh)return a===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===uh)return r.COMPRESSED_R11_EAC;if(n===dh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sc)return r.COMPRESSED_RG11_EAC;if(n===fh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ph||n===mh||n===gh||n===bh||n===xh||n===vh||n===_h||n===yh||n===Mh||n===Sh||n===wh||n===Th||n===Eh||n===Ah)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ph)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_h)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Th)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ah)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rh||n===Ch||n===Ph)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rh)return a===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ih||n===Lh||n===rc||n===Dh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ih)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var TS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ES=`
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

}`,ff=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ht({vertexShader:TS,fragmentShader:ES,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new Qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pf=class extends Zi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,b=typeof XRWebGLBinding<"u",g=new ff,p={},x=t.getContextAttributes(),y=null,_=null,w=[],M=[],v=new pe,T=null,C=null,R=new cn;R.viewport=new gt;let P=new cn;P.viewport=new gt;let D=[R,P],U=new Kl,z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let xe=w[q];return xe===void 0&&(xe=new wa,w[q]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(q){let xe=w[q];return xe===void 0&&(xe=new wa,w[q]=xe),xe.getGripSpace()},this.getHand=function(q){let xe=w[q];return xe===void 0&&(xe=new wa,w[q]=xe),xe.getHandSpace()};function Y(q){let xe=M.indexOf(q.inputSource);if(xe===-1)return;let we=w[xe];we!==void 0&&(we.update(q.inputSource,q.frame,l||a),we.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",ie);for(let q=0;q<w.length;q++){let xe=M[q];xe!==null&&(M[q]=null,w[q].disconnect(xe))}z=null,W=null,g.reset();for(let q in p)delete p[q];if(e.setRenderTarget(y),f=null,d=null,u=null,s=null,_=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(v.width,v.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",k),s.addEventListener("inputsourceschange",ie),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ae=null,_e=null;x.depth&&(_e=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=x.stencil?is:Ji,Ae=x.stencil?Fr:Di);let ze={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ze),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new qt(d.textureWidth,d.textureHeight,{format:Kn,type:si,depthTexture:new ws(d.textureWidth,d.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let we={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new qt(f.framebufferWidth,f.framebufferHeight,{format:Kn,type:si,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie(q){for(let xe=0;xe<q.removed.length;xe++){let we=q.removed[xe],Ae=M.indexOf(we);Ae>=0&&(M[Ae]=null,w[Ae].disconnect(we))}for(let xe=0;xe<q.added.length;xe++){let we=q.added[xe],Ae=M.indexOf(we);if(Ae===-1){for(let ze=0;ze<w.length;ze++)if(ze>=M.length){M.push(we),Ae=ze;break}else if(M[ze]===null){M[ze]=we,Ae=ze;break}if(Ae===-1)break}let _e=w[Ae];_e&&_e.connect(we)}}function O(q,xe){xe===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(xe.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let xe=q.near,we=q.far;g.texture!==null&&(g.depthNear>0&&(xe=g.depthNear),g.depthFar>0&&(we=g.depthFar)),U.near=P.near=R.near=xe,U.far=P.far=R.far=we,(z!==U.near||W!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),z=U.near,W=U.far),U.layers.mask=q.layers.mask|6,R.layers.mask=U.layers.mask&-5,P.layers.mask=U.layers.mask&-3;let Ae=q.parent,_e=U.cameras;O(U,Ae);for(let ze=0;ze<_e.length;ze++)O(_e[ze],Ae);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),G(q,U,Ae)};function G(q,xe,we){we===null?q.matrix.copy(xe.matrixWorld):(q.matrix.copy(we.matrixWorld),q.matrix.invert(),q.matrix.multiply(xe.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(xe.projectionMatrix),q.projectionMatrixInverse.copy(xe.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=gr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(q){return p[q]};let K=null;function fe(q,xe){if(h=xe.getViewerPose(l||a),m=xe,h!==null){let we=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Ae=!1;we.length!==U.cameras.length&&(U.cameras.length=0,Ae=!0);for(let Fe=0;Fe<we.length;Fe++){let Je=we[Fe],Me=null;if(f!==null)Me=f.getViewport(Je);else{let oe=u.getViewSubImage(d,Je);Me=oe.viewport,Fe===0&&(e.setRenderTargetTextures(_,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(_))}let Z=D[Fe];Z===void 0&&(Z=new cn,Z.layers.enable(Fe),Z.viewport=new gt,D[Fe]=Z),Z.matrix.fromArray(Je.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Je.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Me.x,Me.y,Me.width,Me.height),Fe===0&&(U.matrix.copy(Z.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ae===!0&&U.cameras.push(Z)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let Fe=u.getDepthInformation(we[0]);Fe&&Fe.isValid&&Fe.texture&&g.init(Fe,s.renderState)}if(_e&&_e.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let Fe=0;Fe<we.length;Fe++){let Je=we[Fe].camera;if(Je){let Me=p[Je];Me||(Me=new Fo,p[Je]=Me);let Z=u.getCameraImage(Je);Me.sourceTexture=Z}}}}for(let we=0;we<w.length;we++){let Ae=M[we],_e=w[we];Ae!==null&&_e!==void 0&&_e.update(Ae,xe,l||a)}K&&K(q,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),m=null}let he=new gg;he.setAnimationLoop(fe),this.setAnimationLoop=function(q){K=q},this.dispose=function(){}}},AS=new Ge,Eg=new at;Eg.set(-1,0,0,0,1,0,0,0,1);function RS(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Qd(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,y,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,x,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),y=x.envMap,_=x.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(AS.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Eg),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function CS(i,e,t,n){let s={},r={};function a(x,y){let _=y.program;n.uniformBlockBinding(x,_,s[x.id])}function o(x,y){let _=s[x.id];_===void 0&&(m(x),_=c(x),s[x.id]=_,x.addEventListener("dispose",g));let w=y.program;n.updateUBOMapping(x,w);let M=e.render.frame;r[x.id]!==M&&(l(x),r[x.id]=M)}function c(x){let y=i.createBuffer(),_=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(x){let y=s[x.id],_=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,v=_.length;M<v;M++){let T=_[M];if(Array.isArray(T))for(let C=0,R=T.length;C<R;C++)h(T[C],M,C,w);else h(T,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,y,_,w){if(d(x,y,_,w)===!0){let M=x.__offset,v=x.value;if(Array.isArray(v)){let T=0;for(let C=0;C<v.length;C++){let R=v[C],P=b(R,!0);u(R,x.__data,T),T+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}function u(x,y,_){typeof x=="number"||typeof x=="boolean"?y[_]=x:x.isMatrix3?(y[_]=x.elements[0],y[_+1]=x.elements[1],y[_+2]=x.elements[2],y[_+3]=0,y[_+4]=x.elements[3],y[_+5]=x.elements[4],y[_+6]=x.elements[5],y[_+7]=0,y[_+8]=x.elements[6],y[_+9]=x.elements[7],y[_+10]=x.elements[8],y[_+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-_),_):x.toArray(y,_)}function d(x,y,_,w){let M=x.value,v=y+"_"+_;if(Array.isArray(M)){w[v]===void 0&&(w[v]=[]);let T=w[v],C=!1;for(let R=0;R<M.length;R++)f(M[R],T,R)===!0&&(C=!0);return C}return f(M,w,v)}function f(x,y,_){if(y[_]===void 0)return typeof x=="number"||typeof x=="boolean"?y[_]=x:ArrayBuffer.isView(x)?y[_]=x.slice():y[_]=x.clone(),!0;{let w=y[_];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return y[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function m(x){let y=x.uniforms,_=0,w=16;for(let v=0,T=y.length;v<T;v++){let C=Array.isArray(y[v])?y[v]:[y[v]];for(let R=0,P=C.length;R<P;R++){let D=C[R],U=Array.isArray(D.value)?D.value:[D.value],z=Array.isArray(y[v])||Array.isArray(D.value),W=_;for(let k=0,ie=U.length;k<ie;k++){let O=U[k],G=b(O,z),K=_%w,fe=K%G.boundary,he=K+fe;_+=fe,he!==0&&w-he<G.storage&&(_+=w-he),k===0&&(W=_),_+=G.storage}let Y=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Y((_-W)/Float32Array.BYTES_PER_ELEMENT),D.__offset=W}}let M=_%w;return M>0&&(_+=w-M),x.__size=_,x.__cache={},this}function b(x,y){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(x){let y=x.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var PS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rs=null;function IS(){return rs===null&&(rs=new Ss(PS,16,16,Ks,xn),rs.name="DFG_LUT",rs.minFilter=hn,rs.magFilter=hn,rs.wrapS=$n,rs.wrapT=$n,rs.generateMipmaps=!1,rs.needsUpdate=!0),rs}var Bh=class{constructor(e={}){let{canvas:t=U0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=si}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let b=f,g=new Set([ih,nh,th]),p=new Set([si,Di,za,Fr,$l,Ql]),x=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,v=[],T=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,D=null,U=null,z=null,W=null;this._outputColorSpace=Ft;let Y=0,k=0,ie=null,O=-1,G=null,K=new gt,fe=new gt,he=null,q=new Ie(0),xe=0,we=t.width,Ae=t.height,_e=1,ze=null,ct=null,Fe=new gt(0,0,we,Ae),Je=new gt(0,0,we,Ae),Me=!1,Z=new Vs,oe=new Cl,se=!1,me=!1,ce=new Ge,Ne=new L,Te=new gt,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Qe(){return ie===null?_e:1}let B=n;function At(A,H){return t.getContext(A,H)}let Ye,Tt,X,ue,ae,de,E,S,N,J,j,re,le,V,ee,be,Re,F,$,ge,Se,Ee,Ce;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),B===null){let H="webgl2";if(B=At(H,A),B===null)throw At(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(A){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),et("WebGLRenderer: "+A.message),A}function Ze(){Ye=new G1(B),Ye.init(),Se=new wS(B,Ye),Tt=new I1(B,Ye,e,Se),X=new MS(B,Ye),Tt.reversedDepthBuffer&&d&&X.buffers.depth.setReversed(!0),U=B.createFramebuffer(),z=B.createFramebuffer(),W=B.createFramebuffer(),ue=new q1(B),ae=new cS,de=new SS(B,Ye,X,ae,Tt,Se,ue),E=new H1(R),S=new Wv(B),Ee=new C1(B,S),N=new V1(B,S,ue,Ee),J=new j1(B,N,S,Ee,ue),F=new X1(B,Tt,de),ee=new L1(ae),j=new oS(R,E,Ye,Tt,Ee,ee),re=new RS(R,ae),le=new hS,V=new gS(Ye),Re=new R1(R,E,X,J,m,c),be=new yS(R,J,Tt),Ce=new CS(B,ue,Tt,X),$=new P1(B,Ye,ue),ge=new W1(B,Ye,ue),ue.programs=j.programs,R.capabilities=Tt,R.extensions=Ye,R.properties=ae,R.renderLists=le,R.shadowMap=be,R.state=X,R.info=ue}b!==si&&(C=new Y1(b,t.width,t.height,o,s,r));let ve=new pf(R,B);this.xr=ve,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=Ye.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ye.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(A){A===void 0||A===_e||(_e=A,this.setSize(we,Ae,!1))},this.getSize=function(A){return A.set(we,Ae)},this.setSize=function(A,H,ne=!0){if(ve.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}we=A,Ae=H,t.width=Math.floor(A*_e),t.height=Math.floor(H*_e),ne===!0&&(t.style.width=A+"px",t.style.height=H+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(we*_e,Ae*_e).floor()},this.setDrawingBufferSize=function(A,H,ne){we=A,Ae=H,_e=ne,t.width=Math.floor(A*ne),t.height=Math.floor(H*ne),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(b===si){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(K)},this.getViewport=function(A){return A.copy(Fe)},this.setViewport=function(A,H,ne,Q){A.isVector4?Fe.set(A.x,A.y,A.z,A.w):Fe.set(A,H,ne,Q),X.viewport(K.copy(Fe).multiplyScalar(Qe()).round())},this.getScissor=function(A){return A.copy(Je)},this.setScissor=function(A,H,ne,Q){A.isVector4?Je.set(A.x,A.y,A.z,A.w):Je.set(A,H,ne,Q),X.scissor(fe.copy(Je).multiplyScalar(Qe()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(A){X.setScissorTest(Me=A)},this.setOpaqueSort=function(A){ze=A},this.setTransparentSort=function(A){ct=A},this.getClearColor=function(A){return A.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,ne=!0){let Q=0;if(A){let te=!1;if(ie!==null){let Le=ie.texture.format;te=g.has(Le)}if(te){let Le=ie.texture.type,Ve=p.has(Le),De=Re.getClearColor(),Oe=Re.getClearAlpha(),$e=De.r,rt=De.g,yt=De.b;Ve?(x[0]=$e,x[1]=rt,x[2]=yt,x[3]=Oe,B.clearBufferuiv(B.COLOR,0,x)):(y[0]=$e,y[1]=rt,y[2]=yt,y[3]=Oe,B.clearBufferiv(B.COLOR,0,y))}else Q|=B.COLOR_BUFFER_BIT}H&&(Q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&B.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),C!==null&&C.dispose(),Re.dispose(),le.dispose(),V.dispose(),de.dispose(),ae.dispose(),E.dispose(),J.dispose(),N.dispose(),Ee.dispose(),Ce.dispose(),j.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Jp),ve.removeEventListener("sessionend",Zp),rr.stop()};function nt(A){A.preventDefault(),To("WebGLRenderer: Context Lost."),P=!0}function ke(){To("WebGLRenderer: Context Restored."),P=!1;let A=ue.autoReset,H=be.enabled,ne=be.autoUpdate,Q=be.needsUpdate,te=be.type;Ze(),ue.autoReset=A,be.enabled=H,be.autoUpdate=ne,be.needsUpdate=Q,be.type=te}function Pe(A){et("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function lt(A){let H=A.target;H.removeEventListener("dispose",lt),jt(H)}function jt(A){wi(A),ae.remove(A)}function wi(A){let H=ae.get(A).programs;H!==void 0&&(H.forEach(function(ne){j.releaseProgram(ne)}),(A.isShaderMaterial||A.isNodeMaterial)&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,ne,Q,te,Le){H===null&&(H=He);let Ve=te.isMesh&&te.matrixWorld.determinantAffine()<0,De=ax(A,H,ne,Q,te);X.setMaterial(Q,Ve);let Oe=ne.index,$e=1;if(Q.wireframe===!0){if(Oe=N.getWireframeAttribute(ne),Oe===void 0)return;$e=2}let rt=ne.drawRange,yt=ne.attributes.position,qe=rt.start*$e,xt=(rt.start+rt.count)*$e;Le!==null&&(qe=Math.max(qe,Le.start*$e),xt=Math.min(xt,(Le.start+Le.count)*$e)),Oe!==null?(qe=Math.max(qe,0),xt=Math.min(xt,Oe.count)):yt!=null&&(qe=Math.max(qe,0),xt=Math.min(xt,yt.count));let on=xt-qe;if(on<0||on===1/0)return;Ee.setup(te,Q,De,ne,Oe);let Wt,Bt=$;if(Oe!==null&&(Wt=S.get(Oe),Bt=ge,Bt.setIndex(Wt)),te.isMesh)Q.wireframe===!0?(X.setLineWidth(Q.wireframeLinewidth*Qe()),Bt.setMode(B.LINES)):Bt.setMode(B.TRIANGLES);else if(te.isLine){let Pn=Q.linewidth;Pn===void 0&&(Pn=1),X.setLineWidth(Pn*Qe()),te.isLineSegments?Bt.setMode(B.LINES):te.isLineLoop?Bt.setMode(B.LINE_LOOP):Bt.setMode(B.LINE_STRIP)}else te.isPoints?Bt.setMode(B.POINTS):te.isSprite&&Bt.setMode(B.TRIANGLES);if(te.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))Bt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Pn=te._multiDrawStarts,We=te._multiDrawCounts,Xn=te._multiDrawCount,Lt=Oe?S.get(Oe).bytesPerElement:1,ar=ae.get(Q).currentProgram.getUniforms();for(let In=0;In<Xn;In++)ar.setValue(B,"_gl_DrawID",In),Bt.render(Pn[In]/Lt,We[In])}else if(te.isInstancedMesh)Bt.renderInstances(qe,on,te.count);else if(ne.isInstancedBufferGeometry){let Pn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,We=Math.min(ne.instanceCount,Pn);Bt.renderInstances(qe,on,We)}else Bt.render(qe,on)};function Yp(A,H,ne,Q){D!==null&&A.isNodeMaterial&&D.setObject(Q,A),se===!0&&ee.setState(A,ne,!1),A.transparent===!0&&A.side===tn&&A.forceSinglePass===!1?(A.side=Rn,A.needsUpdate=!0,so(A,H,Q),A.side=ns,A.needsUpdate=!0,so(A,H,Q),A.side=tn):so(A,H,Q)}this.compile=function(A,H,ne=null){ne===null&&(ne=A),D!==null&&D.renderStart(A,H,ne),M=V.get(ne),M.init(H),T.push(M),ne.traverseVisible(function(te){te.isLight&&te.layers.test(H.layers)&&(M.pushLight(te),te.castShadow&&M.pushShadow(te))}),A!==ne&&A.traverseVisible(function(te){te.isLight&&te.layers.test(H.layers)&&(M.pushLight(te),te.castShadow&&M.pushShadow(te))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),me=this.localClippingEnabled,se=ee.init(this.clippingPlanes,me),se===!0&&ee.setGlobalState(this.clippingPlanes,H),D!==null&&be.render(M.state.shadowsArray,ne,H);let Q=new Set;return A.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Le=te.material;if(Le)if(Array.isArray(Le))for(let Ve=0;Ve<Le.length;Ve++){let De=Le[Ve];Yp(De,ne,H,te),Q.add(De)}else Yp(Le,ne,H,te),Q.add(Le)}),M=T.pop(),D!==null&&D.renderEnd(),Q},this.compileAsync=function(A,H,ne=null){let Q=this.compile(A,H,ne);return new Promise(te=>{function Le(){if(Q.forEach(function(Ve){let Oe=ae.get(Ve).currentProgram;(Oe===void 0||Oe.isReady())&&Q.delete(Ve)}),Q.size===0){te(A);return}setTimeout(Le,10)}Ye.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Iu=null;function sx(A){Iu&&Iu(A)}function Jp(){rr.stop()}function Zp(){rr.start()}let rr=new gg;rr.setAnimationLoop(sx),typeof self<"u"&&rr.setContext(self),this.setAnimationLoop=function(A){Iu=A,ve.setAnimationLoop(A),A===null?rr.stop():rr.start()},ve.addEventListener("sessionstart",Jp),ve.addEventListener("sessionend",Zp),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(A,H);let ne=ve.enabled===!0&&ve.isPresenting===!0,Q=C!==null&&(ie===null||ne)&&C.begin(R,ie);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(H),H=ve.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,H,ie),M=V.get(A,T.length),M.init(H),M.state.textureUnits=de.getTextureUnits(),T.push(M),ce.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?oe.setFromArrayCamera(H):Z.setFromProjectionMatrix(ce,gi,H.reversedDepth),me=this.localClippingEnabled,se=ee.init(this.clippingPlanes,me),w=le.get(A,v.length),w.init(),v.push(w),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let Ve=R.xr.getDepthSensingMesh();Ve!==null&&Lu(Ve,H,-1/0,R.sortObjects)}Lu(A,H,0,R.sortObjects),w.finish(),D!==null&&D.updateLights(M.state.lightsArray),R.sortObjects===!0&&w.sort(ze,ct),je=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,je&&Re.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),se===!0&&ee.beginShadows();let te=M.state.shadowsArray;if(be.render(te,A,H),se===!0&&ee.endShadows(),(Q&&C.hasRenderPass())===!1){let Ve=w.opaque,De=w.transmissive;if(M.setupLights(),H.isArrayCamera){let Oe=H.cameras;if(De.length>0)for(let $e=0,rt=Oe.length;$e<rt;$e++){let yt=Oe[$e];Qp(Ve,De,A,yt)}je&&Re.render(A);for(let $e=0,rt=Oe.length;$e<rt;$e++){let yt=Oe[$e];$p(w,A,yt,yt.viewport)}}else De.length>0&&Qp(Ve,De,A,H),je&&Re.render(A),$p(w,A,H)}ie!==null&&k===0&&(de.updateMultisampleRenderTarget(ie),de.updateRenderTargetMipmap(ie)),Q&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,H),Ee.resetDefaultState(),O=-1,G=null,T.pop(),T.length>0?(M=T[T.length-1],de.setTextureUnits(M.state.textureUnits),se===!0&&ee.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,D!==null&&D.renderEnd()};function Lu(A,H,ne,Q){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)ne=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Ve=H.isArrayCamera?oe:Z;if(!A.frustumCulled||A.intersectsFrustum(Ve)){Q&&Te.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ce);let De=J.update(A),Oe=A.material;Oe.visible&&w.push(A,De,Oe,ne,Te.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){let Ve=H.isArrayCamera?oe:Z;if(!A.frustumCulled||A.intersectsFrustum(Ve)){let De=J.update(A),Oe=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Te.copy(A.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Te.copy(De.boundingSphere.center)),Te.applyMatrix4(A.matrixWorld).applyMatrix4(ce)),Array.isArray(Oe)){let $e=De.groups;for(let rt=0,yt=$e.length;rt<yt;rt++){let qe=$e[rt],xt=Oe[qe.materialIndex];xt&&xt.visible&&w.push(A,De,xt,ne,Te.z,qe,H)}}else Oe.visible&&w.push(A,De,Oe,ne,Te.z,null,H)}}}let Le=A.children;for(let Ve=0,De=Le.length;Ve<De;Ve++)Lu(Le[Ve],H,ne,Q)}function $p(A,H,ne,Q){let{opaque:te,transmissive:Le,transparent:Ve}=A;M.setupLightsView(ne),se===!0&&ee.setGlobalState(R.clippingPlanes,ne),Q&&X.viewport(K.copy(Q)),te.length>0&&Nc(te,H,ne),Le.length>0&&Nc(Le,H,ne),Ve.length>0&&Nc(Ve,H,ne),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function Qp(A,H,ne,Q){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Q.id]===void 0){let qe=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Q.id]=new qt(1,1,{generateMipmaps:!0,type:qe?xn:si,minFilter:_i,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Le=M.state.transmissionRenderTarget[Q.id],Ve=Q.viewport||K;Le.setSize(Ve.z*R.transmissionResolutionScale,Ve.w*R.transmissionResolutionScale);let De=R.getRenderTarget(),Oe=R.getActiveCubeFace(),$e=R.getActiveMipmapLevel();R.setRenderTarget(Le),R.getClearColor(q),xe=R.getClearAlpha(),xe<1&&R.setClearColor(16777215,.5),R.clear(),je&&Re.render(ne);let rt=R.toneMapping;R.toneMapping=di;let yt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),M.setupLightsView(Q),se===!0&&ee.setGlobalState(R.clippingPlanes,Q),Nc(A,ne,Q),de.updateMultisampleRenderTarget(Le),de.updateRenderTargetMipmap(Le),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let xt=0,on=H.length;xt<on;xt++){let Wt=H[xt],{object:Bt,geometry:Pn,material:We,group:Xn}=Wt;if(We.side===tn&&Bt.layers.test(Q.layers)){let Lt=We.side;We.side=Rn,We.needsUpdate=!0,em(Bt,ne,Q,Pn,We,Xn),We.side=Lt,We.needsUpdate=!0,qe=!0}}qe===!0&&(de.updateMultisampleRenderTarget(Le),de.updateRenderTargetMipmap(Le))}R.setRenderTarget(De,Oe,$e),R.setClearColor(q,xe),yt!==void 0&&(Q.viewport=yt),R.toneMapping=rt}function Nc(A,H,ne){let Q=H.isScene===!0?H.overrideMaterial:null;for(let te=0,Le=A.length;te<Le;te++){let Ve=A[te],{object:De,geometry:Oe,group:$e}=Ve,rt=Ve.material;rt.allowOverride===!0&&Q!==null&&(rt=Q),De.layers.test(ne.layers)&&em(De,H,ne,Oe,rt,$e)}}function em(A,H,ne,Q,te,Le){D!==null&&te.isNodeMaterial&&D.setObject(A,te),A.onBeforeRender(R,H,ne,Q,te,Le),A.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),te.onBeforeRender(R,H,ne,Q,A,Le),te.transparent===!0&&te.side===tn&&te.forceSinglePass===!1?(te.side=Rn,te.needsUpdate=!0,R.renderBufferDirect(ne,H,Q,te,A,Le),te.side=ns,te.needsUpdate=!0,R.renderBufferDirect(ne,H,Q,te,A,Le),te.side=tn):R.renderBufferDirect(ne,H,Q,te,A,Le),A.onAfterRender(R,H,ne,Q,te,Le)}function tm(A){let H=0;for(let ne of A)ne.texture!==null&&H++;return H}function so(A,H,ne){H.isScene!==!0&&(H=He);let Q=ae.get(A),te=M.state.lights,Le=M.state.shadowsArray,Ve=te.state.version,De=j.getParameters(A,te.state,Le,H,ne,M.state.lightProbeGridArray),Oe=j.getProgramCacheKey(De),$e=Q.programs;Q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,Q.fog=H.fog;let rt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Q.envMap=E.get(A.envMap||Q.environment,rt),Q.envMapRotation=Q.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,$e===void 0&&(A.addEventListener("dispose",lt),$e=new Map,Q.programs=$e,Q.programVariants=new Map);let yt=$e.get(Oe);if(yt!==void 0){if(Q.currentProgram===yt&&Q.lightsStateVersion===Ve)return im(A,De),yt}else De.uniforms=j.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,ne,De),A.onBeforeCompile(De,R),yt=j.acquireProgram(De,Oe),$e.set(Oe,yt),Q.uniforms=De.uniforms;let qe=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(qe.clippingPlanes=ee.uniform),im(A,De),Q.needsLights=cx(A),Q.lightsStateVersion=Ve,Q.needsLights&&(qe.ambientLightColor.value=te.state.ambient,qe.sunLights.value=te.state.sun,qe.sunLightShadows.value=te.state.sunShadow,qe.directionalLights.value=te.state.directional,qe.directionalLightShadows.value=te.state.directionalShadow,qe.spotLights.value=te.state.spot,qe.spotLightShadows.value=te.state.spotShadow,qe.rectAreaLights.value=te.state.rectArea,qe.ltc_1.value=te.state.rectAreaLTC1,qe.ltc_2.value=te.state.rectAreaLTC2,qe.pointLights.value=te.state.point,qe.pointLightShadows.value=te.state.pointShadow,qe.hemisphereLights.value=te.state.hemi,qe.sunShadowMatrix.value=te.state.sunShadowMatrix,qe.sunShadowCascade.value=te.state.sunShadowCascade,qe.directionalShadowMatrix.value=te.state.directionalShadowMatrix,qe.spotLightMatrix.value=te.state.spotLightMatrix,qe.spotLightMap.value=te.state.spotLightMap,qe.pointShadowMatrix.value=te.state.pointShadowMatrix),Q.numLightProbeGrids=tm(M.state.lightProbeGridArray),Q.currentProgram=yt,Q.uniformsList=null,yt}function rx(A,H,ne,Q,te){let Le=ae.get(A),Ve=Le.currentProgram.id+","+Q+","+te,De=Le.programVariants.get(Ve);return De===void 0?(De=so(A,H,ne),Le.programVariants.set(Ve,De)):(Le.currentProgram=De,Le.uniformsList=null,Le.outputColorSpace=Q,Le.toneMapping=te),De}function nm(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=Ga.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function im(A,H){let ne=ae.get(A);ne.outputColorSpace=H.outputColorSpace,ne.batching=H.batching,ne.batchingColor=H.batchingColor,ne.instancing=H.instancing,ne.instancingColor=H.instancingColor,ne.instancingMorph=H.instancingMorph,ne.skinning=H.skinning,ne.morphTargets=H.morphTargets,ne.morphNormals=H.morphNormals,ne.morphColors=H.morphColors,ne.morphTargetsCount=H.morphTargetsCount,ne.numClippingPlanes=H.numClippingPlanes,ne.numIntersection=H.numClipIntersection,ne.vertexAlphas=H.vertexAlphas,ne.vertexTangents=H.vertexTangents,ne.toneMapping=H.toneMapping}function ax(A,H,ne,Q,te){H.isScene!==!0&&(H=He),de.resetTextureUnits();let Le=H.fog,Ve=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?H.environment:null,De=ie===null?R.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:mt.workingColorSpace,Oe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,$e=E.get(Q.envMap||Ve,Oe),rt=Q.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,yt=!!ne.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),qe=!!ne.morphAttributes.position,xt=!!ne.morphAttributes.normal,on=!!ne.morphAttributes.color,Wt=di;Q.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Wt=R.toneMapping);let Bt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Pn=Bt!==void 0?Bt.length:0,We=ae.get(Q),Xn=M.state.lights;if(se===!0&&(me===!0||A!==G)){let Kt=A===G&&Q.id===O;ee.setState(Q,A,Kt)}let Lt=!1,ar=!1;Q.version===We.__version?We.needsLights&&We.lightsStateVersion!==Xn.state.version||te.isBatchedMesh&&We.batching===!1||!te.isBatchedMesh&&We.batching===!0||te.isBatchedMesh&&We.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&We.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&We.instancing===!1||!te.isInstancedMesh&&We.instancing===!0||te.isSkinnedMesh&&We.skinning===!1||!te.isSkinnedMesh&&We.skinning===!0||te.isInstancedMesh&&We.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&We.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&We.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&We.instancingMorph===!1&&te.morphTexture!==null||We.envMap!==$e||Q.fog===!0&&We.fog!==Le||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ee.numPlanes||We.numIntersection!==ee.numIntersection)||We.vertexAlphas!==rt||We.vertexTangents!==yt||We.morphTargets!==qe||We.morphNormals!==xt||We.morphColors!==on||We.morphTargetsCount!==Pn||We.numLightProbeGrids!==tm(M.state.lightProbeGridArray)?Lt=!0:(We.outputColorSpace!==De||We.toneMapping!==Wt)&&(ar=!0):(Lt=!0,We.__version=Q.version);let In=We.currentProgram;(Lt===!0||ar===!0)&&(In=ar===!0?rx(Q,H,te,De,Wt):so(Q,H,te),D&&Q.isNodeMaterial&&D.onUpdateProgram(Q,In,We));let Fc=!1,Fs=!1,or=!1,Pt=In.getUniforms(),Sn=We.uniforms;if(X.useProgram(In.program)&&(Fc=!0,Fs=!0,or=!0),Q.id!==O&&(O=Q.id,Fs=!0),Fc||G!==A){X.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Pt.setValue(B,"projectionMatrix",A.projectionMatrix),Pt.setValue(B,"viewMatrix",A.matrixWorldInverse);let bn=Pt.map.cameraPosition;bn!==void 0&&bn.setValue(B,Ne.setFromMatrixPosition(A.matrixWorld)),Tt.logarithmicDepthBuffer&&Pt.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Pt.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),G!==A&&(G=A,Fs=!0,or=!0)}if(We.needsLights&&(Xn.state.sunShadowMap.length>0&&Pt.setValue(B,"sunShadowMap",Xn.state.sunShadowMap,de),Xn.state.directionalShadowMap.length>0&&Pt.setValue(B,"directionalShadowMap",Xn.state.directionalShadowMap,de),Xn.state.spotShadowMap.length>0&&Pt.setValue(B,"spotShadowMap",Xn.state.spotShadowMap,de),Xn.state.pointShadowMap.length>0&&Pt.setValue(B,"pointShadowMap",Xn.state.pointShadowMap,de)),te.isSkinnedMesh){Pt.setOptional(B,te,"bindMatrix"),Pt.setOptional(B,te,"bindMatrixInverse");let Kt=te.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Pt.setValue(B,"boneTexture",Kt.boneTexture,de))}te.isBatchedMesh&&(Pt.setOptional(B,te,"batchingTexture"),Pt.setValue(B,"batchingTexture",te._matricesTexture,de),Pt.setOptional(B,te,"batchingIdTexture"),Pt.setValue(B,"batchingIdTexture",te._indirectTexture,de),Pt.setOptional(B,te,"batchingColorTexture"),te._colorsTexture!==null&&Pt.setValue(B,"batchingColorTexture",te._colorsTexture,de));let Ti=ne.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&F.update(te,ne,In),(Fs||We.receiveShadow!==te.receiveShadow)&&(We.receiveShadow=te.receiveShadow,Pt.setValue(B,"receiveShadow",te.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&H.environment!==null&&(Sn.envMapIntensity.value=H.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=IS()),Fs){if(Pt.setValue(B,"toneMappingExposure",R.toneMappingExposure),We.needsLights&&ox(Sn,or),Le&&Q.fog===!0&&re.refreshFogUniforms(Sn,Le),re.refreshMaterialUniforms(Sn,Q,_e,Ae,M.state.transmissionRenderTarget[A.id]),We.needsLights&&We.numLightProbeGrids>0){let Kt=_,bn=0;for(let Xi of M.state.lightProbeGridArray)Xi.texture!==null&&(Kt.textures[bn]=Xi.texture,Kt.min[bn]=Xi.boundingBox.min,Kt.max[bn]=Xi.boundingBox.max,Kt.resolution[bn]=Xi.resolution,Kt.intensity[bn]=Xi.intensity,bn++);for(let Xi in Kt)Kt[Xi].length=bn;Sn.probesSH.value=Kt.textures,Sn.probesMin.value=Kt.min,Sn.probesMax.value=Kt.max,Sn.probesResolution.value=Kt.resolution,Sn.probesIntensity.value=Kt.intensity}Ga.upload(B,nm(We),Sn,de)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ga.upload(B,nm(We),Sn,de),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Pt.setValue(B,"center",te.center),Pt.setValue(B,"modelViewMatrix",te.modelViewMatrix),Pt.setValue(B,"normalMatrix",te.normalMatrix),Pt.setValue(B,"modelMatrix",te.matrixWorld),Q.uniformsGroups!==void 0){let Kt=Q.uniformsGroups;for(let bn=0,Xi=Kt.length;bn<Xi;bn++){let rm=Kt[bn];Ce.update(rm,In),Ce.bind(rm,In)}}return In}function ox(A,H){A.ambientLightColor.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function cx(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(A,H,ne){let Q=ae.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ae.get(A.texture).__webglTexture=H,ae.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ne,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let ne=ae.get(A);ne.__webglFramebuffer=H,ne.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,ne=0){ie=A,Y=H,k=ne;let Q=null,te=!1,Le=!1;if(A){let De=ae.get(A);if(De.__useDefaultFramebuffer!==void 0){X.bindFramebuffer(B.FRAMEBUFFER,De.__webglFramebuffer),K.copy(A.viewport),fe.copy(A.scissor),he=A.scissorTest,X.viewport(K),X.scissor(fe),X.setScissorTest(he),O=-1;return}else if(De.__webglFramebuffer===void 0)de.setupRenderTarget(A);else if(De.__hasExternalTextures)de.rebindTextures(A,ae.get(A.texture).__webglTexture,ae.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let rt=A.depthTexture;if(De.__boundDepthTexture!==rt){if(rt!==null&&ae.has(rt)&&(A.width!==rt.image.width||A.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(A)}}let Oe=A.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Le=!0);let $e=ae.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($e[H])?Q=$e[H][ne]:Q=$e[H],te=!0):A.samples>0&&de.useMultisampledRTT(A)===!1?Q=ae.get(A).__webglMultisampledFramebuffer:Array.isArray($e)?Q=$e[ne]:Q=$e,K.copy(A.viewport),fe.copy(A.scissor),he=A.scissorTest}else K.copy(Fe).multiplyScalar(_e).round(),fe.copy(Je).multiplyScalar(_e).round(),he=Me;if(ne!==0&&(Q=U),X.bindFramebuffer(B.FRAMEBUFFER,Q)&&X.drawBuffers(A,Q),X.viewport(K),X.scissor(fe),X.setScissorTest(he),te){let De=ae.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+H,De.__webglTexture,ne)}else if(Le){let De=H;for(let Oe=0;Oe<A.textures.length;Oe++){let $e=ae.get(A.textures[Oe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Oe,$e.__webglTexture,ne,De)}}else if(A!==null&&ne!==0){let De=ae.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,De.__webglTexture,ne)}O=-1};function sm(A){let H=ae.get(A);return(H.__readFormat!==A.format||H.__readType!==A.type)&&(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=Tt.textureFormatReadable(A.format),H.__typeReadable=Tt.textureTypeReadable(A.type)),H}this.readRenderTargetPixels=function(A,H,ne,Q,te,Le,Ve,De=0){if(!(A&&A.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ve!==void 0&&(Oe=Oe[Ve]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe){let $e=X.getBoundFramebuffer(B.READ_FRAMEBUFFER);X.bindFramebuffer(B.READ_FRAMEBUFFER,Oe);try{let rt=A.textures[De],yt=rt.format,qe=rt.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+De);let xt=sm(rt);if(xt.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xt.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-Q&&ne>=0&&ne<=A.height-te&&B.readPixels(H,ne,Q,te,Se.convert(yt),Se.convert(qe),Le)}finally{X.bindFramebuffer(B.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(A,H,ne,Q,te,Le,Ve,De=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ve!==void 0&&(Oe=Oe[Ve]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe)if(H>=0&&H<=A.width-Q&&ne>=0&&ne<=A.height-te){let $e=X.getBoundFramebuffer(B.READ_FRAMEBUFFER);X.bindFramebuffer(B.READ_FRAMEBUFFER,Oe);let rt=A.textures[De],yt=rt.format,qe=rt.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+De);let xt=sm(rt);if(xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let on=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,on),B.bufferData(B.PIXEL_PACK_BUFFER,Le.byteLength,B.STREAM_READ),B.readPixels(H,ne,Q,te,Se.convert(yt),Se.convert(qe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),X.bindFramebuffer(B.READ_FRAMEBUFFER,$e);let Wt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await O0(B,Wt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,on),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Le),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(on),B.deleteSync(Wt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,ne=0){let Q=Math.pow(2,-ne),te=Math.floor(A.image.width*Q),Le=Math.floor(A.image.height*Q),Ve=H!==null?H.x:0,De=H!==null?H.y:0;de.setTexture2D(A,0),X.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,ne,0,0,Ve,De,te,Le),X.unbindTexture()},this.copyTextureToTexture=function(A,H,ne=null,Q=null,te=0,Le=0){let Ve,De,Oe,$e,rt,yt,qe,xt,on,Wt=A.isCompressedTexture?A.mipmaps[Le]:A.image;if(ne!==null)Ve=ne.max.x-ne.min.x,De=ne.max.y-ne.min.y,Oe=ne.isBox3?ne.max.z-ne.min.z:1,$e=ne.min.x,rt=ne.min.y,yt=ne.isBox3?ne.min.z:0;else{let Pt=Math.pow(2,-te);Ve=Math.floor(A.width*Pt),De=Math.floor(A.height*Pt),A.isDataArrayTexture?Oe=Wt.depth:A.isData3DTexture?Oe=Math.floor(Wt.depth*Pt):Oe=1,$e=0,rt=0,yt=0}Q!==null?(qe=Q.x,xt=Q.y,on=Q.z):(qe=0,xt=0,on=0);let Bt=Se.convert(H.format),Pn=Se.convert(H.type),We;H.isData3DTexture?(de.setTexture3D(H,0),We=B.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(de.setTexture2DArray(H,0),We=B.TEXTURE_2D_ARRAY):(de.setTexture2D(H,0),We=B.TEXTURE_2D),X.activeTexture(B.TEXTURE0),X.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),X.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),X.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment);let Xn=X.getParameter(B.UNPACK_ROW_LENGTH),Lt=X.getParameter(B.UNPACK_IMAGE_HEIGHT),ar=X.getParameter(B.UNPACK_SKIP_PIXELS),In=X.getParameter(B.UNPACK_SKIP_ROWS),Fc=X.getParameter(B.UNPACK_SKIP_IMAGES);X.pixelStorei(B.UNPACK_ROW_LENGTH,Wt.width),X.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Wt.height),X.pixelStorei(B.UNPACK_SKIP_PIXELS,$e),X.pixelStorei(B.UNPACK_SKIP_ROWS,rt),X.pixelStorei(B.UNPACK_SKIP_IMAGES,yt);let Fs=A.isDataArrayTexture||A.isData3DTexture,or=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let Pt=ae.get(A),Sn=ae.get(H),Ti=ae.get(Pt.__renderTarget),Kt=ae.get(Sn.__renderTarget);X.bindFramebuffer(B.READ_FRAMEBUFFER,Ti.__webglFramebuffer),X.bindFramebuffer(B.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let bn=0;bn<Oe;bn++)Fs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ae.get(A).__webglTexture,te,yt+bn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ae.get(H).__webglTexture,Le,on+bn)),B.blitFramebuffer($e,rt,$e+Ve,rt+De,qe,xt,qe+Ve,xt+De,B.DEPTH_BUFFER_BIT,B.NEAREST);X.bindFramebuffer(B.READ_FRAMEBUFFER,null),X.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(te!==0||A.isRenderTargetTexture||ae.has(A)){let Pt=ae.get(A),Sn=ae.get(H);X.bindFramebuffer(B.READ_FRAMEBUFFER,z),X.bindFramebuffer(B.DRAW_FRAMEBUFFER,W);for(let Ti=0;Ti<Oe;Ti++)Fs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pt.__webglTexture,te,yt+Ti):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Pt.__webglTexture,te),or?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Sn.__webglTexture,Le,on+Ti):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Sn.__webglTexture,Le),te!==0?B.blitFramebuffer($e,rt,$e+Ve,rt+De,qe,xt,qe+Ve,xt+De,B.COLOR_BUFFER_BIT,B.NEAREST):or?B.copyTexSubImage3D(We,Le,qe,xt,on+Ti,$e,rt,Ve,De):B.copyTexSubImage2D(We,Le,qe,xt,$e,rt,Ve,De);X.bindFramebuffer(B.READ_FRAMEBUFFER,null),X.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else or?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(We,Le,qe,xt,on,Ve,De,Oe,Bt,Pn,Wt.data):H.isCompressedArrayTexture?B.compressedTexSubImage3D(We,Le,qe,xt,on,Wt.width,Wt.height,Oe,Bt,Wt.data):B.texSubImage3D(We,Le,qe,xt,on,Ve,De,Oe,Bt,Pn,Wt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Le,qe,xt,Ve,De,Bt,Pn,Wt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Le,qe,xt,Wt.width,Wt.height,Bt,Wt.data):B.texSubImage2D(B.TEXTURE_2D,Le,qe,xt,Ve,De,Bt,Pn,Wt);X.pixelStorei(B.UNPACK_ROW_LENGTH,Xn),X.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Lt),X.pixelStorei(B.UNPACK_SKIP_PIXELS,ar),X.pixelStorei(B.UNPACK_SKIP_ROWS,In),X.pixelStorei(B.UNPACK_SKIP_IMAGES,Fc),Le===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&B.generateMipmap(We),X.unbindTexture()},this.initRenderTarget=function(A){ae.get(A).__webglFramebuffer===void 0&&de.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?de.setTextureCube(A,0):A.isData3DTexture?de.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?de.setTexture2DArray(A,0):de.setTexture2D(A,0),X.unbindTexture()},this.resetState=function(){Y=0,k=0,ie=null,X.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};function kr(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new ht;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Ag(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let b=0;b<a[h].length;++b)f.push(a[h][b][d]);let m=Ag(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function Ag(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?kn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new ln(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let b=h.getComponent(d,m);o.setComponent(d+u,m,b)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Pg=new Float64Array(1),Rg=new Int32Array(Pg.buffer);function Ig(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let M of n)s+=M.itemSize;let r=n.length>0?n[0].count:0,a=t?t.count:r,o=e*.5,c=Math.pow(10,Math.log10(1/e)),l=o*c,h=new Float64Array(r*s),u=0;for(let M of n){let v=M.itemSize;for(let T=0;T<r;T++)for(let C=0;C<v;C++){let R=Math.trunc(M.getComponent(T,C)*c+l)+0;h[T*s+u+C]=R===R?R:.5}u+=v}let d=1;for(;d<r*2;)d<<=1;let f=d-1,m=new Uint32Array(d).fill(4294967295),b=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),p=new Uint32Array(a),x=0;for(let M=0;M<a;M++){let v=t?t.getX(M):M,T=b[v];if(T===4294967295){let C=v*s,R=-2128831035;for(let D=0;D<s;D++)Pg[0]=h[C+D],R^=Rg[0]^Rg[1],R=Math.imul(R,2654435761),R^=R>>>16;R=Math.imul(R,2246822507),R^=R>>>13,R=Math.imul(R,3266489909),R^=R>>>16;let P=R&f;for(;;){let D=m[P];if(D===4294967295){g[x]=v,T=x++,m[P]=v;break}let U=D*s,z=!0;for(let W=0;W<s;W++)if(h[U+W]!==h[C+W]){z=!1;break}if(z){T=b[D];break}P=P+1&f}b[v]=T}p[M]=T}let y=g.subarray(0,x),_=new Map,w=i.clone();for(let M in i.attributes)w.setAttribute(M,Cg(i.attributes[M],y,_));for(let M in i.morphAttributes)w.morphAttributes[M]=i.morphAttributes[M].map(v=>Cg(v,y,_));return w.setIndex(x>65535?new vr(p.buffer,1):new xr(p,1)),w}function mf(i,e){if(e===Vd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ha||e===ac){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ha)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Cg(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?t.get(s):void 0;if(a===void 0){let c=new s.array.constructor(e.length*r);for(let l=0;l<e.length;l++)for(let h=0;h<r;h++)c[l*r+h]=s.array[e[l]*r+h];a=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&t.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}function Lg(i){let e=new Map,t=new Map,n=i.clone();return Dg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Dg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Dg(i.children[n],e.children[n],t)}var Gh=class extends ts{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Mf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new Vh(t,bt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Vh(t,bt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Uf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Cs.extractUrlBase(e);a=Cs.resolveURL(l,this.path)}else a=Cs.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Da(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Og){try{a[bt.KHR_BINARY_GLTF]=new kf(e)}catch(u){s&&s(u);return}r=JSON.parse(a[bt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Wf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case bt.KHR_MATERIALS_UNLIT:a[u]=new _f;break;case bt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Of(r,this.dracoLoader);break;case bt.KHR_TEXTURE_TRANSFORM:a[u]=new Bf;break;case bt.KHR_MESH_QUANTIZATION:a[u]=new zf;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function LS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function rn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var bt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vf=class{constructor(e){this.parser=e,this.name=bt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ie(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],wn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new vi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ir(h),l.distance=u;break;case"spot":l=new Pr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),os(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},_f=class{constructor(){this.name=bt.KHR_MATERIALS_UNLIT}getMaterialType(){return Fn}extendParams(e,t,n){let s=[];e.color=new Ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],wn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(s)}},yf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Mf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return rn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(r,r)}return Promise.all(s)}},Sf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return rn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},wf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Tf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return rn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Ef=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SHEEN}getMaterialType(e){return rn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],wn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ft)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Af=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Rf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_VOLUME}getMaterialType(e){return rn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(r[0],r[1],r[2],wn),Promise.all(s)}},Cf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IOR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Pf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(r[0],r[1],r[2],wn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ft)),Promise.all(s)}},If=class{constructor(e){this.parser=e,this.name=bt.EXT_MATERIALS_BUMP}getMaterialType(e){return rn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Lf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return rn(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Df=class{constructor(e){this.parser=e,this.name=bt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Nf=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Ff=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Vh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Uf=class{constructor(e){this.name=bt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==yi.TRIANGLES&&l.mode!==yi.TRIANGLE_STRIP&&l.mode!==yi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let b=new Ge,g=new L,p=new ft,x=new L(1,1,1),y=new Ii(m.geometry,m.material,d);for(let w=0;w<d;w++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,w),c.SCALE&&x.fromBufferAttribute(c.SCALE,w),y.setMatrixAt(w,b.compose(g,p,x));let _=null;for(let w in c)if(w==="_COLOR_0"){let M=c[w];y.instanceColor=new Tn(M.array,M.itemSize,M.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(_===null){let v=y.geometry;_=new ht,_.name=v.name;for(let T in v.attributes)_.setAttribute(T,v.attributes[T]);for(let T in v.morphAttributes)_.morphAttributes[T]=v.morphAttributes[T];v.index!==null&&_.setIndex(v.index),_.morphTargetsRelative=v.morphTargetsRelative;for(let T of v.groups)_.addGroup(T.start,T.count,T.materialIndex);v.boundingBox!==null&&(_.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(_.boundingSphere=v.boundingSphere.clone()),_.drawRange.start=v.drawRange.start,_.drawRange.count=v.drawRange.count,_.userData=Object.assign({},v.userData),y.geometry=_}let M=c[w];_.setAttribute(w,new Tn(M.array,M.itemSize,M.normalized))}Jt.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Og="glTF",dc=12,Ng={JSON:1313821514,BIN:5130562},kf=class{constructor(e){this.name=bt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,dc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Og)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-dc,r=new DataView(e,dc),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Ng.JSON){let l=new Uint8Array(e,dc+a,o);this.content=n.decode(l)}else if(c===Ng.BIN){let l=dc+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Of=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=bt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Gf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Gf[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=qa[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let m in f.attributes){let b=f.attributes[m],g=c[m];g!==void 0&&(b.normalized=g)}u(f)},o,l,wn,d)})})}},Bf=class{constructor(){this.name=bt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},zf=class{constructor(){this.name=bt.KHR_MESH_QUANTIZATION}},Wh=class extends es{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,b=m-l,g=-2*f+3*d,p=f-d,x=1-g,y=p-d+u;for(let _=0;_!==o;_++){let w=a[b+_+o],M=a[b+_+c]*h,v=a[m+_+o],T=a[m+_]*h;r[_]=x*w+y*M+g*v+p*T}return r}},DS=new ft,Hf=class extends Wh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return DS.fromArray(r).normalize().toArray(r),r}},yi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},qa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fg={9728:kt,9729:hn,9984:Ba,9985:Jl,9986:Qo,9987:_i},Ug={33071:$n,33648:_a,10497:An},gf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Gf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Js={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},NS={CUBICSPLINE:void 0,LINEAR:mr,STEP:pr},bf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function FS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ns})),i.DefaultMaterial}function Or(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function os(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function US(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function kS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function OS(i){let e,t=i.extensions&&i.extensions[bt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+xf(t.attributes):e=i.indices+":"+xf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+xf(i.targets[n]);return e}function xf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Vf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function BS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var zS=new Ge,Wf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new LS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Ar(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Zo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Da(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Or(r,o,s),os(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Cs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=gf[s.type],o=qa[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new ln(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=gf[s.type],l=qa[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,b,g;if(f&&f!==u){let p=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(x);y||(b=new l(o,p*f,s.count*f/h),y=new _r(b,f/h),t.cache.add(x,y)),g=new Hs(y,c,d%f/h,m)}else o===null?b=new l(s.count*c):b=new l(o,d,s.count*c),g=new ln(b,c,m);if(s.sparse!==void 0){let p=gf.SCALAR,x=qa[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,w=new x(a[1],y,s.sparse.count*p),M=new l(a[2],_,s.sparse.count*c);o!==null&&(g=new ln(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let v=0,T=w.length;v<T;v++){let C=w[v];if(g.setX(C,M[v*c]),c>=2&&g.setY(C,M[v*c+1]),c>=3&&g.setZ(C,M[v*c+2]),c>=4&&g.setW(C,M[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Fg[d.magFilter]||hn,h.minFilter=Fg[d.minFilter]||_i,h.wrapS=Ug[d.wrapS]||An,h.wrapT=Ug[d.wrapT]||An,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==kt&&h.minFilter!==hn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(f,m){let b=f;t.isImageBitmapLoader===!0&&(b=function(g){let p=new gn(g);p.needsUpdate=!0,f(p)}),t.load(Cs.resolveURL(d,r.path),b,void 0,m)})})}let u=h.then(function(d){return l===!0&&o.revokeObjectURL(c),os(d,a),d.userData.mimeType=a.mimeType||BS(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[bt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[bt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[bt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ca,Nn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ra,Nn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Rt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[bt.KHR_MATERIALS_UNLIT]){let u=s[bt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ie(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],wn),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Ft)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=tn);let h=r.alphaMode||bf.OPAQUE;if(h===bf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===bf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Fn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new pe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Fn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Fn){let u=r.emissiveFactor;o.emissive=new Ie().setRGB(u[0],u[1],u[2],wn)}return r.emissiveTexture!==void 0&&a!==Fn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),os(u,r),t.associations.set(u,{materials:e}),r.extensions&&Or(s,u,r),u})}createUniqueName(e){let t=zt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[bt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return kg(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=OS(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[bt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=kg(new ht,l,t),l.mode===yi.TRIANGLE_STRIP?d=d.then(f=>mf(f,ac)):l.mode===yi.TRIANGLE_FAN&&(d=d.then(f=>mf(f,Ha))),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?FS(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let b=h[f],g=a[f],p,x=l[f];if(g.mode===yi.TRIANGLES||g.mode===yi.TRIANGLE_STRIP||g.mode===yi.TRIANGLE_FAN||g.mode===void 0){let y=r.isSkinnedMesh===!0,_=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");y&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=y&&_?new Ro(b,x):new Xe(b,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===yi.LINES)p=new Po(b,x);else if(g.mode===yi.LINE_STRIP)p=new Sr(b,x);else if(g.mode===yi.LINE_LOOP)p=new Io(b,x);else if(g.mode===yi.POINTS)p=new wr(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&kS(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),os(p,r),g.extensions&&Or(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Or(s,u[0],r),u[0];let d=new it;r.extensions&&Or(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new cn(ss.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ni(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),os(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new Ge;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Co(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],m=s.samplers[f.sampler],b=f.target,g=b.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,x=s.parameters!==void 0?s.parameters[m.output]:m.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(m),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],b=u[3],g=u[4],p=[];for(let y=0,_=d.length;y<_;y++){let w=d[y],M=f[y],v=m[y],T=b[y],C=g[y];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let R=n._createAnimationTracks(w,M,v,T,C);if(R)for(let P=0;P<R.length;P++)p.push(R[P])}let x=new Yo(r,void 0,p);return os(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,zS)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,m=u[0];h.pivot=new L().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Aa:l.length>1?h=new it:l.length===1?h=l[0]:h=new Jt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),os(h,r),r.extensions&&Or(n,h,r),r.matrix!==void 0){let u=new Ge;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new it;n.name&&(r.name=s.createUniqueName(n.name)),os(r,n),n.extensions&&Or(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let d=c[h];d.parent!==null?r.add(Lg(d)):r.add(d)}let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Nn||d instanceof gn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Js[r.path]===Js.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(Js[r.path]){case Js.weights:h=Es;break;case Js.rotation:h=As;break;case Js.translation:case Js.scale:h=qs;break;default:n.itemSize===1?h=Es:h=qs;break}let u=s.interpolation!==void 0?NS[s.interpolation]:mr,d=this._getArrayFromAccessor(n);for(let f=0,m=c.length;f<m;f++){let b=new h(c[f]+"."+Js[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Vf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof As?Hf:Wh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function HS(i,e,t){let n=e.attributes,s=new li;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),o.normalized){let h=Vf(qa[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,c=new L;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let b=Vf(qa[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Qn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function kg(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Gf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return mt.workingColorSpace!==wn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),os(i,e),HS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?US(i,e.targets,t):i})}var Bg=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),y=0;y<p.length;++y){var _=p.charCodeAt(y);x[y]=_>96?_-97:_>64?_-39:_+4}for(var w=0,y=0;y<p.length;++y)x[w++]=x[y]<60?n[x[y]]:(x[y]-60)*64+x[++y];return x.buffer.slice(0,w)}function c(p,x,y,_,w,M,v){var T=p.exports.sbrk,C=_+3&-4,R=T(C*w),P=T(M.length),D=new Uint8Array(p.exports.memory.buffer);D.set(M,P);var U=x(R,_,w,P,M.length);if(U==0&&v&&v(R,C,w),y.set(D.subarray(R,R+_*w)),T(R-T(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(y){var _=y.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function m(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),y=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(y),w=u.length;w<p;++w)u[w]=f(_);for(var w=p;w<u.length;++w)u[w].object.postMessage({});u.length=p,URL.revokeObjectURL(_)}function b(p,x,y,_,w){for(var M=u[0],v=1;v<u.length;++v)u[v].pending<M.pending&&(M=u[v]);return new Promise(function(T,C){var R=new Uint8Array(y),P=++d;M.pending+=p,M.requests[P]={resolve:T,reject:C},M.object.postMessage({id:P,count:p,size:x,source:R,mode:_,filter:w},[R.buffer])})}function g(p){var x=p.data;self.ready.then(function(y){if(!x.id)return self.close();try{var _=new Uint8Array(x.count*x.size);c(y,y.exports[x.mode],_,x.count,x.size,x.source,y.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(w){self.postMessage({id:x.id,count:x.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,x,y,_,w){c(r,r.exports.meshopt_decodeVertexBuffer,p,x,y,_,r.exports[l[w]])},decodeIndexBuffer:function(p,x,y,_){c(r,r.exports.meshopt_decodeIndexBuffer,p,x,y,_)},decodeIndexSequence:function(p,x,y,_){c(r,r.exports.meshopt_decodeIndexSequence,p,x,y,_)},decodeGltfBuffer:function(p,x,y,_,w,M){c(r,r.exports[h[w]],p,x,y,_,r.exports[l[M]])},decodeGltfBufferAsync:function(p,x,y,_,w){return u.length>0?b(p,x,y,h[_],l[w]):a.then(function(){var M=new Uint8Array(p*x);return c(r,r.exports[h[_]],M,p,x,y,r.exports[l[w]]),M})}}})();var GS=i=>()=>(i=Math.imul(i^i>>>15,2246822519)+2654435769|0,((i^i>>>13)>>>0)/4294967296);function jf(i,e,t){let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n}function Kf(i,e){let t=new hi(i);return t.wrapS=t.wrapT=An,t.anisotropy=8,e&&(t.colorSpace=Ft),t}function zg(i,e,t,n){let s=new ImageData(e,t);for(let r=0;r<t;r++)for(let a=0;a<e;a++){let o=(d,f)=>i[(f+t)%t*e+(d+e)%e],c=(o(a-1,r)-o(a+1,r))*n,l=(o(a,r-1)-o(a,r+1))*n,h=Math.hypot(c,l,1),u=(r*e+a)*4;s.data[u]=(c/h*.5+.5)*255,s.data[u+1]=(-l/h*.5+.5)*255,s.data[u+2]=(1/h*.5+.5)*255,s.data[u+3]=255}return Kf(jf(e,t,r=>r.putImageData(s,0,0)))}function VS(){let t=GS(7),n=new Float32Array(256*256),s=new Float32Array(256);for(let a of[[6,.5],[14,.55],[34,.4],[90,.22]])for(let o=0;o<a[0];o++){let c=t()*256,l=256/a[0]*.36,h=(t()*2-1)*a[1];for(let u=0;u<256;u++){let d=Math.abs(u-c);d=Math.min(d,256-d),s[u]+=h*Math.exp(-d*d/(l*l))}}for(let a=0;a<256;a++)for(let o=0;o<256;o++){let c=(a+3*Math.sin(o/256*6.283)+256)%256,l=Math.floor(c),h=c-l;n[a*256+o]=s[l]*(1-h)+s[(l+1)%256]*h}let r=new ImageData(256,256);for(let a=0;a<256*256;a++){let o=Math.max(.45,Math.min(1.35,.92+n[a]*.36));r.data[a*4]=r.data[a*4+1]=r.data[a*4+2]=Math.min(255,o*188),r.data[a*4+3]=255}return{map:Kf(jf(256,256,a=>a.putImageData(r,0,0)),!0),normal:zg(n,256,256,1.5)}}function WS(){let e=new Float32Array(4096);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let s=n/64*Math.PI*16,r=t/64*Math.PI*16;e[t*64+n]=.5*Math.max(Math.sin(s+r*.5),Math.sin(r-s*.5))}return zg(e,64,64,.55)}var qf,Xf,qS;function Hg(i,{shadows:e=!0}={}){return qf??=VS(),Xf??=WS(),i.traverse(t=>{if(!t.isMesh)return;let n=(t.material.name||t.name).replace(/\..*/,""),s={vertexColors:!!t.geometry.attributes.color,name:n},r;n==="hair"?r=new en({...s,map:qf.map,normalMap:qf.normal,normalScale:new pe(.55,.55),roughness:.56,sheen:.25,sheenRoughness:.5,sheenColor:new Ie("#7a6458")}):n==="skin"?(r=new en({...s,roughness:.7,sheen:.16,sheenRoughness:.6,sheenColor:new Ie("#ff9a72"),specularIntensity:.45}),XS(r)):n==="cloth"?r=new en({...s,side:2,roughness:.82,normalMap:Xf,normalScale:new pe(.2,.2),sheen:.6,sheenRoughness:.55,sheenColor:new Ie("#7d8490"),specularIntensity:.35}):n==="band"?r=new en({...s,roughness:.8,normalMap:Xf,normalScale:new pe(.5,.5),sheen:.3,sheenColor:new Ie("#ffc2cb")}):n==="eye"?r=new en({...s,roughness:.42,specularIntensity:.16}):n==="glint"?r=new Fn({color:"#fffaf2"}):n==="helmet"?r=new en({...s,roughness:.48,clearcoat:.25,clearcoatRoughness:.35}):n==="metal"?r=new Rt({...s,metalness:.85,roughness:.32}):n==="frame"?r=new en({...s,metalness:.35,roughness:.42,clearcoat:.6,clearcoatRoughness:.25}):n==="chain"?r=new Rt({...s,metalness:.6,roughness:.45,map:qS??=jS()}):n==="shoe"?r=new en({...s,roughness:.6,sheen:.3,sheenColor:new Ie("#fff")}):r=new Rt({...s,roughness:{rubber:.8,lash:.6,strap:.65,tape:.75,glove:.8,saddle:.55}[n]??.6}),t.material=r,t.castShadow=t.receiveShadow=e&&!["glint","lash","eye","band","strap"].includes(n)}),i}function XS(i){i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
 #undef RE_Direct
 void RE_Skin(const in IncidentLight l,const in vec3 p,const in vec3 n,const in vec3 v,const in vec3 c,const in PhysicalMaterial m,inout ReflectedLight r){RE_Direct_Physical(l,p,n,v,c,m,r);
  float nl=dot(n,l.direction);vec3 w=vec3(.42,.17,.10);vec3 a=clamp((vec3(nl)+w)/((1.+w)*(1.+w)),0.,1.)-clamp(nl,0.,1.);r.directDiffuse+=max(a,vec3(-.05))*l.color*BRDF_Lambert(m.diffuseColor);}
 #define RE_Direct RE_Skin`)}}function jS(){return Kf(jf(64,16,(i,e,t)=>{i.fillStyle="#4a453f",i.fillRect(0,0,e,t);for(let n of[0,32]){i.fillStyle=n?"#e8dcc9":"#b7ab9b",i.beginPath(),i.ellipse(n+9,8,8,7,0,0,7),i.ellipse(n+23,8,8,7,0,0,7),i.rect(n+8,3,16,10),i.fill(),i.fillStyle="#5a534b";for(let s of[9,23])i.beginPath(),i.arc(n+s,8,2.6,0,7),i.fill()}}),!0)}var qh=i=>new L(...i),Xh=new L(1,0,0),KS=Math.PI*2,jh=(i,e,t)=>{let n=i.clone().normalize(),s=e.clone().addScaledVector(n,-e.dot(n)).normalize(),r=new L().crossVectors(n,s);return t.makeBasis(r,n,s)},Xa=class i{constructor(e){this.root=e.scene;let t=this.by={};this.root.traverse(o=>{t[o.name]=o});let n=this.rig=JSON.parse(t.rig.userData.rig);this.bones={},this.root.updateMatrixWorld(!0);let s=this.root.matrixWorld.clone().invert();for(let[o,c]of Object.entries(n.joints)){let l=t[o];this.bones[o]={o:l,parent:l.parent?.isBone?l.parent.name:null,p0:qh(c),m0:new Ge().multiplyMatrices(s,l.matrixWorld),R:new ft,p:qh(c),w:new Ge},l.matrixAutoUpdate=!1}this.rigInv=t.rig.matrixWorld.clone().premultiply(s).invert(),this.root.traverse(o=>{o.isSkinnedMesh&&(o.frustumCulled=!1)});let r=o=>this.bones[o].p0,a=new Ge;this.limb={};for(let o of["L","R"]){let c=o==="L"?1:-1;for(let[l,h,u,d]of[["thigh","shin","foot",[.05*c,.35,1]],["upperarm","forearm","hand",null]]){let f=r(l+"_"+o),m=r(h+"_"+o),b=r(u+"_"+o),g=d?qh(d):m.clone().sub(f.clone().add(b).multiplyScalar(.5)),p=m.clone().sub(f),x=b.clone().sub(m);this.limb[l+o]={pole:g,l1:p.length(),l2:x.length(),i1:jh(p,g,new Ge).clone().transpose(),i2:jh(x,g,new Ge).clone().transpose()}}}this.phase=0,this.wheel=0,this.t=0,this.effort=0,this.report={},this.set(0)}follow(e,t){let n=this.bones[e],s=this.bones[n.parent];s?(n.p.copy(n.p0).sub(s.p0).applyQuaternion(s.R).add(s.p),n.R.copy(s.R)):(n.p.copy(n.p0),n.R.identity()),t&&n.R.premultiply(t)}solve(e,t,n,s,r,a){let o=this.bones[e+"_"+s],c=this.bones[t+"_"+s],l=this.bones[n+"_"+s],h=this.limb[e+s],u=r.clone().sub(o.p),d=h.l1+h.l2,f=Math.min(u.length(),d*.9995);u.normalize();let m=(h.l1*h.l1-h.l2*h.l2+f*f)/(2*f),b=Math.sqrt(Math.max(h.l1*h.l1-m*m,0)),g=h.pole.clone().addScaledVector(u,-h.pole.dot(u)).normalize();c.p.copy(o.p).addScaledVector(u,m).addScaledVector(g,b);let p=new Ge;l.p.copy(o.p).addScaledVector(u,f);let x=l.p.distanceTo(r);return o.R.setFromRotationMatrix(jh(c.p.clone().sub(o.p),h.pole,p).multiply(h.i1)),c.R.setFromRotationMatrix(jh(l.p.clone().sub(c.p),h.pole,p).multiply(h.i2)),a&&l.R.copy(a),{reach:f/d,miss:x,bend:180-ss.radToDeg(Math.acos(ss.clamp((h.l1*h.l1+h.l2*h.l2-f*f)/(2*h.l1*h.l2),-1,1)))}}static ankle(e){return ss.degToRad(9+11*Math.cos(e-3.5))}set(e){this.phase=e;let t=this.rig,n=this.by,s=this.effort,r=new ft,a=new Yt,o=this.t,c=Math.sin(e),l=Math.sin(o*1.9),h=(b,g,p)=>r.setFromEuler(a.set(b,g,p));this.follow("root"),this.follow("hips",h(0,.018*c*s,.012*c*s)),this.follow("spine",h(.004*l,-.01*c*s,-.008*c*s)),this.follow("chest",h(.007*l,-.016*c*s,.012*c*s)),this.follow("neck"),this.follow("head"),this.bones.head.R.slerp(new ft,.85).premultiply(h(.012*Math.sin(o*.9)-.01*s*Math.cos(e*2)*.5,.02*Math.sin(o*.37),.008*c*s));for(let b of["L","R"]){let g=e+(b==="R"?Math.PI:0),p=b==="L"?1:-1,x=i.ankle(g),y=qh(t.bb).add(new L(p*t.pedalX,t.crank*Math.cos(g),t.crank*Math.sin(g))),_=new ft().setFromAxisAngle(Xh,x);n["pedal_"+b].position.copy(y).sub(n.bike.position),n["pedal_"+b].quaternion.copy(_);let w=y.clone().add(new L(0,t.pedalTop+t.soleH,-t.ball).applyQuaternion(_));this.follow("thigh_"+b),this.report["leg"+b]=this.solve("thigh","shin","foot",b,w,_),this.follow("upperarm_"+b),this.report["arm"+b]=this.solve("upperarm","forearm","hand",b,this.bones["hand_"+b].p0,new ft)}n.crank.quaternion.setFromAxisAngle(Xh,e);let d=new Ge,f=new Ge,m=new L(1,1,1);for(let b in this.bones){let g=this.bones[b];f.makeTranslation(-g.p0.x,-g.p0.y,-g.p0.z),g.w.compose(g.p,g.R,m).multiply(f).multiply(g.m0)}for(let b in this.bones){let g=this.bones[b],p=g.parent?d.copy(this.bones[g.parent].w).invert():d.copy(this.rigInv);g.o.matrix.multiplyMatrices(p,g.w),g.o.matrixWorldNeedsUpdate=!0}}roll(e){this.wheel=(this.wheel+e)%KS,this.by.wheel_front.quaternion.setFromAxisAngle(Xh,this.wheel),this.by.wheel_rear.quaternion.setFromAxisAngle(Xh,this.wheel)}helmet(e){let t=this.by;for(let n of["helmet","straps","hair_helmet","band_helmet"])t[n]&&(t[n].visible=e);for(let n of["hair","band"])t[n]&&(t[n].visible=!e)}};var YS=i=>new L(...i),pi=(i,e,t)=>new L(i,e,t),Yf=pi(1,0,0),Gg=new ft,Jf=ss.lerp,Vg=()=>new Ge;var Kh=class extends Xa{constructor(e){super(e);let t=this.rig,n=o=>this.bones[o].p0,s=this.by;this.body=new it,this.bikeG=new it,this.body.rotation.order=this.bikeG.rotation.order="YXZ",this.body.add(s.rig),this.bikeG.add(s.bike);let r=this.limb.thighL;this.legLen=r.l1+r.l2,this.ankleH=t.soleH,this.stand=this.legLen*.985+this.ankleH-(n("thigh_L").y-n("hips").y);let a=n("neck").clone().sub(n("hips"));this.lean0=Math.atan2(a.z,a.y),this.crankRest=2.1}act({ride:e=1,walk:t=0,stride:n=0,tuck:s=0,crouch:r=0,look:a=0,cheer:o=0,sip:c=0}={}){if(e>=1&&!o&&!a&&!c)return;let l=this.rig,h=new ft,u=_=>h.setFromAxisAngle(Yf,_).clone(),d=1-e,f=this.bones.hips,m=Math.abs(Math.sin(t))*.022*n,b=Jf(this.stand-r*.15+m+s*.02,f.p0.y,e),g=.1*n+.55*r+.25*s,p=(-this.lean0+g)*d-o*.3;this.follow("root"),this.follow("hips",u(p*.75)),f.p.y=b,f.p.z=Jf(-g*.18,f.p0.z,e);let x=.008*Math.sin(this.t*2.1);this.follow("spine",u(p*.12+x)),this.follow("chest",u(p*.13+x)),this.follow("neck"),this.follow("head");let y=this.bones.head;y.R.slerp(Gg,.9).premultiply(new ft().setFromEuler(new Yt(.1*s-.05*o,a,0,"YXZ")));for(let _ of["L","R"]){let w=_==="L"?1:-1,M=this.phase+(_==="R"?Math.PI:0),v=t+(_==="R"?Math.PI:0),T=Xa.ankle(M),C=this.bones.hips,R=pi(w*l.pedalX,l.bb[1]+l.crank*Math.cos(M),l.bb[2]+l.crank*Math.sin(M)),P=u(T),D=R.add(pi(0,l.pedalTop+l.soleH,-l.ball).applyQuaternion(P)),U=Math.max(0,Math.cos(v)),z=pi(w*(.062+s*.03),this.ankleH+U*.15*n+s*.26,Math.sin(v)*.24*n+s*.1),W=z.lerp(D,e),Y=u(Jf(-0+.5*n*Math.max(0,-Math.sin(v))+.35*s,T,e));this.follow("thigh_"+_),this.solve("thigh","shin","foot",_,W,Y),this.follow("upperarm_"+_);let k=this.bones["upperarm_"+_].p,ie=this.limb["upperarm"+_],O=ie.l1+ie.l2,G=Math.sin(v+Math.PI),K=pi(k.x+w*(.055+.1*s),k.y-O*(.955-.1*n-.55*s),k.z+.02+G*.15*n+.1*r*-1+s*.16),fe=pi(k.x+w*.13,k.y+O*.94,k.z+.03),he=this.bones["hand_"+_].p0,q=K.lerp(he,e).lerp(fe,o);if(c&&_==="R"){let Ae=y.p0;q.lerp(pi(-.035,Ae.y+.075,Ae.z+.2),c)}q.x+=w*.26*Math.sin(Math.PI*o),q.z-=.1*Math.sin(Math.PI*o);let xe=ie.pole,we=Math.max(d,o,_==="R"?c*.8:0);ie.pole=xe.clone().normalize().lerp(pi(w*.55,-.1,-1).normalize(),we).normalize(),this.solve("upperarm","forearm","hand",_,q),ie.pole=xe,this.bones["hand_"+_].R.copy(this.bones["forearm_"+_].R).slerp(Gg,1-we)}this.write()}free({hip:e=[0,this.stand,0],tilt:t=0,bend:n=0,feet:s={},hands:r={},look:a=[0,0,0],twist:o=0}){let c=new ft,l=new Yt,h=(f,m=0,b=0)=>c.setFromEuler(l.set(f,m,b,"YXZ")).clone(),u=this.bones.hips;this.follow("root"),this.follow("hips",h(t-this.lean0)),u.p.set(...e);let d=.008*Math.sin(this.t*2.1);this.follow("spine",h(n*.5+d,o*.5)),this.follow("chest",h(n*.5+d,o*.5)),this.follow("neck"),this.follow("head"),this.bones.head.R.copy(h(a[1],a[0],a[2]));for(let f of["L","R"]){let m=f==="L"?1:-1,b=s[f]||[m*.062,this.ankleH,0,0],g=this.limb["thigh"+f],p=g.pole;b[4]&&(g.pole=pi(...b[4]).normalize()),this.follow("thigh_"+f),this.solve("thigh","shin","foot",f,pi(b[0],b[1],b[2]),h(b[3]||0,m*.12)),g.pole=p,this.follow("upperarm_"+f);let x=this.bones["upperarm_"+f].p,y=this.limb["upperarm"+f],_=y.l1+y.l2,w=(typeof r[f]=="function"?r[f](x,this.bones.head.p,u.p,_):r[f])||[x.x+m*.055,x.y-_*.95,x.z+.02],M=y.pole;y.pole=pi(...w[3]||[m*.6,-.5,-.7]).normalize(),this.solve("upperarm","forearm","hand",f,pi(w[0],w[1],w[2])),y.pole=M,this.bones["hand_"+f].R.copy(this.bones["forearm_"+f].R)}this.write()}set(e){this.phase=e;let t=this.rig,n=this.by,s=this.effort,r=new ft,a=new Yt,o=this.t,c=Math.sin(e),l=Math.sin(o*1.9),h=(p,x,y)=>r.setFromEuler(a.set(p,x,y)),u=this.aero||0,d=this.up||0;this.follow("root"),this.follow("hips",h(.13*u+.16*d,.018*c*s,.012*c*s+.05*d*c));{let p=this.bones.hips.p;p.y+=d*(.055+.012*Math.cos(e*2)),p.z+=d*.075,p.x+=d*.018*c}this.follow("spine",h(.004*l+.1*u+.03*d,-.01*c*s,-.008*c*s-.03*d*c)),this.follow("chest",h(.007*l+.1*u,-.016*c*s,.012*c*s)),this.follow("neck"),this.follow("head"),this.bones.head.R.slerp(new ft,.85).premultiply(h(.012*Math.sin(o*.9)-.01*s*Math.cos(e*2)*.5,.02*Math.sin(o*.37),.008*c*s));for(let p of["L","R"]){let x=e+(p==="R"?Math.PI:0),y=p==="L"?1:-1,_=Xa.ankle(x),w=YS(t.bb).add(new L(y*t.pedalX,t.crank*Math.cos(x),t.crank*Math.sin(x))),M=new ft().setFromAxisAngle(Yf,_);n["pedal_"+p].position.copy(w).sub(n.bike.position),n["pedal_"+p].quaternion.copy(M);let v=w.clone().add(new L(0,t.pedalTop+t.soleH,-t.ball).applyQuaternion(M));this.follow("thigh_"+p),this.report["leg"+p]=this.solve("thigh","shin","foot",p,v,M),this.follow("upperarm_"+p),this.report["arm"+p]=this.solve("upperarm","forearm","hand",p,this.bones["hand_"+p].p0,new ft)}n.crank.quaternion.setFromAxisAngle(Yf,e);let m=new Ge,b=new Ge,g=new L(1,1,1);for(let p in this.bones){let x=this.bones[p];b.makeTranslation(-x.p0.x,-x.p0.y,-x.p0.z),x.w.compose(x.p,x.R,g).multiply(b).multiply(x.m0)}for(let p in this.bones){let x=this.bones[p],y=x.parent?m.copy(this.bones[x.parent].w).invert():m.copy(this.rigInv);x.o.matrix.multiplyMatrices(y,x.w),x.o.matrixWorldNeedsUpdate=!0}}write(){let e=Vg(),t=Vg(),n=pi(1,1,1);for(let s in this.bones){let r=this.bones[s];t.makeTranslation(-r.p0.x,-r.p0.y,-r.p0.z),r.w.compose(r.p,r.R,n).multiply(t).multiply(r.m0)}for(let s in this.bones){let r=this.bones[s],a=r.parent?e.copy(this.bones[r.parent].w).invert():e.copy(this.rigInv);r.o.matrix.multiplyMatrices(a,r.w),r.o.matrixWorldNeedsUpdate=!0}}};var Wg=7,Zh=()=>(Wg=Wg*16807%2147483647)/2147483647,Br=(i,e)=>i+Zh()*(e-i),mc=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Zt=(i,e,t)=>i+(e-i)*t,un=(i,e,t)=>{let n=mc((t-i)/(e-i));return n*n*(3-2*n)},Yh=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function fc(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return Zt(Zt(Yh(t,n),Yh(t+1,n),a),Zt(Yh(t,n+1),Yh(t+1,n+1),a),o)}var Kg=(i,e,t=4)=>{let n=0,s=.5;for(let r=0;r<t;r++)n+=s*fc(i,e),i*=2.03,e*=2.03,s*=.5;return n},JS=(i,e,t=4)=>{let n=0,s=.55;for(let r=0;r<t;r++)n+=s*(1-Math.abs(2*fc(i,e)-1)),i*=2.1,e*=2.1,s*=.48;return n},Jh=i=>new Ie(i),Bn=class{constructor(){this.p=[],this.n=[],this.c=[]}add(e,t,n={}){let s=e.index?e.toNonIndexed():e.clone(),r=new Ge().compose(new L(...n.at||[0,0,0]),new ft().setFromEuler(new Yt(...n.rot||[0,0,0],n.order||"XYZ")),typeof n.s=="number"?new L(n.s,n.s,n.s):new L(...n.s||[1,1,1]));s.applyMatrix4(r),n.flat&&s.computeVertexNormals();let a=Jh(t),o=Jh(n.top??t),c=s.attributes.position,l=new Ie;s.computeBoundingBox();let h=s.boundingBox.min.y,u=Math.max(.001,s.boundingBox.max.y-h);for(let d=0;d<c.count;d++){let f=c.getX(d),m=c.getY(d),b=c.getZ(d);this.p.push(f,m,b),this.n.push(s.attributes.normal.getX(d),s.attributes.normal.getY(d),s.attributes.normal.getZ(d)),l.copy(a).lerp(o,(m-h)/u);let g=1+(n.dirt?(fc(f*n.dirt,m*n.dirt+b*n.dirt)-.5)*.5:0);this.c.push(l.r*g,l.g*g,l.b*g)}return this}geo(){let e=new ht;return e.setAttribute("position",new Be(this.p,3)),e.setAttribute("normal",new Be(this.n,3)),e.setAttribute("color",new Be(this.c,3)),e}mesh(e=Qf){let t=new Xe(this.geo(),e);return t.castShadow=t.receiveShadow=!0,t}},Qf=new Rt({vertexColors:!0,roughness:.85}),St=(i,e,t,n=14,s=!1)=>new En(i,e,t,n,1,s),ot=(i,e,t)=>new xi(i,e,t),Ct=(i,e=2)=>new Er(i,e),Zf=(i,e,t=20)=>new ei(new Un(i.map(n=>new L(...n))),t,e,8);var wt=2.9,qg=195.15,gc=200,ZS=[[0,212],[0,196],[0,180],[0,150],[4,122],[26,98],[62,86],[98,52],[108,14],[160,-10],[226,-50],[222,-106],[162,-148],[104,-122],[62,-118],[18,-104],[-30,-118],[-84,-108],[-112,-66],[-100,-20],[-118,24],[-104,74],[-74,104],[-78,150],[-66,196],[-46,226],[-18,234],[-3,226]],ep=new Un(ZS.map(([i,e])=>new L(i,0,e)),!0,"centripetal");ep.arcLengthDivisions=1500;var It=ep.getLength(),Mt=1200,dn=ep.getSpacedPoints(Mt).slice(0,Mt),Yg=(i,e)=>un(70,105,e)*(1-un(45,80,Math.abs(i))),Jg=(i,e)=>(Kg(i*.012+5,e*.012+3,3)-.42)*32*(1-Yg(i,e)),Zs=dn.map(i=>Jg(i.x,i.z));for(let i=0;i<330;i++)Zs=Zs.map((e,t)=>(Zs[(t+Mt-3)%Mt]+Zs[(t+Mt-1)%Mt]+Zs[t]+Zs[(t+1)%Mt]+Zs[(t+3)%Mt])/5);dn.forEach((i,e)=>i.y=Zs[e]);var Ls=new L;function vt(i,e=0,t={}){let n=(i/It%1+1)%1*Mt,s=Math.floor(n)%Mt,r=n-Math.floor(n),a=dn[s],o=dn[(s+1)%Mt],c=dn[(s+Mt-1)%Mt],l=dn[(s+2)%Mt];Ls.set(Zt(o.x-c.x,l.x-a.x,r),Zt(o.y-c.y,l.y-a.y,r),Zt(o.z-c.z,l.z-a.z,r)).normalize();let h=Math.hypot(Ls.x,Ls.z);return t.dir=(t.dir||new L).copy(Ls),t.yaw=Math.atan2(-Ls.x,-Ls.z),t.pitch=Math.atan2(Ls.y,h),t.pos=(t.pos||new L).set(Zt(a.x,o.x,r)-Ls.z/h*e,Zt(a.y,o.y,r),Zt(a.z,o.z,r)+Ls.x/h*e),t}var tp=0,Xg=1e9;for(let i=0;i<Mt;i++)Math.abs(dn[i].x)<6&&dn[i].z>150&&Math.abs(dn[i].z-qg)<Xg&&(Xg=Math.abs(dn[i].z-qg),tp=i*It/Mt);var $s=tp,Nt=tp+27;function np(i,e){let t=1e9,n=0;for(let s=0;s<Mt;s+=4){let r=(dn[s].x-i)**2+(dn[s].z-e)**2;r<t&&(t=r,n=s)}for(let s=n-4;s<=n+4;s++){let r=(s+Mt)%Mt,a=(dn[r].x-i)**2+(dn[r].z-e)**2;a<t&&(t=a,n=r)}return[Math.sqrt(t),n]}var $S=[["bulb",40,-6.6],["radio",44,6.7],["fan",48.5,-6.8],["tv",53,6.5],["dryer",57.5,-6.9],["toaster",62,6.6]],QS=$S.map(([,i,e])=>{let t=vt(Nt+i,e).pos;return[t.x,t.z]}),Ui={s:322,l:-6.6,r:2.9},$f=vt(Ui.s,Ui.l).pos.clone(),ip=(i,e)=>Math.hypot(i-$f.x,e-$f.z);function Zg(i,e,t){if(ip(i,e)<Ui.r+.9+t)return!0;let[n,s]=np(i,e),r=s*It/Mt-Nt;return r>13&&r<70&&n<9.4+t||r>4&&r<=13&&n<5+t}function $g(i,e,t){if(t>14)return t;let n=ip(i,e);if(n<9)return Math.min(t,wt-.5+Math.max(0,n-Ui.r+.5)*.8);let s=np(i,e)[1]*It/Mt-Nt;if(s<10||s>76)return t;let r=t;for(let[a,o]of QS)r=Math.min(r,wt-.5+Math.max(0,Math.hypot(i-a,e-o)-1.3)*.62);return r}var pc=i=>262+26*(fc(Math.cos(i)*3+8,Math.sin(i)*3+8)-.5)+12*(fc(Math.cos(i)*11+40,Math.sin(i)*11+40)-.5),sp=Math.atan2(26,-118),zr=Math.cos(sp),Hr=Math.sin(sp),cs=(i,e)=>{let t=i*zr+e*Hr,n=Math.abs(-i*Hr+e*zr+4*Math.sin(t*.06));return t<84?0:(1-un(4.5,11,n))*un(84,96,t)},hs=[-162,-24];function ls(i,e){let[t,n]=np(i,e),s=cs(i,e),r=Math.hypot(i,e),a=Jg(i,e)+(Kg(i*.05,e*.05,3)-.45)*3.4*(1-.8*Yg(i,e)),o=Math.hypot(i-hs[0],e-hs[1]);return a=Zt(a,13,1-un(10,46,o)),a=Zt(dn[n].y-.18,a,un(wt+2,wt+34,t)),a=Zt($f.y-.06,a,un(Ui.r,Ui.r+7,ip(i,e))),a=Zt(a,dn[n].y-2.2,un(214,232,r)*un(120,170,i)*un(wt+1,wt+9,t)),a=Zt(a,2,1-un(60,92,r)),[a-s*9.5,t,n,s]}var bc=(i,e)=>un(20,-45,e+14*Math.sin(i*.03))*un(-150,-105,i+10);function Qg(i,e){let t={spin:[],smoke:[],clouds:[]},n=420,s=0,r=[],a=new Ie;for(let h=0;h<n;h++){let u=h/n*Math.PI*2,d=pc(u)+.35,f=Math.cos(u)*d,m=Math.sin(u)*d;r.push(f,ls(f,m)[0]-1.6,m)}{let h=[],u=[],d=[],m=Jh("#6f5238"),b=Jh("#241d1d");for(let x=0;x<=16;x++)for(let y=0;y<n;y+=2){let _=(s*n+y)*3,w=x/16,M=y/n*Math.PI*2,v=JS(Math.cos(M)*4+w*3,Math.sin(M)*4+w*5,4),T=x?(1-Math.pow(w,1.5))*(1+(v-.6)*.32)+.01:1;h.push(r[_]*T,x?r[_+1]*(1-w)-215*Math.pow(w,.82)-v*9:r[_+1],r[_+2]*T),a.copy(m).lerp(b,mc(w*1.4+(.6-v))),u.push(a.r,a.g,a.b);let C=n/2,R=x*C+y/2,P=x*C+(y/2+1)%C;x<16&&d.push(R,P,R+C,P,P+C,R+C)}let g=new ht;g.setAttribute("position",new Be(h,3)),g.setAttribute("color",new Be(u,3)),g.setIndex(d);let p=g.toNonIndexed();p.computeVertexNormals(),i.add(new Xe(p,new Rt({vertexColors:!0,roughness:1,side:tn})))}let o=h=>cs(dn[h].x,dn[h].z)>.03||cs(dn[(h+6)%Mt].x,dn[(h+6)%Mt].z)>.03||cs(dn[(h+Mt-6)%Mt].x,dn[(h+Mt-6)%Mt].z)>.03;{let h=[],u=[],d=[],f={},m=[-1.24,-1.08,-.9,-.45,0,.45,.9,1.08,1.24],b=m.length;for(let w=0;w<=Mt;w++){let M=w*It/Mt,v=o(w%Mt);if(m.forEach((T,C)=>{vt(M,T*wt,f),u.push(f.pos.x,f.pos.y+[-.46,-.085,-.03,-.006,.006,-.006,-.03,-.085,-.46][C]-(v?.3:0),f.pos.z),h.push(T*wt,M)}),w<Mt&&!v)for(let T=0;T<b-1;T++){let C=w*b+T;d.push(C,C+1,C+b,C+1,C+b+1,C+b)}}let g=new ht;g.setAttribute("position",new Be(u,3)),g.setAttribute("uv",new Be(h,2)),g.setIndex(d);let p=[];for(let w=0;w<=Mt;w++){vt(w*It/Mt,0,f);for(let M=0;M<b;M++)p.push(-f.dir.x*f.dir.y,1-f.dir.y*f.dir.y,-f.dir.z*f.dir.y)}g.setAttribute("normal",new Be(p,3)),g.normalizeNormals();let x=new Xe(g,e);x.receiveShadow=!0,i.add(x);let y=new Bn,_=!1;for(let w=0,M=0;w<It;w+=.62,M++){let v=Math.floor(w/It*Mt);if(!o(v)){_=!1;continue}if(vt(w,0,f),y.add(ot(wt*2.25,.14,.54),M%3?"#8a6440":"#75522f",{at:[f.pos.x,f.pos.y-.06,f.pos.z],rot:[f.pitch,f.yaw,Br(-.01,.01)],order:"YXZ"}),M%5===0||!_){for(let T of[-1,1])if(vt(w,T*(wt+.25),f),y.add(St(.16,.19,1.5,7),"#6b4a2c",{at:[f.pos.x,f.pos.y+.5,f.pos.z]}),y.add(St(.2,.26,11,7),"#4d3520",{at:[f.pos.x,f.pos.y-5.6,f.pos.z]}),vt(w+1.5,T*(wt+.25),f),o(Math.floor((w+1.5)/It*Mt)%Mt))for(let C of[.62,1.08])y.add(ot(.1,.13,3.2),"#7c5936",{at:[f.pos.x,f.pos.y+C,f.pos.z],rot:[f.pitch,f.yaw,0],order:"YXZ"})}_=!0}i.add(y.mesh())}{let h=jg(64,256,(_,w,M)=>{_.fillStyle="#6fc4d8",_.fillRect(0,0,w,M);for(let v=0;v<90;v++)_.fillStyle=`rgba(255,255,255,${Br(.15,.7)})`,_.fillRect(Br(0,w),Br(0,M),Br(1,5),Br(14,70))});h.wrapS=h.wrapT=An,t.water=h;let u=[],d=[],f=[],m=26,b=0,g=(_,w,M,v)=>{let T=zr*_+Hr*4*Math.sin(_*.06),C=Hr*_-zr*4*Math.sin(_*.06);for(let R of[-1,1])u.push(T-Hr*M*R,w,C+zr*M*R),d.push(R>0?2:0,v);b&&f.push(b-2,b-1,b,b-1,b+1,b),b+=2},p=pc(sp);for(let _=88;_<p+1;_+=6){let[w]=ls(zr*_+Hr*4*Math.sin(_*.06),Hr*_-zr*4*Math.sin(_*.06));g(_,w+1.5,6,_/m)}let x=u[u.length-2];for(let _=1;_<=12;_++)g(p+1+Math.sqrt(_)*1.6,x-_*_*.9-_*2,6+_*.3,p/m+_*.4);let y=new ht;y.setAttribute("position",new Be(u,3)),y.setAttribute("uv",new Be(d,2)),y.setIndex(f),y.computeVertexNormals(),i.add(new Xe(y,new Rt({map:h,roughness:.25,side:tn,transparent:!0,opacity:.92})))}t.cut={value:0},t.mills=[];let c=(h,u,d=1)=>t.mills.push([h,u,d]);c(-17.7,gc-118),c(-62,66,.95),c(48,38,.9),c(150,26),c(84,-62,.95),c(20,-160,1.05),c(-58,-150),c(-150,-100,.9),c(-140,118),c(44,176,.8),c(-24,-84,.8),c(166,-78,.95);{let h=new Bn,u=new it,d="#dcd7cc",f="#b5342a",m="#4b4540";h.add(St(4,4.7,13,26),"#c4bdb0",{at:[0,6.5,0],top:"#eeeae0",dirt:.6});for(let g of[4.2,10.6])h.add(St(4.5,4.6,1.1,26),"#c97f55",{at:[0,g,0]});h.add(new $i(5.9,6,26),"#8f241d",{at:[0,16,0],top:"#d2503d"});for(let g=0;g<6;g++)h.add(new fn(5.6-g*.82,.2,5,26),f,{at:[0,13.4+g*.86,0],rot:[1.57,0,0]});h.add(St(2.4,2.7,4.4,18),d,{at:[4,8.6,1.4],dirt:.8}).add(St(2.8,1.4,1.6,18),"#c97f55",{at:[4,6,1.4]}).add(new $i(3.6,4,18),"#8f241d",{at:[4,12.6,1.4],top:"#d2503d"}),h.add(Ct(3,2),d,{at:[2.6,1.6,3],s:[1,1.2,.9]}).add(ot(1.9,3,.4),"#5d5146",{at:[2.6,1.6,5.7]}),h.add(St(1.5,2,1,16),m,{at:[0,19,0]}).add(Zf([[3,14,-1],[4,18,-1],[4,23,-1],[2.8,25.4,-.6]],.22),m).add(Zf([[-2.6,15,0],[-3.4,18,0],[-1.6,21,0]],.18),m),h.add(Zf([[-4,6,0],[-6.4,6,0],[-6.6,7,0],[-6.6,10,0]],.5),m),u.add(h.mesh());let b=new Rt({color:"#cfe06a",roughness:.1,metalness:.2,transparent:!0,opacity:.75,emissive:"#7f8a1a",emissiveIntensity:.35});for(let[g,p]of[[25.4,3.3],[21,1.8]]){let x=new it;x.add(new Xe(new Li(p,24,10),b)),x.children[0].scale.y=.14,x.add(new Bn().add(new fn(p,.22,8,30),m,{rot:[1.57,0,0]}).mesh()),x.position.set(0,g,0),x.rotation.set(.22,0,.12),u.add(x)}u.position.set(hs[0],12.6,hs[1]),u.rotation.y=1.4,i.add(u)}{let h=new Bn,u="#5a3d28",d=new it;h.add(ot(6,3.4,5),"#8f7f6c",{at:[0,1.7,0],dirt:.8});for(let b of[-3,-1,1,3])for(let g of[-2.55,2.55])h.add(ot(.3,3.5,.2),u,{at:[b,1.7,g],rot:[0,0,b*.02]});for(let b of[-2.56,2.56])h.add(ot(6.3,.28,.2),u,{at:[0,3.3,b]}).add(ot(3,.22,.2),u,{at:[-1.6,1.8,b],rot:[0,0,.75]});for(let b of[-1,1])for(let g=0;g<6;g++)h.add(ot(7.4,.16,.95),g%2?"#a8622c":"#8d4d22",{at:[0,6.5-g*.58,b*(.35+g*.56)],rot:[b*.8,0,Br(-.03,.03)]});h.add(new En(0,2.6,3.2,3),"#8f7f6c",{at:[2.96,4.5,0],rot:[0,0,0],s:[.05,1,1.05]}).add(ot(1.3,2.3,.3),"#4b2f1c",{at:[1.6,1.2,2.6]}).add(ot(1.1,1,.3),"#ffcf6b",{at:[-1.4,2,2.6]}),h.add(ot(.13,3,.13),u,{at:[3,7.6,0]}).add(ot(1.4,.7,.05),"#c22f2f",{at:[2.3,8.7,0],rot:[0,.2,.06]}).add(St(.5,.6,3,10),"#7d6b5c",{at:[-2,6.4,-1]}),h.add(St(.55,.6,1,12),"#7a5634",{at:[4.4,.5,2]}).add(St(.55,.6,1,12),"#7a5634",{at:[5.4,.5,1.2]}),d.add(h.mesh());let f=21,m=122;d.position.set(f,ls(f,m)[0],m),d.rotation.y=-.7,i.add(d),t.smoke.push(new L(f-1,9,m))}{let h=new Bn,u=t.gate=new it,d=vt(Nt);for(let f of[-1,1])h.add(St(.2,.28,5.4,10),"#6b4a2c",{at:[f*4.5,2.7,0],dirt:2}).add(St(.33,.33,.3,10),"#5f9a94",{at:[f*4.5,5.4,0]}).add(Ct(.7,1),"#8d8a86",{at:[f*4.5,0,0],s:[1,.6,1],flat:1});h.add(ot(9.6,.3,.3),"#6b4a2c",{at:[0,5,0]});for(let f=0;f<17;f++)h.add(new En(.27,0,.62,3),["#d98b98","#f0e6cf","#4fb3e8","#e8a53c"][f%4],{at:[-4.2+f*.525,4.55-Math.sin(f/16*3.14)*.35,0],s:[1,1,.12]});for(let f=0;f<12;f++)for(let m=0;m<2;m++)h.add(ot(.56,.02,.5),(f+m)%2?"#f5efe0":"#3a2c24",{at:[-3.1+f*.56,.05,m*.5]});u.add(h.mesh()),u.position.copy(d.pos),u.rotation.y=d.yaw,i.add(u)}let l=jg(64,64,h=>{let u=h.createRadialGradient(32,32,0,32,32,31);u.addColorStop(0,"rgba(255,255,255,.9)"),u.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=u,h.fillRect(0,0,64,64)});return t.dot=l,t.puffs=t.smoke.flatMap((h,u)=>[0,1,2,3].map(d=>{let f=new yr(new Gs({map:l,color:"#2c2c33",transparent:!0,depthWrite:!1}));return i.add(f),{m:f,p:h,k:d/4+u*.13}})),t.update=(h,u)=>{t.water.offset.y=-h*.55%1;for(let d of t.puffs){let f=(h*.22+d.k)%1;d.m.position.set(d.p.x+f*2.2,d.p.y+f*5,d.p.z),d.m.scale.setScalar(.8+f*3),d.m.material.opacity=.62*(1-f)}for(let d of t.clouds){let f=d.position.x,m=d.position.z,b=.0016*u;d.position.x=f-m*b,d.position.z=m+f*b}},t}function jg(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new hi(n);return s.colorSpace=Ft,s}var zn=(i,e,t)=>new L(i,e,t),eb=(i,e=.75)=>new Rt({color:i,roughness:e}),tb=zn(0,1,0),ew={girl:{skin:"#e9b48f",hair:"#231a1c",top:"#efe3cf",trim:"#c08088",leg:"#6d7a55",boot:"#d9c7a6",scale:.9,bike:"#d98b98"},boy:{skin:"#edb797",hair:"#1d1617",top:"#f0e8da",trim:"#b97f80",leg:"#5f7061",boot:"#6e4330",scale:1,bike:"#4fb3e8"},smith:{skin:"#b57a55",hair:"#1f1815",top:"#dfe6ee",trim:"#8a5534",leg:"#3f86cf",boot:"#5b3a2a",scale:1.22,wide:1.45,bike:"#e8a53c"},pilot:{skin:"#a86f4d",hair:"#4a4f9c",top:"#4c55a6",trim:"#7f5b3c",leg:"#3c4384",boot:"#4a3527",scale:1.02,bike:"#7d6bc9"}};function tw(i,e){let t=new Bn,n=e.skin,s=new it;t.add(Ct(.2,3),n,{s:[1,.98,.95]}).add(Ct(.03,2),n,{at:[0,-.03,-.2],s:[1,.9,1]});for(let r of[-1,1])t.add(Ct(.062,2),n,{at:[r*.205,-.02,.02],s:[.45,1.15,.8]}),i!=="pilot"&&(t.add(Ct(.056,2),"#ffffff",{at:[r*.078,.03,-.163],s:[.95,1.1,.5]}).add(Ct(.036,2),"#1c1413",{at:[r*.074,.027,-.183],s:[1,1.1,.5]}).add(Ct(.01,1),"#ffffff",{at:[r*.074+.012,.042,-.203]}),t.add(ot(.085,.022,.03),e.hair,{at:[r*.08,.112,-.178],rot:[0,r*-.3,r*-.14]}));if(i!=="smith"&&t.add(new fn(.03,.007,5,8,3.1),"#8c4038",{at:[0,-.09,-.183],rot:[0,0,3.14]}),i==="boy"){t.add(Ct(.212,3),e.hair,{at:[0,.035,.05],s:[.98,1.02,.95]}).add(Ct(.09,2),e.hair,{at:[0,-.13,.13],s:[1.3,.9,.7]});for(let[r,a,o,c]of[[-.1,.17,-.07,.1],[.01,.2,-.1,.115],[.11,.18,-.07,.1],[-.05,.215,.02,.125],[.07,.22,.03,.125],[0,.19,.11,.12],[-.12,.11,.08,.1],[.12,.11,.08,.1]])t.add(Ct(c,2),e.hair,{at:[r,a,o],s:[1,.85,1.05],top:"#3a2e30"})}if(i==="girl"){t.add(Ct(.208,3),e.hair,{at:[0,.045,.05],s:[1.03,.95,.95]}),t.add(new fn(.205,.02,8,28,3.5),"#d9919b",{at:[0,.03,0],rot:[-.28,0,-.18]});for(let r=0;r<46;r++){let a=1-(r+.5)/46*1.75,o=Math.sqrt(Math.max(0,1-a*a)),c=r*2.4;t.add(Ct(.062+Zh()*.018,1),e.hair,{at:[Math.cos(c)*o*.2,.17+a*.19,.1+Math.sin(c)*o*.185],top:"#413437"})}}if(i==="smith"){t.add(Ct(.2,2),e.hair,{at:[0,0,.05],s:[1.02,.8,.92]}).add(Ct(.17,2),e.hair,{at:[0,-.17,-.09],s:[1,1.15,.75]}).add(Ct(.11,2),e.hair,{at:[0,-.3,-.1],s:[1,1.1,.7]});for(let r of[-1,1])t.add(Ct(.06,1),"#14100e",{at:[r*.06,-.085,-.2],s:[1.3,.55,.6]})}if(i==="pilot"){t.add(Ct(.222,3),e.hair,{at:[0,.04,.035],s:[1,1,.95]}).add(Ct(.05,1),"#5b3524",{at:[-.05,.13,-.17],s:[1.8,.7,.6]});for(let r=0;r<12;r++)t.add(Ct(.075,1),"#f1f0ee",{at:[Math.cos(r*.524)*.17,-.2,.02+Math.sin(r*.524)*.15]})}if(i==="pilot"||i==="smith"){let r=i==="smith"?.165:.035,a=i==="smith"?-.13:-.19;t.add(new fn(.21,.016,6,26),"#6b4a2c",{at:[0,r,.02],rot:[1.57,0,0]});for(let o of[-1,1])t.add(new fn(.066,.02,8,18),"#8b8f96",{at:[o*.08,r,a],rot:[0,o*-.25,0]}).add(Ct(.06,2),"#4fb3e8",{at:[o*.08,r,a],s:[1,1,.3],rot:[0,o*-.25,0],top:"#c8ecff"})}return s.add(t.mesh()),s}function nw(i){let e=new it,t=new Bn,n="#c9963f",s="#7a5230",r=(u,d,f,m)=>{let b=zn(...d).sub(zn(...u)),g=new Yt().setFromQuaternion(new ft().setFromUnitVectors(tb,b.clone().normalize()));t.add(St(f,f,b.length(),8),m,{at:zn(...u).addScaledVector(b,.5).toArray(),rot:[g.x,g.y,g.z]})};r([0,.27,.02],[0,.56,.14],.022,i),r([0,.27,.02],[0,.55,-.27],.024,i),r([0,.5,.12],[0,.59,-.28],.022,i),r([0,.68,-.25],[0,.54,-.29],.02,n);for(let u of[-1,1])r([u*.035,.27,.02],[u*.035,.24,.42],.013,i),r([u*.03,.52,.13],[u*.035,.24,.42],.012,i),r([u*.03,.54,-.29],[u*.035,.24,-.42],.015,n),r([0,.68,-.25],[u*.19,.73,-.24],.014,n),r([u*.19,.73,-.24],[u*.21,.72,-.16],.02,s);t.add(ot(.13,.045,.23),"#5a3322",{at:[0,.575,.15],rot:[-.06,0,0]}).add(Ct(.045,2),"#fff2b0",{at:[0,.66,-.34]}).add(St(.055,.035,.07,12),n,{at:[0,.66,-.31],rot:[1.57,0,0]}),t.add(St(.062,.062,.012,18),n,{at:[.03,.27,.02],rot:[0,0,1.57]}),t.add(ot(.2,.1,.17),s,{at:[0,.5,.42]}),r([0,.52,.5],[0,.86,.5],.008,"#2e2f33"),e.add(t.mesh());let a=[-.42,.42].map(u=>{let d=new Bn;d.add(new fn(.225,.026,8,30),"#33261f",{rot:[0,1.57,0]}).add(new fn(.198,.011,6,30),n,{rot:[0,1.57,0]}).add(St(.028,.028,.08,10),n,{rot:[0,0,1.57]});for(let m=0;m<5;m++)d.add(St(.0055,.0055,.4,5),"#d8c69a",{rot:[m*.628,0,0]});let f=d.mesh();return f.position.set(0,.24,u),e.add(f),f}),o=new Bn;for(let u of[-1,1])o.add(ot(.014,.1,.02),n,{at:[u*.06,u*.045,0]}).add(ot(.09,.018,.06),s,{at:[u*.1,u*.09,0]});let c=o.mesh();c.position.set(0,.27,.02),e.add(c);let l=new Bn;for(let u=0;u<4;u++)l.add(ot(.15,.008,.045),"#efe3c2",{at:[Math.cos(u*1.57)*.09,0,-Math.sin(u*1.57)*.09],rot:[.3,u*1.57,0],order:"YXZ"});let h=l.mesh();return h.position.set(0,.87,.5),e.add(h),{G:e,roll(u,d){a.forEach(f=>f.rotation.x-=u/.25),c.rotation.x=-d,h.rotation.y+=u*.7}}}var $h=class{constructor(e){let t=this.c=ew[e];this.kind=e,this.root=new it,this.root.rotation.order="YXZ",this.root.scale.setScalar(t.scale),this.bikeRoot=new it,this.bikeRoot.rotation.order="YXZ",this.bikeRoot.scale.setScalar(t.scale),this.bike=nw(t.bike),this.bikeRoot.add(this.bike.G),this.head=tw(e,t),this.root.add(this.head);let n=this.w=t.wide||1,s=new Bn,r=e==="girl";if(s.add(St(.085*n,.125*n,.3,18),t.top,{at:[0,.15,0]}).add(Ct(.09*n,2),t.top,{at:[0,.29,0],s:[1.15,.55,.95]}),s.add(St(.125*n,(r?.185:.155)*n,r?.15:.1,18),t.top,{at:[0,r?-.06:-.04,0]}),s.add(St(.122*n,.126*n,.045,18),t.trim,{at:[0,.03,0]}).add(St(.05,.055,.07,12),t.skin,{at:[0,.33,0]}),e==="boy"&&s.add(ot(.02,.13,.01),t.trim,{at:[0,.24,-.098],rot:[.12,0,0]}).add(St(.062,.068,.03,14),t.trim,{at:[0,.315,0]}),r){s.add(ot(.17,.19,.1),"#e9dcc2",{at:[0,.19,.13]}).add(ot(.13,.07,.04),"#6f8747",{at:[0,.15,.19]}).add(St(.09,.1,.03,14),"#6f8747",{at:[0,.27,0]});for(let l of[-1,1])s.add(Ct(.05,2),t.trim,{at:[l*.1,.28,0]})}if(e==="smith"){s.add(ot(.2,.18,.03),t.leg,{at:[0,.17,-.135]}).add(St(.187,.21,.12,18),t.leg,{at:[0,-.03,0]}).add(ot(.09,.06,.02),"#bfe6ff",{at:[0,.03,-.185]}).add(Ct(.1,2),"#8a4f30",{at:[-.17,.28,0],s:[1.1,.7,1.1]});for(let l of[-1,1])s.add(ot(.035,.3,.02),"#8a4f30",{at:[l*.08,.17,.125],rot:[-.1,0,0]})}e==="pilot"&&s.add(ot(.05,.05,.02),"#9fd4ff",{at:[0,.03,-.13]}).add(ot(.1,.11,.06),"#8a5534",{at:[.13,-.02,.02]}),this.body=s.mesh(),this.root.add(this.body);let a=(l,h,u)=>{let d=St(l,h,1,12),f=new Xe(d,eb(u));return f.castShadow=!0,this.root.add(f),f},o=(l,h,u)=>{let d=new Xe(Ct(l,2),eb(h));return u&&d.scale.set(...u),d.castShadow=!0,this.root.add(d),d},c=e==="smith"?1.5:1;this.arms=[-1,1].map(l=>({e:l,a:a(.036*c,.042*c,t.top),b:a(.034*c,.037*c,t.top),j:o(.037*c,t.top),k:a(.041*c,.041*c,t.trim),h:o(.041*c,e==="smith"?"#6b3f2a":t.skin)})),this.legs=[-1,1].map(l=>({e:l,a:a(.05*Math.sqrt(n),.06*n,t.leg),b:a(.045,.052,t.leg),j:o(.054,t.leg),k:a(.05,.055,t.boot),h:o(.058,t.boot,[.9,.7,1.5])})),this.crank=Zh()*6,this.look=0}bone(e,t,n){let s=n.clone().sub(t),r=s.length();e.position.copy(t).addScaledVector(s,.5),e.quaternion.setFromUnitVectors(tb,s.normalize().negate()),e.scale.set(1,r,1)}limb(e,t,n,s,r,a){let o=n.clone().sub(t),c=o.length();c>(s+r)*.999&&(o.multiplyScalar((s+r)*.999/c),n=t.clone().add(o),c=o.length()),o.normalize();let l=(s*s-r*r+c*c)/(2*c),h=Math.sqrt(Math.max(0,s*s-l*l)),u=a.clone().addScaledVector(o,-a.dot(o)).normalize(),d=t.clone().addScaledVector(o,l).addScaledVector(u,h);this.bone(e.a,t,d),this.bone(e.b,d,n),e.j.position.copy(d);let f=n.clone().lerp(d,.16);this.bone(e.k,n.clone().lerp(d,.34),n.clone().lerp(d,.02)),e.h.position.copy(n)}pose({ride:e=0,walk:t=0,stride:n=0,tuck:s=0,crouch:r=0,lean:a=0,cheer:o=0}){let c=Math.abs(Math.sin(t))*.02*n,l=Math.sin(this.crank)*.012*e,h=zn(l,Zt(.47-r*.13+c,.635+Math.abs(l),e),Zt(0,.13,e)),u=Zt(-r*.5-n*.12,-.42-a*.3,e)*(1-o*.9)-s*.3;this.body.position.copy(h),this.body.rotation.set(u,0,l*3);let d=zn(0,Math.cos(u),Math.sin(u)),f=h.clone().addScaledVector(d,.27),m=h.clone().addScaledVector(d,.33);this.head.position.copy(m).add(zn(0,.165,Zt(0,-.035,e))),this.head.rotation.set(u*.25+s*.15,this.look,-l*4);for(let b of this.legs){let g=this.crank+(b.e>0?0:Math.PI),p=t+(b.e>0?0:Math.PI),x=zn(b.e*.07*this.w,.045+Math.max(0,Math.cos(p))*.11*n+s*.2,Math.sin(p)*-.17*n-s*.1+0),y=zn(b.e*.1,.27+Math.cos(g)*.09+.045,.02-Math.sin(g)*.09-.015),_=x.lerp(y,e);this.limb(b,h.clone().add(zn(b.e*.062*this.w,-.02,0)),_,.255,.255,zn(b.e*.25,.25,-1)),b.h.position.z-=.025}for(let b of this.arms){let g=t+(b.e>0?Math.PI:0),p=zn(b.e*(.17*this.w+s*.12),.385-r*.06+s*.45,Math.sin(g)*-.14*n-r*-.12-.02),x=zn(b.e*.2,.745,-.17),y=zn(b.e*.3,1.24,-.02),_=p.lerp(x,e).lerp(y,o);this.limb(b,f.clone().add(zn(b.e*.1*this.w,-.005,0)),_,.19,.19,zn(b.e,-.5,.5))}}};var iw="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",xc=(i,e)=>new Ht({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:iw,fragmentShader:`#define pow(a,b) pow(max(a,0.),b)
varying vec2 u;`+i}),Qh=class{constructor(e){this.R=e,this.cam=new ni(-1,1,1,-1,0,1),this.m=new Xe(new Qt(2,2)),this.m.frustumCulled=!1,this.sc=new ci,this.sc.add(this.m);let t=n=>({value:n});this.down=xc("uniform sampler2D t;uniform vec2 px;uniform float first;void main(){vec3 a=texture2D(t,u).rgb*4.;a+=texture2D(t,u+px*vec2(1.,1.)).rgb+texture2D(t,u+px*vec2(-1.,1.)).rgb+texture2D(t,u+px*vec2(1.,-1.)).rgb+texture2D(t,u-px).rgb;a/=8.;if(first>.5){if(any(isnan(a)))a=vec3(0.);a=clamp(a,0.,14.);float l=max(a.r,max(a.g,a.b));a*=smoothstep(.85,2.4,l);}gl_FragColor=vec4(a,1.);}",{t:t(null),px:t(new pe),first:t(0)}),this.up=xc("uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 a=vec3(0.);a+=texture2D(t,u+px*vec2(-2.,0.)).rgb+texture2D(t,u+px*vec2(2.,0.)).rgb+texture2D(t,u+px*vec2(0.,2.)).rgb+texture2D(t,u+px*vec2(0.,-2.)).rgb;a+=2.*(texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+px*vec2(1.,-1.)).rgb+texture2D(t,u+px*vec2(-1.,1.)).rgb);gl_FragColor=vec4(texture2D(b,u).rgb+a/12.*k,1.);}",{t:t(null),b:t(null),px:t(new pe),k:t(1)}),this.ray=xc("uniform sampler2D t;uniform vec2 s;uniform float k;void main(){vec2 d=(s-u)/40.;vec2 p=u;vec3 a=vec3(0.);float w=1.;float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5);p+=d*j*.8;for(int i=0;i<40;i++){{vec2 e=p-s;e.x*=1.6;a+=min(texture2D(t,clamp(p,0.,1.)).rgb,vec3(5.))*w*(1.-smoothstep(.04,.34,length(e)));}w*=.97;p+=d;}gl_FragColor=vec4(a/25.*k,1.);}",{t:t(null),s:t(new pe),k:t(0)}),this.out=xc(`uniform sampler2D t,b,r;uniform float speed,fade,time,asp,flash,sat;uniform vec3 fc;uniform vec2 ctr;
vec3 aces(vec3 x){x*=.62;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 d=u-ctr;float rr=length(d*vec2(asp,1.));vec3 c;float k=speed*smoothstep(.22,1.,rr);if(k>.004){c=vec3(0.);float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5);for(int i=0;i<8;i++){float f=1.-k*.085*(float(i)+j)/8.;vec2 q=ctr+d*f;c+=vec3(texture2D(t,ctr+d*(f+.004*k)).r,texture2D(t,q).g,texture2D(t,ctr+d*(f-.004*k)).b);}c/=8.;}else c=texture2D(t,u).rgb;
 if(any(isnan(c)))c=vec3(0.);c=max(c,0.)+texture2D(b,u).rgb*.16+texture2D(r,u).rgb;c=aces(c);
 float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,1.10*sat),0.);c=mix(c,c*c*(3.-2.*c),.40);c=mix(c*vec3(.955,1.01,1.03),c*vec3(1.03,1.,.955),smoothstep(.1,.6,l));
 c*=1.-.20*smoothstep(.35,1.15,length(u-.5)*1.42);c=pow(clamp(c,0.,1.),vec3(1./2.2));
 c=mix(c,vec3(1.,.96,.88),flash);c=mix(c,fc,fade);gl_FragColor=vec4(c,1.);}`,{t:t(null),b:t(null),r:t(null),speed:t(0),fade:t(0),time:t(0),asp:t(1.7),flash:t(0),sat:t(1),fc:t(new Ie(.01,.022,.06)),ctr:t(new pe(.5,.5))}),this.aa=xc(`uniform sampler2D t;uniform vec2 px;uniform float time;float L(vec3 c){return dot(c,vec3(.3,.59,.11));}
void main(){vec3 m=texture2D(t,u).rgb;float a=L(texture2D(t,u+px*vec2(-1.,-1.)).rgb),b=L(texture2D(t,u+px*vec2(1.,-1.)).rgb),c=L(texture2D(t,u+px*vec2(-1.,1.)).rgb),d=L(texture2D(t,u+px).rgb),M=L(m);float lo=min(M,min(min(a,b),min(c,d))),hi=max(M,max(max(a,b),max(c,d)));vec3 o=m;if(hi-lo>max(.035,hi*.10)){vec2 q=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=1./(min(abs(q.x),abs(q.y))+max((a+b+c+d)*.03125,.0078));q=clamp(q*r,-8.,8.)*px;vec3 A=.5*(texture2D(t,u+q*(-1./6.)).rgb+texture2D(t,u+q*(1./6.)).rgb),B=A*.5+.25*(texture2D(t,u-q*.5).rgb+texture2D(t,u+q*.5).rgb);float l=L(B);o=(l<lo||l>hi)?A:B;}
 o+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.014;gl_FragColor=vec4(o,1.);}`,{t:t(null),px:t(new pe),time:t(0)}),this.levels=5,this.o=this.out.uniforms}size(e,t,n){this.rt&&[this.rt,this.ld,...this.dn,...this.upT,this.rr].forEach(o=>o.dispose());let s={type:xn,depthBuffer:!1};this.rt=new qt(e,t,{type:xn,samples:n}),this.dn=[],this.upT=[];let r=e,a=t;for(let o=0;o<this.levels;o++)r=Math.max(2,r>>1),a=Math.max(2,a>>1),this.dn.push(new qt(r,a,s)),this.upT.push(new qt(r,a,s));this.rr=new qt(Math.max(2,e>>2),Math.max(2,t>>2),s),this.o.asp.value=e/t,this.ld=new qt(e,t,{depthBuffer:!1}),this.aa.uniforms.px.value.set(1/e,1/t)}pass(e,t){this.m.material=e,this.R.setRenderTarget(t),this.R.render(this.sc,this.cam)}render(e,t,n,s){let r=this.R;r.setRenderTarget(this.rt),r.clear(),r.render(e,t);let a=this.down.uniforms,o=this.rt;this.dn.forEach((d,f)=>{a.t.value=o.texture,a.px.value.set(1/o.width,1/o.height),a.first.value=f?0:1,this.pass(this.down,d),o=d});let c=this.dn[this.levels-1],l=this.up.uniforms;for(let d=this.levels-2;d>=0;d--)l.t.value=c.texture,l.b.value=this.dn[d].texture,l.px.value.set(1/c.width,1/c.height),l.k.value=1.05,this.pass(this.up,this.upT[d]),c=this.upT[d];let h=this.ray.uniforms;h.t.value=this.dn[1].texture,h.s.value.copy(n),h.k.value=s,this.pass(this.ray,this.rr),this.o.t.value=this.rt.texture,this.o.b.value=c.texture,this.o.r.value=this.rr.texture,this.pass(this.out,this.ld);let u=this.aa.uniforms;u.t.value=this.ld.texture,u.time.value=this.o.time.value,this.pass(this.aa,null)}};var nb=(i,e)=>{let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let[n,s]=i[t],[r,a]=i[t+1],o=Math.min(1,Math.max(0,(e-n)/(r-n)));return s+(a-s)*o*o*(3-2*o)},sw=[[-200,0],[180,0],[400,-28],[620,14],[800,-6],[960,38],[1090,-4],[1220,-34],[1330,4],[1450,48],[1590,4],[1730,42],[1850,16],[2300,16]],rw=[[-200,0],[250,.004],[720,0],[850,.045],[960,.065],[1100,.08],[1215,.062],[1300,0],[1345,0],[1440,-.055],[1600,-.068],[1720,-.052],[1830,0],[2300,0]];var ki=Math.round(2280/2)+1,Vr=new Float64Array(ki),Gr=new Float64Array(ki),Wr=new Float64Array(ki),Qs=new Float64Array(ki);for(let i=0;i<ki;i++)Qs[i]=nb(sw,-120+i*2)*Math.PI/180;var ib=Math.round(120/2);for(let i=ib+1;i<ki;i++){let e=(Qs[i]+Qs[i-1])/2,t=nb(rw,-120+(i-.5)*2);Vr[i]=Vr[i-1]+Math.sin(e)*2,Wr[i]=Wr[i-1]+Math.cos(e)*2,Gr[i]=Gr[i-1]+t*2}for(let i=ib-1;i>=0;i--)Vr[i]=Vr[i+1]-Math.sin(Qs[i])*2,Wr[i]=Wr[i+1]-Math.cos(Qs[i])*2,Gr[i]=Gr[i+1];function sb(i,e={}){let t=Math.min(ki-1.001,Math.max(0,(i- -120)/2)),n=t|0,s=t-n,r=a=>a[n]+(a[n+1]-a[n])*s;return e.x=r(Vr),e.y=r(Gr),e.z=r(Wr),e.h=r(Qs),e.g=(Gr[n+1]-Gr[n])/2,e.c=(Qs[Math.min(ki-1,n+4)]-Qs[Math.max(0,n-4)])/16,e}var rb=(i,e,t={})=>(sb(i,t),t.x-=Math.cos(t.h)*e,t.z+=Math.sin(t.h)*e,t),eu=(i,e)=>{let t=Math.imul(i,374761393)+Math.imul(e,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};function op(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(eu(t,n)*(1-a)+eu(t+1,n)*a)*(1-o)+(eu(t,n+1)*(1-a)+eu(t+1,n+1)*a)*o}var vc=(i,e,t=4)=>{let n=0,s=.5,r=0;for(let a=0;a<t;a++)n+=s*op(i,e),r+=s,s*=.5,i=i*2.03+17.1,e=e*2.03-9.7;return n/r},st=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},er=i=>()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},ab=rb(1010,-34),K2=[{...ab,r:46,a:5}],aw=[];for(let i=0;i<ki;i+=5)aw.push(i);var rp=1e9,ap=-1e9;for(let i=0;i<ki;i++)rp=Math.min(rp,Vr[i]),ap=Math.max(ap,Vr[i]);var ow={x0:rp-90,x1:ap+90,z0:Wr[0]-90,z1:Wr[ki-1]+110};var cp=i=>new Ie(i),qr=(i,e,t)=>new L(i,e,t),ob=Math.PI*2,cb=(i,e,t,n=!0)=>{let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d",{willReadFrequently:!0}),i,e);let r=new hi(s);return r.wrapS=r.wrapT=An,n&&(r.colorSpace=Ft),r.anisotropy=8,r},cw=(i,e)=>{let t=i.attributes.position,n=i.attributes.normal,s=new Float32Array(t.count*3),r=new Ie;for(let a=0;a<t.count;a++)e(r,t.getX(a),t.getY(a),t.getZ(a),n?n.getY(a):0,a),r.toArray(s,a*3);return i.setAttribute("color",new ln(s,3)),i},iA=qr(.62,.7,-.36).normalize(),Xr=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}`;var lb=()=>cb(512,512,(i,e,t)=>{i.fillStyle="#a58f6c",i.fillRect(0,0,e,t);let n=er(21),s=12,r=t/s;for(let a=0;a<s;a++){let o=-n()*40;for(;o<e;){let c=40+n()*62,l=cp("#dcc79f").lerp(cp(n()<.3?"#b89a6b":"#c9b48c"),n());i.fillStyle="#"+l.getHexString();let h=3;i.beginPath(),i.roundRect(o+h,a*r+h,c-h*2,r-h*2,8),i.fill(),o+c>e&&(i.beginPath(),i.roundRect(o+h-e,a*r+h,c-h*2,r-h*2,8),i.fill()),o+=c}}for(let a=0;a<9e3;a++){let o=n();i.fillStyle=o<.5?"rgba(90,70,40,.14)":"rgba(255,240,205,.14)",i.fillRect(n()*e,n()*t,1+n()*3,1+n()*3)}});function hb(i){let e=new Er(1,3);e.deleteAttribute("uv"),e.deleteAttribute("normal");let t=Ig(e),n=t.attributes.position,s=er(i),r=[];for(let o=0;o<11;o++)r.push([qr(s()*2-1,s()*1.5-.4,s()*2-1).normalize(),.62+s()*.28]);let a=qr(0,0,0);for(let o=0;o<n.count;o++){a.fromBufferAttribute(n,o);for(let[c,l]of r){let h=a.dot(c)-l;h>0&&a.addScaledVector(c,-h*.92)}a.multiplyScalar(.93+.15*vc(a.x*3+i,a.y*3+a.z*2.3,3)),n.setXYZ(o,a.x*1.25,a.y*.85,a.z)}return t.computeVertexNormals(),cw(t,(o,c,l,h,u)=>{o.set("#a7a294").multiplyScalar(.62+.55*vc(c*4+i,h*4+l*5,3)),o.lerp(cp("#6f8f35"),st(.55,.95,u+.35*(op(c*5,h*5)-.5))*.75)})}function ub(){let i=cb(64,256,(t,n,s)=>{let r=t.createImageData(n,s);for(let a=0;a<s;a++)for(let o=0;o<n;o++){let c=(o/n-.5)*2,l=(a/s-.5)*1.5,h=d=>Math.exp(-Math.pow((l-d)/.1,2)),u=Math.max(h(-.275),h(.366))*Math.exp(-c*c*26)+.26*Math.exp(-c*c*6-Math.pow((l-.045)/.45,4));r.data[(a*n+o)*4+3]=255*Math.min(1,u)*.72*st(1,.7,Math.abs(c))}t.putImageData(r,0,0)}),e=new Xe(new Qt(.62,1.5).rotateX(-Math.PI/2),new Fn({map:i,color:"#000",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));return e.position.y=.004,e}function db(i,e=!0){let t=new it,n=(m,b={})=>new Rt({color:m,roughness:.75,...b}),s=n("#4f9d92",{metalness:.25,roughness:.5}),r=n("#4c4f4e",{metalness:.5,roughness:.55}),a=n("#27313a",{roughness:.25}),o=(m,b,g=0,p=0,x=0)=>{let y=new Xe(m,b);return y.position.set(g,p,x),y.castShadow=e,y.receiveShadow=e,t.add(y),y},c=m=>6.2-2.5*st(0,24,m)*1+.7*Math.pow(1-Math.min(1,m/5),2),l=(m,b=40)=>new Ws(m.map(g=>new pe(...g)),b),h=[];for(let m=0;m<=16;m++){let b=m/16*23;h.push([c(b),b])}let u=l(h,e?48:16);u.attributes.uv.array.forEach((m,b,g)=>{g[b]=b%2?m*5:m*6}),o(u,new Rt({map:i,roughness:.95,bumpMap:i,bumpScale:2}));for(let[m,b,g]of[[0,1,.45],[9.6,.95,.32],[22.4,.9,.55]])o(l([[c(m),0],[c(m)+g,0],[c(m)+g,b],[c(m+b),b]]),m>20||m<1?n("#b7a27c",{map:i}):r,0,m,0);let d=[];for(let m=0;m<=12;m++){let b=m/12*Math.PI/2;d.push([4.05*Math.cos(b)+.02,3.9*Math.sin(b)])}if(o(l(d),s,0,23.2,0),e)for(let m=0;m<12;m++){let b=m/12*ob,g=[];for(let p=0;p<=8;p++){let x=p/8*1.45;g.push(qr(Math.cos(b)*4.08*Math.cos(x),23.2+3.95*Math.sin(x),Math.sin(b)*4.08*Math.cos(x)))}o(new ei(new Un(g),10,.09,5),r)}o(new En(.42,.62,4.6,12),r,0,28.8,0),o(new Li(.95,18,12),s,0,31.2,0);let f=new it;f.position.set(0,31.4,0);for(let m of[1,-1]){let b=new Ia;b.moveTo(1,-.5),b.lineTo(15.2,-1.25),b.lineTo(15.8,-.8),b.lineTo(15.8,.9),b.lineTo(1,.6);let g=new jo(b,{depth:.18,bevelEnabled:!1}),p=new Xe(g,n("#b59f70"));if(p.rotation.set(-Math.PI/2+.16*m,0,m>0?0:Math.PI),p.castShadow=e,f.add(p),e)for(let y=0;y<7;y++){let _=new Xe(new xi(.14,.34,2.1),r);_.position.set(m*(2.4+y*2.1),.06,0),_.rotation.x=.16*m,f.add(_)}let x=new Xe(new En(.13,.13,9,8).rotateZ(Math.PI/2),r);x.position.set(m*4.6,.35,0),f.add(x)}if(t.add(f),e){for(let b of[0,1]){let g=[];for(let y=0;y<=26;y++){let _=y/26,w=11.8+_*7.2+b*1,M=b*.25+_*5.6;g.push(qr(Math.cos(M)*(c(w)+.42),w,Math.sin(M)*(c(w)+.42)))}let p=b*.25+5.6,x=c(20)+.75;g.push(qr(Math.cos(p)*x,20.6+b,Math.sin(p)*x),qr(Math.cos(p)*x,25.4+b,Math.sin(p)*x)),o(new ei(new Un(g),90,.4,10),s),o(l([[.3,0],[.75,.2],[.75,.7],[.48,.9],[.48,2.1],[.7,2.2]],14),r,Math.cos(p)*x,25.4+b,Math.sin(p)*x)}for(let[b,g,p]of[[4.6,5,.3],[13,5,.9],[18.4,4,0]])for(let x=0;x<g;x++){let y=p+x/g*ob,_=c(b),w=new it;w.add(new Xe(new fn(.72,.17,8,24),s),new Xe(new ko(.66,20),a)),w.position.set(Math.cos(y)*(_+.06),b,Math.sin(y)*(_+.06)),w.rotation.y=Math.PI/2-y,t.add(w)}let m=new Xe(new Uo(1,1.5,4,18),n("#c47a2b"));m.position.set(0,1,-6.75),m.scale.z=.18,t.add(m)}return{G:t,rot:f}}var Oi=new L(.78*.956,.292,-.6258*.956).normalize(),tu=i=>i.toFixed(5),ja=`vec3(${tu(Oi.x)},${tu(Oi.y)},${tu(Oi.z)})`,pb=`
vec3 airAt(vec3 d,float dk){float y=max(d.y,0.),mu=max(dot(d,${ja}),0.);vec2 h=normalize(d.xz+1e-5);float az=.5+.5*dot(h,normalize(${ja}.xz));az*=az;
 vec3 hor=mix(vec3(.52,.62,.80),vec3(1.08,.70,.38),az),mid=mix(vec3(.26,.48,.86),vec3(.74,.68,.62),az*.8),zen=vec3(.060,.215,.60);
 float a=1.-exp(-y*5.2);vec3 c=mix(mix(hor,mid,a),mix(mid,zen,a),a);
 c+=vec3(1.,.60,.26)*(pow(mu,6.)*.13+pow(mu,30.)*.36+pow(mu,220.)*.9);
 if(dk>0.){float z2=az*az;vec3 n=mix(vec3(.085,.165,.235),vec3(.030,.085,.165),smoothstep(0.,.30,y));n=mix(n,vec3(.010,.032,.085),smoothstep(.15,.85,y));
  n=mix(n,vec3(1.20,.42,.085),exp(-y*9.)*z2*.92);n+=vec3(.42,.27,.10)*exp(-y*4.)*z2*(1.-exp(-y*14.));
  float ng=clamp(dk-1.,0.,1.);if(ng>0.){vec3 m=mix(vec3(.030,.062,.118),vec3(.012,.030,.074),smoothstep(0.,.28,y));m=mix(m,vec3(.005,.013,.040),smoothstep(.2,.9,y));m+=vec3(.10,.055,.045)*exp(-y*13.)*z2;n=mix(n,m,ng);}c=mix(c,n,min(dk,1.));}return c;}`,lw=.0014;function mb(){let i=dt;i.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vAir;
#endif`,i.fog_vertex=`#ifdef USE_FOG
vAir=transpose(mat3(viewMatrix))*mvPosition.xyz;
#endif`,i.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogNear,fogFar;varying vec3 vAir;${pb}
#endif`,i.fog_fragment=`#ifdef USE_FOG
{float D=length(vAir);vec3 r=vAir/max(D,1e-4);float hy=cameraPosition.y+vAir.y;float k=1.-exp(-pow(D*${tu(lw)},1.25)*(.40+.60*exp(-max(hy-6.,0.)*.016)));gl_FragColor.rgb=mix(gl_FragColor.rgb,airAt(normalize(vec3(r.x,max(r.y,.015),r.z)),fogNear)*fogColor*.92,k);}
#endif`,i.common+=`
float gSun=1.;
`,i.lights_fragment_begin=i.lights_fragment_begin.replace(/#if \( NUM_DIR_LIGHTS > 0 \) && defined\( RE_Direct \)[\s\S]*?#pragma unroll_loop_end\s*#endif/,`#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 1
	if(receiveShadow){gSun=min(getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,1.,directionalLightShadows[0].shadowBias,directionalLightShadows[0].shadowRadius,vDirectionalShadowCoord[0]),getShadow(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,1.,directionalLightShadows[1].shadowBias,directionalLightShadows[1].shadowRadius,vDirectionalShadowCoord[1]));}
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if UNROLLED_LOOP_INDEX == 0
		directLight.color *= gSun;
		#endif
		#if UNROLLED_LOOP_INDEX != 1
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
		#endif
	}
	#pragma unroll_loop_end
#endif`),i.lights_fragment_begin.includes("gSun")||console.error("sun patch missed")}var fb=`${pb}
uniform sampler2D cl;uniform float dusk,flatA;
vec3 skyAt(vec3 d){float e=asin(clamp(d.y,-1.,1.)),mu=max(dot(d,${ja}),0.);vec2 u=vec2(atan(d.z,d.x)/6.2831853+.5,.5+.5*sign(e)*pow(abs(e)/1.5707963,.625));
 vec3 c=airAt(vec3(d.x,max(d.y,0.),d.z),dusk);vec4 q=textureGrad(cl,u,vec2(fwidth(d.x)*.16+1e-5,0.),vec2(0.,fwidth(d.y)*.4+1e-5));float L=q.r*q.r,A=q.g,al=q.b;al=smoothstep(.07,.98,al);
 vec3 warm=mix(vec3(1.35,.98,.72),vec3(2.2,1.42,.78),pow(mu,2.)),cool=mix(vec3(.36,.47,.60),vec3(.62,.57,.54),mu);
 vec3 k=warm*L*(d.y<0.?.80:1.)+cool*(.30+.80*A);k+=warm*pow(mu,10.)*.55*(1.-al)*smoothstep(.0,.3,al);
 c=mix(c,k,al*(d.y<0.?1.:.94));
 // the sun itself
 float r=acos(clamp(dot(d,${ja}),-1.,1.));c+=vec3(1.,.82,.52)*(1.-smoothstep(.020,.024,r))*14.*(1.-al*.9)*(1.-min(dusk,1.));
 if(dusk<=0.)return c;float ng=clamp(dusk-1.,0.,1.);
 // evening: the sun is just under the edge; clouds keep an orange rim on that side and go slate on the other
 vec2 hh=normalize(d.xz+1e-5);float w=.5+.5*dot(hh,normalize(${ja}.xz));w*=w;vec3 n=airAt(vec3(d.x,max(d.y,0.),d.z),max(dusk,1.));
 vec3 g=normalize(d)*150.,gi=floor(g);vec3 q3=fract(gi*vec3(.1031,.1030,.0973));q3+=dot(q3,q3.yxz+33.33);float st=fract((q3.x+q3.y)*q3.z);if(st>.9955-.006*ng&&d.y>.05)n+=vec3(.8,.88,1.)*(1.+1.3*ng)*(.45+.9*fract(st*917.))*smoothstep(.32,.05,length(fract(g)-.5))*smoothstep(.08,.45,d.y)*(1.-w*.8*(1.-ng));
 vec3 kd=mix(vec3(.050,.085,.125),vec3(.16,.125,.105),w)*(.55+.7*A)+mix(vec3(.05,.07,.085),vec3(1.35,.46,.12),w)*L*exp(-max(d.y,0.)*2.2);kd=mix(kd,vec3(.016,.030,.056)*(.5+.8*A)+vec3(.05,.07,.11)*L*pow(mu,3.),ng);
 n=mix(n,kd,al*(d.y<0.?1.:.86-.25*ng));
 // a young moon stands where the sun went down, and gives the night its light
 if(ng>0.){vec3 mz=${ja},mx=normalize(cross(vec3(0.,1.,0.),mz)),my=cross(mz,mx);vec2 q=vec2(dot(d,mx),dot(d,my))/.034;float in1=1.-smoothstep(.93,1.,length(q)),cut=smoothstep(.90,1.0,length(q-vec2(-.38,.42)));if(dot(d,mz)>0.)n+=(vec3(1.9,1.85,1.65)*in1*cut+vec3(.02,.03,.05)*in1+vec3(.10,.13,.20)*exp(-length(q)*.42))*ng*(1.-al*.55);}
 return mix(c,n,min(dusk,1.));}`;function gb(i,e){let t={cl:{value:e},dusk:{value:0}};e.wrapS=An,e.generateMipmaps=!0,e.minFilter=_i,e.colorSpace=Ni;let n=new Xe(new Li(1,64,40),new Ht({side:Rn,depthWrite:!1,fog:!1,uniforms:t,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD;${fb}void main(){gl_FragColor=vec4(skyAt(normalize(vD)),1.);}`}));n.frustumCulled=!1,n.renderOrder=-10;let s=new qt(512,256,{type:xn,colorSpace:wn});s.texture.mapping=js;let r=new Xe(new Qt(2,2),new Ht({uniforms:t,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;${fb}void main(){float a=(u.x-.5)*6.2831853,e=(u.y-.5)*3.1415927;vec3 d=vec3(cos(e)*cos(a),sin(e),cos(e)*sin(a));vec3 c=min(skyAt(d),vec3(1.8));if(d.y<0.)c=mix(c,vec3(.13,.15,.075),smoothstep(0.,-.10,d.y));gl_FragColor=vec4(c,1.);}`}));r.frustumCulled=!1;let a=new ci;a.add(r);let o=new ni(-1,1,1,-1,0,1);i.setRenderTarget(s),i.render(a,o),i.setRenderTarget(null);let c=new Ys(i),l=c.fromEquirectangular(s.texture).texture;return s.dispose(),{dome:n,env:l,U:t}}async function bb(i){let e=new Ar,t={};return await Promise.all(i.map(n=>new Promise((s,r)=>e.load("art/"+n+".webp",a=>{a.wrapS=a.wrapT=An,a.anisotropy=8,t[n]=a,s()},void 0,r)))),t}var an=(i,e,t)=>new L(i,e,t),nu=i=>new Ie(i),Hn=Math.PI*2,Bi=(i,e=2)=>i.toFixed(e),iu=`vec3(${Bi(Oi.x,4)},${Bi(Oi.y,4)},${Bi(Oi.z,4)})`,jr=(i,e,t,n)=>(i.onBeforeCompile=s=>{Object.assign(s.uniforms,e);for(let[r,a]of t)s.vertexShader=s.vertexShader.replace(r,a);for(let[r,a]of n)s.fragmentShader=s.fragmentShader.replace(r,a)},i),lp=[["#include <common>",`#include <common>
varying vec3 wp;`],["#include <begin_vertex>",`#include <begin_vertex>
wp=(modelMatrix*vec4(position,1.)).xyz;`]];function xb(i){i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),t=new Map;return i.traverse(n=>{if(!n.isMesh)return;let s=n.material,r=s.color.getHexString()+(s.map?"t":"")+s.metalness,a=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();for(let o in a.attributes)["position","normal","uv"].includes(o)||a.deleteAttribute(o);a.applyMatrix4(new Ge().multiplyMatrices(e,n.matrixWorld)),t.has(r)||t.set(r,[s,[]]),t.get(r)[1].push(a)}),[...t.values()].map(([n,s])=>[kr(s),n])}function hp(i,e,t,n){let s=er(i),r=[[an(0,6.6,0),2]],a=7+(s()*3|0);for(let p=0;p<a;p++){let x=p/a*Hn+s()*.8,y=1.9+s()*1.5;r.push([an(Math.cos(x)*y,4.3+s()*2.5,Math.sin(x)*y),1.15+s()*.75])}for(let p=0;p<4;p++){let x=s()*Hn,y=.7+s()*.9;r.push([an(Math.cos(x)*y,6.9+s()*1.4,Math.sin(x)*y),1.1+s()*.5])}let o=[],c=[],l=[],h=[],u=[];for(let p=0;p<e;p++){let x=r[p%r.length],y=an(s()*2-1,s()*1.9-.72,s()*2-1).normalize(),_=x[0].clone().addScaledVector(y,x[1]*(.7+.36*s())),w=!1;for(let G of r)G!==x&&_.distanceTo(G[0])<G[1]*.55&&(w=!0);if(w)continue;let M=_.clone().sub(an(0,5,0)).normalize().multiplyScalar(.45).add(y).normalize(),v=y.clone().add(an(s()-.5,s()-.5,s()-.5).multiplyScalar(1.5)).normalize(),T=an(0,1,0).cross(v).normalize(),C=v.clone().cross(T),R=t*(.75+.6*s()),P=s()*Hn,D=Math.cos(P)*R,U=Math.sin(P)*R,z=o.length/3,W=s()*4|0,Y=W%2*.5,k=(W>>1)*.5,ie=(.34+.66*st(-.7,.75,y.y))*(.62+.38*st(3.2,7.8,_.y)),O=s();for(let[G,K]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let fe=_.clone().addScaledVector(T,G*D-K*U).addScaledVector(C,G*U+K*D);o.push(fe.x,fe.y,fe.z),c.push(M.x,M.y,M.z),l.push(Y+(G+1)*.25,k+(K+1)*.25),h.push(ie*(.92+.22*O),ie,ie*(.8+.1*O))}u.push(z,z+1,z+2,z,z+2,z+3)}let d=new ht;for(let[p,x,y]of[["position",o,3],["normal",c,3],["uv",l,2],["color",h,3]])d.setAttribute(p,new Be(x,y));d.setIndex(u);let f=(p,x,y,_,w=8)=>{let M=new Un(p),v=new ei(M,_,x,w),T=v.attributes.position,C=v.attributes.uv,R=M.getLength();for(let P=0;P<=_;P++){let D=P/_,U=M.getPointAt(D),z=(x+(y-x)*Math.pow(D,.7)+(p[0].y<.1?x*1.25*Math.pow(1-D,8):0))/x;for(let W=0;W<=w;W++){let Y=P*(w+1)+W,k=z*(1+.16*Math.sin(W%w/w*Hn*3+D*4+i)+.1*Math.sin(W%w/w*Hn*5+i*2));T.setXYZ(Y,U.x+(T.getX(Y)-U.x)*k,U.y+(T.getY(Y)-U.y)*k,U.z+(T.getZ(Y)-U.z)*k),C.setXY(Y,W/w*2,D*R*.42)}}return v.computeVertexNormals(),v},m=(s()-.5)*.7,b=(s()-.5)*.7,g=[f([an(0,-.4,0),an(m*.5,1.4,b*.4),an(m,2.9,b),an(m*.5,5.8,b*.3)],.36,.13,n?12:4,n?11:5)];if(n)for(let p=1;p<=a;p++){let x=r[p][0];g.push(f([an(m*.8,2+.16*p,b*.8),an(x.x*.42,3+.12*p,x.z*.42),an(x.x*.75,x.y*.8,x.z*.75),x.clone().multiplyScalar(.97)],.15,.04,6,6))}return{leaf:d,wood:kr(g)}}async function _b(i,e,{dense:t=1,phone:n=!1}={}){mb();let s=await bb(["sky","road","meadow","rock","bark","leaf","peak_c","peak_n"]);s.leaf.colorSpace=s.peak_c.colorSpace=Ft,s.leaf.wrapS=s.leaf.wrapT=$n;let r=new Uint16Array(await(await fetch("art/peak.bin")).arrayBuffer()),a=gb(e,s.sky);i.add(a.dome),i.environment=a.env,i.environmentIntensity=.62;let o=new Cr("#b9d3e2","#837350",.95);i.add(o),i.fog=new Ta("#ffffff",0,2);let c=new vi("#ffb978",5.6);c.castShadow=!0,c.shadow.mapSize.set(2048,2048),c.shadow.radius=2,c.shadow.bias=-2e-4,c.shadow.normalBias=.03;let l=c.shadow.camera;l.left=l.bottom=-24,l.right=l.top=24,l.near=1,l.far=230,i.add(c,c.target);let h=new vi("#000",1e-4);h.castShadow=!0,h.shadow.mapSize.set(4096,2048),h.shadow.radius=1.4,h.shadow.bias=-.0012,h.shadow.normalBias=.35;let u=h.shadow.camera;u.left=-290,u.right=290,u.bottom=-110,u.top=130,u.near=1,u.far=760,h.target.position.set(0,10,0),h.position.copy(h.target.position).addScaledVector(Oi,380),i.add(h,h.target);let d=jr(new Rt({roughness:.8,envMapIntensity:.8}),{rt:{value:s.road},rk:{value:s.rock}},[...lp,["#include <uv_vertex>",`#include <uv_vertex>
vU=uv;`],["#include <common>",`#include <common>
varying vec2 vU;`]],[["#include <common>",`#include <common>
varying vec3 wp;varying vec2 vU;uniform sampler2D rt,rk;float rGrit;vec3 rN;`+Xr],["#include <map_fragment>",`vec2 u=vec2(vU.x,vU.y);float ax=abs(u.x);vec3 t1=texture2D(rt,u/1.45).rgb,t2=texture2D(rt,u.yx/3.9+.37).rgb;float sh=mix(mix(t1.r,t2.r,.4),.45,smoothstep(3.,22.,length(vViewPosition))*.6);
   float big=fb(u*vec2(.55,.16)+3.),mid=fb(u*1.7+9.);vec3 c=mix(vec3(.100,.098,.092),vec3(.185,.175,.155),big)*(.45+1.25*sh);
   float lane=exp(-pow((ax-1.15)/.42,2.));c*=1.+.16*lane;                                         // polished where wheels run
   float crk=texture2D(rk,u/6.5+vec2(.0,.2)).r;c*=mix(1.,.55,smoothstep(.27,.13,crk)*smoothstep(.46,.62,fb(u*vec2(.35,.11)+20.)));         // cracks
   float wear=t1.r*.55+mid*.75,pt=smoothstep(.095,.075,abs(ax-${Bi(wt-.36)}))*smoothstep(.93,.70,wear);c=mix(c,vec3(.80,.77,.70)*(.72+.5*sh),pt);
   float ed=ax-${Bi(wt)}+(vn(u*vec2(3.,1.3))-.5)*.34+(vn(u*8.)-.5)*.16;rGrit=smoothstep(-.42,.05,ed+(mid-.5)*.7);vec3 gr=mix(vec3(.24,.16,.085),vec3(.40,.28,.155),mid)*(.5+1.05*t1.r);c=mix(c,gr,rGrit);
   if(ax>${Bi(wt)}+.02+(vn(u*vec2(2.1,1.))-.5)*.30+(vn(u*9.)-.5)*.12)discard;diffuseColor.rgb=c;rN=vec3(mix(t1.gb,t2.gb,.3)-.5,pt);`],["#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.80,.66,vn(vU*vec2(.7,.12))),.95,rGrit);"],["#include <normal_fragment_maps>","{float fd=1.-smoothstep(4.,26.,length(vViewPosition));vec2 q=rN.xy*1.0*(fd*.9+.05);normal=normalize(normal+mat3(viewMatrix)*vec3(q.x,0.,q.y));}"]]);jr(Qf,{},[["#include <common>",`#include <common>
varying vec3 op;`],["#include <begin_vertex>",`#include <begin_vertex>
op=position;`]],[["#include <common>",`#include <common>
varying vec3 op;`+Xr],["#include <color_fragment>",`#include <color_fragment>
float fz=1.-smoothstep(6.,30.,length(vViewPosition)),g1=vn(vec2(op.x*26.+op.z*31.,op.y*9.))*.6+vn(vec2(op.x*71.-op.z*64.,op.y*38.))*.4;diffuseColor.rgb*=mix(1.,.72+.56*g1,.35+.65*fz)*(.86+.28*vn(op.xz*1.7+op.y));`],["#include <normal_fragment_maps>","{vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);float hx=dFdx(g1),hy=dFdy(g1);vec3 r1=cross(py,normal),r2=cross(normal,px);float dt=dot(px,r1);normal=normalize(abs(dt)*normal-sign(dt)*(hx*r1+hy*r2)*.006*fz);}"]]);let f=Qg(i,d),m=3,b=204,g=-b*m/2,p=b+1,x=new Float32Array(p*p),y=new Float32Array(p*p),_=new Uint16Array(p*p*4),w=Ua.toHalfFloat;for(let X=0;X<p;X++)for(let ue=0;ue<p;ue++){let ae=g+ue*m,de=g+X*m,E=Math.hypot(ae,de),S=X*p+ue;if(E>320){x[S]=-20,y[S]=200,_.set([w(-20),w(200),w(-30),0],S*4);continue}let N=pc(Math.atan2(de,ae)),[J,j]=ls(ae,de);x[S]=J-st(N-9,N,E)*1.6,y[S]=j,_.set([w(x[S]),w(Math.min(200,$g(ae,de,j))),w(N-E),w(Math.max(0,Math.min(1,bc(ae,de))))],S*4)}let M=new Ss(_,p,p,Kn,xn);M.minFilter=M.magFilter=hn,M.needsUpdate=!0;let v={ht:{value:M},hb:{value:new gt(g-m/2,g-m/2,1/(p*m),1/(p*m))}},T=(X,ue)=>{let ae=(X-g)/m,de=(ue-g)/m,E=Math.max(0,Math.min(p-2,ae|0)),S=Math.max(0,Math.min(p-2,de|0)),N=ae-E,J=de-S,j=S*p+E;return N+J<1?x[j]+(x[j+1]-x[j])*N+(x[j+p]-x[j])*J:x[j+p+1]+(x[j+p]-x[j+p+1])*(1-N)+(x[j+1]-x[j+p+1])*(1-J)},C="vec3 turf(vec2 w,float he,float d){float n=vn(w*.030)*.6+vn(w*.11)*.4,m=vn(w*.017+31.),y=smoothstep(.45,.80,vn(w*.052+7.)*.65+vn(w*.21)*.35);vec3 g=mix(vec3(.066,.112,.020),vec3(.190,.225,.036),n);g=mix(g,vec3(.30,.255,.055),y*.62*m*1.5);vec3 h=mix(vec3(.26,.165,.045),vec3(.47,.30,.085),n);g=mix(g,h,smoothstep(.25,.75,he+(vn(w*.09)-.5)*.6));return mix(g,g*vec3(1.35,1.12,.85),smoothstep(3.2,.4,d)*.55);}",R=jr(new Qi,{...v,mt:{value:s.meadow},rk:{value:s.rock},rt:{value:s.road}},lp,[["#include <common>",`#include <common>
varying vec3 wp;uniform sampler2D ht,mt,rk,rt;uniform vec4 hb;vec3 gN;float gG;`+Xr+C],["#include <map_fragment>",`vec4 hv=texture2D(ht,(wp.xz-hb.xy)*hb.zw);if(hv.b<0.)discard;float dist=length(wp-cameraPosition),far=smoothstep(14.,110.,dist);vec3 a=texture2D(mt,wp.xz/2.7).rgb,b=texture2D(mt,wp.zx/11.3+.31).rgb,t=mix(a,b,.30+.55*far);
   vec3 g=turf(wp.xz,hv.a,hv.g-${Bi(wt)})*mix(.35+1.55*t.r,1.02,smoothstep(50.,300.,dist));gN=vec3(t.gb-.5,1.);
   float e=hv.g+(vn(wp.xz*1.6)-.5)*1.1+(vn(wp.xz*6.)-.5)*.5;float so=smoothstep(${Bi(wt+1.25)},${Bi(wt+.35)},e);vec3 q=texture2D(rt,wp.xz/1.9).rgb;g=mix(g,mix(vec3(.24,.16,.085),vec3(.40,.28,.155),vn(wp.xz*.8))*(.5+1.05*q.r),so);gN.xy=mix(gN.xy,q.gb-.5,so);
   float rr=smoothstep(8.,2.,hv.b+vn(wp.xz*.5)*4.);vec3 k=texture2D(rk,wp.xz/6.).rgb;g=mix(g,vec3(.30,.235,.175)*(.3+1.2*k.r),rr);gN.xy=mix(gN.xy,k.gb-.5,rr);gG=(1.-so)*(1.-rr);diffuseColor.rgb=g;`],["#include <normal_fragment_maps>","{float fd=1.-smoothstep(10.,130.,length(vViewPosition))*.75;normal=normalize(normal+mat3(viewMatrix)*vec3(gN.x,0.,gN.y)*1.9*fd);}"],["#include <opaque_fragment>",`{vec3 vd=normalize(wp-cameraPosition);float bk=pow(max(dot(vd,${iu}),0.),3.);outgoingLight+=diffuseColor.rgb*vec3(1.9,1.45,.55)*bk*gSun*gG*1.1;}
#include <opaque_fragment>`]]),P=34;for(let X=0;X<b;X+=P)for(let ue=0;ue<b;ue+=P){let ae=[],de=[],E=[],S=!1;for(let j=0;j<=P;j++)for(let re=0;re<=P;re++){let le=g+(ue+re)*m,V=g+(X+j)*m,ee=(X+j)*p+ue+re,be=T(le-3,V)-T(le+3,V),Re=T(le,V-3)-T(le,V+3),F=Math.hypot(be,6,Re);if(ae.push(le,x[ee],V),de.push(be/F,6/F,Re/F),j<P&&re<P&&Math.hypot(le,V)<300){S=!0;let $=j*(P+1)+re,ge=P+1;E.push($,$+ge,$+1,$+1,$+ge,$+ge+1)}}if(!S)continue;let N=new ht;N.setAttribute("position",new Be(ae,3)),N.setAttribute("normal",new Be(de,3)),N.setIndex(E);let J=new Xe(N,R);J.receiveShadow=J.castShadow=!0,i.add(J)}{let ue=N=>{let J=256/N+1,j=[],re=[],le=[];for(let ee=0;ee<J;ee++)for(let be=0;be<J;be++)j.push(be/(J-1)-.5,r[ee*N*257+be*N]/65535*130-4,ee/(J-1)-.5),re.push(be/(J-1),1-ee/(J-1));for(let ee=0;ee<J-1;ee++)for(let be=0;be<J-1;be++){let Re=be/(J-1)*2-1,F=ee/(J-1)*2-1;if(Re*Re+F*F>1.02)continue;let $=ee*J+be;le.push($,$+J,$+1,$+1,$+J,$+J+1)}let V=new ht;return V.setAttribute("position",new Be(j,3)),V.setAttribute("uv",new Be(re,2)),V.setIndex(le),V.computeVertexNormals(),V},ae=N=>jr(new Qi({map:s.peak_c,transparent:N}),{pn:{value:s.peak_n},rk:{value:s.rock},yaw:{value:0}},[...lp,["varying vec3 wp;","varying vec3 wp;varying mat3 oN;"],["wp=(modelMatrix*vec4(position,1.)).xyz;","wp=(modelMatrix*vec4(position,1.)).xyz;oN=normalMatrix;"]],[["#include <common>",`#include <common>
varying vec3 wp;varying mat3 oN;uniform sampler2D pn,rk;`+Xr],["#include <map_fragment>",`#include <map_fragment>
${N?"diffuseColor.a*=smoothstep(-150.,-20.,wp.y+90.*(vn(wp.xz*.009)-.5)+40.*(vn(wp.xz*.03)-.5));":"vec3 on=abs(normalize(cross(dFdx(wp),dFdy(wp))));vec2 wq=on.x>on.z?wp.zy:wp.xy;vec2 g1=dFdx(wp.xy+wp.zz),g2=dFdy(wp.xy+wp.zz);vec3 kk=mix(textureGrad(rk,wq/vec2(17.,21.),g1/17.,g2/17.).rgb,textureGrad(rk,wq.yx/vec2(5.1,4.6),g1/5.,g2/5.).rgb,.42);float snw=smoothstep(.55,.85,diffuseColor.b);float bnd=vn(vec2(wp.y*.55+vn(wp.xz*.06)*9.,3.));diffuseColor.rgb*=mix((.10+1.95*kk.r)*(.78+.42*bnd),1.,snw);"}`],["#include <normal_fragment_maps>",`{vec2 q=texture2D(pn,vMapUv).rg*2.-1.;${N?"":"q+=(kk.gb-.5)*2.3*(1.-snw*.8);"}vec3 o=vec3(q.x,sqrt(max(1.-dot(q,q),.03)),q.y);normal=normalize(oN*o);}`]]),de=new Xe(ue(1),ae(!1));de.scale.set(176,.94,176),de.position.y=1.2,de.castShadow=de.receiveShadow=!0,i.add(de);let E=ue(4),S=ae(!0);for(let[N,J,j,re,le]of[[-.95,1250,1050,3.6,-190],[-.3,1900,1700,5.2,-260],[.55,1500,1150,3.4,-210],[1.45,1750,1500,4.6,-250],[2.35,1300,1e3,3.3,-200],[3.15,2e3,1700,4.8,-260],[4.1,1500,1200,4,-230],[4.75,2300,1900,5.4,-280]]){let V=new Xe(E,S);V.position.set(Math.cos(N)*J,le,Math.sin(N)*J),V.rotation.y=N*3.1,V.scale.set(j,re,j),V.renderOrder=-5,i.add(V)}}let D=lb(),U=[],z=new Ge,W=new ft,Y=new Yt;{let X=db(D),ue=X.rot;X.G.remove(ue);let ae=ue.position.y;ue.position.set(0,0,0);let de=ue.clone();de.rotation.y=Math.PI/2;let E=new it;E.add(ue,de);let S=.6,N=f.mills.map(([j,re,le],V)=>({x:j,z:re,s:le*S,y:T(j,re)-.5,a:V*1.7+2.2})),J=(j,re,le)=>{let V=new Ii(j,re,N.length);return V.castShadow=V.receiveShadow=le,V.frustumCulled=!1,i.add(V),V};for(let[j,re]of xb(X.G)){let le=J(j,re,!0);N.forEach((V,ee)=>le.setMatrixAt(ee,z.compose(an(V.x,V.y,V.z),W.setFromEuler(Y.set(0,V.a,0)),an(V.s,V.s,V.s))))}for(let[j,re]of xb(E))U.push(J(j,re,!0));f.towers=N,f.turn=j=>{for(let re of U)N.forEach((le,V)=>re.setMatrixAt(V,z.compose(an(le.x,le.y+ae*le.s,le.z),W.setFromEuler(Y.set(0,j*(.55+.12*(V%4))+V,0)),an(le.s,le.s,le.s)))),re.instanceMatrix.needsUpdate=!0};for(let j of N)for(let re of[0,1]){let le=re*.25+5.6-j.a,V=5.05*j.s;f.smoke.push(an(j.x+Math.cos(le)*V,j.y+(27.8+re)*j.s,j.z+Math.sin(le)*V))}}let k=er(41),ie={value:0},O={value:0},G=[],K=jr(new Qi({map:s.leaf,alphaTest:.38,side:tn,vertexColors:!0}),{wt:ie},[["#include <common>",`#include <common>
uniform float wt;varying vec3 wp;`],["#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
float wq=wt*1.3+instanceMatrix[3].x+position.y*.6;transformed.xz+=vec2(sin(wq),cos(wq*.8))*.05*smoothstep(3.,8.,position.y);wp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
#endif`]],[["#include <common>",`#include <common>
varying vec3 wp;`],["#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;"],["#include <opaque_fragment>",`{vec3 vd=normalize(wp-cameraPosition);float bk=max(dot(vd,${iu}),0.);outgoingLight+=diffuseColor.rgb*vec3(1.40,1.16,.36)*(.26+1.4*pow(bk,4.))*gSun*(1.-dkk);}
#include <opaque_fragment>`],["varying vec3 wp;","varying vec3 wp;uniform float dkk;"]]);{let X=K.onBeforeCompile;K.onBeforeCompile=ue=>{X(ue),ue.uniforms.dkk=O}}let fe=new Rt({map:s.bark,color:"#ffffff",roughness:.95});jr(fe,{},[],[["#include <map_fragment>","vec3 bk=texture2D(map,vMapUv).rgb;diffuseColor.rgb*=mix(vec3(.060,.040,.028),vec3(.30,.215,.150),bk.r);"],["#include <normal_fragment_maps>","{vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition);vec2 q=(bk.gb-.5);normal=normalize(normal-normalize(cross(normal,vec3(0.,1.,0.)))*q.x*1.5);}"]]);let he=jr(new Rt({vertexColors:!0,roughness:.92}),{rk:{value:s.rock}},[["#include <common>",`#include <common>
varying vec3 wp;varying vec3 wn;`],["#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;wn=mat3(instanceMatrix)*normal;
#endif`]],[["#include <common>",`#include <common>
varying vec3 wp;varying vec3 wn;uniform sampler2D rk;`+Xr],["#include <map_fragment>","vec3 an=pow(abs(normalize(wn)),vec3(3.));an/=an.x+an.y+an.z;vec3 kx=texture2D(rk,wp.zy/2.6).rgb,ky=texture2D(rk,wp.xz/2.6).rgb,kz=texture2D(rk,wp.xy/2.6).rgb;vec3 kk=kx*an.x+ky*an.y+kz*an.z;vec3 dN=vec3(0.,kx.b-.5,kx.g-.5)*an.x+vec3(ky.g-.5,0.,ky.b-.5)*an.y+vec3(kz.g-.5,kz.b-.5,0.)*an.z;float ms=smoothstep(.45,.85,normalize(wn).y+(vn(wp.xz*3.)-.5)*.7);diffuseColor.rgb=mix(mix(vec3(.20,.17,.145),vec3(.46,.40,.34),kk.r)*(.5+.8*kk.r),vec3(.115,.150,.030)*(.6+.9*vn(wp.xz*9.)),ms*.8);"],["#include <color_fragment>",""],["#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*dN*2.4);"]]),q=[1,2,3].map(X=>hp(X*31,560*t,.62,!0)),xe=[1,2,3].map(X=>hp(X*31,120,1.22,!1)),we=[],Ae=[4,5].map(X=>hp(X*31,130,1.15,!1)),_e=[1,2,3].map(hb),ze=new Map,ct=[],Fe=[],Je={},Me=(X,ue,ae,de,E,S,N=E,J=0)=>{let j=X+"_"+Math.floor((Math.atan2(de,ue)+Math.PI)/.45),re=z.compose(an(ue,ae,de),W.setFromEuler(Y.set(J*(k()-.5),k()*Hn,J*(k()-.5))),an(E,N,E)).clone(),le=X[0]==="r"?1.2*E:X[0]==="b"?3.4*E:2.2*E;Zg(ue,de,le)||(G.push([ue,de,le]),ze.has(j)||ze.set(j,[]),ze.get(j).push([re,S]))},Z=()=>{let X=k();return(X<.1?new Ie(1.75,.98,.42):X<.28?new Ie(1.45,1.16,.62):new Ie(.8,.92,.66)).multiplyScalar(.8+.35*k())},oe=(X,ue,ae,de)=>{let E=Math.hypot(X,ue);if(E<92||E>pc(Math.atan2(ue,X))-7)return 0;let S=ls(X,ue)[1];if(S<wt+de||cs(X,ue)>.02||Math.hypot(X-hs[0],ue-hs[1])<13||Math.hypot(X-21,ue-122)<9)return 0;for(let[N,J]of f.mills)if(Math.hypot(X-N,ue-J)<7+ae)return 0;for(let N of ct)if(Math.abs(X-N[0])<ae+N[2]&&Math.hypot(X-N[0],ue-N[1])<ae+N[2])return 0;return S},se=(X,ue)=>{for(let ae of[197,186,175,163]){let de=X*.78+(ue-ae)*-.6258,E=Math.abs(X*.6258+(ue-ae)*.78);if(de>3&&de<62&&E<6.5)return!0}return!1},me=(X,ue)=>se(X,ue)||ue>70&&ue<212&&Math.abs(X+1)<5.5+(gc-ue)*.16,ce=(X,ue,ae,de)=>{if(se(X,ue))return;let E=oe(X,ue,de?1.5:2.6*ae,2.4);E&&(ct.push([X,ue,2.4*ae]),Me(E<30?"n"+(k()*3|0):"m"+(k()*2|0),X,T(X,ue)-.12,ue,ae,Z(),ae*(.92+.2*k())))};for(let[X,ue,ae]of[[-11,176,.78],[9.6,171,.86],[16.5,178,1.05],[23,183,1.1],[-20,171,1],[-28,178,1.1],[-30,160,1.05],[27,165,1.1],[34,173,1.15],[12,148,.8],[-15,140,.85],[-38,168,1.15],[40,186,1.2]])ce(X,ue,ae,!0);for(let X=0;X<2600&&ct.length<430;X++){let ue=k()*Hn,ae=Math.sqrt(.13+.87*k())*262,de=Math.cos(ue)*ae,E=Math.sin(ue)*ae;me(de,E)||k()<bc(de,E)*1||vc(de*.02+9,E*.02,2)<.4||ce(de,E,.68+k()*.55)}for(let X=0;X<It;X+=15+k()*14)for(let ue of[-1,1]){vt(X,ue*(wt+3.6+Math.pow(k(),1.6)*12),Je);let{x:ae,z:de}=Je.pos;me(ae,de)||k()<.3||k()<bc(ae,de)*.9||ce(ae,de,.75+k()*.5)}for(let[X,ue,ae]of[[4.9,189.5,.62],[-4.8,185,.55],[-6,192.5,.42],[6.4,178,.75]])Me("r"+(k()*3|0),X,T(X,ue)-.12,ue,ae,nu("#fff"),ae);for(let X=0;X<620;X++){vt(k()*It,(k()<.5?-1:1)*(wt+1.5+k()*k()*30),Je);let{x:ue,z:ae}=Je.pos,de=bc(ue,ae);if(!(me(ue,ae)&&k()<.75)){if(k()<.4+de*.35){let S=(.18+k()*.55)*(k()<.14?2.6:1);oe(ue,ae,.3,.6+S*1.3)&&Me("r"+(k()*3|0),ue,T(ue,ae)-S*.18,ae,S,nu("#fff"),S,.5)}else if(k()>de*.6&&oe(ue,ae,.3,1.6)){let S=.12+k()*.13;Me("b"+(k()*2|0),ue,T(ue,ae)-3.3*S,ae,S*1.2,Z().multiplyScalar(.9),S)}}}for(let X=0;X<460;X++){let ue=k()*Hn,ae=79+k()*16+(k()<.2?5:0),de=Math.cos(ue)*ae,E=Math.sin(ue)*ae,S=ls(de,E)[1];if(S<wt+2.2||cs(de,E)>.02)continue;let N=(.5+k()*k()*3.4)*(S<9?.5:1);if(Me("r"+(k()*3|0),de,Math.max(T(de,E),1)-N*.25,E,N,nu("#fff"),N*(.8+.5*k()),.7),k()<.35&&S>5){let J=.13+k()*.15;Me("b"+(k()*2|0),de+N*1.4,T(de+N*1.4,E)-3.3*J,E+1,J*1.2,Z().multiplyScalar(.85),J)}}for(let[X,ue]of ze){let ae=X[0],de=+X[1],E=(S,N)=>S.map(([J,j])=>{let re=new Ii(J,j,ue.length);return ue.forEach(([le,V],ee)=>{re.setMatrixAt(ee,le),re.setColorAt(ee,j===fe?nu("#fff"):V)}),re.castShadow=N,re.receiveShadow=!0,re.computeBoundingSphere(),i.add(re),N&&Fe.push(re),re});if(ae==="n"){let S=E([[q[de].leaf,K],[q[de].wood,fe]],!0),N=E([[xe[de].leaf,K],[xe[de].wood,fe]],!1);we.push([S,N,S[0].boundingSphere]);for(let J of N)J.visible=!1}else E(ae==="r"?[[_e[de],he]]:ae==="b"?[[Ae[de].leaf,K]]:[[Ae[de].leaf,K],[Ae[de].wood,fe]],!0)}let Ne=[],Te=(X,ue,ae,de,E,S)=>{let N=new Ps;N.index=X.index;for(let V in X.attributes)N.setAttribute(V,X.attributes[V]);let J=new Float32Array(ue*4);for(let V=0;V<ue;V++)J.set([k()*ae,k()*ae,k()*Hn,k()],V*4);N.setAttribute("ofs",new Tn(J,4)),N.instanceCount=ue;let j={...v,wt:ie,ctr:{value:new pe},S:{value:ae},dkk:O},re=new Qi({side:tn});re.onBeforeCompile=V=>{Object.assign(V.uniforms,j),V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ofs;${X.attributes.rim?"attribute float rim;":""}uniform sampler2D ht;uniform vec4 hb;uniform float wt,S;uniform vec2 ctr;varying vec3 gc;varying vec4 gw;`+Xr+C).replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(vec3(sin(ofs.z*3.)*.5,1.,cos(ofs.z*5.)*.5));").replace("#include <begin_vertex>",`vec2 w=ctr+mod(ofs.xy-ctr,S)-S*.5;vec4 hv=texture2D(ht,(w-hb.xy)*hb.zw);float ed=length(w-ctr)/(S*.5),cs=cos(ofs.z),sn=sin(ofs.z),land=step(2.,hv.b);vec3 transformed=position;float up=position.y,tl=0.;${S}
   transformed.xz=mat2(cs,-sn,sn,cs)*transformed.xz;float gst=vn(w*.09-vec2(wt*.9,wt*.35));transformed.xz+=(vec2(sin(wt*1.7+w.x*.35+w.y*.2),cos(wt*1.3+w.y*.4))*.5+vec2(-.9,.6)*gst)*up*up*${de};transformed+=vec3(w.x,hv.r-.04,w.y);gw=vec4(transformed,tl);`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 gc;varying vec4 gw;uniform float dkk;`).replace("#include <map_fragment>","diffuseColor.rgb=gc;").replace("#include <opaque_fragment>",`{float bk=max(dot(normalize(gw.xyz-cameraPosition),${iu}),0.);outgoingLight+=diffuseColor.rgb*vec3(2.3,1.85,.60)*(.16+2.0*pow(bk,3.))*gSun*gw.w*(1.-dkk);}
#include <opaque_fragment>`)};let le=new Xe(N,re);le.frustumCulled=!1,le.receiveShadow=!0,le.userData={u:j,ahead:E},i.add(le),Ne.push(le)},He=(X,ue,ae,de,E)=>{let S=[],N=[],J=er(ue);for(let re=0;re<X;re++){let le=J()*Hn,V=Math.sqrt(J())*de,ee=Math.cos(le)*V,be=Math.sin(le)*V,Re=.55+J()*.45,F=J()*Hn,$=(.25+J()*.55)*Re,ge=Math.cos(F)*ae,Se=Math.sin(F)*ae,Ee=Math.cos(F+1.4),Ce=Math.sin(F+1.4),Ze=S.length/3;for(let nt=0;nt<=E;nt++){let ke=nt/E,Pe=$*ke*ke,lt=Re*(ke-.18*ke*ke*$/Re),jt=1-ke*ke*.9;nt<E?S.push(ee-ge*jt+Ee*Pe,lt,be-Se*jt+Ce*Pe,ee+ge*jt+Ee*Pe,lt,be+Se*jt+Ce*Pe):S.push(ee+Ee*Pe,lt,be+Ce*Pe)}for(let nt=0;nt<E-1;nt++){let ke=Ze+nt*2;N.push(ke,ke+1,ke+2,ke+2,ke+1,ke+3)}let ve=Ze+(E-1)*2;N.push(ve,ve+1,ve+2)}let j=new ht;return j.setAttribute("position",new Be(S,3)),j.setIndex(N),j},je=`float de=hv.g-${Bi(wt)}+(ofs.w-.5)*.7;float tall=mix(.16,.34,smoothstep(.3,2.6,de))+.30*smoothstep(1.,4.,de)*smoothstep(.48,.75,vn(w*.16+3.));tall=mix(tall,.62,smoothstep(.4,.8,hv.a)*smoothstep(.6,2.,de));float sz=(.65+.6*fract(ofs.w*7.3))*smoothstep(.20,.75,de)*land;`,Qe="vec3 g0=turf(w,hv.a,de);gc=g0*mix(.34,1.55,smoothstep(0.,.75,position.y))*(.8+.4*ofs.w);gc=mix(gc,gc*vec3(1.5,1.22,.8),smoothstep(.55,1.,position.y)*step(.55,fract(ofs.w*3.7)));tl=smoothstep(.1,.9,position.y);";Te(He(7,12,.01,.2,3),15e3*t|0,30,".55",.36,je+"sz*=1.-smoothstep(.78,1.,ed);transformed*=vec3(1.15,tall,1.15)*vec3(1.,1.,1.)*sz;transformed.xz*=1.;up=transformed.y;"+Qe),Te(He(6,19,.026,.42,2),13e3*t|0,104,".5",.4,je+"sz*=smoothstep(.20,.30,ed)*(1.-smoothstep(.82,1.,ed));transformed*=vec3(1.3,tall*1.12,1.3)*sz;up=transformed.y;"+Qe);{let X=[],ue=er(4),ae=6;for(let de=0;de<5;de++){let E=[],S=[],N=[];for(let F=0;F<ae;F++){let $=F/ae*Hn,ge=E.length/3,Se=(Ee,Ce,Ze)=>E.push(Math.cos(Ee)*Ce,Ze,Math.sin(Ee)*Ce);Se($,.007,.004),Se($-.42,.03,.012),Se($,.043,.01),Se($+.42,.03,.012),S.push(1,1,1,1),N.push(ge,ge+2,ge+1,ge,ge+3,ge+2)}{let F=E.length/3;E.push(0,.014,0),S.push(0);for(let $=0;$<4;$++)E.push(Math.cos($/4*Hn)*.014,.009,Math.sin($/4*Hn)*.014),S.push(0);for(let $=0;$<4;$++)N.push(F,F+1+($+1)%4,F+1+$)}let J=new ht;J.setAttribute("position",new Be(E,3)),J.setAttribute("rim",new Be(S,1)),J.setIndex(N);let j=.85+ue()*.45;J.scale(j,1,j),J.rotateX((ue()-.5)*1.5),J.rotateZ((ue()-.5)*1.5);let re=ue()*Hn,le=.06+ue()*.26,V=.24+ue()*.16,ee=Math.cos(re)*le,be=Math.sin(re)*le;J.translate(ee,V,be),X.push(J);let Re=new ht;Re.setAttribute("position",new Be([ee-.004,0,be,ee+.004,0,be,ee,V,be],3)),Re.setAttribute("rim",new Be([2,2,2],1)),Re.setIndex([0,1,2]),X.push(Re)}Te(kr(X),6e3*t|0,64,".5",.38,`float de=hv.g-${Bi(wt)};float p1=vn(w*.085+40.),p2=vn(w*.07+9.);float on=max(smoothstep(.46,.62,p1),smoothstep(.56,.68,p2));float or=step(p1,p2+.04);float sz=(.95+.7*ofs.w)*step(ofs.w,on+.02)*smoothstep(.55,1.1,de)*(1.-smoothstep(.80,1.,ed))*land*step(hv.a,.5);transformed*=sz*(1.+ed*.8);tl=rim>1.5?.3:.55;vec3 pc=mix(vec3(.80,.78,.70),mix(vec3(.80,.27,.015),vec3(.90,.44,.03),fract(ofs.w*9.)),or);gc=rim>1.5?vec3(.10,.18,.03):mix(vec3(.80,.38,.02),pc,rim);`)}let B=(()=>{let ue=new Float32Array(780);for(let N=0;N<260;N++)ue.set([k()*26,k()*7,k()*26],N*3);let ae=new ht;ae.setAttribute("position",new ln(ue,3));let de={c:{value:an(0,0,0)},t:ie,h:{value:1},dk:O},E=new Ht({uniforms:de,transparent:!0,depthWrite:!1,blending:ii,vertexShader:`uniform vec3 c;uniform float t,h;varying float a;void main(){vec3 p=position;p.x-=t*.35;p.z+=t*.22;p.y+=sin(t*.5+position.x*3.)*.25;p.xz=c.xz+mod(p.xz-c.xz,26.)-13.;p.y+=c.y-1.4;vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(h*(.010+.012*fract(position.x*7.))/max(-q.z,.3),h*.010);vec3 d=normalize(p-cameraPosition);a=(.05+1.*pow(max(dot(d,${iu}),0.),3.))*smoothstep(.6,2.5,-q.z)*(1.-smoothstep(9.,13.,-q.z));}`,fragmentShader:"uniform float dk;varying float a;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.6,1.05,.5)*a*pow(max(1.-r,0.),2.)*(1.-dk),1.);}"}),S=new wr(ae,E);return S.frustumCulled=!1,i.add(S),{p:S,u:de}})(),At=(()=>{let ue=new Ps,ae=new Qt(.075,.045);ue.index=ae.index;for(let N in ae.attributes)ue.setAttribute(N,ae.attributes[N]);let de=new Float32Array(280);for(let N=0;N<70;N++)de.set([k()*34,k()*34,k()*Hn,k()],N*4);ue.setAttribute("ofs",new Tn(de,4)),ue.instanceCount=70;let E=new Qi({side:tn});E.onBeforeCompile=N=>{Object.assign(N.uniforms,v,{wt:ie,c:B.u.c}),N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ofs;uniform sampler2D ht;uniform vec4 hb;uniform float wt;uniform vec3 c;varying vec3 gc;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>","vec2 w=ofs.xy+vec2(-1.9,1.2)*wt*(.7+.6*ofs.w);w=c.xz+mod(w-c.xz,34.)-17.;float a=ofs.z+wt*(3.+4.*ofs.w),e=ofs.z*3.+wt*2.3;vec3 transformed=position;transformed.yz=mat2(cos(a),-sin(a),sin(a),cos(a))*transformed.yz;transformed.xz=mat2(cos(e),-sin(e),sin(e),cos(e))*transformed.xz;float y=pow(ofs.w,2.2)*2.6+.05+abs(sin(wt*1.3+ofs.z*5.))*.35;transformed+=vec3(w.x,texture2D(ht,(w-hb.xy)*hb.zw).r+.2+y,w.y);gc=mix(vec3(.62,.24,.03),vec3(.55,.42,.06),fract(ofs.w*7.));"),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 gc;`).replace("#include <map_fragment>","diffuseColor.rgb=gc;")};let S=new Xe(ue,E);return S.frustumCulled=!1,i.add(S),S})();for(let X of U)X.castShadow=!1;h.shadow.autoUpdate=!1,h.shadow.needsUpdate=!0,c.shadow.autoUpdate=!1;{let X=new qt(8,8),ue=new cn(50,1,.1,10);ue.position.set(0,400,0),ue.updateMatrixWorld(),e.setRenderTarget(X),e.render(i,ue),e.setRenderTarget(null),X.dispose()}c.shadow.autoUpdate=!0;for(let X of U)X.castShadow=!0;if(n)for(let X of Fe)X.castShadow=!1;let Ye=an(0,0,0),Tt={W:f,sun:c,height:T,dusk:O,things:G,sky:a,motes:B,update(X,ue,ae,de,E,S=!0){ie.value=X,f.update(X,ue),f.turn(X);let N=E?7:22;l.right!==N&&(l.left=l.bottom=-N,l.right=l.top=N,l.updateProjectionMatrix()),ae.getWorldDirection(Ye),Ye.y=0,Ye.normalize();for(let le of Ne){le.visible=S;let{u:V,ahead:ee}=le.userData,be=V.S.value;V.ctr.value.set(ae.position.x+Ye.x*be*ee,ae.position.z+Ye.z*be*ee)}for(let[le,V,ee]of we){let be=ee.center.distanceTo(ae.position)-ee.radius>(n?26:48);for(let Re of le)Re.visible=!be;for(let Re of V)Re.visible=be}B.p.visible=At.visible=S,B.u.c.value.copy(ae.position).addScaledVector(Ye,9),e.getDrawingBufferSize(vb),B.u.h.value=vb.y,o.intensity=.95*(1-.9*O.value);let J=de.x+(E?0:Ye.x*10),j=de.z+(E?0:Ye.z*10),re=N/256;c.target.position.set(Math.round(J/re)*re,Math.round(de.y/re)*re,Math.round(j/re)*re),c.position.copy(c.target.position).addScaledVector(Oi,120)}};return f.world=Tt,Tt}var vb=new pe;var _c=new L;function Mi(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;_c.copy(e),_c[n]=0,_c.normalize();let l=.5*a/(a+o),h=1-_c.angleTo(i)/c;return Math.sign(_c[t])===1?h*l:o/(a+o)+l+l*(1-h)}var su=class i extends xi{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new L,l=new L,h=new L(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,b=new L,g=.5/a;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:b.set(1,0,0),f[x+0]=Mi(b,l,"z","y",r,n),f[x+1]=1-Mi(b,l,"y","z",r,t);break;case 1:b.set(-1,0,0),f[x+0]=1-Mi(b,l,"z","y",r,n),f[x+1]=1-Mi(b,l,"y","z",r,t);break;case 2:b.set(0,1,0),f[x+0]=1-Mi(b,l,"x","z",r,e),f[x+1]=Mi(b,l,"z","x",r,n);break;case 3:b.set(0,-1,0),f[x+0]=1-Mi(b,l,"x","z",r,e),f[x+1]=1-Mi(b,l,"z","x",r,n);break;case 4:b.set(0,0,1),f[x+0]=1-Mi(b,l,"x","y",r,e),f[x+1]=1-Mi(b,l,"y","x",r,t);break;case 5:b.set(0,0,-1),f[x+0]=Mi(b,l,"x","y",r,e),f[x+1]=1-Mi(b,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var nn=(i,e,t)=>new L(i,e,t),Yn=i=>new Ie(i),up=Math.PI*2,ru=nn(0,1,0),vA=Nt+20,_A=Nt+34,Kr=12,hw=13,Mb=14,uw="#c9753a",dw="#33363b";var yc=[.38,.75];var fw=[.85,0];var Mc=class extends Bn{constructor(){super(),this.fx=[],this.ax=[],this.m=null,this.ch=-1}put(e,t,n={}){let s=this.p.length;this.add(e,t,n);let r=this.p.length,a=nn(0,0,0),o=nn(...n.push||[0,0,0]),[c,l]=n.mat||fw,h=this.m&&new ft().setFromRotationMatrix(this.m);h&&o.applyQuaternion(h);for(let u=s;u<r;u+=3)h&&(a.fromArray(this.p,u).applyMatrix4(this.m).toArray(this.p,u),a.fromArray(this.n,u).applyQuaternion(h).toArray(this.n,u)),this.fx.push(c,l,this.ch,n.glow||0),n.along?this.ax.push(n.along(this.p[u],this.p[u+1],this.p[u+2]),0,0):this.ax.push(o.x,o.y,o.z);return this}geo(){let e=super.geo();return e.setAttribute("fx",new Be(this.fx,4)),e.setAttribute("ax",new Be(this.ax,3)),e}};var Sb=`uniform float lv[${Mb}],tm;`,wb="float ripple(float k,float p){return smoothstep(0.,1.,k*2.2-p*1.2);}";function pw(i,e={}){let t=new Rt({vertexColors:!0,...e});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,i),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 fx;attribute vec3 ax;attribute float ph;varying vec4 vF;varying float vD;uniform float amp[6];${Sb}${wb}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 {int c=int(fx.z+.5);float st=1.;vD=0.;if(fx.z>-.5){st=lv[c];if(c==${Kr})st=ripple(st,ph);else if(c==${hw})st*=pow(.5+.5*sin(ax.x*1.15-tm*9.),7.);else if(c>5){vD=1.;transformed+=ax*amp[c-6];}}vF=vec4(fx.xy,st,fx.w);}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vF;varying float vD;`).replace("#include <color_fragment>",`#include <color_fragment>
 if(vD>.5){float on=clamp(vF.z,0.,1.);vec3 q=dot(diffuseColor.rgb,vec3(.3,.59,.11))*vec3(1.16,1.,.70);diffuseColor.rgb=mix(mix(q,diffuseColor.rgb,.50)*.64,diffuseColor.rgb,on);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vF.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vF.y;").replace("#include <emissivemap_fragment>","if(vF.w>0.)totalEmissiveRadiance+=vF.z*vF.w*(vD>.5?diffuseColor.rgb*mix(vec3(.60,.27,.05),vec3(1.05,.74,.34),pow(max(0.,dot(normal,normalize(vViewPosition))),1.6)):vec3(.72,.33,.055));")},t}var yb=(i,e,t,n={})=>new Ht({uniforms:i,transparent:!0,depthWrite:!1,blending:ii,side:tn,vertexShader:Sb+wb+e,fragmentShader:t,...n}),mw=(i,e)=>{for(let[t,[n,s]]of Object.entries(e))i.setAttribute(t,new Be(n,s));return i};function Tb(i,e,t,n={}){let s=0,r=0,a=e.height?e:e.world,o=a.W,c=a.height,l={},h=new it;i.add(h);let u=new Array(Mb).fill(0),d=new Array(6).fill(0),f={lv:{value:u},amp:{value:d},tm:{value:0}},m=(O,G,K)=>{let fe=new Xe(O,G);return fe.castShadow=fe.receiveShadow=!!K,h.add(fe),fe},b=pw(f),g=new Mc,p=(O,G)=>Math.min(...o.towers.map(K=>Math.hypot(K.x-O,K.z-G))),x=[],y=(O,G,K,fe,he,q,xe=1)=>x.push([O.x,O.y,O.z,G,K,fe,he,q,xe]),_={position:[],uv:[],ch:[],col:[],idx:[]};function w(O,G,K,fe,he,q){let xe=_.position.length/3;for(let we=0;we<=G;we++)for(let Ae=0;Ae<=G;Ae++){let _e=Ae/G*2-1,ze=we/G*2-1,ct=O(_e,ze);if(_.position.push(ct.x,ct.y,ct.z),_.uv.push(_e,ze),_.ch.push(K,fe,q),_.col.push(he.r,he.g,he.b),Ae<G&&we<G){let Fe=xe+we*(G+1)+Ae;_.idx.push(Fe,Fe+1,Fe+G+1,Fe+1,Fe+G+2,Fe+G+1)}}}let M=(O,G)=>{let K=c(O,G);return nn(O,K+.1,G)},v=(O,G,K,fe,he,q,xe)=>w((we,Ae)=>{vt(O+Ae*K,G+we*K,l);let _e=M(l.pos.x,l.pos.z);return Math.abs(G+we*K)<wt+.8&&(_e.y=Math.max(_e.y,l.pos.y+.06)),_e},5,fe,he,Yn(q).multiplyScalar(xe),0),T=6,C={},R=new it;h.add(R);let P=n.lamps||40,D=[];for(let O=0;O<P;O++){let G=(O+.5)/P*It,K=-1e9,fe=null;for(let he of[O%2?1:-1,O%2?-1:1])for(let q=-10;q<=10;q+=2.5){let xe=G+q;if(xe<5||xe>It-6||xe>14&&xe<70)continue;let we=he*(wt+1.45),Ae=vt(Nt+xe,we).pos;if(cs(Ae.x,Ae.z)>.01)continue;let _e=3;for(let[ze,ct,Fe]of a.things)Math.abs(ze-Ae.x)<7&&(_e=Math.min(_e,Math.hypot(ze-Ae.x,ct-Ae.z)-Fe));_e-=Math.abs(q)*.06+(he===(O%2?1:-1)?0:1),_e>K&&(K=_e,fe={d:xe,l:we,p:Ae})}fe&&D.push(fe)}{let O=new Mc;O.put(St(.055,.1,2.5,6,!0),"#6b4a2c",{at:[0,1.05,0],top:"#8d6540"}).put(Ct(.2,0),"#8d8a86",{s:[1.1,.7,1.1]}),O.put(ot(.62,.07,.07),"#5a3a22",{at:[.2,2.24,0]}).put(ot(.05,.42,.05),"#5a3a22",{at:[.16,2.06,0],rot:[0,0,-.8]}),O.put(new $i(.21,.15,6),uw,{at:[.42,2.12,0],mat:yc}).put(St(.13,.13,.04,6),dw,{at:[.42,1.74,0],mat:yc}),O.ch=Kr,O.put(St(.13,.1,.3,6,!0),"#e8c88a",{at:[.42,1.9,0],mat:[.3,0],glow:6});let G=O.geo();G.setAttribute("ph",new Tn(new Float32Array(D.map(q=>q.d<100||q.d>It-130?0:9)),1));let K=new Ii(G,b,D.length);K.castShadow=K.receiveShadow=!0,K.frustumCulled=!1,h.add(K);let fe=new Ge,he=new ft;D.forEach((q,xe)=>{vt(Nt+q.d,q.l,l);let we=c(q.p.x,q.p.z);fe.compose(nn(q.p.x,we,q.p.z),he.setFromAxisAngle(ru,l.yaw+(q.l>0?Math.PI:0)),nn(1.1,1.1,1.1)),K.setMatrixAt(xe,fe),y(nn(.42,1.9,0).applyMatrix4(fe),1.05,.02,Kr,q.d<100||q.d>It-130?0:9,Yn("#ffa03c")),v(Nt+q.d,q.l*.8,3.6,Kr,q.d<100||q.d>It-130?0:9,"#ff9a3a",.34)})}{let O=new Ge,G=q=>6.2-2.5*un(0,24,q)+.7*Math.pow(1-Math.min(1,q/5),2),K=Yn("#ffb04c").multiplyScalar(1.5);o.towers.forEach((q,xe)=>{O.compose(nn(q.x,q.y,q.z),new ft().setFromAxisAngle(ru,q.a),nn(q.s,q.s,q.s));let we=xe*.37%1;for(let[Ae,_e,ze]of[[4.6,5,.3],[13,5,.9],[18.4,4,0]])for(let ct=0;ct<_e;ct++){let Fe=ze+ct/_e*up,Je=G(Ae)+.11,Me=nn(Math.cos(Fe)*Je,Ae,Math.sin(Fe)*Je),Z=nn(-Math.sin(Fe),0,Math.cos(Fe));w((oe,se)=>Me.clone().addScaledVector(Z,oe*.68).add(nn(0,se*.68,0)).applyMatrix4(O),1,0,0,K,1),Ae<18&&y(nn(Math.cos(Fe)*(Je+.3),Ae,Math.sin(Fe)*(Je+.3)).applyMatrix4(O),1.5,.0085,0,0,Yn("#ffab4a"),.55)}});let fe=new Ge().compose(nn(21,0,122),new ft().setFromAxisAngle(ru,-.7),nn(1,1,1)),he=c(21,122);fe.setPosition(21,he,122),w((q,xe)=>nn(-1.4+q*.5,2+xe*.45,2.78).applyMatrix4(fe),1,0,0,K,2),y(nn(-1.4,2,3).applyMatrix4(fe),1.7,.006,0,0,Yn("#ffab4a"),.7),y(nn(hs[0],38,hs[1]),5,.012,0,0,Yn("#ffd06a"),.8)}{let O=91,G=()=>(O=O*16807%2147483647)/2147483647,K=(Me,Z)=>Me+G()*(Z-Me),fe=new ft,he=new Mc,q=new Ge,xe=["#c79b66","#b98a57","#d2ad7c","#c08f62","#a97c50"],we=(Me,Z,oe,se=c(Me,Z))=>he.m=q.clone().compose(nn(Me,se,Z),fe.setFromAxisAngle(ru,oe),nn(1,1,1)),Ae=Me=>{he.ch=-1,Me()},_e=(Me,Z,oe,se,me,ce)=>{he.ch=-1,he.put(ot(Me,Z+5,oe),se,{at:[0,Z/2-2.5,0],dirt:me?1.1:.5,top:se}),he.put(ot(Me+.24,.28,oe+.24),"#e6d3ae",{at:[0,Z-.5,0]});let Ne=Math.max(3,Math.round(Me/.95));for(let He=0;He<Ne;He++)for(let je of me?[1,-1]:[1])he.put(new $i(Me/Ne*.62,.8,4,1),"#e6d3ae",{at:[(He+.5-Ne/2)*Me/Ne,Z+.36,je*(oe/2-.12)],rot:[0,Math.PI/4,0],s:[1,1,.5]});let Te=Math.max(1,Math.floor((Z-.9)/2.5));for(let[He,je,Qe]of me?[[0,1,Me],[1,0,oe],[-1,0,oe]]:[[0,1,Me],[1,0,oe],[-1,0,oe],[0,-1,Me]]){let B=Math.max(1,Math.floor(Qe/1.75));for(let At=0;At<Te;At++)for(let Ye=0;Ye<B;Ye++){let Tt=(Ye+.5-B/2)*Qe/B,X=1.65+At*2.5,ue=G()<.66,ae=me?.74:.82,de=me?1.12:1.25;if(me&&!At&&je&&Ye===B>>1)continue;let E=N=>[He?He*(Me/2+N):Tt,X,je?je*(oe/2+N):Tt],S=(N,J,j)=>He?ot(j,J,N):ot(N,J,j);me&&(he.ch=-1,he.put(S(ae+.22,de+.22,.1),"#5a3a22",{at:E(.01)})),he.ch=ue?ce:-1,he.put(S(ae,de,.1),ue?"#ffd9a0":"#1a2230",{at:E(.04),glow:ue?me?K(1,2):K(1.6,3.8):0,mat:[.3,.1]}),me&&(he.ch=-1,he.put(S(.05,de,.04),"#5a3a22",{at:E(.1)}),he.put(S(ae,.05,.04),"#5a3a22",{at:E(.1)}))}if(me)for(let At=0;At<B*2;At++){he.ch=-1;let Ye=(At+.5-B)*Qe/B/2,Tt=He?[He*(Me/2+.01),Z-1.05,Ye]:[Ye,Z-1.05,je*(oe/2+.01)];he.put(new En(.17,.17,.06,3).rotateX(Math.PI/2).rotateZ(Math.PI),"#3a2616",{at:Tt,rot:[0,He?Math.PI/2:0,0]})}}me&&(he.ch=-1,he.put(ot(1.35,2.3,.14),"#6b3f1f",{at:[0,1,oe/2+.02]}).put(ot(1.7,.22,.3),"#e6d3ae",{at:[0,2.24,oe/2+.08]}),he.ch=ce,he.put(Ct(.13,1),"#fff0c8",{at:[0,2.62,oe/2+.22],glow:8}))},ze=(Me,Z,oe,se)=>{he.ch=-1,he.put(ot(Me,Z+5,Me),oe,{at:[0,Z/2-2.5,0]}).put(ot(Me*.72,2.2,Me*.72),oe,{at:[0,Z+1.1,0]});let me=Math.floor(Me/1.5),ce=Math.floor(Z/2.6);for(let Ne=0;Ne<4;Ne++)for(let Te=0;Te<ce;Te++)for(let He=0;He<me;He++){if(G()<.42)continue;let je=(He+.5-me/2)*Me/me,Qe=Ne*Math.PI/2,B=1.8+Te*2.6,At=Me/2+.03;he.ch=se,he.put(new Qt(.86,1.5),"#ffd9a0",{at:[Math.sin(Qe)*At+Math.cos(Qe)*je,B,Math.cos(Qe)*At-Math.sin(Qe)*je],rot:[0,Qe,0],glow:K(1.4,4)})}},ct=(Me,Z,oe)=>{let se=9;for(let[me,ce,Ne]of a.things)Math.abs(me-Me)<14&&(se=Math.min(se,Math.hypot(me-Me,ce-Z)-Ne-oe));return se};for(let Me of[-1,1])for(let Z=11,oe=0;Z<100;oe++){let se=K(5.6,8.2),me=K(3.6,7.4)+(oe%3===1?2:0),ce=K(4.4,5.4),Ne=Me*(wt+2.75+ce/2);Z+=se/2,vt(Nt+Z,Ne,l);let Te=l.pos.x,He=l.pos.z;vt(Nt+Z,0,l);let je=Math.hypot(Te-21,He-122)<8.5,Qe=Me<0&&Z>47.5&&Z<68;!je&&!Qe&&cs(Te,He)<.01&&(we(Te,He,l.yaw-Me*Math.PI/2,l.pos.y-.1),_e(se-.15,me,ce,xe[(oe*2+(Me>0))%5],!0,1+oe%3),v(Nt+Z,Me*(wt+1.2),2.8,1+oe%3,0,"#ff9a3a",.22)),Z+=se/2+(G()<.25?1.6:.1)}[[53.5,"#c4502e"],[58.5,"#1f6f78"],[63.5,"#d08a2a"]].forEach(([Me,Z],oe)=>{vt(Nt+Me,-(wt+3.4),l),we(l.pos.x,l.pos.z,l.yaw+Math.PI/2),he.ch=-1;for(let se of[-1.5,1.5])for(let me of[-.8,.9])he.put(St(.05,.06,3,6),"#5a3a22",{at:[se,me>0?1:1.3,me]});he.put(ot(3.1,.95,.9),"#7a5433",{at:[0,.45,.4],dirt:2}).put(ot(3.3,.08,1.1),"#a5763f",{at:[0,.96,.42]});for(let se=0;se<6;se++)he.put(ot(.57,.05,2.3),se%2?"#efe2c6":Z,{at:[(se-2.5)*.57,2.62,.25],rot:[.24,0,0]}).put(ot(.57,.26,.04),se%2?"#efe2c6":Z,{at:[(se-2.5)*.57,2.22,1.36]});for(let se=0;se<14;se++)he.put(Ct(K(.09,.13),1),[["#e2842a","#d8a13a"],["#c23b2c","#e2842a"],["#7f9a3a","#e6c24a"]][oe][se%2],{at:[-1.25+se%7*.42,1.09,.15+(se>6)*.42]});he.ch=2,he.put(Ct(.13,1),"#fff0c8",{at:[0,2.1,.5],glow:8}),y(nn(0,2.1,.5).applyMatrix4(he.m),.9,.006,2,0,Yn("#ffb45a"),.55),v(Nt+Me,-(wt+1.6),2.6,2,0,"#ff9a3a",.34)});for(let Me=14,Z=0;Me<98;Me+=7.5,Z++){let oe=vt(Nt+Me,-wt-2.6).pos.clone(),se=vt(Nt+Me+(Z%2?4:-3),wt+2.6).pos.clone();oe.y+=4.9,se.y+=4.9,he.m=null,he.ch=-1;let me=[];for(let ce=0;ce<=12;ce++){let Ne=ce/12,Te=oe.clone().lerp(se,Ne);Te.y-=4*.75*Ne*(1-Ne),me.push(Te)}he.put(new ei(new Un(me),14,.018,4),"#20242c"),he.ch=1+Z%3;for(let ce=1;ce<12;ce++)he.put(Ct(.075,1),"#fff0c8",{at:[me[ce].x,me[ce].y-.1,me[ce].z],glow:9}),ce%2&&y(me[ce],.42,.004,1+Z%3,0,Yn("#ffb45a"),.5)}let Fe=[];for(let Me=0;Me<34;Me++){let Z=-9,oe=null,se=K(3,4.6);for(let me=0;me<14;me++){let ce=K(8,125),Ne=(G()<.5?-1:1)*K(15,52),Te=vt(Nt+ce,Ne).pos,He=ls(Te.x,Te.z);if(He[1]<11+se||He[3]>.01||Math.hypot(Te.x-21,Te.z-122)<9+se||p(Te.x,Te.z)<9+se)continue;let je=ct(Te.x,Te.z,se);for(let Qe of Fe)je=Math.min(je,(Math.hypot(Qe[0]-Te.x,Qe[1]-Te.z)-Qe[2]-se)*1.5);je>Z&&(Z=je,oe=[Te.x,Te.z,se])}oe&&Z>-3&&Fe.push(oe)}Fe.forEach(([Me,Z,oe],se)=>{we(Me,Z,se*.7);let me=1+se%3,ce=se%4===0?K(20,31):se%2?K(8,13):K(11,18);se%4===0?ze(oe*1.5,ce,["#4c5a6b","#66594d","#3f5562"][se%3],me):_e(oe*1.55,ce,oe*1.4,xe[se%5],!1,me),y(nn(Me,c(Me,Z)+ce*.6,Z),ce*.8,.01,me,0,Yn("#ff9a3e"),.1)});{let Me=null,Z=-1e9;for(let ce=-26;ce<=8;ce+=2)for(let Ne=88;Ne<=112;Ne+=2){if(ls(ce,Ne)[1]<11)continue;let He=Math.min(3,ct(ce,Ne,4))*2-Math.abs(ce+4)*.5-Math.abs(Ne-104)*.2;He>Z&&(Z=He,Me=[ce,Ne])}let[oe,se]=Me,me=30;C.lantern=nn(oe,c(oe,se)+me,se),we(oe,se,.4),he.ch=-1,he.put(St(2.3,3.5,me,8),"#c79b66",{at:[0,me/2-1,0],top:"#e2c391",dirt:.4,flat:!0});for(let ce of[6,13,20,me-1.2])he.put(St(3.5-1.2*ce/me,3.6-1.2*ce/me,.55,8),"#f0dfba",{at:[0,ce,0],flat:!0});for(let ce=0;ce<3;ce++)for(let Ne=0;Ne<8;Ne++){let Te=(Ne+.5)/8*up,He=9.5+ce*6.6,je=(3.5-1.2*He/me)*.93;he.ch=4,he.put(ot(.62,2.5,.2),"#ffe0a8",{at:[Math.sin(Te)*je,He,Math.cos(Te)*je],rot:[0,Te,0],glow:3.6})}he.ch=-1,he.put(St(3.1,2.5,.8,8),"#f0dfba",{at:[0,me-.5,0],flat:!0});for(let ce=0;ce<8;ce++){let Ne=ce/8*up;he.put(St(.17,.17,4.6,6),"#c99a45",{at:[Math.sin(Ne)*2.35,me+2.2,Math.cos(Ne)*2.35],mat:yc})}he.put(new $i(3,3.4,8),"#c98a3c",{at:[0,me+6.1,0],flat:!0,mat:yc}).put(Ct(.4,1),"#ffe0a0",{at:[0,me+8.1,0],mat:yc}),he.ch=4,he.put(St(1.75,1.75,4.2,8),"#ffeec0",{at:[0,me+2.2,0],glow:8}),y(nn(0,me+2.3,0).applyMatrix4(he.m),11,.04,4,0,Yn("#ffb858"),.8)}he.m=null;let Je=m(he.geo(),b,!1);Je.receiveShadow=!0,R.add(Je),C.near=Fe.length}let U=(()=>{let O=mw(new ht,{position:[_.position,3],uv:[_.uv,2],ch:[_.ch,3],col:[_.col,3]});O.setIndex(_.idx);let G=m(O,yb(f,`attribute vec3 ch,col;varying vec3 c;varying vec3 f;void main(){float k=lv[int(ch.x+.5)];if(ch.x>${Kr}.-.5)k=ripple(k,ch.y);c=col*k;f=vec3(uv,ch.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,"varying vec3 c;varying vec3 f;void main(){float r=length(f.xy),a;if(f.z<.5){a=max(0.,1.-r);a=a*a*(1.+a);}else{vec2 b=abs(f.xy);a=(f.z<1.5?1.-smoothstep(.9,.97,r):1.)*smoothstep(.05,.09,min(b.x,b.y));}gl_FragColor=vec4(c*a,1.);}",{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return G.frustumCulled=!1,G.visible=!1,G.renderOrder=1,G})(),z=(()=>{let O=new Ps;O.setAttribute("position",new Be([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),O.setIndex([0,1,2,0,2,3]);let G=[],K=[],fe=[];for(let[q,xe,we,Ae,_e,ze,ct,Fe,Je]of x)G.push(q,xe,we,Ae),K.push(_e,ze,ct,Je),fe.push(Fe.r,Fe.g,Fe.b);O.setAttribute("a",new Tn(new Float32Array(G),4)),O.setAttribute("b",new Tn(new Float32Array(K),4)),O.setAttribute("col",new Tn(new Float32Array(fe),3)),O.instanceCount=x.length;let he=m(O,yb(f,`attribute vec4 a,b;attribute vec3 col;varying vec3 c;varying vec3 f;void main(){float k=lv[int(b.y+.5)];if(b.y>${Kr}.-.5)k=ripple(k,b.z);vec4 p=viewMatrix*vec4(a.xyz,1.);float d=max(.1,-p.z),far=smoothstep(120.,420.,d);p.xyz*=1.-min(.5,(a.w*.5+far*16.)/d);d=max(.1,-p.z);float r=max(a.w,b.x*min(1.,projectionMatrix[1][1]/projectionMatrix[0][0]*1.25)*2.*d/projectionMatrix[1][1]);p.xy+=position.xy*r;c=col*k*b.w*mix(1.,b.y<11.5?4.:1.7,far);f=vec3(position.xy,far);gl_Position=k<.004?vec4(2.,2.,2.,1.):projectionMatrix*p;}`,"varying vec3 c;varying vec3 f;void main(){float r=length(f.xy),h=max(0.,1.-r);float a=h*h*h*.75+exp(-r*r*34.)*mix(.9,3.2,f.z);gl_FragColor=vec4(c*a+vec3(.9,.8,.6)*exp(-r*r*60.)*f.z*dot(c,vec3(.4)),1.);}"));return he.frustumCulled=!1,he.visible=!1,he.renderOrder=3,he})(),W=new Cr("#7fb0d6","#3c4038",0);i.add(W);let Y={sun:t.color.clone(),si:t.intensity,env:i.environmentIntensity,fog:i.fog.color.clone(),clouds:o.clouds.map(O=>O.material.color.clone()),puffs:o.puffs.map(O=>O.m.material.color.clone())},k={sun:Yn("#ff9a58"),si:1.5,env:.4,fog:Yn("#ffffff"),cloud:Yn("#51718a")},ie={sun:Yn("#8fb6ea"),si:.62,env:.17,cloud:Yn("#16222f")};return C.dusk=O=>{let G=un(1,2,O);O=mc(O);let K=O*O*(3-2*O);t.color.copy(Y.sun).lerp(k.sun,K).lerp(ie.sun,G),t.intensity=Zt(Zt(Y.si,k.si,K),ie.si,G),W.intensity=Zt(1.5*K,.85,G),i.environmentIntensity=Zt(Zt(Y.env,k.env,K),ie.env,G),i.fog.color.copy(Y.fog).lerp(k.fog,K),o.clouds.forEach((fe,he)=>fe.material.color.copy(Y.clouds[he]).lerp(k.cloud,K).lerp(ie.cloud,G)),o.puffs.forEach((fe,he)=>fe.m.material.color.copy(Y.puffs[he]).lerp(k.cloud,K*.5).lerp(ie.cloud,G*.8)),a.dusk.value=K,i.fog.near=K+G,a.sky&&(a.sky.U.dusk.value=K+G),r=un(.8,1.15,O+G)},C.city=O=>{s=mc(O)},C.update=O=>{f.tm.value=O%1e3,u[0]=r,u[1]=un(.1,.45,s),u[2]=un(.3,.7,s),u[3]=un(.5,1,s),u[4]=un(0,.3,s),u[Kr]=un(.4,.8,s),R.visible=s>0,U.visible=z.visible=r>0||s>0},C.reset=()=>{C.city(0),C.update(f.tm.value)},C.dusk(0),C.reset(),h.updateMatrixWorld(!0),C}var bp={};hx(bp,{B:()=>Et,SCALE:()=>us,ask:()=>Sc,cp:()=>au,drink:()=>gp,eat:()=>mp,fresh:()=>dp,heavy:()=>Ka,levels:()=>Ya,limit:()=>fp,live:()=>pp});var us=18,Et={cp:225,wcap:2e4,low:.62,eff:.24,tire:.05,wear:.8,carbShare:i=>.45+.35*Math.min(1,i/225)+Math.max(0,i-225)/175*.9,carb0:130,carbLow:45,absorb:.016666666666666666,banana:27,bananas:4,sip:.2,sips:9,empty:.0003055555555555556,sweat:i=>(.35+.0058*i)/3600,mass:70,dry:.013,wet:-.006,fullL:.45,fullG:46},zi=(i,e=0,t=1)=>Math.min(t,Math.max(e,i));function dp(){return{w:Et.wcap,cap:Et.wcap,worn:0,carb:Et.carb0,gutG:0,gutL:0,water:0,spent:!1,heat:.15,bananas:Et.bananas,sips:Et.sips,ate:0,drank:0,work:0,fuel:0,sweat:0}}var Ka=i=>zi(Math.max((i.gutL-Et.fullL)/.35,(i.gutG-Et.fullG)/30));function au(i){let e=zi(i.carb/Et.carbLow),t=-i.water/Et.mass,n=zi((t-Et.dry)/.022),s=zi((-t+Et.wet)/.012);return Et.cp*(1-i.worn)*(.7+.3*e)*(1-.2*n)*(1-.1*s)*(1-.26*Ka(i))}var fp=i=>i.spent?au(i)*Et.low:400;function pp(i,e,t){let n=t*18,s=au(i);e>s?i.w-=(e-s)*n:i.w+=(s-e)*(1-i.w/i.cap)*n,i.w=zi(i.w,0,i.cap),i.w<=0&&!i.spent?(i.spent=!0,i.worn=Math.min(.25,i.worn+Et.tire),i.cap*=Et.wear):i.spent&&i.w>i.cap*.35&&(i.spent=!1);let r=Math.min(i.gutG,Et.absorb*(1-.45*Ka(i))*n),a=Math.min(i.gutL,Et.empty*n),o=e*n/Et.eff,c=Et.sweat(e)*n;i.gutG-=r,i.gutL-=a,i.carb=Math.max(0,i.carb+r-o*Et.carbShare(e)/16700),i.water+=a-c,i.sweat+=c,i.work+=e*n,i.fuel+=o+80*n;let l=zi(.1+(e-90)/420+zi((-i.water/Et.mass-.006)/.026)*.75);i.heat+=(l-i.heat)*(1-Math.exp(-t/5))}function mp(i){return i.bananas?(i.bananas--,i.ate++,i.gutG+=Et.banana,!0):!1}function gp(i){return i.sips?(i.sips--,i.drank+=Et.sip,i.gutL+=Et.sip,!0):!1}var Ya=i=>({fuel:zi(i.carb/Et.carb0),fuelNext:zi((i.carb+i.gutG)/Et.carb0),water:zi(1+i.water/Et.mass/.034),waterNext:zi(1+(i.water+i.gutL)/Et.mass/.034),legs:i.w/Et.wcap,heavy:Ka(i),cp:au(i)}),Sc=i=>{let e=Ya(i);return{eat:i.bananas>0&&e.fuelNext<.78&&i.gutG<19,sip:i.sips>0&&e.waterNext<.84&&i.gutL<.26}};var gw=(i,e,t)=>new L(i,e,t),Gn=(i,e=.5,t=0,n={})=>new Rt({color:i,roughness:e,metalness:t,...n}),bw=Gn("#d07a3a",.34,.8),wc=Gn("#3a3f46",.45,.75),Ja=Gn("#c99a45",.32,.8),xp=Gn("#a06f42",.8),xw=Gn("#15213a",.55),vw=Gn("#efe2c6",.5),_w=Gn("#c8261c",.38,.1),yw=Gn("#1766b0",.38,.1),Mw=Gn("#1a1c20",.85),wA=Gn("#e9ecf0",.4),Sw=Gn("#f7682a",.45),Gt=(i,e,t,n=[0,0,0],s=[0,0,0])=>{let r=new Xe(e,t);return r.position.set(...n),r.rotation.set(...s),r.castShadow=r.receiveShadow=!0,i.add(r),r},Hi=(i,e,t,n=.004)=>new su(i,e,t,2,n),ds=(i,e,t,n=28)=>new En(i,e,t,n),Eb=i=>{let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle="#fff",t.font="700 104px Arial,sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,64,70);let n=new hi(e);return n.colorSpace=Ft,n.anisotropy=4,new Rt({map:n,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2})},Ab,Rb;function vp(){Ab??=Eb("N"),Rb??=Eb("S");let i=new it;Gt(i,Hi(.034,.034,.038),_w,[0,0,.0188]),Gt(i,Hi(.034,.034,.038),yw,[0,0,-.0188]);for(let[e,t]of[[Ab,.0195],[Rb,-.0195]])for(let n of[1,-1]){let s=Gt(i,new Qt(.026,.026),e,[n*.01715,0,t],[0,n*Math.PI/2,0]);s.castShadow=!1}return i}function ou(){let i=new it,e=9,t=.0019,n=[];for(let s=0;s<2;s++)for(let r=0;r<e;r++){let a=new fn(.0225+s*.0032,t,7,36);a.translate(0,0,(r-(e-1)/2)*t*1.98+(s?t*.6:0)),n.push(a)}Gt(i,kr(n),bw),Gt(i,ds(.0215,.0215,.034).rotateX(Math.PI/2),Gn("#6d3517",.7));for(let s of[-.0195,.0195])Gt(i,ds(.03,.03,.004).rotateX(Math.PI/2),vw,[0,0,s]);return Gt(i,ds(.0095,.0095,.052).rotateX(Math.PI/2),wc),i}function _p(){let i=new it;Gt(i,Hi(.052,.08,.128,.008),xw),Gt(i,Hi(.0535,.02,.1295,.006),Sw,[0,.022,0]);for(let t of[-.038,.038])Gt(i,ds(.0085,.0095,.01,18),Ja,[0,.044,t]);let e=[];for(let t=0;t<4;t++)for(let n of[1,-1]){let s=e[t]??=Gn("#101826",.4,0,{emissive:"#57e08a",emissiveIntensity:0});Gt(i,Hi(.003,.024,.017,.001),s,[n*.0262,-.012,-.036+t*.024])}return i.level=t=>e.forEach((n,s)=>n.emissiveIntensity=2.2*Math.min(1,Math.max(0,t*4-s))),i.level(0),i}function yp(){let i=new it;Gt(i,new Ws([[0,-.045],[.016,-.043],[.028,-.025],[.034,.01],[.037,.03],[.0375,.036],[.033,.036]].map(t=>new pe(...t)),32).rotateX(Math.PI/2),Gn("#c9ced6",.24,.85)),Gt(i,new fn(.036,.0035,10,32),Ja,[0,0,.035]);let e=Gn("#6d747c",.25,0,{emissive:"#ffdf9e",emissiveIntensity:0});return Gt(i,new Li(.036,24,10,0,Math.PI*2,0,1.15).scale(1,.42,1).rotateX(Math.PI/2),e,[0,0,.021]),Gt(i,Hi(.014,.036,.016,.003),wc,[0,-.036,-.004]),i.lens=e,i}var ww={vertexShader:"varying float s;void main(){s=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*.0016,1.);}",fragmentShader:"varying float s;uniform float tm,k,len;void main(){float a=fract(s*len*26.-tm*2.2);a=smoothstep(.0,.30,a)*smoothstep(.66,.32,a);gl_FragColor=vec4(vec3(1.15,.56,.10)*(a+.12)*k,1.);}"},Gi={tm:{value:0},k:{value:0}};function Yr(i,e=.0042,t="#7c3b18"){let n=new it,s=new Un(i.map(l=>gw(...l)),!1,"centripetal"),r=s.getLength(),a=new ei(s,Math.ceil(r/.012),e,8);Gt(n,a,Gn(t,.42,.45));let o={tm:Gi.tm,k:Gi.k,len:{value:r}},c=new Xe(a,new Ht({...ww,uniforms:o,transparent:!0,depthWrite:!1,blending:ii}));return c.renderOrder=2,n.add(c),n}function Mp(i=1){let e=new it,t=new it,n={group:e,gen:t};e.scale.setScalar(i);let s=.486,r=-.275,a=.098;Gt(t,Hi(.15,.012,.19),xp,[.088,.418,r]),Gt(t,Hi(.01,.1,.03),xp,[.043,.462,r]),Gt(t,Hi(.012,.02,.18),wc,[.022,.42,r]);for(let u of[-1,1])Gt(t,ds(.0055,.0055,.012,6),Ja,[.052,.4265,r+u*.078]);let o=n.rotor=new it;o.position.set(0,s,r),t.add(o),Gt(o,ds(.0055,.0055,.158,14).rotateZ(Math.PI/2),wc,[.07,0,0]),Gt(o,ds(.029,.029,.024,30).rotateZ(Math.PI/2),Mw);for(let u of[-1,1])Gt(o,ds(.0305,.0305,.004,30).rotateZ(Math.PI/2),Ja,[u*.013,0,0]);let c=vp();c.position.x=a,o.add(c),Gt(o,ds(.008,.008,.006,16).rotateZ(Math.PI/2),Ja,[a+.021,0,0]),Gt(t,ds(.0115,.0115,.013,20).rotateZ(Math.PI/2),Ja,[.043,s,r]);for(let u of[-1,1]){let d=ou();d.position.set(a,s,r+u*.0655),t.add(d),Gt(t,Hi(.03,.036,.034),xp,[a,.44,r+u*.0655])}t.add(Yr([[a+.012,s-.026,r-.07],[a+.028,.438,r-.05],[a+.034,.4275,r],[a+.028,.438,r+.05],[a+.012,s-.026,r+.07]],.0026,"#d07a3a")),e.add(t);let l=n.battery=_p();l.position.set(0,.405,.03),l.rotation.x=-.1,e.add(l),t.add(Yr([[a,s+.03,r+.074],[a-.01,.52,r+.1],[.05,.5,r+.15],[.034,.478,-.07],[.018,.466,-.03],[.004,.454,-.008]],.0036)),t.add(Yr([[0,.452,.066],[.034,.486,.03],[.04,.52,-.05],[.052,.548,-.14],[.08,.56,-.22],[.098,.56,-.285],[a+.002,.545,r-.062],[a,s+.03,r-.074]],.0036)),e.add(Yr([[.004,.452,-.004],[-.012,.48,.05],[-.012,.505,.13],[-.014,.545,.22],[-.012,.58,.31],[-.01,.61,.352]],.0036)),e.add(Yr([[0,.45,.068],[.01,.47,.095],[.02,.5,.13],[.022,.54,.22],[.016,.575,.31],[.002,.606,.352]],.0036));let h=n.lamp=yp();return h.position.set(0,.64,.392),e.add(h),Gt(e,Hi(.016,.014,.066,.004),wc,[0,.606,.36]),n}function Cb(){let t=[],n=[],s=[];for(let h=0;h<=12;h++){let u=h/12,d=.03+u*9*.2;for(let f=0;f<=36;f++){let m=f/36*Math.PI*2;if(t.push(Math.cos(m)*d,Math.sin(m)*d*.75,u*9),n.push(u,Math.cos(m),Math.sin(m)),h<12&&f<36){let b=h*37+f;s.push(b,b+1,b+36+1,b+1,b+36+2,b+36+1)}}}let r=new ht;r.setAttribute("position",new Be(t,3)),r.setAttribute("q",new Be(n,3)),r.setIndex(s),r.computeVertexNormals();let a={k:{value:0}},o=new it,c=new Xe(r,new Ht({uniforms:a,transparent:!0,depthWrite:!1,side:tn,blending:ii,vertexShader:"attribute vec3 q;varying float s,e;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);e=abs(dot(n,normalize(p.xyz)));s=q.x;gl_Position=projectionMatrix*p;}",fragmentShader:"varying float s,e;uniform float k;void main(){gl_FragColor=vec4(vec3(1.,.80,.46)*k*.55*pow(e,2.)*pow(1.-s,2.4)*smoothstep(0.,.03,s),1.);}"}));c.frustumCulled=!1,c.renderOrder=4,o.add(c);let l=new Xe(new Qt(1,1),new Ht({uniforms:a,transparent:!0,depthWrite:!1,depthTest:!1,blending:ii,vertexShader:"varying vec2 p;varying float f;void main(){p=position.xy*2.;vec3 d=normalize((modelMatrix*vec4(0.,0.,1.,0.)).xyz);vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);f=pow(max(0.,dot(d,normalize(cameraPosition-(modelMatrix*vec4(0.,0.,0.,1.)).xyz))),1.5);c.xy+=position.xy*1.1;c.z+=.1;gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 p;varying float f;uniform float k;void main(){float r=length(p),a=exp(-r*r*70.)*3.+exp(-r*7.)*.8+exp(-abs(p.y)*46.)*exp(-abs(p.x)*4.)*.55;gl_FragColor=vec4(vec3(1.,.84,.55)*a*k*f*smoothstep(1.,.6,r),1.);}"}));return l.frustumCulled=!1,l.renderOrder=6,o.add(l),o.k=a.k,o}var Pb=(i,e,t)=>new L(i,e,t),Ds=Math.PI,Vi=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),Tw=[304,Ui.s,Ui.s,Ui.s,Nt+598],cu=[4.8,5,5.2,7,5];function Ib({scene:i,R3:e,W:t}){let n={},s=new Jt,r=new Pr("#ffdca0",0,34,.36,.75,1.1);i.add(r,r.target,s);let a=new Ir("#ffb978",0,6,1.6);i.add(a);let o={boy:Mp(1),girl:Mp(.83)},c=Cb();for(let P in o)e[P].bike.add(o[P].group);o.boy.lamp.add(c);let l=new it;i.add(l);let h=new Xe(new Qt(.95,.62,24,16).rotateX(-Ds/2),new Rt({color:"#1f5a6b",roughness:.95}));{let P=h.geometry.attributes.position;for(let D=0;D<P.count;D++)P.setY(D,.008+.006*Math.sin(P.getX(D)*17+P.getZ(D)*9)*Math.sin(P.getZ(D)*13));h.geometry.computeVertexNormals()}h.receiveShadow=!0,l.add(h);let u=vp(),d=ou(),f=ou(),m=_p(),b=yp();for(let P of[u,d,f])P.scale.setScalar(1.9);m.scale.setScalar(1.25),i.add(u,d),l.add(f,m,b),f.position.set(.2,.065,.1),f.rotation.x=Ds/2,m.position.set(-.02,.062,.06),m.rotation.y=Ds/2,b.position.set(-.28,.05,.12),b.rotation.y=.5,l.add(Yr([[.2,.03,.16],[.12,.014,.2],[.04,.014,.15],[.1,.014,.22],[0,.014,.24],[-.12,.014,.2],[-.2,.014,.2],[-.27,.03,.08]],.004));let g=Pb(0,0,0),p={},x=(P,D,U,z,W=0,Y=0,k=0)=>{vt(n.s+z,n.l-D,p),P.position.copy(p.pos),n.l&&(P.position.y=t.height(p.pos.x,p.pos.z)),P.position.y+=U+.012,P.rotation.set(Y-p.pitch*Math.cos(W),p.yaw+Ds+W,k),P.scale.setScalar(1)},y=(P,D,U,z=Pb(0,0,0))=>(vt(n.s,n.l,p),s.position.copy(p.pos),n.l&&(s.position.y=t.height(p.pos.x,p.pos.z)),s.rotation.set(0,p.yaw+Ds,0),s.updateMatrixWorld(),s.localToWorld(z.set(P,D,U))),_=(P,D,U)=>{e[P].body.visible=D,e[P].bike.visible=U},w=(P,D,U,z,W,Y,k=5)=>{let ie=e[P],O=ie.q;O.t=z+(P==="girl"?2:0),O.effort=.7,O.aero=0,O.up=0,O.set(1.9+z*k+(P==="girl"?.7:0)),O.roll(W*Y/O.rig.wheelR),x(e[P].bike,D,0,U),x(e[P].body,D,0,U)},M=-1,v=0,T=0,C=(P,D=0,U=0)=>new Yt(P,D,U);n.frame=(P,D,U)=>{let z=P===M?Math.min(.1,Math.max(0,D-v)):0;P!==M&&(T=0),M=P,v=D,n.s=Tw[P],n.l=P>0&&P<4?Ui.l:0,l.visible=P===2,u.visible=d.visible=P===2;let W=0;for(let O in o)o[O].gen.visible=P>=3,o[O].battery.level(P<3?0:P===3?.08+.72*Vi(1.2,6.4,D):.9),o[O].lamp.lens.emissiveIntensity=0;Gi.k.value=0,o.girl.group.visible=!1,_("smith",!1,!1),_("pilot",!1,!1);for(let O of["boy","girl"])e[O].q.helmet(P===0||P===4);let Y=e.boy,k=e.girl,ie;if(a.intensity=0,P===0){let O=Math.max(0,D-2.2),G=Math.max(1.2,2.8-.5*O);n.s+=2.8*D-(O<3.2?.25*O*O:.25*3.2*3.2),_("boy",!0,!0),_("girl",!0,!0),w("boy",.42,0,D,G,z,4.2),w("girl",-.42,-.35,D,G,z,4.6),W=D<1.1?.85:D<2.1?.85*(1-(D-1.1))*(Math.sin(D*47)+Math.sin(D*31)>-.4?1:.12):0;let K=Vi(1.7,2.5,D),fe=Vi(2.2,2.9,D);Y.q.act({ride:1,look:.001}),Y.q.bones.head.R.setFromEuler(C(.34*K,-.05*K)),Y.q.write(),k.q.act({ride:1,look:.02+.55*fe}),ie=[y(-.25,.66,2.95-.1*D),y(.02,.62,-.2),U?54:36]}else if(P===1){_("boy",!0,!0),_("girl",!0,!1);let O=he=>{let q=D-he;return q>0&&q<.55?Math.sin(Math.PI*q/.55):0},G=O(.35)+O(1.35),K=Vi(2.5,3,D);for(let he of[.5,1.5])D>=he&&D-z<he&&(T+=6.5);T=Math.max(T*Math.exp(-z*.16),P===1&&!z&&D>.2?6:0),x(Y.bike,0,.622,0,Ds/2,0,0),Y.bike.rotation.z=Ds,Y.bike.rotation.x=.13,Y.q.roll(T*z),x(k.body,-.52,0,-.42,.5),k.q.t=D,k.q.free({hip:[0,.36+.02*K,-.06],tilt:.3-.16*K+.06*G,bend:.12-.06*K,feet:{L:[.09,k.q.ankleH,.06,0],R:[-.08,k.q.ankleH-.01,-.06,.25]},hands:{L:[.16,.5-.15*G,.3+.03*G],R:[-.06-.1*K,.4+.34*K+.012*Math.sin(D*5)*K,.28-.06*K]},look:[.1+.42*K,.1-.16*K+.05*G,0]});let fe=D>3.5?Math.sin((D-3.5)*8)*Math.exp(-(D-3.5)*1.4)*.16:0;x(Y.body,.62,0,-.38,-.75),Y.q.t=D,Y.q.free({tilt:.16-.05*K,hip:[0,Y.q.stand-.03,-.04],hands:{L:[.13,.62+.05*K,.15],R:[-.13,.62+.05*K,.15]},look:[-.1-.3*K,.22-.12*K+fe,0]}),ie=[y(-.35-.05*D,.78,2.42-.04*D),y(.02,.5,-.3),U?56:36]}else if(P===2){_("boy",!0,!1),_("girl",!0,!1);let O=(q,xe)=>Vi(q,q+.35,D)*(1-Vi(xe,xe+.5,D)),G=O(.4,1.5),K=O(1.6,2.8),fe=O(2.9,4.3),he=.05*Math.sin(D*1.3);x(l,0,0,.18,0),x(Y.body,.4,0,-.2,-.42),Y.q.t=D,Y.q.free({hip:[0,.235,-.09],tilt:.12,bend:.06-.04*G,feet:{L:[.085,.055,-.17,1.25,[.2,-.5,1]],R:[-.085,.055,-.17,1.25,[-.2,-.5,1]]},hands:{L:[.06,.4+.09*G,.235+.02*G],R:[-.1,.3+.05*fe,.2+.1*fe]},look:[-.12-.34*K+.22*G,.12+.05*fe-.1*G+he*.4,.04]}),x(k.body,-.36,0,-.2,.42),k.q.t=D,k.q.free({hip:[0,.195,-.08],tilt:.12,bend:.06-.04*K,feet:{L:[.075,.045,-.14,1.25,[.2,-.5,1]],R:[-.075,.045,-.14,1.25,[-.2,-.5,1]]},hands:{L:[.07,.3+.09*K,.2+.02*K],R:[-.05,.315+.09*K,.2+.02*K]},look:[.18+.22*G-.25*K,.1+.08*fe-.1*K,-.04]}),Y.body.updateMatrixWorld(!0),k.body.updateMatrixWorld(!0),u.position.copy(Y.body.localToWorld(g.set(.06,.455+.09*G,.265+.02*G))),u.rotation.set(0,Y.body.rotation.y+Ds/2+.1+.7*G*Math.sin(D*2.4),.25),d.position.copy(k.body.localToWorld(g.set(.01,.355+.09*K,.25+.02*K))),d.rotation.set(.35,k.body.rotation.y+.35+.6*K*Math.sin(D*2.4),0),m.position.y=.062+.1*fe,m.rotation.y=Ds/2+.5*fe*Math.sin((D-2.9)*2.2),m.rotation.z=0,ie=[y(.02,1.1,2.12-.025*D),y(.02,.345,0),U?58:39]}else if(P===3){_("boy",!1,!0),_("girl",!1,!1),x(Y.bike,0,0,0);let O=!z&&D>.2?1:Vi(.4,2,D);Y.q.roll(O*7*z),o.boy.rotor.rotation.x=z?o.boy.rotor.rotation.x-O*11*z:.62,Gi.k.value=Vi(.12,.8,O),Gi.tm.value+=O*z,ie=U?[y(.8,.74,-.02),y(.045,.455,-.15),50]:[y(.6,.7,.06-.012*D),y(.04,.445,-.145),32],a.position.copy(y(.45,.95,-.55)),a.intensity=1.1}else{n.s+=3.2*D,_("boy",!0,!0),_("girl",!0,!0),w("boy",-.3,.25,D,3.2,z),w("girl",.62,-.3,D,3.2,z,5.4);let G=D-.9;W=!z&&D>.2?1:G<0?0:G<.28?G*22%2<1?.7:.1:1,z&&(o.boy.rotor.rotation.x-=11*z,Gi.tm.value+=z),Gi.k.value=.8;let K=Vi(1.5,2.1,D)*(1-Vi(3.4,4.2,D));K>0&&(k.q.act({ride:1,look:-.6*K}),Y.q.act({ride:1,look:.5*K})),ie=[y(-1.35+.1*D,1.16+.05*D,-2.62-.1*D),y(.1,.5,1.9),U?58:40]}return R("boy",W),ie};let R=(P,D,U=0)=>{let z=o[P].lamp;c.parent!==z&&z.add(c);for(let W in o)o[W].lamp.lens.emissiveIntensity=W===P?D*9:0;c.k.value=D,c.visible=D>0,e[P].bike.updateMatrixWorld(!0),z.getWorldPosition(r.position),r.intensity=D*(230+190*U),r.target.position.copy(z.localToWorld(g.set(0,-.62+.2*U,6))),r.target.updateMatrixWorld()};return n.race=(P,D,U,z,W)=>{for(let Y in o)o[Y].group.visible=o[Y].gen.visible=!0,o[Y].rotor.rotation.x-=Math.min(14,z*2.2)*W,o[Y].battery.level(D);Gi.k.value=.75*Vi(.5,4,z),Gi.tm.value+=W*Math.min(1.3,z/8),R(P,U,1)},n.off=()=>{l.visible=u.visible=d.visible=!1,c.visible=!1,r.intensity=a.intensity=0,Gi.k.value=0;for(let P in o)o[P].group.visible=!0;o.boy.lamp.lens.emissiveIntensity=o.girl.lamp.lens.emissiveIntensity=0},n.G=o,n.off(),n}var ye=i=>document.querySelector(i),Qa=Math.PI*2,wu=new URLSearchParams(location.search),Xt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ut=(i,e,t)=>i+(e-i)*t,Zr={ar:{title:"\u0639\u062C\u0644\u0629 \u0627\u0644\u0637\u0627\u0642\u0629",skipit:"\u062A\u062E\u0637",pick:"\u0645\u0646 \u0633\u064A\u0642\u0648\u062F \u0627\u0644\u062F\u0631\u0627\u062C\u0629\u061F",hint:"\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0646\u0648\u0631\u0629 \u0623\u0648 \u0633\u0627\u0645\u064A",boy:"\u0633\u0627\u0645\u064A",girl:"\u0646\u0648\u0631\u0629",smith:"\u0627\u0644\u062D\u062F\u0627\u062F",pilot:"\u0635\u0627\u062D\u0628\u0629 \u0627\u0644\u0646\u0638\u0627\u0631\u0627\u062A",you:"\u0623\u0646\u062A",load:"\u0646\u062C\u0647\u0632 \u0627\u0644\u062C\u0632\u064A\u0631\u0629",water:"\u0645\u0627\u0621",food:"\u0645\u0648\u0632",togo:i=>`\u0628\u0642\u064A ${i} \u0643\u0645`,scale:"\u0643\u0644 \u062B\u0627\u0646\u064A\u0629 \u0647\u0646\u0627 18 \u062B\u0627\u0646\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642",aim:"\u0635\u0644 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0642\u0628\u0644 \u0623\u0646 \u064A\u0646\u062A\u0647\u064A \u0627\u0644\u0636\u0648\u0621",short:"\u0627\u0644\u0636\u0648\u0621 \u0644\u0646 \u064A\u0643\u0641\u064A \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u064A\u0646\u0629\u060C \u0623\u0633\u0631\u0639 \u0642\u0644\u064A\u0644\u0627",eatnow:"\u0627\u0644\u062C\u0648\u0639 \u064A\u0628\u0637\u0626\u0643 \u0648\u0627\u0644\u0636\u0648\u0621 \u064A\u0646\u0642\u0635\u060C \u0643\u0644 \u0627\u0644\u0622\u0646",sipnow:"\u0627\u0644\u0639\u0637\u0634 \u064A\u0628\u0637\u0626\u0643 \u0648\u0627\u0644\u0636\u0648\u0621 \u064A\u0646\u0642\u0635\u060C \u0627\u0634\u0631\u0628 \u0627\u0644\u0622\u0646",dark:"\u0627\u0646\u062A\u0647\u062A \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629\u060C \u0646\u0633\u064A\u0631 \u0628\u0628\u0637\u0621 \u0639\u0644\u0649 \u0636\u0648\u0621 \u0627\u0644\u0639\u062C\u0644\u0629",city:"\u062A\u0644\u0643 \u0623\u0636\u0648\u0627\u0621 \u0627\u0644\u0645\u062F\u064A\u0646\u0629",stored:i=>`\u062E\u0632\u0646\u062A ${i} \u0643\u064A\u0644\u0648\u062C\u0648\u0644 \u0641\u064A \u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639`,back:"\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639 \u064A\u0639\u0648\u062F \u0633\u0631\u0639\u0629\u060C \u062E\u0641\u0641 \u0648\u0627\u0631\u062A\u062D",tired:"\u0627\u0644\u0633\u0627\u0642\u0627\u0646 \u0645\u062A\u0639\u0628\u062A\u0627\u0646\u060C \u062E\u0641\u0641 \u0642\u0644\u064A\u0644\u0627",fueled:"\u0627\u0644\u0637\u0639\u0627\u0645 \u0648\u0642\u0648\u062F\u060C \u064A\u0635\u0644 \u0628\u0639\u062F \u0642\u0644\u064A\u0644",cooled:"\u0627\u0644\u0645\u0627\u0621 \u064A\u0628\u0631\u062F \u062C\u0633\u0645\u0643",full:"\u0627\u0644\u0645\u0639\u062F\u0629 \u0645\u0645\u062A\u0644\u0626\u0629",hungry:"\u0627\u0644\u0648\u0642\u0648\u062F \u064A\u0642\u0644",hot:"\u0627\u0644\u062C\u0633\u0645 \u064A\u0633\u062E\u0646",none:"\u0646\u0641\u062F",last:"\u0642\u0637\u0639\u062A \u0646\u0635\u0641 \u0627\u0644\u0637\u0631\u064A\u0642",tale:"\u0627\u0644\u0642\u0635\u0629",light:"\u0628\u0627\u0642\u064A \u0627\u0644\u0636\u0648\u0621",tabc:"\u0648\u0635\u0648\u0644\u0643",tabb:"\u0643\u0647\u0631\u0628\u0627\u0621 \u0627\u0644\u0639\u062C\u0644\u0629",tabj:"\u0631\u062D\u0644\u0629 \u0637\u0627\u0642\u062A\u0643",lit:"\u0645\u0648\u0644\u062F\u0643 \u0623\u0646\u062A\u062C \u0636\u0648\u0621\u0627 \u064A\u0643\u0641\u064A",cmp:"\u0648\u0644\u0648 \u0634\u063A\u0644\u062A \u0628\u0647\u0627 \u062C\u0647\u0627\u0632\u0627 \u0622\u062E\u0631",won:"\u0648\u0635\u0644\u062A \u0642\u0628\u0644 \u0623\u0646 \u064A\u0646\u062A\u0647\u064A \u0627\u0644\u0636\u0648\u0621",lost:"\u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0636\u0648\u0621 \u0642\u0628\u0644 \u0627\u0644\u0645\u062F\u064A\u0646\u0629",arr:"\u0623\u0647\u0644\u0627 \u0628\u0643 \u0641\u064A \u0627\u0644\u0645\u062F\u064A\u0646\u0629",mlight:"\u0636\u0648\u0621 \u0628\u0642\u064A \u0641\u064A \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629",mbody:"\u0637\u0627\u0642\u0629 \u0628\u0642\u064A\u062A \u0644\u0643 \u0641\u064A \u0627\u0644\u0645\u062F\u064A\u0646\u0629",act:["\u0645\u0646\u0647\u0643\u060C \u064A\u062D\u062A\u0627\u062C \u0623\u0646 \u064A\u062C\u0644\u0633 \u0648\u064A\u0623\u0643\u0644","\u0645\u062A\u0639\u0628\u060C \u064A\u0644\u062A\u0642\u0637 \u0623\u0646\u0641\u0627\u0633\u0647 \u0623\u0648\u0644\u0627","\u0646\u0634\u064A\u0637\u060C \u062C\u0627\u0647\u0632 \u0644\u0644\u0639\u0628 \u0641\u064A \u0627\u0644\u0645\u062F\u064A\u0646\u0629"],actg:["\u0645\u0646\u0647\u0643\u0629\u060C \u062A\u062D\u062A\u0627\u062C \u0623\u0646 \u062A\u062C\u0644\u0633 \u0648\u062A\u0623\u0643\u0644","\u0645\u062A\u0639\u0628\u0629\u060C \u062A\u0644\u062A\u0642\u0637 \u0623\u0646\u0641\u0627\u0633\u0647\u0627 \u0623\u0648\u0644\u0627","\u0646\u0634\u064A\u0637\u0629\u060C \u062C\u0627\u0647\u0632\u0629 \u0644\u0644\u0639\u0628 \u0641\u064A \u0627\u0644\u0645\u062F\u064A\u0646\u0629"],took:"\u0645\u062F\u0629 \u0627\u0644\u0631\u062D\u0644\u0629",ate:(i,e)=>`\u0623\u0643\u0644\u062A ${i} \u0645\u0646 4 \u0648\u0634\u0631\u0628\u062A ${e} \u0645\u0646 9`,bulb:"\u0627\u0644\u0645\u0635\u0628\u0627\u062D",radio:"\u0627\u0644\u0645\u0630\u064A\u0627\u0639",fan:"\u0627\u0644\u0645\u0631\u0648\u062D\u0629",tv:"\u0627\u0644\u062A\u0644\u0641\u0627\u0632",dryer:"\u0645\u062C\u0641\u0641 \u0627\u0644\u0634\u0639\u0631",toaster:"\u0645\u062D\u0645\u0635 \u0627\u0644\u062E\u0628\u0632",approx:"\u0623\u0631\u0642\u0627\u0645 \u062A\u0642\u0631\u064A\u0628\u064A\u0629\u060C \u0644\u0648 \u0623\u0639\u0637\u062A \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0643\u0644 \u0637\u0627\u0642\u062A\u0647\u0627",journey:"\u0631\u062D\u0644\u0629 \u0637\u0627\u0642\u062A\u0643",jfood:"\u0645\u0646 \u0627\u0644\u0637\u0639\u0627\u0645",jheat:"\u062D\u0631\u0627\u0631\u0629 \u0645\u0646 \u062C\u0633\u0645\u0643",jair:"\u062F\u0641\u0639 \u0627\u0644\u0647\u0648\u0627\u0621",jroad:"\u0627\u0644\u0637\u0631\u064A\u0642 \u0648\u0627\u0644\u0633\u0644\u0633\u0644\u0629 \u0648\u0627\u0644\u0645\u0648\u0644\u062F",jup:"\u062E\u0632\u0646\u062A\u0647\u0627 \u0641\u064A \u0627\u0644\u0635\u0639\u0648\u062F \u0648\u0639\u0627\u062F\u062A \u0633\u0631\u0639\u0629",jel:"\u0643\u0647\u0631\u0628\u0627\u0621 \u0648\u0635\u0644\u062A \u0625\u0644\u0649 \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629",kj:"\u0643\u064A\u0644\u0648\u062C\u0648\u0644",eq:(i,e)=>`\u0644\u0639\u0628\u062A ${i}\u060C \u0648\u0647\u0630\u0627 \u064A\u0645\u062B\u0644 ${e} \u062F\u0642\u064A\u0642\u0629 \u0639\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642 \u0644\u0631\u064A\u0627\u0636\u064A \u0628\u0627\u0644\u063A`,tips:{spent:"\u062C\u0631\u0628: \u062E\u0641\u0641 \u0642\u0628\u0644 \u0623\u0646 \u062A\u0641\u0631\u063A \u0627\u0644\u0633\u0627\u0642\u0627\u0646",food:"\u062C\u0631\u0628: \u0643\u0644 \u0642\u0628\u0644 \u0623\u0646 \u064A\u0642\u0644 \u0627\u0644\u0648\u0642\u0648\u062F",water:"\u062C\u0631\u0628: \u0627\u0634\u0631\u0628 \u0631\u0634\u0641\u0627\u062A \u0635\u063A\u064A\u0631\u0629 \u0645\u0628\u0643\u0631\u0627",full:"\u062C\u0631\u0628: \u0643\u0645\u064A\u0627\u062A \u0623\u0635\u063A\u0631 \u0639\u0644\u0649 \u0641\u062A\u0631\u0627\u062A",down:"\u062C\u0631\u0628: \u0627\u0631\u062A\u062D \u0641\u064A \u0627\u0644\u0645\u0646\u062D\u062F\u0631 \u0648\u0627\u062F\u0641\u0639 \u0641\u064A \u0627\u0644\u0635\u0639\u0648\u062F",slow:"\u062C\u0631\u0628: \u0627\u062F\u0641\u0639 \u0623\u0643\u062B\u0631 \u0641\u064A \u0627\u0644\u0635\u0639\u0648\u062F",good:"\u0623\u062D\u0633\u0646\u062A \u0625\u062F\u0627\u0631\u0629 \u0637\u0627\u0642\u062A\u0643"},harder:"\u0623\u0642\u0648\u0649",easier:"\u0623\u0647\u062F\u0623",watt:"\u0648\u0627\u0637",kmh:"\u0643\u0645/\u0633",left:"\u0645\u062A\u0628\u0642",m:"\u0645",pause:"\u0627\u0633\u062A\u0631\u0627\u062D\u0629",resume:"\u062A\u0627\u0628\u0639 \u0627\u0644\u0631\u062D\u0644\u0629",again:"\u0623\u0639\u062F \u0627\u0644\u0631\u062D\u0644\u0629",home:"\u0627\u062E\u062A\u0631 \u0627\u0644\u0631\u0627\u0643\u0628",avg:"\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u0642\u062F\u0631\u0629",top:"\u0623\u0639\u0644\u0649 \u0633\u0631\u0639\u0629",climb:"\u0635\u0639\u0648\u062F",down:"\u0645\u0646\u062D\u062F\u0631",flat:"\u0633\u0647\u0644",finish:"\u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u064A\u0646\u0629",ahead:"\u0628\u0639\u062F \u0642\u0644\u064A\u0644",go:"\u0627\u0646\u0637\u0644\u0642",keys:"\u0623\u0639\u0644\u0649 \u0648\u0623\u0633\u0641\u0644 \u0644\u0644\u062C\u0647\u062F\u060C \u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0644\u0644\u0627\u0633\u062A\u0631\u0627\u062D\u0629",mute:"\u0623\u0648\u0642\u0641 \u0627\u0644\u0635\u0648\u062A",unmute:"\u0634\u063A\u0644 \u0627\u0644\u0635\u0648\u062A",fail:"\u062A\u0639\u0630\u0631 \u0641\u062A\u062D \u0627\u0644\u0639\u0631\u0636 \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632."},en:{title:"Energy Bike",skipit:"Skip",pick:"Who takes the bike?",hint:"Tap Noura or Sami",boy:"Sami",girl:"Noura",smith:"The smith",pilot:"The goggled pilot",you:"You",load:"Building the island",water:"Water",food:"Banana",togo:i=>`${i} km to go`,scale:"Each second here is 18 seconds on the road",aim:"Reach the city before the light runs out",short:"The light will not reach the city, go a little faster",eatnow:"Hunger slows you and the light is fading, eat now",sipnow:"Thirst slows you and the light is fading, drink now",dark:"The battery is empty, we ride slowly by the light of the wheel",city:"Those are the lights of the city",stored:i=>`You stored ${i} kilojoules in height`,back:"Height turns back into speed, ease off",tired:"Tired legs, ease off a little",fueled:"Food is fuel, it arrives in a while",cooled:"Water cools your body",full:"Your stomach is full",hungry:"Fuel is running low",hot:"You are heating up",none:"Gone",last:"You are half way",tale:"The story",light:"of light left",tabc:"Your arrival",tabb:"Wheel power",tabj:"Your energy",lit:"Your generator made light for",cmp:"If it ran something else instead",won:"You arrived before the light ran out",lost:"The light ran out before the city",arr:"Welcome to the city",mlight:"light left in the battery",mbody:"energy left for the city",act:["Worn out, needs to sit and eat","Tired, catching a breath first","Fresh, ready to play in the city"],actg:["Worn out, needs to sit and eat","Tired, catching a breath first","Fresh, ready to play in the city"],took:"The ride took",ate:(i,e)=>`Ate ${i} of 4, drank ${e} of 9`,bulb:"Bulb",radio:"Radio",fan:"Fan",tv:"TV",dryer:"Hair dryer",toaster:"Toaster",approx:"Approximate, if the battery gave all its energy",journey:"The journey of your energy",jfood:"from food",jheat:"heat from your body",jair:"pushing air",jroad:"road, chain and generator",jup:"stored on climbs, back as speed",jel:"electricity stored in the battery",kj:"kJ",eq:(i,e)=>`You played ${i}. It stands for ${e} minutes on the road for an adult athlete`,tips:{spent:"Try easing off before your legs run empty",food:"Try eating before the fuel runs low",water:"Try small sips, early",full:"Try smaller amounts, spread out",down:"Try resting on the descent and pushing on the climb",slow:"Try a little more effort on the climbs",good:"You managed your energy well"},harder:"Harder",easier:"Easier",watt:"watts",kmh:"km/h",left:"left",m:"m",pause:"Paused",resume:"Keep riding",again:"Ride again",home:"Choose rider",avg:"Average power",top:"Top speed",climb:"Climb",down:"Descent",flat:"Flat",finish:"To the city",ahead:"soon",go:"Go",keys:"Up and down for effort, space to pause",mute:"Sound off",unmute:"Sound on",fail:"This device could not open the 3D view."}},Sp={s:["\u062B\u0627\u0646\u064A\u0629","\u062B\u0627\u0646\u064A\u062A\u0627\u0646","\u062B\u0648\u0627\u0646"],m:["\u062F\u0642\u064A\u0642\u0629","\u062F\u0642\u064A\u0642\u062A\u0627\u0646","\u062F\u0642\u0627\u0626\u0642"],h:["\u0633\u0627\u0639\u0629","\u0633\u0627\u0639\u062A\u0627\u0646","\u0633\u0627\u0639\u0627\u062A"]},Ew={s:["second","seconds"],m:["minute","minutes"],h:["hour","hours"]},Za=(i,e)=>qn==="ar"?i===1?Sp[e][0]:i===2?Sp[e][1]:`${i} ${Sp[e][i>2&&i<11?2:0]}`:`${i} ${Ew[e][i===1?0:1]}`,hu=i=>{if(i<90)return Za(Math.max(1,Math.round(i)),"s");let e=Math.round(i/60);if(e<60)return Za(e,"m");let t=Math.floor(e/60),n=Math.round(e%60/5)*5;return n===60?Za(t+1,"h"):n?Za(t,"h")+(qn==="ar"?` \u0648${Za(n,"m")}`:` ${n} min`):Za(t,"h")},qn=wu.get("lang")==="en"?"en":"ar",_t=i=>Zr[qn][i],Jn=["girl","boy","smith","pilot"],gu={girl:-.45,boy:.55,smith:-1.75,pilot:1.75},Hb={girl:171,boy:171,smith:196,pilot:183},Aw={girl:"#ff8fa3",boy:"#5cc8ff",smith:"#f7a83a",pilot:"#7ee0c0"},I={mode:"load",pick:"boy",T:0,t:0,count:0,want:200,work:0,vmax:0,endT:0,hover:null},tt={},$t={m:78,g:9.81,crr:.005,cda:.32,rho:1.2,eff:.97,max:400,step:20},Lp=2,Cn=Lp*It,Rw=[["bulb",10],["radio",30],["fan",60],["tv",150],["dryer",800],["toaster",1e3]],wp=[0,.5,2,2.8,4.7,7,7],Dp=.65,bu=.85,Tu=7.2*3600,Vp=10,Cw=Tu,Ec=50,Qr=i=>{let e=Math.min(5.999,Math.max(0,i*3.6/5)),t=e|0;return wp[t]+(wp[t+1]-wp[t])*(e-t)},Tp=(()=>{let i=[];for(let e=0;e<=400;e+=10){let t=1;for(let n=0;n<60;n++){let s=$t.m*$t.g*$t.crr+.5*$t.rho*$t.cda*t*t+Qr(t)/Dp/t;t+=(e*$t.eff/t-s)*.02*Math.min(1,t)}i.push(Math.max(1.5,t*.93))}return i})(),Pw=i=>{let e=Xt(i/10,0,39.999),t=e|0;return Tp[t]+(Tp[t+1]-Tp[t])*(e-t)};function Wp(){let i=Pw(I.ps),e=I.E/(Vp-Qr(i)*bu)/18;return{t:e,reach:tt[I.pick].d+i*e,k:I.E/Tu}}var Vt={},Jr={},no=i=>Math.tan(vt(i,0,Jr).pitch);function Iw(i,e){let t=no(i.s),n=1/Math.hypot(1,t),s=i.P*$t.eff/Math.max(i.v,1.2)-$t.m*$t.g*(t*n+$t.crr*n)-.5*$t.rho*$t.cda*i.v*i.v-Qr(i.v)/Dp/Math.max(i.v,1.2);i.v=Math.max(i.P>40?.6:0,i.v+s/$t.m*e);let r=i.v*e;if(i.s+=r,i.d=i.s-Nt,i.book){let a=i.book,o=$t.m*$t.g*t*n*r;a.air+=.5*$t.rho*$t.cda*i.v*i.v*r,a.road+=$t.m*$t.g*$t.crr*n*r+i.P*(1-$t.eff)*e+Qr(i.v)*(1/Dp-bu)*e,a.bat+=Qr(i.v)*bu*e,o>0&&(a.up+=o,a.climb+=o)}}var $a=(()=>{let i=[];for(let t=0;t<=It;t+=5){let n=0;for(let s=-4;s<=4;s++)n+=no(Nt+t+s*5);i.push(n/9)}let e=[];i.forEach((t,n)=>{let s=t>.025?"climb":t<-.02?"down":"flat",r=e.at(-1);r&&r.k===s?r.b=n*5+5:e.push({k:s,a:n*5,b:n*5+5})});for(let t=0;t<e.length;t++)e[t].b-e[t].a<45&&e.length>1&&(t?(e[t-1].b=e[t].b,e.splice(t,1),e[t]&&e[t].k===e[t-1].k&&(e[t-1].b=e[t].b,e.splice(t,1))):(e[1].a=e[0].a,e.splice(0,1)),t=Math.max(-1,t-2));return e.push({k:"finish",a:It-90,b:It}),e.at(-2).b=It-90,e.filter(t=>t.b>t.a)})(),Ot;try{Ot=new Bh({canvas:ye("#c"),antialias:!1,powerPreference:"high-performance"})}catch(i){throw Ru(),ye("#load").textContent=_t("fail"),i}Ot.shadowMap.enabled=!0;Ot.shadowMap.type=Lr;Ot.toneMapping=di;Ot.info.autoReset=!1;Ru();await new Promise(i=>setTimeout(i,40));var Lw=performance.now(),Si=new ci,pt=new cn(50,1,.1,5200),Zn=new Qh(Ot),xu=matchMedia("(pointer:coarse)").matches,qi=await _b(Si,Ot,{dense:xu?.7:1,phone:xu}),Dw=performance.now()-Lw,Nw=new Ie("#9fbce8"),Fw=new Ie("#ffd2a0");I.sat0=Zn.o.sat.value;var Mn=new vi("#dfeaff",0);Si.add(Mn,Mn.target);var fs=Tb(Si,qi,qi.sun),Uw=new Gh().setMeshoptDecoder(Bg),kw=wu.get("models")||"../models/",Ep={boy:0,girl:0},Lb=i=>new Promise((e,t)=>Uw.load(kw+i+".glb",e,n=>{n.lengthComputable&&(Ep[i]=n.loaded/n.total,ye("#bar").style.width=50*(Ep.boy+Ep.girl)+"%")},t)),Db=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"#fff"),t.addColorStop(.12,"#ffffffcc"),t.addColorStop(.35,"#ffffff40"),t.addColorStop(1,"#ffffff00"),e.fillStyle=t,e.fillRect(0,0,64,64),new hi(i)})();function Ow(i){let e=(r,a,o,c,l)=>{let h=new yr(new Gs({map:Db,color:r,blending:ii,transparent:!0,depthWrite:!1,fog:!1}));return h.position.set(a,o,c),h.scale.setScalar(l),i.bike.add(h),h},t=e(new Ie(1.7,1.25,.68),0,.66,.52,.34),n=e(new Ie(1.5,.1,.05),0,.6,-.5,.15),s=new Xe(new Qt(2.4,5.2).rotateX(-Math.PI/2),new Fn({map:Db,color:new Ie(.55,.38,.18),blending:ii,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));s.position.set(0,.05,2.9),i.bike.add(s),i.lights=[t,n,s]}var Np=i=>{for(let e of Jn){let t=e===I.pick,n=i!=="menu"&&i!=="story"&&!I.off&&(i!=="morph"||I.T>4.6);tt[e].lights[0].visible=tt[e].lights[2].visible=n&&!t,tt[e].lights[1].visible=n}},Eu=null,Nb={ar:[["boy","\u0627\u0646\u0637\u0641\u0623 \u0627\u0644\u0645\u0635\u0628\u0627\u062D. \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0641\u0627\u0631\u063A\u0629!"],["girl","\u0627\u0644\u0639\u062C\u0644\u0629 \u062A\u062F\u0648\u0631. \u0645\u0627\u0630\u0627 \u0644\u0648 \u0623\u0646\u062A\u062C\u0646\u0627 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621 \u0645\u0646\u0647\u0627\u061F"],["boy","\u0645\u063A\u0646\u0627\u0637\u064A\u0633\u060C \u0648\u0633\u0644\u0643 \u0646\u062D\u0627\u0633\u060C \u0648\u0628\u0637\u0627\u0631\u064A\u0629."],["girl","\u062D\u064A\u0646 \u064A\u062F\u0648\u0631 \u0627\u0644\u0645\u063A\u0646\u0627\u0637\u064A\u0633 \u0642\u0631\u0628 \u0627\u0644\u0633\u0644\u0643\u060C \u064A\u062A\u0648\u0644\u062F \u0641\u064A\u0647 \u062A\u064A\u0627\u0631 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u064A\u0634\u062D\u0646 \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629."],["boy","\u0637\u0627\u0642\u062A\u0646\u0627 \u062A\u0646\u064A\u0631 \u0627\u0644\u0637\u0631\u064A\u0642. \u0647\u064A\u0627 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0642\u0628\u0644 \u0623\u0646 \u064A\u0646\u062A\u0647\u064A \u0627\u0644\u0636\u0648\u0621!"]],en:[["boy","The light went out. The battery is empty!"],["girl","The wheel keeps turning. What if it made our electricity?"],["boy","A magnet, copper wire and a battery."],["girl","When the magnet turns near the wire, it drives a current that charges the battery."],["boy","Our energy lights the way. To the city, before the light runs out!"]]};async function Bw(){let[i,e]=await Promise.all([Lb("boy"),Lb("girl")]);for(let[t,n]of[["boy",i],["girl",e]]){Hg(n.scene),n.scene.traverse(r=>{r.material&&"envMapIntensity"in r.material&&(r.material.envMapIntensity=.9)});let s=new Kh(n);tt[t]={kind:t,q:s,body:s.body,bike:s.bikeG}}for(let t of["smith","pilot"]){let n=new $h(t);for(let a of[n.root,n.bikeRoot])a.traverse(o=>{o.isMesh&&(o.castShadow=o.receiveShadow=!0)});let s=new it,r=new it;s.rotation.order=r.rotation.order="YXZ",n.root.rotation.y=n.bikeRoot.rotation.y=Math.PI,s.add(n.root),r.add(n.bikeRoot),tt[t]={kind:t,q:n,body:s,bike:r,simple:!0}}for(let t of Jn){let n=tt[t];n.bike.add(ub()),Ow(n),Si.add(n.body,n.bike)}Eu=Ib({scene:Si,R3:tt,W:qi})}function Ns(i,e,t,n=0,s=0,r=!1){vt(e,t,Vt),i.position.copy(Vt.pos),i.position.y+=n+.012,i.rotation.set(r?0:-Vt.pitch,Vt.yaw+Math.PI,s)}function Fp(i,e,t,n=!0){let s=n&&i.P>8?(62+34*st(2,9,i.v)-10*st(.02,.07,no(i.s))*(1-st(4,9,i.v)))/60*Qa:0;if(i.cv=(i.cv||0)+(s-(i.cv||0))*(1-Math.exp(-t*4)),i.ph=((i.ph||0)+i.cv*t)%Qa,i.simple){i.q.crank=i.ph,i.q.bike.roll(e,i.ph);return}let r=i.q;r.effort=i.P/260*2.1;{let o=n&&i.P>240&&i.v<8.5?st(240,310,i.P)*(1-st(6.5,8.5,i.v)):0,c=1-Math.exp(-t*2.2);r.up=(r.up||0)+(o-(r.up||0))*c,r.aero=(r.aero||0)+(st(5,11,i.v)*(1-o)-(r.aero||0))*c}r.t=yn+(i.kind==="girl"?2:0),r.set(i.ph),r.roll(e/r.rig.wheelR);let a=r.by.chain_chain?.material.map;a&&(a.offset.x=(a.offset.x+i.cv*t*40/Qa/2)%1)}var Gb=new ci,Vb=new ni(-1,1,1,-1,0,1),vu=null,uu=null,$r=!0,Au=-9,Wb="void main(){gl_Position=vec4(position.xy,0.,1.);}",qb=i=>{let e=new Xe(new Qt(2,2),i);return e.frustumCulled=!1,e},_u=new Ht({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},res:{value:new pe},k:{value:1}},vertexShader:Wb,fragmentShader:"uniform sampler2D t;uniform vec2 res;void main(){gl_FragColor=vec4(texture2D(t,gl_FragCoord.xy/res).rgb,1.);}"}),Wn={t:{value:null},res:{value:new pe},wave:{value:0},c:{value:new pe},g:{value:new gt},b:{value:new gt},lg:{value:0},lb:{value:0}};Gb.add(qb(new Ht({uniforms:Wn,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:Wb,fragmentShader:`uniform sampler2D t;uniform vec2 res,c;uniform vec4 g,b;uniform float wave,lg,lb;
 vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5);}
 float el(vec2 p,vec4 q){return 1.-smoothstep(.8,1.35,length((p-q.xy)/q.zw));}
 vec3 pic(vec2 px){vec2 p=px+res*.5;vec3 k=texture2D(t,clamp(p/res,0.,1.)).rgb;float on=max(lg,lb),lit=max(el(p,g)*lg,el(p,b)*lb);return k*mix(1.,mix(.62,1.10,lit),on);}
 void main(){vec2 px=gl_FragCoord.xy-res*.5;if(wave<=0.){gl_FragColor=vec4(pic(px),1.);return;}
  float S=min(res.x,res.y)*.058;vec2 q=px/S,i=floor(q);float best=9.,sec=9.;vec2 bc=vec2(0.),id=vec2(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 n=i+vec2(x,y),o=n+.15+.7*h2(n);float d=length(q-o);if(d<best){sec=best;best=d;bc=o;id=n;}else if(d<sec)sec=d;}
  float far=length(res)*.62,a=(wave*1.5-(length(bc*S-c)/far)-h2(id).x*.16)/.3;if(a<=0.){gl_FragColor=vec4(pic(px),1.);return;}
  vec3 k=mix(pic(px),pic(bc*S),smoothstep(0.,.35,a));float rim=smoothstep(.0,.12,sec-best);k=mix(vec3(.97,.94,.86),k,mix(1.,rim,smoothstep(0.,.3,a)));k+=vec3(.5,.38,.2)*smoothstep(.25,.0,abs(a-.28))*.45;
  float r=(1.-smoothstep(.35,1.,a))*.95;gl_FragColor=vec4(k,step(best,r)*(1.-smoothstep(.85,1.,a)));}`})));var Xb=new ci;Xb.add(qb(_u));function zw(){Ot.copyFramebufferToTexture(vu),_u.uniforms.t.value=vu,Ot.setRenderTarget(uu),Ot.render(Xb,Vb),Ot.setRenderTarget(null),Au=yn}var pn,du,ir,sr=!1;try{sr=localStorage.getItem("eb-mute")==="1"}catch{}function jb(){if(pn)return void pn.resume?.();try{pn=new(window.AudioContext||window.webkitAudioContext),ir=pn.createGain(),ir.gain.value=sr?0:.5;let i=pn.createDynamicsCompressor();ir.connect(i).connect(pn.destination);let e=pn.createBuffer(1,pn.sampleRate*2,pn.sampleRate),t=e.getChannelData(0);for(let a=0;a<t.length;a++)t[a]=Math.random()*2-1;let n=pn.createBufferSource();n.buffer=e,n.loop=!0;let s=pn.createBiquadFilter();s.type="bandpass",s.frequency.value=500,s.Q.value=.6;let r=pn.createGain();r.gain.value=0,n.connect(s).connect(r).connect(ir),n.start(),du={f:s,g:r}}catch{pn=null}}function ri(i,e=.15,t="triangle",n=.3,s=i,r=0){if(!pn||sr)return;let a=pn.createOscillator(),o=pn.createGain(),c=pn.currentTime+r;a.type=t,a.frequency.setValueAtTime(i,c),a.frequency.exponentialRampToValueAtTime(s,c+e),o.gain.setValueAtTime(n,c),o.gain.exponentialRampToValueAtTime(.001,c+e),a.connect(o).connect(ir),a.start(c),a.stop(c+e)}var Up,Hw;function Ru(){document.documentElement.lang=qn,document.documentElement.dir=qn==="ar"?"rtl":"ltr",document.title=_t("title"),document.querySelectorAll("[data-t]").forEach(i=>i.textContent=_t(i.dataset.t)),ye("#lang").textContent=qn==="ar"?"English":"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",ye("#pz").setAttribute("aria-label",_t("pause")),ye("#snd").textContent=_t(sr?"unmute":"mute"),Up=Hw="",I.mode==="end"&&qp(),I.mode==="story"&&tx()}var Kb=i=>{let e=Math.floor(i*10+1e-6);return`${Math.floor(e/600)}:${String(Math.floor(e/10)%60).padStart(2,"0")}.${e%10}`},fu=(()=>{let i=[];for(let n=0;n<=240;n++)i.push(vt(Nt+n/240*Cn,0,Vt).pos.y);let e=Math.min(...i),t=Math.max(...i);return i.map(n=>35-(n-e)/(t-e)*29)})(),Gw=i=>{let e=Xt(i)*240,t=Math.min(239,e|0);return fu[t]+(fu[t+1]-fu[t])*(e-t)};{let i=fu.map((e,t)=>`${t?"L":"M"}${(t*1.25).toFixed(2)} ${e.toFixed(1)}`).join("");ye("#pf").setAttribute("d",i+"L300 38L0 38Z"),ye("#pb").setAttribute("d",i+"L300 38L0 38Z"),ye("#pl").setAttribute("d",i);for(let e of Jn){let t=document.createElementNS("http://www.w3.org/2000/svg","circle");t.setAttribute("r",4),t.setAttribute("fill",Aw[e]),t.id="dot-"+e,ye("#dots").append(t)}}var kp=Qa*52*.75,Op=Qa*41*.75,Fb=Qa*31;for(let[i,e]of[["#ra",kp],["#rb",kp],["#rl",Op],["#rk",Op]])ye(i).style.strokeDasharray=`${e} 999`;var Rc=0,Cc=new Set;function Vn(i,e,t=3,n=!0){if(n&&Cc.has(i))return;n&&Cc.add(i);let s=ye("#say");s.textContent=e,s.classList.add("on"),Rc=t}var Ub=(i,e,t)=>{ye(i+" .lv").style.strokeDasharray=`${Fb*e} 999`,ye(i+" .nx").style.strokeDasharray=`${Fb*t} 999`},Bp=-1;function Vw(){let i=tt[I.pick],e=I.body,t=Ya(e),n=Wp(),s=n.reach/Cn;ye("#clock").textContent=Kb(n.t).slice(0,-2),ye("#hud").dataset.light=s>=1.005?"ok":s>.94?"near":"low",ye("#w").textContent=Math.round(i.P),ye("#kmh").textContent=Math.round(i.v*3.6),ye("#rb").style.strokeDasharray=`${kp*i.P/$t.max} 999`,ye("#rl").style.strokeDasharray=`${Op*t.legs} 999`,ye("#rl").classList.toggle("low",t.legs<.25||e.spent),ye("#cp").style.transform=`rotate(${270*t.cp/$t.max}deg)`,ye("#bat i").style.setProperty("--k",Xt(n.k));let r=(i.d%It+It)%It,a=Math.min(Lp,Math.floor(Math.max(0,i.d)/It)+1),o=Xt(i.d/Cn);for(let m of Jn){let b=ye("#dot-"+m),g=Xt(tt[m].d/Cn);b.setAttribute("cx",(g*300).toFixed(1)),b.setAttribute("cy",Gw(g).toFixed(1)),b.classList.toggle("me",m===I.pick)}ye("#tank").setAttribute("x",(o*300).toFixed(1)),ye("#tank").setAttribute("width",(Math.max(0,Math.min(1,s)-o)*300).toFixed(1)),Ub("#eat",t.fuel,t.fuelNext),Ub("#sip",t.water,t.waterNext),ye("#eat").classList.toggle("need",Sc(e).eat),ye("#sip").classList.toggle("need",Sc(e).sip);for(let[m,b]of[["#eat",e.bananas],["#sip",e.sips]])ye(m+" b").textContent=b,ye(m).classList.toggle("out",!b),ye(m).classList.toggle("full",t.heavy>0);let c=e.spent?3:e.heat>.62?2:e.heat>.36?1:0;c!==Bp&&I.faces?.[I.pick]&&(Bp=c,ye("#face").replaceChildren(I.faces[I.pick][c]));let l=$a.findIndex(m=>r<m.b&&(m.k!=="finish"||1)),h=$a[l+1],u=h?h.a-r:99,d=m=>m==="finish"&&a<Lp?_t("flat"):_t(m),f=h&&u<=45&&d(h.k)!==d($a[l].k)?`${d(h.k)} ${_t("ahead")}`:$a[l]?d($a[l].k):"";f!==Up&&(ye("#zone").textContent=Up=f),ye("#lapn").textContent=Zr[qn].togo(Math.ceil((Cn-Math.max(0,i.d))*18/1e3))}function Ww(i){let e=tt[I.pick],t=I.body,n=Ya(t),s=Math.floor(e.d/It),r=no(e.s);if(s!==I.lap&&(I.lap=s,Cc=new Set([...Cc].filter(o=>["fueled","cooled","scale","aim","city","dark"].includes(o))),s===1&&Vn("last",_t("last"),2.4)),r>.02?I.up+=e.v*i:r<.005&&I.up>35&&(Vn("crest"+Math.floor(e.d/80),Zr[qn].stored(Math.round((e.book.climb-I.c0)*18/1e3)),3.2,!1),I.c0=e.book.climb,I.up=0,I.downAt=I.t+3.4),I.downAt&&I.t>I.downAt&&r<-.02&&(I.downAt=0,Vn("back",_t("back"))),I.dark&&Vn("dark",_t("dark"),4.5),e.d>It+230&&Vn("city",_t("city"),3),Rc<=0){let o=Sc(t),c=I.t>25&&Wp().reach<Cn*.985;c&&o.eat?Vn("eatnow",_t("eatnow"),3.4):c&&o.sip?Vn("sipnow",_t("sipnow"),3.4):c&&!t.spent&&e.P<n.cp*.97&&!I.dark&&I.t>(I.nag||0)?(I.nag=I.t+25,Vn("short",_t("short"),3,!1)):t.spent?Vn("tired",_t("tired")):n.heavy>.05?Vn("full",_t("full")):o.eat?Vn("hungry",_t("hungry")):o.sip&&Vn("hot",_t("hot"))}let a=I.diag;t.spent&&(a.spent+=i),a.food+=i*Xt(1-t.carb/Et.carbLow),a.water+=i*Xt((-t.water/Et.mass-Et.dry)/.022),a.full+=n.heavy*i,r<-.02&&e.P>n.cp*1.15&&(a.down+=i)}function Pc(i){let e=I.body;if(I.mode!=="ride"||tt[I.pick].end||!(i==="eat"?mp(e):gp(e)))return;I.sipT=0,I.sipK=i,Ka(e)>.05?Vn("full",_t("full"),2.4):Vn(i==="eat"?"fueled":"cooled",_t(i==="eat"?"fueled":"cooled"),2.6),i==="eat"?(ri(240,.09,"triangle",.25,160),ri(210,.09,"triangle",.22,140,.16)):(ri(300,.12,"sine",.25,520),ri(340,.12,"sine",.22,600,.17))}function Cu(i){ye("#end").dataset.tab=i;for(let e of["city","bat","jour"])ye("#tab"+e).setAttribute("aria-pressed",e===i)}var Ap={fuel:.44,water:.8,legs:.9},Yb=i=>{let e=Ya(i);return Xt(.46*Xt(e.fuelNext/Ap.fuel)+.27*Xt(e.waterNext/Ap.water)+.27*Xt(e.legs/Ap.legs)-i.worn*1.2-.1*e.heavy)},eo=i=>i>=.58?2:i>=.32?1:0;function qp(){if(!I.arr)return;let i=tt[I.pick],e=I.body,t=I.fin,n=g=>Math.round(g*18/1e3),s=g=>g.toLocaleString("en-US"),r=I.diag,a=I.arr;ye("#head").textContent=_t(a.dark?"lost":"won");let o=g=>Math.round(g*100)+"%";ye("#ml").textContent=o(a.light),ye("#mb").textContent=o(a.body),ye("#ml1").style.setProperty("--k",a.light),ye("#mb1").style.setProperty("--k",a.body),ye("#mb1").className="meter "+["low","mid","ok"][eo(a.body)],ye("#act").textContent=`${_t(I.pick)}: ${Zr[qn][I.pick==="girl"?"actg":"act"][eo(a.body)]}`,ye("#took").textContent=`${_t("took")} ${hu(i.end*18)}`,ye("#ate").textContent=Zr[qn].ate(e.ate,Math.round(e.drank/Et.sip));let c=Math.round(e.fuel/1e3),l=n(t.air),h=n(t.road),u=Math.max(0,c-Math.round(e.work/1e3));ye("#jf").textContent=s(c);let d=[["heat",u,_t("jheat")],["air",l,_t("jair")],["road",h,_t("jroad")]],f=u+l+h;ye("#bar3").replaceChildren(...d.map(g=>{let p=document.createElement("i");return p.className=g[0],p.style.flex=g[1]/f,p}));let m=(g,p,x)=>{let y=document.createElement("li"),_=document.createElement("i"),w=document.createElement("output"),M=document.createElement("span");return _.className=g,w.textContent=p,M.textContent=x,y.append(_,w,M),(g==="up"||g==="el")&&(y.className="long"),y};ye("#legend").replaceChildren(...d.map(g=>m(g[0],s(g[1]),g[2])),m("up",s(n(t.up)),_t("jup")),m("el",s(Math.round(pu()/1e3)),_t("jel"))),ye("#bt").textContent=hu(pu()/Vp),ye("#devs").replaceChildren(...Rw.map(([g,p])=>{let x=document.createElement("li"),y=document.createElement("span"),_=document.createElement("small"),w=document.createElement("b");return y.textContent=_t(g),_.textContent=`${p} ${_t("watt")}`,w.textContent=hu(pu()/p),x.append(y,_,w),x})),ye("#eq").textContent=Zr[qn].eq(Kb(i.end).slice(0,-2),Math.round(i.end*18/60));let b=!a.dark&&eo(a.body)===2?"good":r.spent>6?"spent":r.full>14?"full":r.food>30?"food":r.water>18?"water":r.down>9?"down":a.dark?e.bananas>1?"food":"slow":e.bananas>1?"food":e.sips>3?"water":"good";I.tip=b,ye("#tip").textContent=Zr[qn].tips[b]}function ps(i){I.mode=i,document.body.dataset.mode=i,ye("#menu").hidden=i!=="menu",ye("#story").hidden=i!=="story",ye("#hud").hidden=!["ride","pause"].includes(i)||!!tt[I.pick]?.end,ye("#fin").hidden=i!=="ride"||!tt[I.pick]?.end,ye("#pause").hidden=i!=="pause",ye("#end").hidden=i!=="end"}var qw={girl:-.62,boy:.62},Ic=1;function Jb(){for(let i of Jn){let e=tt[i];Object.assign(e,{s:$s,l:gu[i],d:-Nt+$s,v:0,P:0,end:0,place:0,cv:0,ph:1.9,landed:!1,fov:0}),e.simple?e.body.visible=e.bike.visible=!1:(e.q.helmet(!1),e.bike.visible=!1,e.q.set(1.9))}I.T=0,I.t=0,I.count=0,I.work=I.vmax=I.endT=0,I.want=200,I.yaw=null,I.far=0,I.body=dp(),I.E=Cw,I.ps=200,I.dark=!1,I.darkAt=0,I.arr=null,I.off=0,I.stop=0,I.hop=0,I.nag=0,Zn.o.fade.value=0,I.diag={spent:0,food:0,water:0,full:0,down:0},I.lap=0,I.up=0,I.c0=0,I.downAt=0,I.sipT=9,I.dusk=1,ye("#fin").classList.remove("done");for(let i of Jn)tt[i].body.rotation.z=0;Cc=new Set,Rc=0,Bp=-1,ye("#say").classList.remove("on");for(let i of Jn)tt[i].book=null;tt[I.pick].book={air:0,road:0,up:0,climb:0,bat:0},fs.reset(),Hp(0)}function io(){I.vx=0,pt.clearViewOffset(),Eu.off(),Jb(),$r=!0,Wn.wave.value=0,Wn.lg.value=Wn.lb.value=0,I.hover=null,Au=-9,Ic=1,ps("menu")}function Xp(i,e){jb(),e&&(I.pick=i,Jb()),I.pick=i;for(let t of Jn)tt[t].book=null;if(tt[i].book={air:0,road:0,up:0,climb:0,bat:0},I.other=i==="girl"?"boy":"girl",I.T=e?1.5:0,$r=!e,!e){Wn.lg.value=i==="girl"?1:0,Wn.lb.value=i==="boy"?1:0;let t=Wn[i==="girl"?"g":"b"].value;Wn.c.value.set(t.x-Wn.res.value.x/2,t.y-Wn.res.value.y/2),ri(330,.7,"sine",.25,1320),[0,.12,.24,.36].forEach((n,s)=>ri(880*(1+s*.25),.4,"sine",.1,880*(1+s*.25),n))}Ic=e?1:0,pt.clearViewOffset(),ps("morph")}function zp(i,e,t=0){let n=tt[i],s=i==="girl",r=n.joy=(n.joy||0)+((t||I.hover===i?1:0)-(n.joy||0))*(1-Math.exp(-Su*7)),a=e.t,o=Math.sin(a*1.15),c=r*Math.abs(Math.sin(a*5.2))*(t?.17:.05),l=Math.sin(a*8.5),h=(s?st(-.35,.1,Math.sin(a*.62+.9)):st(.55,.85,Math.sin(a*.5+2)))*(1-r),u=(f,m,b)=>[Ut(f[0],m[0],b),Ut(f[1],m[1],b),Ut(f[2],m[2],b),f[3].map((g,p)=>Ut(g,m[3][p],b))],d=f=>(m,b,g,p)=>{let x=Math.abs(m.x),y=[f*(x+.05),m.y-p*.93,m.z+.03+.01*o*f,[f*.5,-.3,-1]],_=[f*(x+.012),g.y+.045,g.z+.055,[f,-.05,-.5]],w=[f*(x+p*.42+.03*l),m.y+p*.62,m.z+.07,[f,-.8,-.3]],M=[f*(x+p*.56+.015*l),m.y+p*.76,m.z+.04,[f,-.2,-.4]];return u(u(s&&f<0?y:_,w,f<0?h:0),M,r)};e.free({hip:[.018*o+(s?.012:-.012),e.stand+c-.012,0],tilt:.02,bend:-.02+.05*r,twist:.05*o,feet:{L:[.08,e.ankleH+c,.015,0],R:[-.08,e.ankleH+c,-.01,0]},hands:{L:d(1),R:d(-1)},look:[(n.look||0)*.42,-.03-.05*r+.02*o,(s?.07:-.05)*(1+.5*o)]})}var Xw=3.1,nr=7.2,Zb=5;function Hp(i){for(let e of["girl","boy"]){let t=tt[e],n=t.q,s=qw[e],r=gu[e],a=e===I.pick?0:.3,o=1.35+a,c=o+.8,l=c+.62,h=Xt((i-o)/(c-o)),u=Xt((i-c)/(l-c)),d=$s+Xw;if(n.t=yn+(e==="girl"?2:0),i<l){let f=Ut($s,d-.95,h*h*(2-h))+u*.95,m=Ut(s,r,st(0,1,h*.72+u*.28)),b=Math.sin(Math.PI*u)*.5;Ns(t.body,f,m,b,0,!0),t.body.rotation.y+=(r-s)*.35*Math.sin(Math.PI*h)+(e==="girl"?-1:1)*(Math.PI-(e==="girl"?.16:-.16)*-1)*(1-st(.95,1.5,i-a));let g=I.mode==="menu"?(t.look||0)*.42:0;n.act({ride:st(.42,1,u),walk:h*10.5,stride:st(0,.15,h)*(1-st(.85,1,h)),crouch:st(.72,1,h)*(1-st(0,.3,u)),tuck:Math.sin(Math.PI*st(.05,.9,u)),look:g}),I.mode==="menu"&&zp(e,n),u>.35&&n.helmet(!0);let p=st(.55,.95,i);t.bike.visible=p>0,Ns(t.bike,d,r),t.bike.scale.setScalar(Math.max(.001,p+Math.sin(p*3.14)*.22)),t.s=d,t.l=r}else{t.landed||(t.landed=!0,n.helmet(!0),t.bike.scale.setScalar(1),t.P=150,ri(130,.18,"sine",.5,60),ri(1400,.25,"sine",.1,1500,.05));let f=Xt((i-l)/(nr-l)),m=Nt-.6-a*3-d,b=nr-l,g=Zb*b/m,p=d+m*((g-1)*f*f*f+(2-g)*f*f),x=Math.max(0,p-t.s);t.s=p,t.v=b?m/b*(3*(g-1)*f*f+2*(2-g)*f):0,t.l=r,Fp(t,x,Su);let y=Math.abs(Math.sin((i-l)*20))*Math.max(0,1-(i-l)/.4)*.03,_=Math.sin(i*5)*.04*(1-f);Ns(t.bike,p,r,0,_),Ns(t.body,p,r,-y,_)}}for(let e of["smith","pilot"]){let t=tt[e],n=Xt((i-1.5)/(nr-1.5)),s=Ut($s-9,Nt-1.8,n),r=t.on?Math.max(0,s-t.s):0;t.on=i>1.5,t.s=s,t.v=i>1.5?6:0,t.P=150,t.l=gu[e],r<3&&Fp(t,r,Su),$b(t,Math.sin(i*4+1)*.03),t.body.visible=t.bike.visible=t.on}}function $b(i,e,t=0,n=0){if(Ns(i.bike,i.s,i.l,0,e),Ns(i.body,i.s,i.l,0,e),i.simple)i.q.root.position.set(0,0,0),i.q.pose({ride:1,lean:Xt((i.v-6)/12),cheer:t});else{(t||n)&&i.q.act({ride:1,cheer:t,sip:n});for(let s of["sip","eat"])Gp[s].visible=!1;if(n>.25&&i.kind===I.pick){let s=Gp[I.sipK];i.body.add(s),s.visible=!0,s.position.copy(i.q.bones.hand_R.p),s.position.z+=.03,s.position.y+=.03}}}var Gp=(()=>{let i=new it,e=(a,o=.5)=>new Rt({color:a,roughness:o}),t=new Xe(new En(.033,.033,.13,16),e("#0098df")),n=new Xe(new En(.016,.03,.04,14),e("#f4f1ea"));n.position.y=.083,i.add(t,n),i.rotation.x=-2;let s=new it,r=new Xe(new fn(.075,.019,10,18,1.9),e("#f2c230",.6));r.rotation.set(0,Math.PI/2,0),r.position.y=-.05,s.add(r);for(let a of[i,s])a.visible=!1,a.traverse(o=>o.castShadow=!0);return{sip:i,eat:s}})();function jw(i){let e=i>=nr?4:i>nr-.9?3:i>nr-1.8?2:i>nr-2.7?1:0;if(e&&e!==I.count){I.count=e;let t=ye("#cd");t.textContent=e===4?_t("go"):4-e,t.classList.remove("hit"),t.offsetWidth,t.classList.add("hit"),ri(e===4?784:392,e===4?.6:.2,"triangle",.4),e===4&&ri(1175,.6,"triangle",.25)}if(i>=nr){for(let t of Jn){let n=tt[t];n.d=n.s-Nt,n.v=Zb,n.P=t===I.pick?I.want:Hb[t]}ps("ride")}}var pu=()=>((tt[I.pick].book||I.fin)?.bat||0)*18;function Kw(i,e){let t=i.d-Cn,n=t<18?5.6:t<Ec-9?4.2:Math.max(.5,(Ec-t)*.42);i.v+=(n-i.v)*(1-Math.exp(-e*(t<18?.9:2))),t>Ec-1.2&&(i.v=0,I.stop+=e),I.stop>.45&&!I.off&&Qb()}var yu=Nt+Ec;I.ea=(()=>{vt(yu,0,Vt);let i=Math.atan2(fs.lantern.x-Vt.pos.x,fs.lantern.z-Vt.pos.z)-Vt.yaw-Math.PI;return Math.atan2(Math.sin(i),Math.cos(i))*.62})();function Qb(){I.off=1,I.hop=0;let i=tt[I.pick],e=tt[I.other];e.end||(e.end=I.t),Ic=1;for(let[t,n,s]of[[i,.34,1],[e,-.62,-1]])t.v=0,t.P=0,t.s=yu+(s<0?.25:0),t.d=Cn+Ec,t.l=n,t.body.visible=t.bike.visible=!0,t.q.helmet(!1),t.joy=0,t.look=0,Ns(t.bike,yu+1,n+s*.62,0,-.1*s),t.bike.rotation.y+=s*.9;for(let t of["smith","pilot"])tt[t].body.visible=tt[t].bike.visible=!1;for(let t of["sip","eat"])Gp[t].visible=!1;ye("#fin").classList.add("done"),ri(523,.5,"triangle",.2,784)}function Yw(i){I.hop+=i,I.stop+=i,I.stop>2.8&&I.mode==="ride"&&(qp(),ps("end"));for(let e of[I.pick,I.other]){let t=tt[e],n=t.q,s=e===I.pick?eo(I.arr.body):2,r=I.hop,a=Math.sin(r*(s?3.1:3.8));n.t=yn+(e==="girl"?2:0),Ns(t.body,t.s,t.l,0,0,!0),t.body.rotation.y+=Math.PI+I.ea+(e===I.pick?-.16:.42),e!==I.pick?(t.look=Ut(t.look,eo(I.arr.body)===2?.2:.9,.05),zp(e,n)):s===2?zp(e,n,1):s===1?n.free({hip:[0,n.stand-.075,-.17],tilt:.95+.02*a,bend:.22+.03*a,feet:{L:[.1,n.ankleH,.03,0],R:[-.1,n.ankleH,-.02,0]},hands:{L:(o,c,l)=>[.105,l.y-.2,l.z+.2,[.8,-.1,-.5]],R:(o,c,l)=>[-.105,l.y-.2,l.z+.2,[-.8,-.1,-.5]]},look:[.1*Math.sin(r*.6),-.62+.05*a,0]}):n.free({hip:[0,.1,-.12],tilt:-.34,bend:.16+.04*a,feet:{L:[.1,n.ankleH,.36,0,[.25,1,.6]],R:[-.13,n.ankleH,.42,0,[-.25,1,.6]]},hands:{L:[.2,.035,-.3,[.9,-.1,-.6]],R:[-.2,.035,-.3,[-.9,-.1,-.6]]},look:[.08*Math.sin(r*.5),.24+.05*a,.1]})}}function Pu(){let i=tt[I.pick];I.mode!=="ride"||!i.end||I.t-i.end<.6||(I.off||Qb(),I.stop=3,Zn.o.fade.value=0,qp(),ps("end"))}var Jw=i=>Hb[i]*(1+Xt(no(tt[i].s)*3.2,-.22,.28)),Rp=0;function Zw(i){Rp+=i;let e=1/120,t=tt[I.pick];for(let n of Jn)tt[n].s0=tt[n].s;for(;Rp>=e;){Rp-=e,I.t+=e;for(let n of Jn){let s=tt[n],r=n===I.pick,a=s.end?r?0:110:r?Math.min(I.want,fp(I.body),I.dark?110:400):Jw(n);s.P+=Xt(a-s.P,-520*e,420*e);let o=s.d;I.off&&!s.simple||Iw(s,e),r&&!s.end&&pp(I.body,s.P,e),!(I.off&&!s.simple)&&(s.end&&(r?Kw(s,e):s.v=Math.max(5,s.v-(s.v>6.5?2.2*e:0))),r&&!s.end&&(I.E+=(Qr(s.v)*bu-Vp)*e*18,I.ps+=(s.P-I.ps)*(1-Math.exp(-e/7)),I.E<=0&&(I.E=0,I.dark||(I.dark=!0,I.darkAt=Math.round(s.d),ri(330,.9,"sine",.25,90))),I.work+=s.P*e,I.vmax=Math.max(I.vmax,s.v)),!s.end&&s.d>=Cn&&(s.end=I.t-e+e*(Cn-o)/(s.d-o),s.place=Jn.filter(c=>tt[c].end).length,r&&([523,659,784,1047].forEach((c,l)=>ri(c,.5,"triangle",.3,c,l*.13)),I.fin=s.book,s.book=null,I.arr={dark:I.dark,light:I.dark?0:Xt(I.E/Tu),body:Yb(I.body)},ye("#cd").classList.remove("hit"),ye("#hud").hidden=!0,ye("#fin").hidden=!1,ye("#fh").textContent=_t("arr"),ye("#fw").textContent="",ye("#fl").textContent=_t(I.dark?"lost":"won"))))}}if(t.end||(I.t>1&&Vn("aim",_t("aim"),4),I.t>6&&Vn("scale",_t("scale"),4),Ww(i),Rc>0&&(Rc-=i)<=0&&ye("#say").classList.remove("on")),I.off)return Yw(i);for(let n of Jn){let s=tt[n],r=gu[n]*(n==="smith"||n==="pilot"?.8:1);for(let f of Jn){let m=tt[f],b=m.d-s.d;f!==n&&b>-.8&&b<5&&Math.abs(m.l-r)<.85&&(r=m.l+(m.l>0?-1.05:1.05))}r=Xt(r,-wt+.6,wt-.6);let a=Xt((r-s.l)*1.6,-1.3,1.3)*Math.min(1,s.v/4);s.lv=(s.lv||0)+(a-(s.lv||0))*(1-Math.exp(-i*5)),s.l+=s.lv*i,vt(s.s+3,0,Vt);let o=Vt.yaw;vt(s.s-3,0,Vt);let c=o-Vt.yaw;c=Math.atan2(Math.sin(c),Math.cos(c))/6;let l=-Math.atan(s.v*s.v*c/9.81)*.85+s.lv*.06;s.lean=(s.lean||0)+(l-(s.lean||0))*(1-Math.exp(-i*3)),Fp(s,s.s-s.s0,i,!(s.end&&n===I.pick));let h=s.d-Cn,u=s.end&&n===I.pick&&eo(I.arr.body)&&!I.arr.dark?st(3,6,h)*(1-st(17,21,h)):0,d=n===I.pick?st(0,.28,I.sipT)*(1-st(.85,1.2,I.sipT)):0;n===I.pick&&(I.sipT+=i),$b(s,s.lean+Math.sin(s.ph)*.03*st(150,320,s.P)*(s.end?0:1),u,d)}}var Cp=new L,Pp=new L,tr=new L,Tc=new L,Wi=new L,Mu=new pe,ex=new L(0,1,0),lu=new L,yn=0,Su=0,kb=0,Ob=i=>{vt($s,0,Vt);let e=Vt.pos.y;return[[Vt.pos.x+.1,e+(i?1.35:1.22),gc+(i?.6:-.35)],[Vt.pos.x+(i?-.05:.1),e+(i?.92:1.02),195.15],i?56:42]};function $w(i,e){let t=I.mode,n=I.T,s=tt[I.pick],r=pt.aspect<1,a=s?.body.position,o,c=9;if(t==="menu"||t==="load"||t==="morph"&&n<1.45){let[u,d,f]=Ob(r);tr.set(...u),Tc.set(...d),o=f,e=!0}else{vt(s.s,0,Vt);let u=Vt.yaw+Math.PI;I.yaw==null&&(I.yaw=u);let d=u-I.yaw;I.yaw+=Math.atan2(Math.sin(d),Math.cos(d))*Math.min(1,i*4);let f=st(3,16,s.v);vt(s.s+16,0,Jr);let m=Jr.yaw-Vt.yaw;m=Math.atan2(Math.sin(m),Math.cos(m)),I.side=(I.side??.3)+((m>.1?-.32:m<-.1?.32:I.side<0?-.26:.26)-(I.side??.3))*Math.min(1,i*.7);let b=s.end?0:1,g=I.side*b*(r?.34:1),p=Ut(r?4.5:3.9,r?3.5:2.75,b)+f*.55,x=Ut(1.72,r?1.3:1.12,b)+.1*f,y=Ut(.95,.86,b),_=9;if(o=Ut(r?56:46,r?64:56,b)+f*9,t==="morph"){let M=I.pick==="girl"?1:-1,v=st(1.5,3.2,n),T=st(4.4,6.4,n),C=v*(1-T);g=M*2.5*C+g*T,p=Ut(p,r?3.5:3,C),x=Ut(x,.95,C),y=Ut(y,r?.45:.72,C),_*=1-C,o=Ut(o,r?50:42,C),c=5}if(s.end&&!I.off){let M=s.d-Cn,v=st(6,26,M);p=Ut(p,r?4.6:4.2,v),x=Ut(x,1.05,v),y=Ut(y,1.75,v),_=Ut(9,16,v),g=Ut(g,-.24,v),o=Ut(o,r?70:58,v),c=3}if(I.off){kb+=i;let M=Math.sin(kb*.22);g=I.ea+.1*M,p=r?4.3:3.7,x=1.02+.06*M,y=r?-.1:.86,_=0,o=r?54:44,c=8}let w=I.yaw+g;if(!s.end&&t==="ride"){let M=st(5,14,s.v);x+=(Math.sin(yn*9.1)+Math.sin(yn*13.7+1))*.006*M,y+=Math.sin(yn*7.3)*.004*M}if(tr.set(a.x-Math.sin(w)*p,a.y+x,a.z-Math.cos(w)*p),I.off&&(vt(yu,-.05,Vt),a={x:Vt.pos.x,y:Vt.pos.y,z:Vt.pos.z},tr.set(a.x-Math.sin(w)*p,a.y+x,a.z-Math.cos(w)*p)),vt(s.s-Math.cos(g)*p,0,Vt),tr.y=Math.max(tr.y,Vt.pos.y+(t==="ride"||t==="pause"?.85:g?.5:1.45)),vt(s.s+_,0,Jr),Tc.set(Ut(a.x,Jr.pos.x,_/9*(b?.62:.85)),a.y+y+(_?Xt((Jr.pos.y-a.y)*.45,-1,1.2):0),Ut(a.z,Jr.pos.z,_/9*(b?.62:.85))),t==="morph"&&n<2.6){let M=st(1.45,2.6,n),[v,T,C]=Ob(r);tr.lerp(lu.set(...v),1-M),Tc.lerp(lu.set(...T),1-M),o=Ut(C,o,M),e=!0}}let l=0;if(e||Ic)Cp.copy(tr),Pp.copy(Tc),pt.fov=o,Ic=0;else{let u=1-Math.exp(-i*c);Cp.lerp(tr,u),Pp.lerp(Tc,u),pt.fov+=(o-pt.fov)*u}pt.position.copy(Cp),lu.copy(Pp),qi.W.cut.value=l>0?(r?1e3:560)*l:0;{I.vx+=((t==="end"?1:0)-(I.vx||0))*(e&&t!=="end"?1:1-Math.exp(-i*3)),I.vx<.002&&(I.vx=0);let u=innerWidth,d=innerHeight;I.vx&&!r?pt.setViewOffset(u,d,(qn==="ar"?1:-1)*u*.17*I.vx,0,u,d):pt.view?.enabled&&pt.clearViewOffset()}for(let u of qi.W.clouds)u.material.opacity=(u.userData.o??=u.material.opacity)*(l>0?st(260,620,u.position.distanceTo(pt.position)):1);let h=l>0?-999:qi.height(pt.position.x,pt.position.z)+.45;return pt.position.y<h&&(pt.position.y=h),pt.up.copy(ex),pt.lookAt(lu),pt.updateProjectionMatrix(),pt.updateMatrixWorld(),l}function Qw(){let i=innerWidth,e=innerHeight,t=Ot.getPixelRatio();for(let[n,s]of[["girl",Wn.g.value],["boy",Wn.b.value]]){let r=tt[n].body.position,a=n==="girl"?1.12:1.34;Wi.set(r.x,r.y,r.z).project(pt);let o=(Wi.x+1)/2*i,c=(1-Wi.y)/2*e;Wi.set(r.x,r.y+a,r.z).project(pt);let l=(1-Wi.y)/2*e,h=c-l;s.set(o*t,(e-(c+l)/2)*t,h*.36*t,h*.62*t);let u=ye("#pick"+n).style,d=Math.max(96,h*.52);u.left=o-d/2+"px",u.width=d+"px",u.top=l+"px",u.height=h+"px"}}var mu=1;function jp(){let i=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio,xu?1.6:1.75)*mu;Ot.setPixelRatio(t),Ot.setSize(i,e,!1),pt.aspect=i/e;let n=Ot.domElement.width,s=Ot.domElement.height;Zn.size(n,s,xu?2:4),vu?.dispose(),uu?.dispose(),vu=new Lo(n,s),uu=new qt(n,s,{depthBuffer:!1}),Wn.t.value=uu.texture,Wn.res.value.set(n,s),_u.uniforms.res.value.set(n,s),_u.uniforms.k.value=Math.max(1,Math.min(n,s)/720),Au=-9}function Dc(){I.mode==="story"&&I.auto&&(I.si<4?Lc(I.si+1,!0):io())}function eT(i){if(I.st+=i,I.auto&&I.st>=cu[I.si]&&(Dc(),I.mode!=="story"))return to(0,!0);ye("#fade").style.opacity=I.auto?Math.max(1-I.st/.35,(I.st-cu[I.si]+.3)/.3,0):0;let e=pt.aspect<1,[t,n,s]=Eu.frame(I.si,I.st,e);pt.position.copy(t),pt.up.copy(ex),pt.fov=s,pt.lookAt(n);{let r=innerWidth,a=innerHeight;pt.setViewOffset(r,a,0,(ye("#talk").offsetHeight-a*.05)/2,r,a)}pt.updateProjectionMatrix(),pt.updateMatrixWorld(),qi.W.cut.value=0,Np("story"),I.dk!==(I.dusk=I.si===4?1:.86)&&(I.dk=I.dusk,fs.dusk(I.dusk),Zn.o.sat.value=I.sat0*.95,fs.city(0)),I.si===4&&!I.dim&&(I.dim=1,qi.sun.intensity*=.45,Si.environmentIntensity*=.6),Mn.color.set("#ffd9b0"),Mn.intensity=I.si===4?.7:1.55,Mn.position.copy(t),Mn.position.y+=1,Mn.target.position.copy(n),Mn.target.updateMatrixWorld(),qi.update(yn,i,pt,tt.boy.bike.position,!0,!0),fs.update(yn,i,pt),Zn.o.speed.value=0,Zn.o.time.value=yn%10,Ot.info.reset(),Zn.render(Si,pt,Mu.set(2,2),0)}function Lc(i,e=!1){I.auto=e,$r=!1,I.si=i,I.st=0,I.dk=-1,I.dim=0,ps("story"),tx(),e&&i&&ri([0,440,494,587,659][i],.5,"sine",.1)}function tx(){let i=I.si,[e,t]=Nb[qn][i];ye("#talk b").textContent=_t(e),ye("#talk span").textContent=t,ye("#talk i").replaceChildren(I.faces[e][0].cloneNode()),ye("#talk canvas").getContext("2d").drawImage(I.faces[e][0],0,0),ye("#story ol").replaceChildren(...Nb.ar.map((n,s)=>{let r=document.createElement("li");return r.className=s===i?"on":s<i?"did":"",r}))}function to(i,e){yn+=i,Su=i;let t=I.mode;if(t==="load")return;if(t==="story")return eT(i);if(t==="pause"&&(i=0),t==="menu"){for(let l of["girl","boy"]){let h=tt[l],u=I.hover===l,d=l==="girl"?-.55*st(.75,.95,Math.sin(yn*.55)):.5*st(.8,.95,Math.sin(yn*.41+2)),f=u?l==="girl"?1.25:-1.25:d;h.look=(h.look||0)+(f-(h.look||0))*(1-Math.exp(-i*6));let m=Wn[l==="girl"?"lg":"lb"];m.value+=((u?1:0)-m.value)*Math.min(1,i*9)}Hp(0)}t==="morph"&&(I.T+=i,Wn.wave.value=Xt(I.T/1.45),I.T>1.5&&($r=!1),Hp(I.T),jw(I.T)),(I.mode==="ride"||I.mode==="end")&&i&&Zw(i);let n=$w(i,e),s=tt[I.pick],r=I.mode==="menu"||I.mode==="morph"||!!I.off;if((t==="ride"||t==="end"||t==="pause")&&!I.off){for(let l of Jn)if(l!==I.pick){let h=tt[l],u=h.body.position.distanceTo(pt.position),d=s.end?Math.abs(h.d-s.d)<12||h.d>s.d:h.d<s.d-.4&&Math.abs(h.l-s.l)<1.25&&u<6;h.body.visible=h.bike.visible=u>(s.end?1.6:3.6)&&!d}}I.dusk=1+Xt(I.t/150);{let l=I.dusk-1;fs.dusk(I.dusk),Zn.o.sat.value=I.sat0*.95,qi.sun.intensity*=Ut(.62,1,l),Si.environmentIntensity*=Ut(.75,1,l),fs.city(s.end?1:st(It+200,Cn-260,s.d)*.9+.1*st(Cn-260,Cn-60,s.d)),Mn.color.set("#ffd9b4").lerp(Nw,l).lerp(Fw,s.end?st(4,20,s.d-Cn):0),I.nf=l}if(Zn.o.fade.value=s.end?I.off?1-st(.45,.85,I.stop):st(0,.4,I.stop):0,t!=="menu"){let l=Xt(I.E/Tu),h=I.arr&&I.off?0:I.dark?.1+.16*Qr(s.v)/7:(.55+.45*st(.02,.14,l))*(l<.07&&Math.sin(yn*31)+Math.sin(yn*47)<-.95?.35:1);Eu.race(I.pick,l,h*(t==="morph"?st(4.6,5.2,I.T):1),I.mode==="morph"?0:s.v,i),Np(t)}else Np(t);Mn.intensity=I.mode==="menu"?1.75:t==="morph"?Ut(1.75,1,st(5,6.5,I.T)):I.off?1.5:Ut(1,.72,I.nf),Mn.position.copy(pt.position),Mn.position.y+=1.4,Mn.target.position.copy(s.body.position),Mn.target.updateMatrixWorld();let a=I.mode==="menu"||I.T<1.45?tt.boy.body.position:s.body.position;if(qi.update(yn,i,pt,a,r,n<.3),fs.update(yn,i,pt),I.mode==="ride"&&Vw(),du){let l=I.mode==="ride"?s.v:0;du.g.gain.setTargetAtTime(l/23*.2,pn.currentTime,.15),du.f.frequency.setTargetAtTime(280+l*42,pn.currentTime,.15)}Wi.copy(Oi).multiplyScalar(1e3).add(pt.position).project(pt);let o=Wi.z<1&&Math.abs(Wi.x)<1.4&&Math.abs(Wi.y)<1.4?1:0;Mu.set(Wi.x*.5+.5,Wi.y*.5+.5),Zn.o.speed.value=I.mode==="ride"?.55*st(4,14,s.v):0,Zn.o.time.value=yn%10,Ot.info.reset();let c=$r&&I.mode==="menu"&&(yn-Au>.03||e);if((!$r||I.mode!=="menu"||c)&&(Zn.render(Si,pt,Mu,o*.42),c&&(zw(),Qw())),$r){let l=Ot.autoClear;Ot.autoClear=!1,Ot.setRenderTarget(null),Ot.render(Gb,Vb),Ot.autoClear=l}}addEventListener("resize",()=>{jp(),I.mode!=="load"&&to(0,!0)});var Ac=i=>{(I.mode==="ride"||I.mode==="morph")&&(I.want=Xt(I.want+i*$t.step,0,$t.max))};ye("#skipit").onclick=io;ye("#tale").onclick=()=>{jb(),Lc(0,!0)};ye("#talk").onclick=Dc;ye("#c").addEventListener("click",Dc);ye("#tabbat").onclick=()=>Cu("bat");ye("#tabjour").onclick=()=>Cu("jour");ye("#tabcity").onclick=()=>Cu("city");Cu("city");ye("#eat").onclick=()=>Pc("eat");ye("#sip").onclick=()=>Pc("sip");ye("#c").addEventListener("click",Pu);ye("#fin").addEventListener("click",Pu);var Kp=()=>{I.mode==="ride"&&!tt[I.pick].end&&ps("pause")},nx=()=>{I.mode==="pause"&&ps("ride")};ye("#pz").onclick=Kp;ye("#re").onclick=nx;for(let i of document.querySelectorAll(".again"))i.onclick=()=>Xp(I.pick,!0);for(let i of document.querySelectorAll(".home"))i.onclick=io;ye("#lang").onclick=()=>{qn=qn==="ar"?"en":"ar",Ru()};ye("#snd").onclick=()=>{sr=!sr;try{localStorage.setItem("eb-mute",sr?"1":"0")}catch{}ir&&(ir.gain.value=sr?0:.5),Ru()};for(let i of["girl","boy"]){let e=ye("#pick"+i);for(let t of["pointerenter","focus"])e.addEventListener(t,()=>I.hover=i);for(let t of["pointerleave","blur"])e.addEventListener(t,()=>{I.hover===i&&(I.hover=null)});e.addEventListener("click",()=>I.mode==="menu"&&Xp(i))}document.addEventListener("visibilitychange",()=>{document.hidden&&Kp()});for(let[i,e]of[["#up",1],["#dn",-1]]){let t,n=ye(i),s=()=>{clearInterval(t),t=0};n.addEventListener("pointerdown",r=>{r.preventDefault(),n.setPointerCapture(r.pointerId),Ac(e),s(),t=setInterval(()=>Ac(e),170)});for(let r of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(r,s);n.addEventListener("click",r=>{r.detail===0&&Ac(e)}),n.addEventListener("contextmenu",r=>r.preventDefault())}addEventListener("keydown",i=>{if(I.mode==="story"){i.key==="Escape"?io():i.target.tagName!=="BUTTON"&&[" ","Enter","ArrowRight","ArrowLeft"].includes(i.key)&&(i.preventDefault(),Dc());return}if(I.mode==="menu"){i.key==="ArrowLeft"&&ye("#pickgirl").focus(),i.key==="ArrowRight"&&ye("#pickboy").focus();return}i.key==="ArrowUp"?(Ac(1),i.preventDefault()):i.key==="ArrowDown"?(Ac(-1),i.preventDefault()):i.key==="ArrowLeft"?Pc("sip"):i.key==="ArrowRight"?Pc("eat"):(i.key===" "||i.key==="Enter")&&tt[I.pick]?.end&&I.mode==="ride"?Pu():(i.key===" "||i.key==="Escape")&&["ride","pause"].includes(I.mode)&&(i.preventDefault(),I.mode==="ride"?Kp():nx())});ps("load");function tT(){let i=new cn(24,1,.1,20),e=new Map,t=[];I.faces={},Si.traverse(s=>{(s.isMesh||s.isPoints||s.isSprite)&&s.visible&&t.push(s)});let n=Si.fog.far;for(let s of["girl","boy"]){let r=tt[s],a=new Set;r.body.traverse(f=>a.add(f));for(let f of t)f.visible=a.has(f);r.q.helmet(!0),r.q.set(1.9),Ns(r.body,$s,0,0,0,!0),r.body.updateMatrixWorld(!0);let o=r.q.bones.head.p,c=r.body.localToWorld(new L(o.x,o.y+.11,o.z)),l=r.body.localToWorld(new L(o.x+.22,o.y+.1,o.z+1.45));i.position.copy(l),i.lookAt(c),i.updateMatrixWorld(),Mn.intensity=1.5,Mn.position.copy(l),Mn.target.position.copy(c),Mn.updateMatrixWorld(),Mn.target.updateMatrixWorld();let h=[];r.body.traverse(f=>{f.material?.name==="skin"&&!h.includes(f.material)&&h.push(f.material)});let u=Ot.domElement.width,d=Ot.domElement.height;i.aspect=u/d,i.fov=u>d?15:2*Math.atan(Math.tan(7.5*Math.PI/180)*d/u)*180/Math.PI,i.updateProjectionMatrix(),I.faces[s]=[0,.3,.7,1].map((f,m)=>{for(let x of h)x.color.setRGB(1,1-.36*f,1-.42*f);Zn.o.speed.value=0,Zn.render(Si,i,Mu.set(2,2),0);let b=document.createElement("canvas"),g=Math.min(u,d);b.width=b.height=132;let p=b.getContext("2d");if(p.drawImage(Ot.domElement,(u-g)/2,(d-g)/2,g,g,0,0,132,132),m>1){p.fillStyle="#8fd6ff";for(let[x,y,_]of m>2?[[30,52,7],[104,46,8],[99,78,6]]:[[104,48,7]])p.beginPath(),p.moveTo(x,y-_*1.7),p.quadraticCurveTo(x+_*1.2,y,x,y+_),p.quadraticCurveTo(x-_*1.2,y,x,y-_*1.7),p.fill()}return b});for(let f of h)f.color.setRGB(1,1,1)}for(let s of t)s.visible=!0}var ix=Bw().then(()=>{jp(),tT(),wu.has("still")?io():Lc(0,!0),ye("#load").classList.add("off"),to(0,!0)}).catch(i=>{console.error(i),ye("#load span").textContent=_t("fail")}),Bb=0,Ip=0,zb=0;wu.has("still")||ix.then(()=>Ot.setAnimationLoop(i=>{let e=i/1e3,t=e-Bb;Bb=e,t<.5&&I.mode!=="menu"&&(Ip+=t,++zb===60&&(Ip/60>1/38&&mu>.6&&I.mode==="ride"&&(mu=Math.max(.6,mu*.85),jp()),Ip=zb=0)),to(Math.min(.1,t))}));window.EB={light:Wp,left:Yb,play:()=>Lc(0,!0),next:Dc,stored:pu,dur:hu,LAST:cu,S0:Nt,at:i=>vt(i,0,Vt).pos.toArray(),S:I,R3:tt,Y:bp,F:fs,TOTAL:Cn,use:Pc,skip:Pu,gradeAt:no,step:to,mode:ps,choose:Xp,menu:io,tell:Lc,ready:ix,R:Ot,cam:pt,built:Dw,zones:$a,LEN:It,audioState:()=>pn&&{ac:pn,master:ir},run(i,e=1/30){for(let t=0;t<i/e;t++)to(e)}};export{$t as PH};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
