var gx=Object.defineProperty;var bx=(i,e)=>{for(var t in e)gx(i,t,{get:e[t],enumerable:!0})};var a0=0,Rd=1,o0=2;var Fr=1,c0=2,Wa=3,os=0,Rn=1,$t=2,Ur=0,qa=1,Ui=2,Cd=3,Pd=4,l0=5;var Or=100,h0=101,u0=102,d0=103,f0=104,p0=200,m0=201,g0=202,b0=203,Id=204,Ld=205,x0=206,v0=207,_0=208,y0=209,M0=210,S0=211,w0=212,T0=213,E0=214,Al=0,Rl=1,Cl=2,Ea=3,Pl=4,Il=5,Ll=6,Dl=7,ih=0,A0=1,R0=2,hi=0,Dd=1,Nd=2,Fd=3,Ud=4,Od=5,kd=6,Bd=7,fd="attached",C0="detached",zd=300,Ns=301,Zs=302,$s=303,lc=304,An=1e3,Jn=1001,Aa=1002,Ft=1003,Xa=1004;var hc=1005;var on=1006,sh=1007;var vi=1008;var ni=1009,Hd=1010,Gd=1011,ja=1012,rh=1013,Oi=1014,Un=1015,xn=1016,ah=1017,oh=1018,kr=1020,Vd=35902,Wd=35899,qd=1021,Xd=1022,Xn=1023,ts=1026,cs=1027,ch=1028,lh=1029,Qs=1030,hh=1031;var uh=1033,uc=33776,dc=33777,fc=33778,pc=33779,dh=35840,fh=35841,ph=35842,mh=35843,gh=36196,bh=37492,xh=37496,vh=37488,_h=37489,mc=37490,yh=37491,Mh=37808,Sh=37809,wh=37810,Th=37811,Eh=37812,Ah=37813,Rh=37814,Ch=37815,Ph=37816,Ih=37817,Lh=37818,Dh=37819,Nh=37820,Fh=37821,Uh=36492,Oh=36494,kh=36495,Bh=36283,zh=36284,gc=36285,Hh=36286;var xr=2300,vr=2301,Tl=2302,pd=2303,md=2400,gd=2401,bd=2402,P0=2500;var jd=0,bc=1,Ka=2,I0=3200;var xc=0,L0=1,ki="",Nt="srgb",Tn="srgb-linear",No="linear",Lt="srgb";var El=7680;var D0=519,N0=512,F0=513,U0=514,Kd=515,O0=516,k0=517,Yd=518,Jd=519,Zd=35044;var $d="300 es",mi=2e3,Ra=2001;function xx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var vx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vx.Float16Array=Float16Array);function _x(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function B0(){let i=Ca("canvas");return i.style.display="block",i}var lm={},Pa=null;function Fo(...i){let e="THREE."+i.shift();Pa?Pa("log",e,...i):console.log(e,...i)}function z0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=z0(i);let e="THREE."+i.shift();if(Pa)Pa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=z0(i);let e="THREE."+i.shift();if(Pa)Pa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function gi(...i){let e=i.join(" ");e in lm||(lm[e]=!0,Ke(...i))}function H0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var G0={[Al]:Al,[Cl]:Ll,[Pl]:Pl,[Ea]:Il,[Rl]:Rl,[Ll]:Cl,[Dl]:Dl,[Il]:Ea},ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hm=1234567,Po=Math.PI/180,_r=180/Math.PI;function Bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function Qd(i,e){return(i%e+e)%e}function yx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Mx(i,e,t){return i!==e?(t-i)/(e-i):0}function Io(i,e,t){return(1-t)*i+t*e}function Sx(i,e,t,n){return Io(i,e,1-Math.exp(-t*n))}function wx(i,e=1){return e-Math.abs(Qd(i,e*2)-e)}function Tx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ex(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ax(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Rx(i,e){return i+Math.random()*(e-i)}function Cx(i){return i*(.5-Math.random())}function Px(i){i!==void 0&&(hm=i);let e=hm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ix(i){return i*Po}function Lx(i){return i*_r}function Dx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Nx(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function vc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fx(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*f,o*h,o*l);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ef(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function tf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ls={DEG2RAD:Po,RAD2DEG:_r,generateUUID:Bi,clamp:dt,euclideanModulo:Qd,mapLinear:yx,inverseLerp:Mx,lerp:Io,damp:Sx,pingpong:wx,smoothstep:Tx,smootherstep:Ex,randInt:Ax,randFloat:Rx,randFloatSpread:Cx,seededRandom:Px,degToRad:Ix,radToDeg:Lx,isPowerOfTwo:Dx,ceilPowerOfTwo:Nx,floorPowerOfTwo:vc,setQuaternionFromProperEuler:Fx,normalize:tf,denormalize:ef},he=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],b=r[a+3];if(u!==b||c!==d||l!==f||h!==m){let g=c*d+l*f+h*m+u*b;g<0&&(d=-d,f=-f,m=-m,b=-b,g=-g);let p=1-o;if(g<.9995){let x=Math.acos(g),y=Math.sin(x);p=Math.sin(p*x)/y,o=Math.sin(o*x)/y,c=c*p+d*o,l=l*p+f*o,h=h*p+m*o,u=u*p+b*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+m*o,u=u*p+b*o;let x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-o*f,e[t+2]=l*m+h*f+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(um.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(um.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ou.copy(this).projectOnVector(e),this.sub(Ou)}reflect(e){return this.sub(Ou.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ou=new I,um=new pt,ot=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],b=s[0],g=s[3],p=s[6],x=s[1],y=s[4],_=s[7],T=s[2],M=s[5],v=s[8];return r[0]=a*b+o*x+c*T,r[3]=a*g+o*y+c*M,r[6]=a*p+o*_+c*v,r[1]=l*b+h*x+u*T,r[4]=l*g+h*y+u*M,r[7]=l*p+h*_+u*v,r[2]=d*b+f*x+m*T,r[5]=d*g+f*y+m*M,r[8]=d*p+f*_+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=u*b,e[1]=(s*l-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ku.makeScale(e,t)),this}rotate(e){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ku.makeRotation(-e)),this}translate(e,t){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ku.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ku=new ot,dm=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fm=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ux(){let i={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Lt&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(s.r=Ta(s.r),s.g=Ta(s.g),s.b=Ta(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?No:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tn]:{primaries:e,whitePoint:n,transfer:No,toXYZ:dm,fromXYZ:fm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:dm,fromXYZ:fm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}var bt=Ux();function ws(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ta(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var oa,Nl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{oa===void 0&&(oa=Ca("canvas")),oa.width=e.width,oa.height=e.height;let s=oa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=oa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ca("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ws(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ws(t[n]/255)*255):t[n]=ws(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ox=0,yr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=Bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bu(s[a].image)):r.push(Bu(s[a]))}else r=Bu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var kx=0,zu=new I,pn=class i extends ns{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=on,a=vi,o=Xn,c=ni,l=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=Bi(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zu).x}get height(){return this.source.getSize(zu).y}get depth(){return this.source.getSize(zu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case An:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case Aa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case An:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case Aa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=zd;pn.DEFAULT_ANISOTROPY=1;var xt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],b=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(f+1)/2,T=(p+1)/2,M=(h+d)/4,v=(u+b)/4,w=(m+g)/4;return y>_&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=v/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=w/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-b)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fl=class extends ns{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gt=class extends Fl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Uo=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ul=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ze=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,m,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,b,g)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,b,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ca.setFromMatrixColumn(e,0).length(),r=1/ca.setFromMatrixColumn(e,1).length(),a=1/ca.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,b=l*u;t[0]=d+b*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,b=l*u;t[0]=d-b*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,b=o*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+b,t[1]=c*u,t[5]=b*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,m=o*c,b=o*l;t[0]=c*h,t[4]=b-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*c,f=a*l,m=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bx,e,zx)}lookAt(e,t,n){let s=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Hs.crossVectors(n,ri),Hs.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Hs.crossVectors(n,ri)),Hs.normalize(),Wc.crossVectors(ri,Hs),s[0]=Hs.x,s[4]=Wc.x,s[8]=ri.x,s[1]=Hs.y,s[5]=Wc.y,s[9]=ri.y,s[2]=Hs.z,s[6]=Wc.z,s[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],b=n[6],g=n[10],p=n[14],x=n[3],y=n[7],_=n[11],T=n[15],M=s[0],v=s[4],w=s[8],C=s[12],R=s[1],P=s[5],L=s[9],F=s[13],k=s[2],G=s[6],X=s[10],O=s[14],ie=s[3],V=s[7],Q=s[11],se=s[15];return r[0]=a*M+o*R+c*k+l*ie,r[4]=a*v+o*P+c*G+l*V,r[8]=a*w+o*L+c*X+l*Q,r[12]=a*C+o*F+c*O+l*se,r[1]=h*M+u*R+d*k+f*ie,r[5]=h*v+u*P+d*G+f*V,r[9]=h*w+u*L+d*X+f*Q,r[13]=h*C+u*F+d*O+f*se,r[2]=m*M+b*R+g*k+p*ie,r[6]=m*v+b*P+g*G+p*V,r[10]=m*w+b*L+g*X+p*Q,r[14]=m*C+b*F+g*O+p*se,r[3]=x*M+y*R+_*k+T*ie,r[7]=x*v+y*P+_*G+T*V,r[11]=x*w+y*L+_*X+T*Q,r[15]=x*C+y*F+_*O+T*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],b=e[7],g=e[11],p=e[15],x=c*f-l*d,y=o*f-l*u,_=o*d-c*u,T=a*f-l*h,M=a*d-c*h,v=a*u-o*h;return t*(b*x-g*y+p*_)-n*(m*x-g*T+p*M)+s*(m*y-b*T+p*v)-r*(m*_-b*M+g*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],b=e[13],g=e[14],p=e[15],x=t*o-n*a,y=t*c-s*a,_=t*l-r*a,T=n*c-s*o,M=n*l-r*o,v=s*l-r*c,w=h*b-u*m,C=h*g-d*m,R=h*p-f*m,P=u*g-d*b,L=u*p-f*b,F=d*p-f*g,k=x*F-y*L+_*P+T*R-M*C+v*w;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/k;return e[0]=(o*F-c*L+l*P)*G,e[1]=(s*L-n*F-r*P)*G,e[2]=(b*v-g*M+p*T)*G,e[3]=(d*M-u*v-f*T)*G,e[4]=(c*R-a*F-l*C)*G,e[5]=(t*F-s*R+r*C)*G,e[6]=(g*_-m*v-p*y)*G,e[7]=(h*v-d*_+f*y)*G,e[8]=(a*L-o*R+l*w)*G,e[9]=(n*R-t*L-r*w)*G,e[10]=(m*M-b*_+p*x)*G,e[11]=(u*_-h*M-f*x)*G,e[12]=(o*C-a*P-c*w)*G,e[13]=(t*P-n*C+s*w)*G,e[14]=(b*y-m*T-g*x)*G,e[15]=(h*T-u*y+d*x)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,b=a*h,g=a*u,p=o*u,x=c*l,y=c*h,_=c*u,T=n.x,M=n.y,v=n.z;return s[0]=(1-(b+p))*T,s[1]=(f+_)*T,s[2]=(m-y)*T,s[3]=0,s[4]=(f-_)*M,s[5]=(1-(d+p))*M,s[6]=(g+x)*M,s[7]=0,s[8]=(m+y)*v,s[9]=(g-x)*v,s[10]=(1-(d+b))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ca.set(s[0],s[1],s[2]).length(),o=ca.set(s[4],s[5],s[6]).length(),c=ca.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ri.copy(this);let l=1/a,h=1/o,u=1/c;return Ri.elements[0]*=l,Ri.elements[1]*=l,Ri.elements[2]*=l,Ri.elements[4]*=h,Ri.elements[5]*=h,Ri.elements[6]*=h,Ri.elements[8]*=u,Ri.elements[9]*=u,Ri.elements[10]*=u,t.setFromRotationMatrix(Ri),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=mi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,b;if(c)m=r/(a-r),b=a*r/(a-r);else if(o===mi)m=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Ra)m=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=mi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,b;if(c)m=1/(a-r),b=a/(a-r);else if(o===mi)m=-2/(a-r),b=-(a+r)/(a-r);else if(o===Ra)m=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ca=new I,Ri=new ze,Bx=new I(0,0,0),zx=new I(1,1,1),Hs=new I,Wc=new I,ri=new I,pm=new ze,mm=new pt,jt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mm.setFromEuler(this),this.setFromQuaternion(mm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jt.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hx=0,gm=new I,la=new pt,bs=new ze,qc=new I,go=new I,Gx=new I,Vx=new pt,bm=new I(1,0,0),xm=new I(0,1,0),vm=new I(0,0,1),_m={type:"added"},Wx={type:"removed"},ha={type:"childadded",child:null},Hu={type:"childremoved",child:null},Gu=!0,Vu=!0,Kt=class i extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new jt,n=new pt,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new ot}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=Gu,this.matrixWorldAutoUpdate=Vu,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return la.setFromAxisAngle(e,t),this.quaternion.multiply(la),this}rotateOnWorldAxis(e,t){return la.setFromAxisAngle(e,t),this.quaternion.premultiply(la),this}rotateX(e){return this.rotateOnAxis(bm,e)}rotateY(e){return this.rotateOnAxis(xm,e)}rotateZ(e){return this.rotateOnAxis(vm,e)}translateOnAxis(e,t){return gm.copy(e).applyQuaternion(this.quaternion),this.position.add(gm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bm,e)}translateY(e){return this.translateOnAxis(xm,e)}translateZ(e){return this.translateOnAxis(vm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qc.copy(e):qc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bs.lookAt(go,qc,this.up):bs.lookAt(qc,go,this.up),this.quaternion.setFromRotationMatrix(bs),s&&(bs.extractRotation(s.matrixWorld),la.setFromRotationMatrix(bs),this.quaternion.premultiply(la.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_m),ha.child=e,this.dispatchEvent(ha),ha.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wx),Hu.child=e,this.dispatchEvent(Hu),Hu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bs.multiply(e.parent.matrixWorld)),e.applyMatrix4(bs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_m),ha.child=e,this.dispatchEvent(ha),ha.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,e,Gx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,Vx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vu=e}};Kt.DEFAULT_UP=new I(0,1,0);var st=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},qx={type:"move"},Ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),p=this._getHandJoint(l,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},V0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Wu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=Qd(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Wu(a,r,e+1/3),this.g=Wu(a,r,e),this.b=Wu(a,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=V0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}copyLinearToSRGB(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return bt.workingToColorSpace(Ln.copy(this),e),Math.round(dt(Ln.r*255,0,255))*65536+Math.round(dt(Ln.g*255,0,255))*256+Math.round(dt(Ln.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Ln.copy(this),t);let n=Ln.r,s=Ln.g,r=Ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=Nt){bt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,s=Ln.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(fr),Ci.s===0&&(Ci.h=fr.h),fr.s===0&&(fr.h=Ci.h);let n=Io(Ci.h,fr.h,t),s=Io(Ci.s,fr.s,t),r=Io(Ci.l,fr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Ne;Ne.NAMES=V0;var La=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ne(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},oi=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jt,this.environmentIntensity=1,this.environmentRotation=new jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pi=new I,xs=new I,qu=new I,vs=new I,ua=new I,da=new I,ym=new I,Xu=new I,ju=new I,Ku=new I,Yu=new xt,Ju=new xt,Zu=new xt,Da=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pi.subVectors(e,t),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pi.subVectors(s,t),xs.subVectors(n,t),qu.subVectors(e,t);let a=Pi.dot(Pi),o=Pi.dot(xs),c=Pi.dot(qu),l=xs.dot(xs),h=xs.dot(qu),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,vs)===null?!1:vs.x>=0&&vs.y>=0&&vs.x+vs.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,vs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vs.x),c.addScaledVector(a,vs.y),c.addScaledVector(o,vs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Yu.setScalar(0),Ju.setScalar(0),Zu.setScalar(0),Yu.fromBufferAttribute(e,t),Ju.fromBufferAttribute(e,n),Zu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Yu,r.x),a.addScaledVector(Ju,r.y),a.addScaledVector(Zu,r.z),a}static isFrontFacing(e,t,n,s){return Pi.subVectors(n,t),xs.subVectors(e,t),Pi.cross(xs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),Pi.cross(xs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ua.subVectors(s,n),da.subVectors(r,n),Xu.subVectors(e,n);let c=ua.dot(Xu),l=da.dot(Xu);if(c<=0&&l<=0)return t.copy(n);ju.subVectors(e,s);let h=ua.dot(ju),u=da.dot(ju);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(ua,a);Ku.subVectors(e,r);let f=ua.dot(Ku),m=da.dot(Ku);if(m>=0&&f<=m)return t.copy(r);let b=f*l-c*m;if(b<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(da,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return ym.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(ym,o);let p=1/(g+b+d);return a=b*p,o=d*p,t.copy(n).addScaledVector(ua,a).addScaledVector(da,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ci=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ii):Ii.fromBufferAttribute(r,a),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xc.copy(n.boundingBox)),Xc.applyMatrix4(e.matrixWorld),this.union(Xc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(bo),jc.subVectors(this.max,bo),fa.subVectors(e.a,bo),pa.subVectors(e.b,bo),ma.subVectors(e.c,bo),!$u(Xx,fa,pa,ma,jc)))return!1;Gs.subVectors(pa,fa),Vs.subVectors(ma,pa),pr.subVectors(fa,ma);let t=[0,-Gs.z,Gs.y,0,-Vs.z,Vs.y,0,-pr.z,pr.y,Gs.z,0,-Gs.x,Vs.z,0,-Vs.x,pr.z,0,-pr.x,-Gs.y,Gs.x,0,-Vs.y,Vs.x,0,-pr.y,pr.x,0];return $u(t,fa,pa,ma,jc)?(Kc.crossVectors(Gs,Vs),t=[Kc.x,Kc.y,Kc.z],$u(t,fa,pa,ma,jc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_s),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_s=[new I,new I,new I,new I,new I,new I,new I,new I],Ii=new I,Xc=new ci,fa=new I,pa=new I,ma=new I,Gs=new I,Vs=new I,pr=new I,bo=new I,jc=new I,Kc=new I,mr=new I,Xx=[1,0,0,0,1,0,0,0,1];function $u(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){mr.fromArray(i,r);let o=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),c=e.dot(mr),l=t.dot(mr),h=n.dot(mr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var fn=new I,Yc=new he,jx=0,an=class extends ns{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zd,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=e!==void 0?Gh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yc.fromBufferAttribute(this,t),Yc.applyMatrix3(e),this.setXY(t,Yc.x,Yc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ef(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tf(e,this.array)}};var Mr=class extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sr=class extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Fe=class extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}},Kx=new ci,xo=new I,Qu=new I,Zn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Kx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xo.subVectors(e,this.center);let t=xo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xo.copy(e.center).add(Qu)),this.expandByPoint(xo.copy(e.center).sub(Qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yx=0,pi=new ze,ed=new Kt,ga=new I,ai=new ci,vo=new ci,Zi=new I,Jc=new I,Zc=new I,ct=class i extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xx(e)?Sr:Mr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return ed.lookAt(e),ed.updateMatrix(),this.applyMatrix4(ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ga).negate(),this.translate(ga.x,ga.y,ga.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Fe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Jc.addVectors(this.boundingBox.min,ai.min),Zc.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Jc),this.boundingBox.expandByPoint(Zc)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];vo.setFromBufferAttribute(o),this.morphTargetsRelative?(Jc.addVectors(ai.min,vo.min),Zc.addVectors(ai.max,vo.max),ai.expandByPoint(Jc),ai.expandByPoint(Zc)):(ai.expandByPoint(vo.min),ai.expandByPoint(vo.max))}ai.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Zi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Zi.fromBufferAttribute(o,l),c&&(ga.fromBufferAttribute(e,l),Zi.add(ga)),s=Math.max(s,n.distanceToSquared(Zi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new an(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new I,c[C]=new I;let h=new I,u=new I,d=new I,f=new he,m=new he,b=new he,g=new I,p=new I;function x(C,R,P){l[C]=l[R]=l[P]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,R),b.fromBufferAttribute(r,P),u.sub(h),d.sub(h),m.sub(f),b.sub(f);let L=1/(m.x*b.y-b.x*m.y);isFinite(L)&&(g.copy(u).multiplyScalar(b.y).addScaledVector(d,-m.y).multiplyScalar(L),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-b.x).multiplyScalar(L),o[C].add(g),o[R].add(g),o[P].add(g),c[C].add(p),c[R].add(p),c[P].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,R=y.length;C<R;++C){let P=y[C],L=P.start,F=P.count;for(let k=L,G=Math.min(e.count,L+F);k<G;k+=3)x(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let _=new I,T=new I,M=new I,v=new I;function w(C){M.fromBufferAttribute(s,C),v.copy(M);let R=o[C];_.copy(R),_.sub(M.multiplyScalar(M.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(v.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(v,_).normalize()),T.crossVectors(v,R);let L=T.dot(c[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,L)}for(let C=0,R=n.count;C<R;++C)l[C]&&w(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zi.fromBufferAttribute(e,t),Zi.normalize(),e.setXYZ(t,Zi.x,Zi.y,Zi.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new an(d,h,u)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zd,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Mm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Bi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var qn=new I,Xs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Gh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Fo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ef(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tf(e,this.data.array)}},td=new I,Jx=new I,Zx=new ot,Li=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=td.subVectors(n,t).cross(Jx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(td),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zx.getNormalMatrix(e),s=this.coplanarPoint(td).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$x=0,Dn=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=qa,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Id,this.blendDst=Ld,this.blendEquation=Or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=D0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=El,this.stencilZFail=El,this.stencilZPass=El,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Na=class extends Dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ba,_o=new I,xa=new I,va=new I,_a=new he,yo=new he,W0=new ze,$c=new I,Mo=new I,Qc=new I,Sm=new he,nd=new he,wm=new he,ko=class extends Kt{constructor(e=new Na){if(super(),this.isSprite=!0,this.type="Sprite",ba===void 0){ba=new ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wr(t,5);ba.setIndex([0,1,2,0,2,3]),ba.setAttribute("position",new Xs(n,3,0,!1)),ba.setAttribute("uv",new Xs(n,2,3,!1))}this.geometry=ba,this.material=e,this.center=new he(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&et('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xa.setFromMatrixScale(this.matrixWorld),W0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),va.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xa.multiplyScalar(-va.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;el($c.set(-.5,-.5,0),va,a,xa,s,r),el(Mo.set(.5,-.5,0),va,a,xa,s,r),el(Qc.set(.5,.5,0),va,a,xa,s,r),Sm.set(0,0),nd.set(1,0),wm.set(1,1);let o=e.ray.intersectTriangle($c,Mo,Qc,!1,_o);if(o===null&&(el(Mo.set(-.5,.5,0),va,a,xa,s,r),nd.set(0,1),o=e.ray.intersectTriangle($c,Qc,Mo,!1,_o),o===null))return;let c=e.ray.origin.distanceTo(_o);c<e.near||c>e.far||t.push({distance:c,point:_o.clone(),uv:Da.getInterpolation(_o,$c,Mo,Qc,Sm,nd,wm,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function el(i,e,t,n,s,r){_a.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(yo.x=r*_a.x-s*_a.y,yo.y=s*_a.x+r*_a.y):yo.copy(_a),i.copy(e),i.x+=yo.x,i.y+=yo.y,i.applyMatrix4(W0)}var ys=new I,id=new I,tl=new I,nl=new I,Tr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ys.copy(this.origin).addScaledVector(this.direction,t),ys.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){id.copy(e).add(t).multiplyScalar(.5),tl.copy(t).sub(e).normalize(),nl.copy(this.origin).sub(id);let r=e.distanceTo(t)*.5,a=-this.direction.dot(tl),o=nl.dot(this.direction),c=-nl.dot(tl),l=nl.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(id).addScaledVector(tl,d),f}intersectSphere(e,t){if(e.radius<0)return null;ys.subVectors(e.center,this.origin);let n=ys.dot(this.direction),s=ys.dot(ys)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ys)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,b=t.y-a.y,g=t.z-a.z,p=n.x-a.x,x=n.y-a.y,y=n.z-a.z,_=Math.abs(c),T=Math.abs(l),M=Math.abs(h),v,w,C,R,P,L,F,k,G,X,O,ie;if(_>=T&&_>=M?(C=c,L=u,G=m,ie=p,c>=0?(v=l,w=h,R=d,P=f,F=b,k=g,X=x,O=y):(v=h,w=l,R=f,P=d,F=g,k=b,X=y,O=x)):T>=M?(C=l,L=d,G=b,ie=x,l>=0?(v=h,w=c,R=f,P=u,F=g,k=m,X=y,O=p):(v=c,w=h,R=u,P=f,F=m,k=g,X=p,O=y)):(C=h,L=f,G=g,ie=y,h>=0?(v=c,w=l,R=u,P=d,F=m,k=b,X=p,O=x):(v=l,w=c,R=d,P=u,F=b,k=m,X=x,O=p)),C===0)return null;let V=v/C,Q=w/C,se=1/C,xe=R-V*L,We=P-Q*L,ee=F-V*G,Se=k-Q*G,De=X-V*ie,He=O-Q*ie,Ee=De*Se-He*ee,qe=xe*He-We*De,pe=ee*We-Se*xe;if(s){if(Ee<0||qe<0||pe<0)return null}else if((Ee<0||qe<0||pe<0)&&(Ee>0||qe>0||pe>0))return null;let le=Ee+qe+pe;if(le===0)return null;let ve=se*(Ee*L+qe*G+pe*ie);return(le>0?ve<0:ve>0)?null:this.at(ve/le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$n=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tm=new ze,gr=new Tr,il=new Zn,Em=new I,sl=new I,rl=new I,al=new I,Am=new I,Rm=new I,Cm=new I,ol=new he,cl=new he,ll=new he,sd=new xt,hl=new xt,Pm=new I,ul=new I,Ye=class extends Kt{constructor(e=new ct,t=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){hl.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(sd.fromBufferAttribute(a[l],t),o?hl.addScaledVector(sd,u):hl.addScaledVector(sd.sub(n),u))}n.add(hl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(r),gr.copy(e.ray).recast(e.near),!(il.containsPoint(gr.origin)===!1&&(gr.intersectSphere(il,Em)===null||gr.origin.distanceToSquared(Em)>(e.far-e.near)**2))&&(Tm.copy(r).invert(),gr.copy(e.ray).applyMatrix4(Tm),!(n.boundingBox!==null&&gr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=x,T=y;_<T;_+=3){let M=o.getX(_),v=o.getX(_+1),w=o.getX(_+2);s=dl(this,p,e,n,l,h,u,M,v,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let x=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);s=dl(this,a,e,n,l,h,u,x,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=x,T=y;_<T;_+=3){let M=_,v=_+1,w=_+2;s=dl(this,p,e,n,l,h,u,M,v,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let x=g,y=g+1,_=g+2;s=dl(this,a,e,n,l,h,u,x,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Qx(i,e,t,n,s,r,a,o){let c;if(e.side===Rn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===os,o),c===null)return null;ul.copy(o),ul.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ul);return l<t.near||l>t.far?null:{distance:l,point:ul.clone(),object:i}}function dl(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,sl),i.getVertexAttribute("position",c,rl),i.getVertexAttribute("position",l,al);let h=Qx(i,e,t,n,sl,rl,al,Pm);if(h){let u=new I;Da.getBarycoord(Pm,sl,rl,al,u),s&&(i.getVertexAttribute("uv",o,ol),i.getVertexAttribute("uv",c,cl),i.getVertexAttribute("uv",l,ll),h.uv=new he().addScaledVector(ol,u.x).addScaledVector(cl,u.y).addScaledVector(ll,u.z)),r&&(i.getVertexAttribute("uv1",o,ol),i.getVertexAttribute("uv1",c,cl),i.getVertexAttribute("uv1",l,ll),h.uv1=new he().addScaledVector(ol,u.x).addScaledVector(cl,u.y).addScaledVector(ll,u.z)),a&&(i.getVertexAttribute("normal",o,Am),i.getVertexAttribute("normal",c,Rm),i.getVertexAttribute("normal",l,Cm),h.normal=new I().addScaledVector(Am,u.x).addScaledVector(Rm,u.y).addScaledVector(Cm,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new I,materialIndex:0};Da.getNormal(sl,rl,al,d.normal),h.face=d,h.barycoord=u}return h}var So=new xt,Im=new xt,Lm=new xt,Dm=new xt,wo=new xt,fl=new I,rd=new Zn,Nm=new ze,ad=new Tr,Bo=class extends Ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fd,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ci),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fl),this.boundingBox.expandByPoint(fl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fl),this.boundingSphere.expandByPoint(fl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rd.copy(this.boundingSphere),rd.applyMatrix4(s),e.ray.intersectsSphere(rd)!==!1&&(Nm.copy(s).invert(),ad.copy(e.ray).applyMatrix4(Nm),!(this.boundingBox!==null&&ad.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ad)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(wo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,wo),n.x=wo.x,n.y=wo.y,n.z=wo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===C0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Im.fromBufferAttribute(s.attributes.skinIndex,e),Lm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(So.copy(t),t.set(0,0,0,0)):(So.set(t.x,t.y,t.z,1),t.set(0,0,0)),So.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Lm.getComponent(r);if(a!==0){let o=Im.getComponent(r);Dm.copy(So).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Dm,a)}}return t.isVector4&&(t.w=So.w),t.applyMatrix4(this.bindMatrixInverse)}},Fa=class extends Kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ts=class extends pn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Ft,h=Ft,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fm=new ze,ev=new ze,zo=class i{constructor(e=[],t=[]){this.uuid=Bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:ev;Fm.multiplyMatrices(o,t[r]),Fm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ts(t,e,e,Xn,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ke("Skeleton: No bone found with UUID:",r),a=new Fa),this.bones.push(a),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},En=class extends an{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ya=new ze,Um=new ze,pl=[],Om=new ci,tv=new ze,To=new Ye,Eo=new Zn,Di=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new En(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ya),Om.copy(e.boundingBox).applyMatrix4(ya),this.boundingBox.union(Om)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ya),Eo.copy(e.boundingSphere).applyMatrix4(ya),this.boundingSphere.union(Eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),e.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ya),Um.multiplyMatrices(n,ya),To.matrixWorld=Um,To.raycast(e,pl);for(let a=0,o=pl.length;a<o;a++){let c=pl[a];c.instanceId=r,c.object=this,t.push(c)}pl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new En(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ts(new Float32Array(s*this.count),s,this.count,ch,Un));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},br=new Zn,nv=new he(.5,.5),ml=new I,js=class{constructor(e=new Li,t=new Li,n=new Li,s=new Li,r=new Li,a=new Li){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],b=r[9],g=r[10],p=r[11],x=r[12],y=r[13],_=r[14],T=r[15];if(s[0].setComponents(l-a,f-h,p-m,T-x).normalize(),s[1].setComponents(l+a,f+h,p+m,T+x).normalize(),s[2].setComponents(l+o,f+u,p+b,T+y).normalize(),s[3].setComponents(l-o,f-u,p-b,T-y).normalize(),n)s[4].setComponents(c,d,g,_).normalize(),s[5].setComponents(l-c,f-d,p-g,T-_).normalize();else if(s[4].setComponents(l-c,f-d,p-g,T-_).normalize(),t===mi)s[5].setComponents(l+c,f+d,p+g,T+_).normalize();else if(t===Ra)s[5].setComponents(c,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){br.center.set(0,0,0);let t=nv.distanceTo(e.center);return br.radius=.7071067811865476+t,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ml.x=s.normal.x>0?e.max.x:e.min.x,ml.y=s.normal.y>0?e.max.y:e.min.y,ml.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ml)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},km=new ze,Ol=class i{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];km.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new js),n[s].setFromProjectionMatrix(km,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new js),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ua=class extends Dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},kl=new I,Bl=new I,Bm=new ze,Ao=new Tr,gl=new Zn,od=new I,zm=new I,Er=class extends Kt{constructor(e=new ct,t=new Ua){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)kl.fromBufferAttribute(t,s-1),Bl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=kl.distanceTo(Bl);e.setAttribute("lineDistance",new Fe(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(s),gl.radius+=r,e.ray.intersectsSphere(gl)===!1)return;Bm.copy(s).invert(),Ao.copy(e.ray).applyMatrix4(Bm);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let b=f,g=m-1;b<g;b+=l){let p=h.getX(b),x=h.getX(b+1),y=bl(this,e,Ao,c,p,x,b);y&&t.push(y)}if(this.isLineLoop){let b=h.getX(m-1),g=h.getX(f),p=bl(this,e,Ao,c,b,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let b=f,g=m-1;b<g;b+=l){let p=bl(this,e,Ao,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=bl(this,e,Ao,c,m-1,f,m-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bl(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(kl.fromBufferAttribute(o,s),Bl.fromBufferAttribute(o,r),t.distanceSqToSegment(kl,Bl,od,zm)>n)return;od.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(od);if(!(l<e.near||l>e.far))return{distance:l,point:zm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Hm=new I,Gm=new I,Ho=class extends Er{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Hm.fromBufferAttribute(t,s),Gm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Hm.distanceTo(Gm);e.setAttribute("lineDistance",new Fe(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Go=class extends Er{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Oa=class extends Dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vm=new ze,xd=new Tr,xl=new Zn,vl=new I,Ar=class extends Kt{constructor(e=new ct,t=new Oa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(s),xl.radius+=r,e.ray.intersectsSphere(xl)===!1)return;Vm.copy(s).invert(),xd.copy(e.ray).applyMatrix4(Vm);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,b=f;m<b;m++){let g=l.getX(m);vl.fromBufferAttribute(u,g),Wm(vl,g,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,b=f;m<b;m++)vl.fromBufferAttribute(u,m),Wm(vl,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wm(i,e,t,n,s,r,a){let o=xd.distanceSqToPoint(i);if(o<t){let c=new I;xd.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Vo=class extends pn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Ft,this.minFilter=Ft,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this}};var Wo=class extends pn{constructor(e=[],t=Ns,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ni=class extends pn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Es=class extends pn{constructor(e,t,n=Oi,s,r,a,o=Ft,c=Ft,l,h=ts,u=1){if(h!==ts&&h!==cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qo=class extends Es{constructor(e,t=Oi,n=Ns,s,r,a=Ft,o=Ft,c,l=ts){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xo=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bi=class i extends ct{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2));function m(b,g,p,x,y,_,T,M,v,w,C){let R=_/v,P=T/w,L=_/2,F=T/2,k=M/2,G=v+1,X=w+1,O=0,ie=0,V=new I;for(let Q=0;Q<X;Q++){let se=Q*P-F;for(let xe=0;xe<G;xe++){let We=xe*R-L;V[b]=We*x,V[g]=se*y,V[p]=k,l.push(V.x,V.y,V.z),V[b]=0,V[g]=0,V[p]=M>0?1:-1,h.push(V.x,V.y,V.z),u.push(xe/v),u.push(1-Q/w),O+=1}}for(let Q=0;Q<w;Q++)for(let se=0;se<v;se++){let xe=d+se+G*Q,We=d+se+G*(Q+1),ee=d+(se+1)+G*(Q+1),Se=d+(se+1)+G*Q;c.push(xe,We,Se),c.push(We,ee,Se),ie+=6}o.addGroup(f,ie,C),f+=ie,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},jo=class i extends ct{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,m=n*2+r,b=s+1,g=new I,p=new I;for(let x=0;x<=m;x++){let y=0,_=0,T=0,M=0;if(x<=n){let C=x/n,R=C*Math.PI/2;_=-h-e*Math.cos(R),T=e*Math.sin(R),M=-e*Math.cos(R),y=C*u}else if(x<=n+r){let C=(x-n)/r;_=-h+C*t,T=e,M=0,y=u+C*d}else{let C=(x-n-r)/n,R=C*Math.PI/2;_=h+e*Math.sin(R),T=e*Math.cos(R),M=e*Math.sin(R),y=u+d+C*u}let v=Math.max(0,Math.min(1,y/f)),w=0;x===0?w=-.5/s:x===m&&(w=.5/s);for(let C=0;C<=s;C++){let R=C/s,P=R*Math.PI*2,L=Math.sin(P),F=Math.cos(P);p.x=-T*F,p.y=_,p.z=T*L,o.push(p.x,p.y,p.z),g.set(-T*F,M,T*L),g.normalize(),c.push(g.x,g.y,g.z),l.push(R+w,v)}if(x>0){let C=(x-1)*b;for(let R=0;R<s;R++){let P=C+R,L=C+R+1,F=x*b+R,k=x*b+R+1;a.push(P,L,F),a.push(L,k,F)}}}this.setIndex(a),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ko=class i extends ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new I,h=new he;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(o,3)),this.setAttribute("uv",new Fe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Nn=class i extends ct{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,b=[],g=n/2,p=0;x(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(f,2));function x(){let _=new I,T=new I,M=0,v=(t-e)/n;for(let w=0;w<=r;w++){let C=[],R=w/r,P=R*(t-e)+e;for(let L=0;L<=s;L++){let F=L/s,k=F*c+o,G=Math.sin(k),X=Math.cos(k);T.x=P*G,T.y=-R*n+g,T.z=P*X,u.push(T.x,T.y,T.z),_.set(G,v,X).normalize(),d.push(_.x,_.y,_.z),f.push(F,1-R),C.push(m++)}b.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){let R=b[C][w],P=b[C+1][w],L=b[C+1][w+1],F=b[C][w+1];(e>0||C!==0)&&(h.push(R,P,F),M+=3),(t>0||C!==r-1)&&(h.push(P,L,F),M+=3)}l.addGroup(p,M,0),p+=M}function y(_){let T=m,M=new he,v=new I,w=0,C=_===!0?e:t,R=_===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),m++;let P=m;for(let L=0;L<=s;L++){let k=L/s*c+o,G=Math.cos(k),X=Math.sin(k);v.x=C*X,v.y=g*R,v.z=C*G,u.push(v.x,v.y,v.z),d.push(0,R,0),M.x=G*.5+.5,M.y=X*.5*R+.5,f.push(M.x,M.y),m++}for(let L=0;L<s;L++){let F=T+L,k=P+L;_===!0?h.push(k,k+1,F):h.push(k+1,k,F),w+=3}l.addGroup(p,w,_===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ks=class i extends Nn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zl=class i extends ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Fe(r,3)),this.setAttribute("normal",new Fe(r.slice(),3)),this.setAttribute("uv",new Fe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let y=new I,_=new I,T=new I;for(let M=0;M<t.length;M+=3)f(t[M+0],y),f(t[M+1],_),f(t[M+2],T),c(y,_,T,x)}function c(x,y,_,T){let M=T+1,v=[];for(let w=0;w<=M;w++){v[w]=[];let C=x.clone().lerp(_,w/M),R=y.clone().lerp(_,w/M),P=M-w;for(let L=0;L<=P;L++)L===0&&w===M?v[w][L]=C:v[w][L]=C.clone().lerp(R,L/P)}for(let w=0;w<M;w++)for(let C=0;C<2*(M-w)-1;C++){let R=Math.floor(C/2);C%2===0?(d(v[w][R+1]),d(v[w+1][R]),d(v[w][R])):(d(v[w][R+1]),d(v[w+1][R+1]),d(v[w+1][R]))}}function l(x){let y=new I;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(x),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let x=new I;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let _=g(x)/2/Math.PI+.5,T=p(x)/Math.PI+.5;a.push(_,1-T)}m(),u()}function u(){for(let x=0;x<a.length;x+=6){let y=a[x+0],_=a[x+2],T=a[x+4],M=Math.max(y,_,T),v=Math.min(y,_,T);M>.9&&v<.1&&(y<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,y){let _=x*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function m(){let x=new I,y=new I,_=new I,T=new I,M=new he,v=new he,w=new he;for(let C=0,R=0;C<r.length;C+=9,R+=6){x.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),M.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),T.copy(x).add(y).add(_).divideScalar(3);let P=g(T);b(M,R+0,x,P),b(v,R+2,y,P),b(w,R+4,_,P)}}function b(x,y,_,T){T<0&&x.x===1&&(a[y]=x.x-1),_.x===0&&_.z===0&&(a[y]=T/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new he:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],a=[],o=new I,c=new ze;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(dt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(dt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ka=class extends li{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new he){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Hl=class extends ka{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nf(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var qm=new I,Xm=new I,cd=new nf,ld=new nf,hd=new nf,Fn=class extends li{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Xm.subVectors(s[0],s[1]).add(s[0]),l=Xm);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(qm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),m<1e-4&&(m=b),g<1e-4&&(g=b),cd.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,b,g),ld.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,b,g),hd.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,b,g)}else this.curveType==="catmullrom"&&(cd.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ld.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),hd.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(cd.calc(c),ld.calc(c),hd.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function iv(i,e){let t=1-i;return t*t*e}function sv(i,e){return 2*(1-i)*i*e}function rv(i,e){return i*i*e}function Lo(i,e,t,n){return iv(i,e)+sv(i,t)+rv(i,n)}function av(i,e){let t=1-i;return t*t*t*e}function ov(i,e){let t=1-i;return 3*t*t*i*e}function cv(i,e){return 3*(1-i)*i*i*e}function lv(i,e){return i*i*i*e}function Do(i,e,t,n,s){return av(i,e)+ov(i,t)+cv(i,n)+lv(i,s)}var Yo=class extends li{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Do(e,s.x,r.x,a.x,o.x),Do(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gl=class extends li{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Do(e,s.x,r.x,a.x,o.x),Do(e,s.y,r.y,a.y,o.y),Do(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jo=class extends li{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vl=class extends li{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends li{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Lo(e,s.x,r.x,a.x),Lo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends li{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Lo(e,s.x,r.x,a.x),Lo(e,s.y,r.y,a.y),Lo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(jm(o,c.x,l.x,h.x,u.x),jm(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},Wl=Object.freeze({__proto__:null,ArcCurve:Hl,CatmullRomCurve3:Fn,CubicBezierCurve:Yo,CubicBezierCurve3:Gl,EllipseCurve:ka,LineCurve:Jo,LineCurve3:Vl,QuadraticBezierCurve:Zo,QuadraticBezierCurve3:$o,SplineCurve:Qo}),ql=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Wl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ec=class extends ql{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Jo(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Zo(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Yo(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Qo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new ka(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},is=class extends ec{constructor(e){super(e),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ec().fromJSON(s))}return this}};function hv(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=q0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=mv(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<o&&(o=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return tc(r,a,t,o,c,l,0),a}function q0(i,e,t,n,s){let r;if(s===Ev(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Km(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Km(a/n|0,i[a],i[a+1],r);return r&&Ba(r,r.next)&&(ic(r),r=r.next),r}function Rr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ba(t,t.next)||Qt(t.prev,t,t.next)===0)){if(ic(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function tc(i,e,t,n,s,r,a){if(!i)return;!a&&r&&_v(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?dv(i,n,s,r):uv(i)){e.push(c.i,i.i,l.i),ic(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=fv(Rr(i),e),tc(i,e,t,n,s,r,2)):a===2&&pv(i,e,t,n,s,r):tc(Rr(i),e,t,n,s,r,1);break}}}function uv(i){let e=i.prev,t=i,n=i.next;if(Qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Ro(s,o,r,c,a,l,m.x,m.y)&&Qt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function dv(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Qt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),m=Math.min(h,u,d),b=Math.max(o,c,l),g=Math.max(h,u,d),p=vd(f,m,e,t,n),x=vd(b,g,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=x;){if(y.x>=f&&y.x<=b&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Ro(o,h,c,u,l,d,y.x,y.y)&&Qt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=b&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Ro(o,h,c,u,l,d,_.x,_.y)&&Qt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=b&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Ro(o,h,c,u,l,d,y.x,y.y)&&Qt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=b&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Ro(o,h,c,u,l,d,_.x,_.y)&&Qt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function fv(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ba(n,s)&&j0(n,t,t.next,s)&&nc(n,s)&&nc(s,n)&&(e.push(n.i,t.i,s.i),ic(t),ic(t.next),t=i=s),t=t.next}while(t!==i);return Rr(t)}function pv(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sv(a,o)){let c=K0(a,o);a=Rr(a,a.next),c=Rr(c,c.next),tc(a,e,t,n,s,r,0),tc(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function mv(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=q0(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Mv(l))}s.sort(gv);for(let r=0;r<s.length;r++)t=bv(s[r],t);return t}function gv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function bv(i,e){let t=xv(i,e);if(!t)return e;let n=K0(t,i);return Rr(n,n.next),Rr(t,t.next)}function xv(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ba(i,t))return t;do{if(Ba(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&X0(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);nc(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&vv(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function vv(i,e){return Qt(i.prev,i,e.prev)<0&&Qt(e.next,i,i.next)<0}function _v(i,e,t,n){let s=i;do s.z===0&&(s.z=vd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,yv(s)}function yv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function vd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Mv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function X0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ro(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&X0(i,e,t,n,s,r,a,o)}function Sv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!wv(i,e)&&(nc(i,e)&&nc(e,i)&&Tv(i,e)&&(Qt(i.prev,i,e.prev)||Qt(i,e.prev,e))||Ba(i,e)&&Qt(i.prev,i,i.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ba(i,e){return i.x===e.x&&i.y===e.y}function j0(i,e,t,n){let s=yl(Qt(i,e,t)),r=yl(Qt(i,e,n)),a=yl(Qt(t,n,i)),o=yl(Qt(t,n,e));return!!(s!==r&&a!==o||s===0&&_l(i,t,e)||r===0&&_l(i,n,e)||a===0&&_l(t,i,n)||o===0&&_l(t,e,n))}function _l(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function yl(i){return i>0?1:i<0?-1:0}function wv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&j0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function nc(i,e){return Qt(i.prev,i,i.next)<0?Qt(i,e,i.next)>=0&&Qt(i,i.prev,e)>=0:Qt(i,e,i.prev)<0||Qt(i,i.next,e)<0}function Tv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function K0(i,e){let t=_d(i.i,i.x,i.y),n=_d(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Km(i,e,t,n){let s=_d(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ic(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _d(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ev(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var yd=class{static triangulate(e,t,n=2){return hv(e,t,n)}},Qi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ym(e),Jm(n,e);let a=e.length;t.forEach(Ym);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Jm(n,t[c]);let o=yd.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Ym(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Jm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ys=class i extends ct{constructor(e=new is([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Fe(s,3)),this.setAttribute("uv",new Fe(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Av,y,_=!1,T,M,v,w;if(p){y=p.getSpacedPoints(h),_=!0,d=!1;let J=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(h,J),M=new I,v=new I,w=new I}d||(g=0,f=0,m=0,b=0);let C=o.extractPoints(l),R=C.shape,P=C.holes;!Qi.isClockWise(R)&&(R=R.reverse());for(let J=0,re=P.length;J<re;J++){let te=P[J];Qi.isClockWise(te)&&(P[J]=te.reverse())}function F(J){let te=10000000000000001e-36,Me=J[0];for(let ge=1;ge<=J.length;ge++){let ke=ge%J.length,Le=J[ke],Qe=Le.x-Me.x,je=Le.y-Me.y,ut=Qe*Qe+je*je,B=Math.max(Math.abs(Le.x),Math.abs(Le.y),Math.abs(Me.x),Math.abs(Me.y)),Jt=te*B*B;if(ut<=Jt){J.splice(ke,1),ge--;continue}Me=Le}}F(R),P.forEach(F);let k=P.length,G=R;for(let J=0;J<k;J++){let re=P[J];R=R.concat(re)}function X(J,re,te){return re||et("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(re,te)}let O=R.length;function ie(J,re,te){let Me,ge,ke,Le=J.x-re.x,Qe=J.y-re.y,je=te.x-J.x,ut=te.y-J.y,B=Le*Le+Qe*Qe,Jt=Le*ut-Qe*je;if(Math.abs(Jt)>Number.EPSILON){let it=Math.sqrt(B),Ct=Math.sqrt(je*je+ut*ut),W=re.x-Qe/it,ue=re.y+Le/it,oe=te.x-ut/Ct,de=te.y+je/Ct,A=((oe-W)*ut-(de-ue)*je)/(Le*ut-Qe*je);Me=W+Le*A-J.x,ge=ue+Qe*A-J.y;let S=Me*Me+ge*ge;if(S<=2)return new he(Me,ge);ke=Math.sqrt(S/2)}else{let it=!1;Le>Number.EPSILON?je>Number.EPSILON&&(it=!0):Le<-Number.EPSILON?je<-Number.EPSILON&&(it=!0):Math.sign(Qe)===Math.sign(ut)&&(it=!0),it?(Me=-Qe,ge=Le,ke=Math.sqrt(B)):(Me=Le,ge=Qe,ke=Math.sqrt(B/2))}return new he(Me/ke,ge/ke)}let V=[];for(let J=0,re=G.length,te=re-1,Me=J+1;J<re;J++,te++,Me++)te===re&&(te=0),Me===re&&(Me=0),V[J]=ie(G[J],G[te],G[Me]);let Q=[],se,xe=V.concat();for(let J=0,re=k;J<re;J++){let te=P[J];se=[];for(let Me=0,ge=te.length,ke=ge-1,Le=Me+1;Me<ge;Me++,ke++,Le++)ke===ge&&(ke=0),Le===ge&&(Le=0),se[Me]=ie(te[Me],te[ke],te[Le]);Q.push(se),xe=xe.concat(se)}let We;if(g===0)We=Qi.triangulateShape(G,P);else{let J=[],re=[];for(let te=0;te<g;te++){let Me=te/g,ge=f*Math.cos(Me*Math.PI/2),ke=m*Math.sin(Me*Math.PI/2)+b;for(let Le=0,Qe=G.length;Le<Qe;Le++){let je=X(G[Le],V[Le],ke);qe(je.x,je.y,-ge),Me===0&&J.push(je)}for(let Le=0,Qe=k;Le<Qe;Le++){let je=P[Le];se=Q[Le];let ut=[];for(let B=0,Jt=je.length;B<Jt;B++){let it=X(je[B],se[B],ke);qe(it.x,it.y,-ge),Me===0&&ut.push(it)}Me===0&&re.push(ut)}}We=Qi.triangulateShape(J,re)}let ee=We.length,Se=m+b;for(let J=0;J<O;J++){let re=d?X(R[J],xe[J],Se):R[J];_?(v.copy(T.normals[0]).multiplyScalar(re.x),M.copy(T.binormals[0]).multiplyScalar(re.y),w.copy(y[0]).add(v).add(M),qe(w.x,w.y,w.z)):qe(re.x,re.y,0)}for(let J=1;J<=h;J++)for(let re=0;re<O;re++){let te=d?X(R[re],xe[re],Se):R[re];_?(v.copy(T.normals[J]).multiplyScalar(te.x),M.copy(T.binormals[J]).multiplyScalar(te.y),w.copy(y[J]).add(v).add(M),qe(w.x,w.y,w.z)):qe(te.x,te.y,u/h*J)}for(let J=g-1;J>=0;J--){let re=J/g,te=f*Math.cos(re*Math.PI/2),Me=m*Math.sin(re*Math.PI/2)+b;for(let ge=0,ke=G.length;ge<ke;ge++){let Le=X(G[ge],V[ge],Me);qe(Le.x,Le.y,u+te)}for(let ge=0,ke=P.length;ge<ke;ge++){let Le=P[ge];se=Q[ge];for(let Qe=0,je=Le.length;Qe<je;Qe++){let ut=X(Le[Qe],se[Qe],Me);_?qe(ut.x,ut.y+y[h-1].y,y[h-1].x+te):qe(ut.x,ut.y,u+te)}}}De(),He();function De(){let J=s.length/3;if(d){let re=0,te=O*re;for(let Me=0;Me<ee;Me++){let ge=We[Me];pe(ge[2]+te,ge[1]+te,ge[0]+te)}re=h+g*2,te=O*re;for(let Me=0;Me<ee;Me++){let ge=We[Me];pe(ge[0]+te,ge[1]+te,ge[2]+te)}}else{for(let re=0;re<ee;re++){let te=We[re];pe(te[2],te[1],te[0])}for(let re=0;re<ee;re++){let te=We[re];pe(te[0]+O*h,te[1]+O*h,te[2]+O*h)}}n.addGroup(J,s.length/3-J,0)}function He(){let J=s.length/3,re=0;Ee(G,re),re+=G.length;for(let te=0,Me=P.length;te<Me;te++){let ge=P[te];Ee(ge,re),re+=ge.length}n.addGroup(J,s.length/3-J,1)}function Ee(J,re){let te=J.length;for(;--te>=0;){let Me=te,ge=te-1;ge<0&&(ge=J.length-1);for(let ke=0,Le=h+g*2;ke<Le;ke++){let Qe=O*ke,je=O*(ke+1),ut=re+Me+Qe,B=re+ge+Qe,Jt=re+ge+je,it=re+Me+je;le(ut,B,Jt,it)}}}function qe(J,re,te){c.push(J),c.push(re),c.push(te)}function pe(J,re,te){ve(J),ve(re),ve(te);let Me=s.length/3,ge=x.generateTopUV(n,s,Me-3,Me-2,Me-1);we(ge[0]),we(ge[1]),we(ge[2])}function le(J,re,te,Me){ve(J),ve(re),ve(Me),ve(re),ve(te),ve(Me);let ge=s.length/3,ke=x.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);we(ke[0]),we(ke[1]),we(ke[3]),we(ke[1]),we(ke[2]),we(ke[3])}function ve(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function we(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Rv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Wl[s.type]().fromJSON(s)),new i(n,e.options)}},Av={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new he(r,a),new he(o,c),new he(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],b=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new he(a,1-c),new he(l,1-u),new he(d,1-m),new he(b,1-p)]:[new he(o,1-c),new he(h,1-u),new he(f,1-m),new he(g,1-p)]}};function Rv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Cr=class i extends zl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},As=class i extends ct{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=dt(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new I,d=new he,f=new I,m=new I,b=new I,g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,b.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:b.normalize(),c.push(b.x,b.y,b.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),c.push(f.x,f.y,f.z),b.copy(m)}for(let x=0;x<=t;x++){let y=n+x*h*s,_=Math.sin(y),T=Math.cos(y);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*_,u.y=e[M].y,u.z=e[M].x*T,a.push(u.x,u.y,u.z),d.x=x/t,d.y=M/(e.length-1),o.push(d.x,d.y);let v=c[3*M+0]*_,w=c[3*M+1],C=c[3*M+0]*T;l.push(v,w,C)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let _=y+x*e.length,T=_,M=_+e.length,v=_+e.length+1,w=_+1;r.push(T,M,w),r.push(v,w,M)}this.setIndex(r),this.setAttribute("position",new Fe(a,3)),this.setAttribute("uv",new Fe(o,2)),this.setAttribute("normal",new Fe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var en=class i extends ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],m=[],b=[],g=[];for(let p=0;p<h;p++){let x=p*d-a;for(let y=0;y<l;y++){let _=y*u-r;m.push(_,-x,0),b.push(0,0,1),g.push(y/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let y=x+l*p,_=x+l*(p+1),T=x+1+l*(p+1),M=x+1+l*p;f.push(y,_,M),f.push(_,T,M)}this.setIndex(f),this.setAttribute("position",new Fe(m,3)),this.setAttribute("normal",new Fe(b,3)),this.setAttribute("uv",new Fe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var sc=class i extends ct{constructor(e=new is([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Fe(s,3)),this.setAttribute("normal",new Fe(r,3)),this.setAttribute("uv",new Fe(a,2));function l(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,m=d.holes;Qi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let x=m[g];Qi.isClockWise(x)===!0&&(m[g]=x.reverse())}let b=Qi.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let x=m[g];f=f.concat(x)}for(let g=0,p=f.length;g<p;g++){let x=f[g];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let g=0,p=b.length;g<p;g++){let x=b[g],y=x[0]+u,_=x[1]+u,T=x[2]+u;n.push(y,_,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Cv(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Cv(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Fi=class i extends ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new I,d=new I,f=[],m=[],b=[],g=[];for(let p=0;p<=n;p++){let x=[],y=p/n,_=a+y*o,T=e*Math.cos(_),M=Math.sqrt(e*e-T*T),v=0;p===0&&a===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let C=w/t,R=s+C*r;u.x=-M*Math.cos(R),u.y=T,u.z=M*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),g.push(C+v,1-y),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let y=h[p][x+1],_=h[p][x],T=h[p+1][x],M=h[p+1][x+1];(p!==0||a>0)&&f.push(y,_,M),(p!==n-1||c<Math.PI)&&f.push(_,T,M)}this.setIndex(f),this.setAttribute("position",new Fe(m,3)),this.setAttribute("normal",new Fe(b,3)),this.setAttribute("uv",new Fe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var cn=class i extends ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new I,f=new I,m=new I;for(let b=0;b<=n;b++){let g=a+b/n*o;for(let p=0;p<=s;p++){let x=p/s*r;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),l.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(p/s),u.push(b/n)}}for(let b=1;b<=n;b++)for(let g=1;g<=s;g++){let p=(s+1)*b+g-1,x=(s+1)*(b-1)+g-1,y=(s+1)*(b-1)+g,_=(s+1)*b+g;c.push(p,x,_),c.push(x,y,_)}this.setIndex(c),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Qn=class i extends ct{constructor(e=new $o(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,c=new I,l=new he,h=new I,u=[],d=[],f=[],m=[];b(),this.setIndex(m),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(f,2));function b(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),x(),p()}function g(y){h=e.getPointAt(y/t,h);let _=a.normals[y],T=a.binormals[y];for(let M=0;M<=s;M++){let v=M/s*Math.PI*2,w=Math.sin(v),C=-Math.cos(v);c.x=C*_.x+w*T.x,c.y=C*_.y+w*T.y,c.z=C*_.z+w*T.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let T=(s+1)*(y-1)+(_-1),M=(s+1)*y+(_-1),v=(s+1)*y+_,w=(s+1)*(y-1)+_;m.push(T,M,w),m.push(M,v,w)}}function x(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)l.x=y/t,l.y=_/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Wl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Br(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Zm(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Zm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function On(i){let e={};for(let t=0;t<i.length;t++){let n=Br(i[t]);for(let s in n)e[s]=n[s]}return e}function Zm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Pv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var Y0={clone:Br,merge:On},Iv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Iv,this.fragmentShader=Lv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Br(e.uniforms),this.uniformsGroups=Pv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xl=class extends Ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Tt=class extends Dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xc,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zt=class extends Tt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ss=class extends Dn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xc,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=ih,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jl=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=I0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kl=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Co(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Dv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function $m(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Nv(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var rs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yl=class extends rs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:md,endingEnd:md}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gd:r=e,o=2*t-n;break;case bd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case gd:a=e,c=2*n-t;break;case bd:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),b=m*m,g=b*m,p=-d*g+2*d*b-d*m,x=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*b+.5*m,_=f*g-f*b;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+x*a[l+T]+y*a[c+T]+_*a[u+T];return r}},Jl=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Zl=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$l=class extends rs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),b=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*b+a[c+g]*m;return r}let d=o*2,f=e-1;for(let m=0;m!==o;++m){let b=a[l+m],g=a[c+m],p=f*d+m*2,x=u[p],y=u[p+1],_=e*d+m*2,T=h[_],M=h[_+1],v=Uv(n,t,x,T,s);r[m]=J0(v,b,y,M,g)}return r}};function J0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Fv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Uv(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=J0(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Fv(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ei=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qs(t,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qs(e.times,Array),values:qs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Co(e.settings)&&(n.settings={inTangents:qs(e.settings.inTangents,Array),outTangents:qs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $l(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xr:t=this.InterpolantFactoryMethodDiscrete;break;case vr:t=this.InterpolantFactoryMethodLinear;break;case Tl:t=this.InterpolantFactoryMethodSmooth;break;case pd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return vr;case this.InterpolantFactoryMethodSmooth:return Tl;case this.InterpolantFactoryMethodBezier:return pd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Co(this.settings)&&(Qm(this.settings.inTangents,e),Qm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Co(this.settings)&&(e0(this.settings.inTangents,e),e0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){et("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){et("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&_x(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){et("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Tl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let b=t[u+m];if(b!==t[d+m]||b!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Co(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function e0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=vr;var Rs=class extends ei{constructor(e,t,n){super(e,t,n)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=xr;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};rc.prototype.ValueTypeName="color";var Cs=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};Cs.prototype.ValueTypeName="number";var Ql=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)pt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ps=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}};Ps.prototype.ValueTypeName="quaternion";Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends ei{constructor(e,t,n){super(e,t,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=xr;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};Js.prototype.ValueTypeName="vector";var ac=class{constructor(e="",t=-1,n=[],s=P0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Bi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(kv(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ei.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Dv(c);c=$m(c,1,h),l=$m(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Cs(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ov(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Cs;case"vector":case"vector2":case"vector3":case"vector4":return Js;case"color":return rc;case"quaternion":return Ps;case"bool":case"boolean":return Rs;case"string":return Is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function kv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ov(i.type);if(i.times===void 0){let n=[],s=[];Nv(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Co(i.settings)&&(t.settings={inTangents:qs(i.settings.inTangents,Float32Array),outTangents:qs(i.settings.outTangents,Float32Array)}),t}var es={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(t0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!t0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function t0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var eh=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Z0=new eh,as=class{constructor(e){this.manager=e!==void 0?e:Z0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};as.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ms={},Md=class extends Error{constructor(e,t){super(e),this.response=t}},za=class extends as{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=es.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ms[e]!==void 0){Ms[e].push({onLoad:t,onProgress:n,onError:s});return}Ms[e]=[],Ms[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ms[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,b=0,g=new ReadableStream({start(p){x();function x(){u.read().then(({done:y,value:_})=>{if(y)p.close();else{b+=_.byteLength;let T=new ProgressEvent("progress",{lengthComputable:m,loaded:b,total:f});for(let M=0,v=h.length;M<v;M++){let w=h[M];w.onProgress&&w.onProgress(T)}p.enqueue(_),x()}},y=>{p.error(y)})}}});return new Response(g)}else throw new Md(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{es.add(`file:${e}`,l);let h=Ms[e];delete Ms[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Ms[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ms[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ma=new WeakMap,th=class extends as{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=es.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Ma.get(a);u===void 0&&(u=[],Ma.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Ca("img");function c(){h(),t&&t(this);let u=Ma.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Ma.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),es.remove(`image:${e}`);let d=Ma.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}Ma.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),es.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Pr=class extends as{constructor(e){super(e)}load(e,t,n,s){let r=new pn,a=new th(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ir=class extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Lr=class extends Ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ud=new ze,n0=new I,i0=new I,Ha=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;n0.setFromMatrixPosition(e.matrixWorld),t.position.copy(n0),i0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(i0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ud.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ud,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ra||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(ud)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ml=new I,Sl=new pt,$i=new I,oc=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ml,Sl,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,Sl,$i.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ml,Sl,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,Sl,$i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ws=new I,s0=new he,r0=new he,rn=class extends oc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(Po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z),Ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z)}getViewSize(e,t){return this.getViewBounds(e,s0,r0),t.subVectors(r0,s0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Po*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sd=class extends Ha{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=_r*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Dr=class extends Ir{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Sd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},wd=class extends Ha{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0}},Nr=class extends Ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ti=class extends oc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Td=class extends Ha{constructor(){super(new ti(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xi=class extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Td}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ls=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ds=class extends ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var dd=new WeakMap,cc=class extends as{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=es.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{dd.has(a)===!0?(s&&s(dd.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return es.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),dd.set(c,l),es.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});es.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Sa=-90,wa=1,Ga=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Sa,wa,e,t);s.layers=this.layers,this.add(s);let r=new rn(Sa,wa,e,t);r.layers=this.layers,this.add(r);let a=new rn(Sa,wa,e,t);a.layers=this.layers,this.add(a);let o=new rn(Sa,wa,e,t);o.layers=this.layers,this.add(o);let c=new rn(Sa,wa,e,t);c.layers=this.layers,this.add(c);let l=new rn(Sa,wa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},nh=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var rf="\\[\\]\\.:\\/",Bv=new RegExp("["+rf+"]","g"),af="[^"+rf+"]",zv="[^"+rf.replace("\\.","")+"]",Hv=/((?:WC+[\/:])*)/.source.replace("WC",af),Gv=/(WCOD+)?/.source.replace("WCOD",zv),Vv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",af),Wv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",af),qv=new RegExp("^"+Hv+Gv+Vv+Wv+"$"),Xv=["material","materials","bones","map"],wl=["__proto__","constructor","prototype"],Ed=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bv,"")}static parseTrackName(e){let t=qv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(wl.includes(n)||wl.includes(t.objectIndex)||wl.includes(s)||wl.includes(r)){et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;et("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Ed;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iT=new Float32Array(1);var Ad=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var Ss=jv();function jv(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Kv(i){Math.abs(i)>65504&&Ke("DataUtils.toHalfFloat(): Value out of range."),i=dt(i,-65504,65504),Ss.floatView[0]=i;let e=Ss.uint32View[0],t=e>>23&511;return Ss.baseTable[t]+((e&8388607)>>Ss.shiftTable[t])}function Yv(i){let e=i>>10;return Ss.uint32View[0]=Ss.mantissaTable[Ss.offsetTable[e]+(i&1023)]+Ss.exponentTable[e],Ss.floatView[0]}var Va=class{static toHalfFloat(e){return Kv(e)}static fromHalfFloat(e){return Yv(e)}};function of(i,e,t,n){let s=Jv(n);switch(t){case qd:return i*e;case ch:return i*e/s.components*s.byteLength;case lh:return i*e/s.components*s.byteLength;case Qs:return i*e*2/s.components*s.byteLength;case hh:return i*e*2/s.components*s.byteLength;case Xd:return i*e*3/s.components*s.byteLength;case Xn:return i*e*4/s.components*s.byteLength;case uh:return i*e*4/s.components*s.byteLength;case uc:case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fc:case pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fh:case mh:return Math.max(i,16)*Math.max(e,8)/4;case dh:case ph:return Math.max(i,8)*Math.max(e,8)/2;case gh:case bh:case vh:case _h:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xh:case mc:case yh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case wh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Th:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ah:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ch:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ph:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Dh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Uh:case Oh:case kh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bh:case zh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case gc:case Hh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jv(i){switch(i){case ni:case Hd:return{byteLength:1,components:1};case ja:case Gd:case xn:return{byteLength:2,components:1};case ah:case oh:return{byteLength:2,components:4};case Oi:case rh:case Un:return{byteLength:4,components:1};case Vd:case Wd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vg(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function $v(i){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let b=d[f],g=d[m];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++f,d[f]=g)}d.length=f+1;for(let m=0,b=d.length;m<b;m++){let g=d[m];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Qv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e_=`#ifdef USE_ALPHAHASH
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
#endif`,t_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r_=`#ifdef USE_AOMAP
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
#endif`,a_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o_=`#ifdef USE_BATCHING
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
#endif`,c_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d_=`#ifdef USE_IRIDESCENCE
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
#endif`,f_=`#ifdef USE_BUMPMAP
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
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,v_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,__=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,M_=`#define PI 3.141592653589793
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
} // validated`,S_=`vec3 transformedNormal = objectNormal;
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
#endif`,w_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R_="gl_FragColor = linearToOutputTexel( gl_FragColor );",C_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P_=`#ifdef USE_ENVMAP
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
#endif`,I_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L_=`#ifdef USE_ENVMAP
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
#endif`,D_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N_=`#ifdef USE_ENVMAP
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
#endif`,F_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B_=`#ifdef USE_GRADIENTMAP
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
}`,z_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,W_=`#ifdef USE_ANISOTROPY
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
#endif`,q_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y_=`PhysicalMaterial material;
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
#endif`,J_=`uniform sampler2D dfgLUT;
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
}`,Z_=`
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
#endif`,$_=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ey=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ty=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ny=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ry=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ay=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cy=`#if defined( USE_POINTS_UV )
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
#endif`,ly=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dy=`#if defined( USE_MORPHCOLORS )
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
#endif`,fy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,py=`#ifdef USE_MORPHTARGETS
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
#endif`,my=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yy=`#ifdef USE_NORMALMAP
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
#endif`,My=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ty=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ey=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ay=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ry=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Py=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Iy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ly=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Oy=`float getShadowMask() {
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
}`,ky=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,zy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hy=`#ifdef USE_SKINNING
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
#endif`,Gy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xy=`#ifdef USE_TRANSMISSION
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
#endif`,jy=`#ifdef USE_TRANSMISSION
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qy=`uniform sampler2D t2D;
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`uniform float backgroundBlurriness;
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`#include <common>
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
}`,r1=`#if DEPTH_PACKING == 3200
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
}`,a1=`#define DISTANCE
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
}`,o1=`#define DISTANCE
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`uniform float scale;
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
}`,u1=`uniform vec3 diffuse;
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
}`,d1=`#include <common>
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
}`,f1=`uniform vec3 diffuse;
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define LAMBERT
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
}`,g1=`#define MATCAP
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
}`,b1=`#define MATCAP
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
}`,x1=`#define NORMAL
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
}`,v1=`#define NORMAL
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
}`,_1=`#define PHONG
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
}`,y1=`#define PHONG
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
}`,M1=`#define STANDARD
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
}`,S1=`#define STANDARD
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
}`,w1=`#define TOON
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
}`,T1=`#define TOON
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
}`,E1=`uniform float size;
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
}`,A1=`uniform vec3 diffuse;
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
}`,R1=`#include <common>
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
}`,C1=`uniform vec3 color;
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
}`,P1=`uniform float rotation;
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
}`,I1=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:Qv,alphahash_pars_fragment:e_,alphamap_fragment:t_,alphamap_pars_fragment:n_,alphatest_fragment:i_,alphatest_pars_fragment:s_,aomap_fragment:r_,aomap_pars_fragment:a_,batching_pars_vertex:o_,batching_vertex:c_,begin_vertex:l_,beginnormal_vertex:h_,bsdfs:u_,iridescence_fragment:d_,bumpmap_pars_fragment:f_,clipping_planes_fragment:p_,clipping_planes_pars_fragment:m_,clipping_planes_pars_vertex:g_,clipping_planes_vertex:b_,color_fragment:x_,color_pars_fragment:v_,color_pars_vertex:__,color_vertex:y_,common:M_,defaultnormal_vertex:S_,displacementmap_pars_vertex:w_,displacementmap_vertex:T_,emissivemap_fragment:E_,emissivemap_pars_fragment:A_,colorspace_fragment:R_,colorspace_pars_fragment:C_,envmap_fragment:P_,envmap_common_pars_fragment:I_,envmap_pars_fragment:L_,envmap_pars_vertex:D_,envmap_physical_pars_fragment:W_,envmap_vertex:N_,fog_vertex:F_,fog_pars_vertex:U_,fog_fragment:O_,fog_pars_fragment:k_,gradientmap_pars_fragment:B_,lightmap_pars_fragment:z_,lights_lambert_fragment:H_,lights_lambert_pars_fragment:G_,lights_pars_begin:V_,lights_toon_fragment:q_,lights_toon_pars_fragment:X_,lights_phong_fragment:j_,lights_phong_pars_fragment:K_,lights_physical_fragment:Y_,lights_physical_pars_fragment:J_,lights_fragment_begin:Z_,lights_fragment_maps:$_,lights_fragment_end:Q_,lightprobes_pars_fragment:ey,logdepthbuf_fragment:ty,logdepthbuf_pars_fragment:ny,logdepthbuf_pars_vertex:iy,logdepthbuf_vertex:sy,map_fragment:ry,map_pars_fragment:ay,map_particle_fragment:oy,map_particle_pars_fragment:cy,metalnessmap_fragment:ly,metalnessmap_pars_fragment:hy,morphinstance_vertex:uy,morphcolor_vertex:dy,morphnormal_vertex:fy,morphtarget_pars_vertex:py,morphtarget_vertex:my,normal_fragment_begin:gy,normal_fragment_maps:by,normal_pars_fragment:xy,normal_pars_vertex:vy,normal_vertex:_y,normalmap_pars_fragment:yy,clearcoat_normal_fragment_begin:My,clearcoat_normal_fragment_maps:Sy,clearcoat_pars_fragment:wy,iridescence_pars_fragment:Ty,opaque_fragment:Ey,packing:Ay,premultiplied_alpha_fragment:Ry,project_vertex:Cy,dithering_fragment:Py,dithering_pars_fragment:Iy,roughnessmap_fragment:Ly,roughnessmap_pars_fragment:Dy,shadowmap_pars_fragment:Ny,shadowmap_pars_vertex:Fy,shadowmap_vertex:Uy,shadowmask_pars_fragment:Oy,skinbase_vertex:ky,skinning_pars_vertex:By,skinning_vertex:zy,skinnormal_vertex:Hy,specularmap_fragment:Gy,specularmap_pars_fragment:Vy,tonemapping_fragment:Wy,tonemapping_pars_fragment:qy,transmission_fragment:Xy,transmission_pars_fragment:jy,uv_pars_fragment:Ky,uv_pars_vertex:Yy,uv_vertex:Jy,worldpos_vertex:Zy,background_vert:$y,background_frag:Qy,backgroundCube_vert:e1,backgroundCube_frag:t1,cube_vert:n1,cube_frag:i1,depth_vert:s1,depth_frag:r1,distance_vert:a1,distance_frag:o1,equirect_vert:c1,equirect_frag:l1,linedashed_vert:h1,linedashed_frag:u1,meshbasic_vert:d1,meshbasic_frag:f1,meshlambert_vert:p1,meshlambert_frag:m1,meshmatcap_vert:g1,meshmatcap_frag:b1,meshnormal_vert:x1,meshnormal_frag:v1,meshphong_vert:_1,meshphong_frag:y1,meshphysical_vert:M1,meshphysical_frag:S1,meshtoon_vert:w1,meshtoon_frag:T1,points_vert:E1,points_frag:A1,shadow_vert:R1,shadow_frag:C1,sprite_vert:P1,sprite_frag:I1},Mc=class extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bi(5,5,5),r=new Ut({name:"CubemapFromEquirect",uniforms:Br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Ur});r.uniforms.tEquirect.value=t;let a=new Ye(s,r),o=t.minFilter;return t.minFilter===vi&&(t.minFilter=on),new Ga(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},qh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ga(1,10,null),this._boxMesh=new Ye(new bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ns||e.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Q0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Q0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xh(i,e,t){return new Mc(i,{minFilter:vi,generateMipmaps:e,type:xn,colorSpace:Tn,depthBuffer:t})}function Ja(i,e,t){return new Ut({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:Rn,blending:Ur,depthTest:!1,depthWrite:!1})}function $0(i){return Ja(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Q0(i){return Ja(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var L1=256,eg=256,D1=512,hf=class{constructor(e){this._cubeMapGenerator=new qh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(vc(6/r),16),L1),o=Math.min(2*a,eg),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Xh(a,!1,!1),n.texture.minFilter=on);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=N1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ns||e.mapping===Zs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(vc(s),eg),D1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function N1(){return Ja("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ue={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},us={basic:{uniforms:On([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:On([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:On([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:On([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:On([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Ne(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:On([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:On([Ue.points,Ue.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:On([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:On([Ue.common,Ue.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:On([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:On([Ue.sprite,Ue.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:On([Ue.common,Ue.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:On([Ue.lights,Ue.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};us.physical={uniforms:On([us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Vh={r:0,b:0,g:0},F1=new ze,_g=new ot;_g.set(-1,0,0,0,1,0,0,0,1);function U1(i,e,t,n,s,r){let a=new Ne(0),o=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,m=null;function b(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let v=M.mapping;(v===Ns||v===Zs||v===$s||v===lc)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(T):M=e.get(M)}return M}function g(T){let M=T.background,v=f.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(T,v));let w=T.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==w){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new hf(i)),v.renderTarget=m.fromTexture(M,w,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function p(T){let M=!1,v=b(T);v===null?y(a,o):v&&v.isColor&&(y(v,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(T,M){let v=b(M);v&&v.isCubeTexture?(l===void 0&&(l=new Ye(new bi(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:Br(us.backgroundCube.uniforms),vertexShader:us.backgroundCube.vertexShader,fragmentShader:us.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(F1.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_g),l.material.toneMapped=bt.getTransfer(v.colorSpace)!==Lt,(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ye(new en(2,2),new Ut({name:"BackgroundMaterial",uniforms:Br(us.background.uniforms),vertexShader:us.background.vertexShader,fragmentShader:us.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=bt.getTransfer(v.colorSpace)!==Lt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function y(T,M){T.getRGB(Vh,sf(i)),t.buffers.color.setClear(Vh.r,Vh.g,Vh.b,M,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,y(a,o)},render:p,addToRenderList:x,dispose:_}}function O1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,L,F,k,G){let X=!1,O=u(P,k,F,L);r!==O&&(r=O,l(r.object)),X=f(P,k,F,G),X&&m(P,k,F,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(P,L,F,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,L,F,k){let G=k.wireframe===!0,X=n[L.id];X===void 0&&(X={},n[L.id]=X);let O=P.isInstancedMesh===!0?P.id:0,ie=X[O];ie===void 0&&(ie={},X[O]=ie);let V=ie[F.id];V===void 0&&(V={},ie[F.id]=V);let Q=V[G];return Q===void 0&&(Q=d(c()),V[G]=Q),Q}function d(P){let L=[],F=[],k=[];for(let G=0;G<t;G++)L[G]=0,F[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:k,object:P,attributes:{},index:null}}function f(P,L,F,k){let G=r.attributes,X=L.attributes,O=0,ie=F.getAttributes();for(let V in ie)if(ie[V].location>=0){let se=G[V],xe=X[V];if(xe===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(xe=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(xe=P.instanceColor)),se===void 0||se.attribute!==xe||xe&&se.data!==xe.data)return!0;O++}return r.attributesNum!==O||r.index!==k}function m(P,L,F,k){let G={},X=L.attributes,O=0,ie=F.getAttributes();for(let V in ie)if(ie[V].location>=0){let se=X[V];se===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(se=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(se=P.instanceColor));let xe={};xe.attribute=se,se&&se.data&&(xe.data=se.data),G[V]=xe,O++}r.attributes=G,r.attributesNum=O,r.index=k}function b(){let P=r.newAttributes;for(let L=0,F=P.length;L<F;L++)P[L]=0}function g(P){p(P,0)}function p(P,L){let F=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;F[P]=1,k[P]===0&&(i.enableVertexAttribArray(P),k[P]=1),G[P]!==L&&(i.vertexAttribDivisor(P,L),G[P]=L)}function x(){let P=r.newAttributes,L=r.enabledAttributes;for(let F=0,k=L.length;F<k;F++)L[F]!==P[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function y(P,L,F,k,G,X,O){O===!0?i.vertexAttribIPointer(P,L,F,G,X):i.vertexAttribPointer(P,L,F,k,G,X)}function _(P,L,F,k){b();let G=k.attributes,X=F.getAttributes(),O=L.defaultAttributeValues;for(let ie in X){let V=X[ie];if(V.location>=0){let Q=G[ie];if(Q===void 0&&(ie==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),ie==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),Q!==void 0){let se=Q.normalized,xe=Q.itemSize,We=e.get(Q);if(We===void 0)continue;let ee=We.buffer,Se=We.type,De=We.bytesPerElement,He=Se===i.INT||Se===i.UNSIGNED_INT||Q.gpuType===rh;if(Q.isInterleavedBufferAttribute){let Ee=Q.data,qe=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,pe=Q.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let le=0;le<V.locationSize;le++)p(V.location+le,Ee.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let le=0;le<V.locationSize;le++)g(V.location+le);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let le=0;le<V.locationSize;le++)y(V.location+le,xe/V.locationSize,Se,se,qe*De,(pe+xe/V.locationSize*le)*De,He)}else{if(Q.isInstancedBufferAttribute){for(let Ee=0;Ee<V.locationSize;Ee++)p(V.location+Ee,Q.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ee=0;Ee<V.locationSize;Ee++)g(V.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Ee=0;Ee<V.locationSize;Ee++)y(V.location+Ee,xe/V.locationSize,Se,se,xe*De,xe/V.locationSize*Ee*De,He)}}else if(O!==void 0){let se=O[ie];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(V.location,se);break;case 3:i.vertexAttrib3fv(V.location,se);break;case 4:i.vertexAttrib4fv(V.location,se);break;default:i.vertexAttrib1fv(V.location,se)}}}}x()}function T(){C();for(let P in n){let L=n[P];for(let F in L){let k=L[F];for(let G in k){let X=k[G];for(let O in X)h(X[O].object),delete X[O];delete k[G]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let L=n[P.id];for(let F in L){let k=L[F];for(let G in k){let X=k[G];for(let O in X)h(X[O].object),delete X[O];delete k[G]}}delete n[P.id]}function v(P){for(let L in n){let F=n[L];for(let k in F){let G=F[k];if(G[P.id]===void 0)continue;let X=G[P.id];for(let O in X)h(X[O].object),delete X[O];delete G[P.id]}}}function w(P){for(let L in n){let F=n[L],k=P.isInstancedMesh===!0?P.id:0,G=F[k];if(G!==void 0){for(let X in G){let O=G[X];for(let ie in O)h(O[ie].object),delete O[ie];delete G[X]}delete F[k],Object.keys(F).length===0&&delete n[L]}}}function C(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:g,disableUnusedAttributes:x}}function k1(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function B1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Xn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let w=v===xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ni&&v!==Un&&!w&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,maxSamples:T,samples:M}}function z1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Li,o=new ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let x=r?0:n,y=x*4,_=p.clippingState||null;c.value=_,_=h(m,d,y,f);for(let T=0;T!==y;++T)_[T]=t[T];p.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=c.value,m!==!0||g===null){let p=f+b*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=f;y!==b;++y,_+=4)a.copy(u[y]).applyMatrix4(x,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var tg=256,H1=3,G1=20,yg=256,Mg=16,V1=3,W1=new I,q1=new Ne,er=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=W1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(q1));let g=new Ga(n,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tg,vc(e))}_fromTexture(e,t){e.mapping===Ns||e.mapping===Zs?this._setSize(e.image.length===0?tg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xh(e,!1,!1),n=Math.log2(e)-H1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=X1(),this._integrationMaterial=j1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Mg);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-V1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(yg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=K1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function X1(){return Ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yg}u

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
	`)}function j1(){return Ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mg}},`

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
	`)}function K1(){return Ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${G1}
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
	`)}function Y1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===$s||f===lc)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let b=new Mc(m.height);return b.fromEquirectangularTexture(i,d),e.set(d,b),d.addEventListener("dispose",l),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===$s||f===lc,b=f===Ns||f===Zs;if(m||b){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new er(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return m&&x&&x.height>0||b&&x&&c(x)?(n===null&&(n=new er(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===$s?d.mapping=Ns:f===lc&&(d.mapping=Zs),d}function c(d){let f=0,m=6;for(let b=0;b<m;b++)d[b]!==void 0&&f++;return f===m}function l(d){let f=d.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function J1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&gi("WebGLRenderer: "+n+" extension not supported."),s}}}function Z1(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let b=r.get(m);b&&(e.remove(b),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(m){let b=m.attributes;for(let g in b)e.update(b[g],i.ARRAY_BUFFER)}function u(m){let b=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let x=b!==null?b.count:g.count-1,y=g.count>=65535?Sr:Mr,_=new y(Math.ceil(x/3)*6,1),T=_.array;if(b!==null){let v=b.array;p=b.version;for(let w=0,C=0;w<x;w+=3){let R=v[w+0],P=v[w+1],L=v[w+2];T[C++]=R,T[C++]=P,T[C++]=P,T[C++]=L,T[C++]=L,T[C++]=R}}else{p=g.version;for(let v=0,w=0;v<x;v+=3){let C=v+0,R=v+1,P=v+2;T[w++]=C,T[w++]=R,T[w++]=R,T[w++]=P,T[w++]=P,T[w++]=C}}_.version=p;let M=r.get(m);M&&e.remove(M),r.set(m,_)}function d(m){let b=r.get(m);if(b){let g=m.index;g!==null&&b.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let b=s[m].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function $1(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let b=0;for(let g=0;g<f;g++)b+=d[g];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Q1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function eM(i,e,t){let n=new WeakMap,s=new xt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let C=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),b===!0&&(y=3);let _=o.attributes.position.count*y,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*T*4*u),v=new Uo(M,_,T,u);v.type=Un,v.needsUpdate=!0;let w=y*4;for(let R=0;R<u;R++){let P=g[R],L=p[R],F=x[R],k=_*T*4*R;for(let G=0;G<P.count;G++){let X=G*w;f===!0&&(s.fromBufferAttribute(P,G),M[k+X+0]=s.x,M[k+X+1]=s.y,M[k+X+2]=s.z,M[k+X+3]=0),m===!0&&(s.fromBufferAttribute(L,G),M[k+X+4]=s.x,M[k+X+5]=s.y,M[k+X+6]=s.z,M[k+X+7]=0),b===!0&&(s.fromBufferAttribute(F,G),M[k+X+8]=s.x,M[k+X+9]=s.y,M[k+X+10]=s.z,M[k+X+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new he(_,T)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function tM(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var nM={[Dd]:"LINEAR_TONE_MAPPING",[Nd]:"REINHARD_TONE_MAPPING",[Fd]:"CINEON_TONE_MAPPING",[Ud]:"ACES_FILMIC_TONE_MAPPING",[kd]:"AGX_TONE_MAPPING",[Bd]:"NEUTRAL_TONE_MAPPING",[Od]:"CUSTOM_TONE_MAPPING"};function iM(i,e,t,n,s,r){let a=new Gt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new ct;h.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Fe([0,2,0,0,2,0],2));let u=new Xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ye(h,u),f=new ti(-1,1,1,-1,0,1),m=null,b=null,g=!1,p,x=null,y=[],_=!1,T=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),c!==null&&c.setSize(M,v);for(let w=0;w<y.length;w++){let C=y[w];C.setSize&&C.setSize(M,v)}},this.setEffects=function(M){y=M,_=y.length>0&&y[0].isRenderPass===!0;let v=a.width,w=a.height;y.length>0&&o===null&&(o=new Gt(v,w,{type:xn,depthBuffer:!1,stencilBuffer:!1}),c=new Gt(v,w,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&y.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new Es(v,w),r===!0&&(l.format=cs,l.type=kr)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<y.length;R++){let P=y[R];P.setSize&&P.setSize(v,w),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(M,v){if(g||M.toneMapping===hi&&y.length===0)return!1;if(x=v,v!==null){let w=v.width,C=v.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return _===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=hi,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=p,g=!0;let v=performance.now(),w=(v-T)/1e3;T=v;let C=a,R=o;for(let P=0;P<y.length;P++){let L=y[P];L.enabled!==!1&&(L.render(M,R,C,w),L.needsSwap!==!1&&(C=R,R=R===o?c:o))}if(m!==M.outputColorSpace||b!==M.toneMapping){m=M.outputColorSpace,b=M.toneMapping,u.defines={},bt.getTransfer(m)===Lt&&(u.defines.SRGB_TRANSFER="");let P=nM[b];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(x),M.render(d,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Sg=new pn,wg=new Es(1,1),Tg=new qo(1),Eg=new Uo,Ag=new Ul,Rg=new Wo,ng=[],ig=[],sg=new Float32Array(16),rg=new Float32Array(9),ag=new Float32Array(4);function Za(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ng[s];if(r===void 0&&(r=new Float32Array(s),ng[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kh(i,e){let t=ig[e];t===void 0&&(t=new Int32Array(e),ig[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function sM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function rM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function aM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function oM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function cM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,n))return;ag.set(n),i.uniformMatrix2fv(this.addr,!1,ag),_n(t,n)}}function lM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,n))return;rg.set(n),i.uniformMatrix3fv(this.addr,!1,rg),_n(t,n)}}function hM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,n))return;sg.set(n),i.uniformMatrix4fv(this.addr,!1,sg),_n(t,n)}}function uM(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function dM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function fM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function pM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function mM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function gM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function bM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function xM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function Yh(i){return i.version===0&&(i.compareFunction=Jd,i.needsUpdate=!0),i}function vM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yh(wg):r=Sg,t.setTexture2D(e||r,s)}function _M(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ag,s)}function yM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yh(Tg):r=Rg,t.setTextureCube(e||r,s)}function MM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Eg,s)}function SM(i){switch(i){case 5126:return sM;case 35664:return rM;case 35665:return aM;case 35666:return oM;case 35674:return cM;case 35675:return lM;case 35676:return hM;case 5124:case 35670:return uM;case 35667:case 35671:return dM;case 35668:case 35672:return fM;case 35669:case 35673:return pM;case 5125:return mM;case 36294:return gM;case 36295:return bM;case 36296:return xM;case 35678:case 36198:case 36298:case 36306:case 35682:return vM;case 35679:case 36299:case 36307:return _M;case 35680:case 36300:case 36308:case 36293:return yM;case 36289:case 36303:case 36311:case 36292:return MM}}function wM(i,e){i.uniform1fv(this.addr,e)}function TM(i,e){let t=Za(e,this.size,2);i.uniform2fv(this.addr,t)}function EM(i,e){let t=Za(e,this.size,3);i.uniform3fv(this.addr,t)}function AM(i,e){let t=Za(e,this.size,4);i.uniform4fv(this.addr,t)}function RM(i,e){let t=Za(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function CM(i,e){let t=Za(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function PM(i,e){let t=Za(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function IM(i,e){i.uniform1iv(this.addr,e)}function LM(i,e){i.uniform2iv(this.addr,e)}function DM(i,e){i.uniform3iv(this.addr,e)}function NM(i,e){i.uniform4iv(this.addr,e)}function FM(i,e){i.uniform1uiv(this.addr,e)}function UM(i,e){i.uniform2uiv(this.addr,e)}function OM(i,e){i.uniform3uiv(this.addr,e)}function kM(i,e){i.uniform4uiv(this.addr,e)}function BM(i,e,t){let n=this.cache,s=e.length,r=Kh(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yh(wg):a=Sg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function zM(i,e,t){let n=this.cache,s=e.length,r=Kh(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ag,r[a])}function HM(i,e,t){let n=this.cache,s=e.length,r=Kh(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yh(Tg):a=Rg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function GM(i,e,t){let n=this.cache,s=e.length,r=Kh(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Eg,r[a])}function VM(i){switch(i){case 5126:return wM;case 35664:return TM;case 35665:return EM;case 35666:return AM;case 35674:return RM;case 35675:return CM;case 35676:return PM;case 5124:case 35670:return IM;case 35667:case 35671:return LM;case 35668:case 35672:return DM;case 35669:case 35673:return NM;case 5125:return FM;case 36294:return UM;case 36295:return OM;case 36296:return kM;case 35678:case 36198:case 36298:case 36306:case 35682:return BM;case 35679:case 36299:case 36307:return zM;case 35680:case 36300:case 36308:case 36293:return HM;case 36289:case 36303:case 36311:case 36292:return GM}}var uf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=SM(t.type)}},df=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=VM(t.type)}},ff=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},cf=/(\w+)(\])?(\[|\.)?/g;function og(i,e){i.seq.push(e),i.map[e.id]=e}function WM(i,e,t){let n=i.name,s=n.length;for(cf.lastIndex=0;;){let r=cf.exec(n),a=cf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){og(t,l===void 0?new uf(o,i,e):new df(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new ff(o),og(t,u)),t=u}}}var Ya=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);WM(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function cg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var qM=37297,XM=0;function jM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var lg=new ot;function KM(i){bt._getMatrix(lg,bt.workingColorSpace,i);let e=`mat3( ${lg.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case No:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+jM(i.getShaderSource(e),o)}else return r}function YM(i,e){let t=KM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var JM={[Dd]:"Linear",[Nd]:"Reinhard",[Fd]:"Cineon",[Ud]:"ACESFilmic",[kd]:"AgX",[Bd]:"Neutral",[Od]:"Custom"};function ZM(i,e){let t=JM[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wh=new I;function $M(){bt.getLuminanceCoefficients(Wh);let i=Wh.x.toFixed(4),e=Wh.y.toFixed(4),t=Wh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yc).join(`
`)}function eS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function yc(i){return i!==""}function ug(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nS=/^[ \t]*#include +<([\w\d./]+)>/gm;function pf(i){return i.replace(nS,iS)}function iS(i,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pf(t)}var sS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fg(i){return i.replace(sS,rS)}function rS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var aS={[Fr]:"SHADOWMAP_TYPE_PCF",[Wa]:"SHADOWMAP_TYPE_VSM"};function oS(i){return aS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cS={[Zs]:"ENVMAP_MODE_REFRACTION"};function lS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hS={[ih]:"ENVMAP_BLENDING_MULTIPLY",[A0]:"ENVMAP_BLENDING_MIX",[R0]:"ENVMAP_BLENDING_ADD"};function uS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":hS[i.combine]||"ENVMAP_BLENDING_NONE"}function dS(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=oS(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=lS(t),u=uS(t),d=QM(t),f=eS(r),m=s.createProgram(),b,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(yc).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(yc).join(`
`),g.length>0&&(g+=`
`)):(b=[pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yc).join(`
`),g=[pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?ft.tonemapping_pars_fragment:"",t.toneMapping!==hi?ZM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,YM("linearToOutputTexel",t.outputColorSpace),$M(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yc).join(`
`)),a=pf(a),a=ug(a,t),a=dg(a,t),o=pf(o),o=ug(o,t),o=dg(o,t),a=fg(a),o=fg(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===$d?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$d?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=p+b+a,y=p+g+o,_=cg(s,s.VERTEX_SHADER,x),T=cg(s,s.FRAGMENT_SHADER,y);s.attachShader(m,_),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(_)||"",F=s.getShaderInfoLog(T)||"",k=P.trim(),G=L.trim(),X=F.trim(),O=!0,ie=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,T);else{let V=hg(s,_,"vertex"),Q=hg(s,T,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+V+`
`+Q)}else k!==""?Ke("WebGLProgram: Program Info Log:",k):(G===""||X==="")&&(ie=!1);ie&&(R.diagnostics={runnable:O,programLog:k,vertexShader:{log:G,prefix:b},fragmentShader:{log:X,prefix:g}})}s.deleteShader(_),s.deleteShader(T),v=new Ya(s,m),w=tS(s,m)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,qM)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=XM++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=T,this}var fS=0,mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gf(e),t.set(e,n)),n}},gf=class{constructor(e){this.id=fS++,this.code=e,this.usedTimes=0}};function pS(i){return i===Qs||i===mc||i===gc}function mS(i,e,t,n,s,r){let a=new Oo,o=new mf,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,w,C,R,P,L){let F=R.fog,k=P.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||G,X),ie=d[v.type],V=n.precision;v.precision!==null&&(V=n.getMaxPrecision(v.precision),V!==v.precision&&Ke("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));let Q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,se=Q!==void 0?Q.length:0,xe=0;k.morphAttributes.position!==void 0&&(xe=1),k.morphAttributes.normal!==void 0&&(xe=2),k.morphAttributes.color!==void 0&&(xe=3);let We,ee,Se,De;if(ie){let Ce=us[ie];We=Ce.vertexShader,ee=Ce.fragmentShader}else{We=v.vertexShader,ee=v.fragmentShader;let Ce=o.getVertexShaderStage(v),lt=o.getFragmentShaderStage(v);o.update(v,Ce,lt),Se=Ce.id,De=lt.id}let He=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),qe=P.isInstancedMesh===!0,pe=P.isBatchedMesh===!0,le=!!v.map,ve=!!v.matcap,we=!!O,J=we&&O.isPMREMTexture===!0,re=!!v.aoMap,te=!!v.lightMap,Me=!!v.bumpMap&&v.wireframe===!1,ge=!!v.normalMap,ke=!!v.displacementMap,Le=!!v.emissiveMap,Qe=!!v.metalnessMap,je=!!v.roughnessMap,ut=v.anisotropy>0,B=v.clearcoat>0,Jt=v.diffuseRoughness>0,it=v.dispersion>0,Ct=v.retroreflectivity>0,W=v.iridescence>0,ue=v.sheen>0,oe=v.transmission>0,de=ut&&!!v.anisotropyMap,A=B&&!!v.clearcoatMap,S=B&&!!v.clearcoatNormalMap,N=B&&!!v.clearcoatRoughnessMap,j=Jt&&!!v.diffuseRoughnessMap,q=W&&!!v.iridescenceMap,ae=W&&!!v.iridescenceThicknessMap,ce=ue&&!!v.sheenColorMap,H=ue&&!!v.sheenRoughnessMap,Z=!!v.specularMap,me=!!v.specularColorMap,Ae=!!v.specularIntensityMap,D=oe&&!!v.transmissionMap,K=oe&&!!v.thicknessMap,fe=!!v.gradientMap,_e=!!v.alphaMap,Te=v.alphaTest>0,Re=!!v.alphaHash,Ze=!!v.extensions,be=hi;v.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(be=i.toneMapping);let tt=J?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Oe={shaderID:ie,shaderType:v.type,shaderName:v.name,vertexShader:We,fragmentShader:ee,defines:v.defines,customVertexShaderID:Se,customFragmentShaderID:De,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:pe,batchingColor:pe&&P._colorsTexture!==null,instancing:qe,instancingColor:qe&&P.instanceColor!==null,instancingMorph:qe&&P.morphTexture!==null,outputColorSpace:He===null?i.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:le,matcap:ve,envMap:we,envMapMode:we&&O.mapping,envMapPMREM:J,envMapMaxLod:J?tt.length-1:null,envMapSize:J?tt[0].width:null,aoMap:re,lightMap:te,bumpMap:Me,normalMap:ge,displacementMap:ke,emissiveMap:Le,normalMapObjectSpace:ge&&v.normalMapType===L0,normalMapTangentSpace:ge&&v.normalMapType===xc,packedNormalMap:ge&&v.normalMapType===xc&&pS(v.normalMap.format),metalnessMap:Qe,roughnessMap:je,anisotropy:ut,anisotropyMap:de,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:N,diffuseRoughness:Jt,diffuseRoughnessMap:j,dispersion:it,retroreflection:Ct,iridescence:W,iridescenceMap:q,iridescenceThicknessMap:ae,sheen:ue,sheenColorMap:ce,sheenRoughnessMap:H,specularMap:Z,specularColorMap:me,specularIntensityMap:Ae,transmission:oe,transmissionMap:D,thicknessMap:K,gradientMap:fe,opaque:v.transparent===!1&&v.blending===qa&&v.alphaToCoverage===!1,alphaMap:_e,alphaTest:Te,alphaHash:Re,combine:v.combine,mapUv:le&&f(v.map.channel),aoMapUv:re&&f(v.aoMap.channel),lightMapUv:te&&f(v.lightMap.channel),bumpMapUv:Me&&f(v.bumpMap.channel),normalMapUv:ge&&f(v.normalMap.channel),displacementMapUv:ke&&f(v.displacementMap.channel),emissiveMapUv:Le&&f(v.emissiveMap.channel),metalnessMapUv:Qe&&f(v.metalnessMap.channel),roughnessMapUv:je&&f(v.roughnessMap.channel),anisotropyMapUv:de&&f(v.anisotropyMap.channel),clearcoatMapUv:A&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:q&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:H&&f(v.sheenRoughnessMap.channel),specularMapUv:Z&&f(v.specularMap.channel),specularColorMapUv:me&&f(v.specularColorMap.channel),specularIntensityMapUv:Ae&&f(v.specularIntensityMap.channel),transmissionMapUv:D&&f(v.transmissionMap.channel),thicknessMapUv:K&&f(v.thicknessMap.channel),alphaMapUv:_e&&f(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ge||ut),vertexNormals:!!k.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!k.attributes.uv&&(le||_e),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||k.attributes.normal===void 0&&ge===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ee,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:xe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:le&&v.map.isVideoTexture===!0&&bt.getTransfer(v.map.colorSpace)===Lt,decodeVideoTextureEmissive:Le&&v.emissiveMap.isVideoTexture===!0&&bt.getTransfer(v.emissiveMap.colorSpace)===Lt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===$t,flipSided:v.side===Rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ze&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&v.extensions.multiDraw===!0||pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function b(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)w.push(C),w.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(g(w,v),p(w,v)),w.push(v.customProgramCacheKey),w.join()}function g(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function p(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let w=d[v.type],C;if(w){let R=us[w];C=Y0.clone(R.uniforms)}else C=v.uniforms;return C}function y(v,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new dS(i,w,v,s),l.push(C),h.set(w,C)),C}function _(v){if(--v.usedTimes===0){let w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:x,acquireProgram:y,releaseProgram:_,releaseShaderCache:T,programs:l,dispose:M}}function gS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function bS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function mg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,b,g,p){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:g,group:p},i[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=m,x.materialVariant=a(d),x.groupOrder=b,x.renderOrder=d.renderOrder,x.z=g,x.group=p),e++,x}function c(d,f,m,b,g,p,x){x.reversedDepth===!0&&(g=-g);let y=o(d,f,m,b,g,p);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):t.push(y)}function l(d,f,m,b,g,p){let x=o(d,f,m,b,g,p);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function h(d,f){t.length>1&&t.sort(d||bS),n.length>1&&n.sort(f||mg),s.length>1&&s.sort(f||mg)}function u(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function xS(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new gg,i.set(n,[a])):s>=r.length?(a=new gg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function vS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ne};break;case"SpotLight":t={position:new I,direction:new I,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function _S(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var yS=0;function MS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function SS(i){let e=new vS,t=_S(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new ze,a=new ze;function o(l){let h=0,u=0,d=0,f=0,m=0,b=0,g=0,p=0,x=0,y=0,_=0,T=0,M=0,v=0,w=0,C=0;l.sort(MS);for(let P=0,L=l.length;P<L;P++){let F=l[P],k=F.color,G=F.intensity,X=F.distance,O=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Qs?O=F.shadow.map.texture:O=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=k.r*G,u+=k.g*G,d+=k.b*G;else if(F.isSunLight){let ie=e.get(F);if(ie.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let V=F.shadow,Q=t.get(F);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=O;let se=V.getViewportCount();for(let xe=0;xe<se;xe++)n.sunShadowMatrix[b+xe]=V.getMatrix(xe),n.sunShadowCascade[b+xe]=V._cascadeData[xe];b+=se,m++}n.sun[f]=ie,f++}else if(F.isDirectionalLight){let ie=e.get(F);if(ie.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let V=F.shadow,Q=t.get(F);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=F.shadow.matrix,T++}n.directional[g]=ie,g++}else if(F.isSpotLight){let ie=e.get(F);ie.position.setFromMatrixPosition(F.matrixWorld),ie.color.copy(k).multiplyScalar(G),ie.distance=X,ie.coneCos=Math.cos(F.angle),ie.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ie.decay=F.decay,n.spot[x]=ie;let V=F.shadow;if(F.map&&(n.spotLightMap[w]=F.map,w++,V.updateMatrices(F),F.castShadow&&C++),n.spotLightMatrix[x]=V.matrix,F.castShadow){let Q=t.get(F);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=O,v++}x++}else if(F.isRectAreaLight){let ie=e.get(F);ie.color.copy(k).multiplyScalar(G),ie.halfWidth.set(F.width*.5,0,0),ie.halfHeight.set(0,F.height*.5,0),n.rectArea[y]=ie,y++}else if(F.isPointLight){let ie=e.get(F);if(ie.color.copy(F.color).multiplyScalar(F.intensity),ie.distance=F.distance,ie.decay=F.decay,F.castShadow){let V=F.shadow,Q=t.get(F);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,Q.shadowCameraNear=V.camera.near,Q.shadowCameraFar=V.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=F.shadow.matrix,M++}n.point[p]=ie,p++}else if(F.isHemisphereLight){let ie=e.get(F);ie.skyColor.copy(F.color).multiplyScalar(G),ie.groundColor.copy(F.groundColor).multiplyScalar(G),n.hemi[_]=ie,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==y||R.hemiLength!==_||R.numSunShadows!==m||R.numDirectionalShadows!==T||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=g,n.spot.length=x,n.rectArea.length=y,n.point.length=p,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=g,R.pointLength=p,R.spotLength=x,R.rectAreaLength=y,R.hemiLength=_,R.numSunShadows=m,R.numDirectionalShadows=T,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=w,n.version=yS++)}function c(l,h){let u=0,d=0,f=0,m=0,b=0,g=0,p=h.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){let _=l[x];if(_.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(p),u++}else if(_.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(_.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let T=n.rectArea[b];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),b++}else if(_.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function bg(i){let e=new SS(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function wS(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new bg(i),e.set(s,[o])):r>=a.length?(o=new bg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var TS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ES=`uniform sampler2D shadow_pass;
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
}`,AS=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],RS=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],xg=new ze,_c=new I,lf=new I;function CS(i,e,t){let n=new js,s=new he,r=new he,a=new xt,o=new jl,c=new Kl,l={},h=t.maxTextureSize,u={[os]:Rn,[Rn]:os,[$t]:$t},d=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:TS,fragmentShader:ES}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ct;m.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ye(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fr;let p=this.type;this.render=function(M,v,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===c0&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fr);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ur),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=p!==this.type;F&&v.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=M.length;k<G;k++){let X=M[k],O=X.shadow;if(O===void 0){Ke("WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let ie=O.getFrameExtents();s.multiply(ie),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,O.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=V,O.map===null||F===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Wa){if(X.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Gt(s.x,s.y,{format:Qs,type:xn,minFilter:on,magFilter:on,generateMipmaps:!1}),O.map.texture.name=X.name+".shadowMap",O.map.depthTexture=new Es(s.x,s.y,Un),O.map.depthTexture.name=X.name+".shadowMapDepth",O.map.depthTexture.format=ts,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ft,O.map.depthTexture.magFilter=Ft}else X.isPointLight?(O.map=new Mc(s.x),O.map.depthTexture=new qo(s.x,Oi)):(O.map=new Gt(s.x,s.y),O.map.depthTexture=new Es(s.x,s.y,Oi)),O.map.depthTexture.name=X.name+".shadowMap",O.map.depthTexture.format=ts,this.type===Fr?(O.map.depthTexture.compareFunction=V?Yd:Kd,O.map.depthTexture.minFilter=on,O.map.depthTexture.magFilter=on):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ft,O.map.depthTexture.magFilter=Ft);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let Q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();X.isPointLight!==!0&&O.updateMatrices(X,w);let se=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let xe=0;xe<Q;xe++){let We=O.getCamera(xe);if(X.isPointLight){let ee=O.camera,Se=O.matrix,De=X.distance||ee.far;De!==ee.far&&(ee.far=De,ee.updateProjectionMatrix()),_c.setFromMatrixPosition(X.matrixWorld),ee.position.copy(_c),lf.copy(ee.position),lf.add(AS[xe]),ee.up.copy(RS[xe]),ee.lookAt(lf),ee.updateMatrixWorld(),Se.makeTranslation(-_c.x,-_c.y,-_c.z),xg.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),O._frustum.setFromProjectionMatrix(xg,ee.coordinateSystem,ee.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(O.map),i.clear());let ee=O.getViewport(xe);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),L.viewport(a)}n=O.getFrustum(xe),_(v,w,We,X,se,this.type)}O.isPointLightShadow!==!0&&this.type===Wa&&x(O,w),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(C,R,P)};function x(M,v){let w=e.update(b);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Gt(s.x,s.y,{format:Qs,type:xn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(v,null,w,d,b,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(v,null,w,f,b,null)}function y(M,v,w,C){let R=null,P=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)R=P;else if(R=w.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let L=R.uuid,F=v.uuid,k=l[L];k===void 0&&(k={},l[L]=k);let G=k[F];G===void 0&&(G=R.clone(),k[F]=G,v.addEventListener("dispose",T)),R=G}if(R.visible=v.visible,R.wireframe=v.wireframe,C===Wa?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=i.properties.get(R);L.light=w}return R}function _(M,v,w,C,R,P){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===Wa)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let k=e.update(M),G=M.material;if(Array.isArray(G)){let X=k.groups;for(let O=0,ie=X.length;O<ie;O++){let V=X[O],Q=G[V.materialIndex];if(Q&&Q.visible){let se=y(M,Q,C,P);M.onBeforeShadow(i,M,v,w,k,se,V),i.renderBufferDirect(w,null,k,se,M,V),M.onAfterShadow(i,M,v,w,k,se,V)}}}else if(G.visible){let X=y(M,G,C,P);M.onBeforeShadow(i,M,v,w,k,X,null),i.renderBufferDirect(w,null,k,X,M,null),M.onAfterShadow(i,M,v,w,k,X,null)}}let F=M.children;for(let k=0,G=F.length;k<G;k++)_(F[k],v,w,C,R,P)}function T(M){M.target.removeEventListener("dispose",T);for(let w in l){let C=l[w],R=M.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function PS(i,e){function t(){let D=!1,K=new xt,fe=null,_e=new xt(0,0,0,0);return{setMask:function(Te){fe!==Te&&!D&&(i.colorMask(Te,Te,Te,Te),fe=Te)},setLocked:function(Te){D=Te},setClear:function(Te,Re,Ze,be,tt){tt===!0&&(Te*=be,Re*=be,Ze*=be),K.set(Te,Re,Ze,be),_e.equals(K)===!1&&(i.clearColor(Te,Re,Ze,be),_e.copy(K))},reset:function(){D=!1,fe=null,_e.set(-1,0,0,0)}}}function n(){let D=!1,K=!1,fe=null,_e=null,Te=null;return{setReversed:function(Re){if(K!==Re){let Ze=e.get("EXT_clip_control");Re?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),K=Re;let be=Te;Te=null,this.setClear(be)}},getReversed:function(){return K},setTest:function(Re){Re?Ee(i.DEPTH_TEST):qe(i.DEPTH_TEST)},setMask:function(Re){fe!==Re&&!D&&(i.depthMask(Re),fe=Re)},setFunc:function(Re){if(K&&(Re=G0[Re]),_e!==Re){switch(Re){case Al:i.depthFunc(i.NEVER);break;case Rl:i.depthFunc(i.ALWAYS);break;case Cl:i.depthFunc(i.LESS);break;case Ea:i.depthFunc(i.LEQUAL);break;case Pl:i.depthFunc(i.EQUAL);break;case Il:i.depthFunc(i.GEQUAL);break;case Ll:i.depthFunc(i.GREATER);break;case Dl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Re}},setLocked:function(Re){D=Re},setClear:function(Re){Te!==Re&&(Te=Re,K&&(Re=1-Re),i.clearDepth(Re))},reset:function(){D=!1,fe=null,_e=null,Te=null,K=!1}}}function s(){let D=!1,K=null,fe=null,_e=null,Te=null,Re=null,Ze=null,be=null,tt=null;return{setTest:function(Oe){D||(Oe?Ee(i.STENCIL_TEST):qe(i.STENCIL_TEST))},setMask:function(Oe){K!==Oe&&!D&&(i.stencilMask(Oe),K=Oe)},setFunc:function(Oe,Ce,lt){(fe!==Oe||_e!==Ce||Te!==lt)&&(i.stencilFunc(Oe,Ce,lt),fe=Oe,_e=Ce,Te=lt)},setOp:function(Oe,Ce,lt){(Re!==Oe||Ze!==Ce||be!==lt)&&(i.stencilOp(Oe,Ce,lt),Re=Oe,Ze=Ce,be=lt)},setLocked:function(Oe){D=Oe},setClear:function(Oe){tt!==Oe&&(i.clearStencil(Oe),tt=Oe)},reset:function(){D=!1,K=null,fe=null,_e=null,Te=null,Re=null,Ze=null,be=null,tt=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],b=null,g=!1,p=null,x=null,y=null,_=null,T=null,M=null,v=null,w=new Ne(0,0,0),C=0,R=!1,P=null,L=null,F=null,k=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,ie=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=ie>=1):V.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=ie>=2);let Q=null,se={},xe=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),ee=new xt().fromArray(xe),Se=new xt().fromArray(We);function De(D,K,fe,_e){let Te=new Uint8Array(4),Re=i.createTexture();i.bindTexture(D,Re),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<fe;Ze++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(K+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Re}let He={};He[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),He[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),He[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ee(i.DEPTH_TEST),a.setFunc(Ea),ge(!1),ke(Rd),Ee(i.CULL_FACE),te(Ur);function Ee(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function qe(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function pe(D,K){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===K&&d[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),d[i.DRAW_FRAMEBUFFER]=K,d[i.READ_FRAMEBUFFER]=K,!0):d[D]===K?!1:(i.bindFramebuffer(D,K),d[D]=K,!0)}function le(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function ve(D,K){let fe=m,_e=!1;if(D){fe=f.get(K),fe===void 0&&(fe=[],f.set(K,fe));let Te=D.textures;if(fe.length!==Te.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Ze=Te.length;Re<Ze;Re++)fe[Re]=i.COLOR_ATTACHMENT0+Re;fe.length=Te.length,_e=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,_e=!0);_e&&i.drawBuffers(fe)}function we(D){return b!==D?(i.useProgram(D),b=D,!0):!1}let J={[Or]:i.FUNC_ADD,[h0]:i.FUNC_SUBTRACT,[u0]:i.FUNC_REVERSE_SUBTRACT};J[d0]=i.MIN,J[f0]=i.MAX;let re={[p0]:i.ZERO,[m0]:i.ONE,[g0]:i.SRC_COLOR,[Id]:i.SRC_ALPHA,[M0]:i.SRC_ALPHA_SATURATE,[_0]:i.DST_COLOR,[x0]:i.DST_ALPHA,[b0]:i.ONE_MINUS_SRC_COLOR,[Ld]:i.ONE_MINUS_SRC_ALPHA,[y0]:i.ONE_MINUS_DST_COLOR,[v0]:i.ONE_MINUS_DST_ALPHA,[S0]:i.CONSTANT_COLOR,[w0]:i.ONE_MINUS_CONSTANT_COLOR,[T0]:i.CONSTANT_ALPHA,[E0]:i.ONE_MINUS_CONSTANT_ALPHA};function te(D,K,fe,_e,Te,Re,Ze,be,tt,Oe){if(D===Ur){g===!0&&(qe(i.BLEND),g=!1);return}if(g===!1&&(Ee(i.BLEND),g=!0),D!==l0){if(D!==p||Oe!==R){if((x!==Or||T!==Or)&&(i.blendEquation(i.FUNC_ADD),x=Or,T=Or),Oe)switch(D){case qa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ui:i.blendFunc(i.ONE,i.ONE);break;case Cd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",D);break}else switch(D){case qa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cd:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pd:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",D);break}y=null,_=null,M=null,v=null,w.set(0,0,0),C=0,p=D,R=Oe}return}Te=Te||K,Re=Re||fe,Ze=Ze||_e,(K!==x||Te!==T)&&(i.blendEquationSeparate(J[K],J[Te]),x=K,T=Te),(fe!==y||_e!==_||Re!==M||Ze!==v)&&(i.blendFuncSeparate(re[fe],re[_e],re[Re],re[Ze]),y=fe,_=_e,M=Re,v=Ze),(be.equals(w)===!1||tt!==C)&&(i.blendColor(be.r,be.g,be.b,tt),w.copy(be),C=tt),p=D,R=!1}function Me(D,K){D.side===$t?qe(i.CULL_FACE):Ee(i.CULL_FACE);let fe=D.side===Rn;K&&(fe=!fe),ge(fe),D.blending===qa&&D.transparent===!1?te(Ur):te(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let _e=D.stencilWrite;o.setTest(_e),_e&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Qe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Ee(i.SAMPLE_ALPHA_TO_COVERAGE):qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(D){P!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),P=D)}function ke(D){D!==a0?(Ee(i.CULL_FACE),D!==L&&(D===Rd?i.cullFace(i.BACK):D===o0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qe(i.CULL_FACE),L=D}function Le(D){D!==F&&(O&&i.lineWidth(D),F=D)}function Qe(D,K,fe){D?(Ee(i.POLYGON_OFFSET_FILL),(k!==K||G!==fe)&&(k=K,G=fe,a.getReversed()&&(K=-K,fe=-fe),i.polygonOffset(K,fe))):qe(i.POLYGON_OFFSET_FILL)}function je(D){D?Ee(i.SCISSOR_TEST):qe(i.SCISSOR_TEST)}function ut(D){D===void 0&&(D=i.TEXTURE0+X-1),Q!==D&&(i.activeTexture(D),Q=D)}function B(D,K,fe){fe===void 0&&(Q===null?fe=i.TEXTURE0+X-1:fe=Q);let _e=se[fe];_e===void 0&&(_e={type:void 0,texture:void 0},se[fe]=_e),(_e.type!==D||_e.texture!==K)&&(Q!==fe&&(i.activeTexture(fe),Q=fe),i.bindTexture(D,K||He[D]),_e.type=D,_e.texture=K)}function Jt(){let D=se[Q];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function it(){try{i.compressedTexImage2D(...arguments)}catch(D){et("WebGLState:",D)}}function Ct(){try{i.compressedTexImage3D(...arguments)}catch(D){et("WebGLState:",D)}}function W(){try{i.texSubImage2D(...arguments)}catch(D){et("WebGLState:",D)}}function ue(){try{i.texSubImage3D(...arguments)}catch(D){et("WebGLState:",D)}}function oe(){try{i.compressedTexSubImage2D(...arguments)}catch(D){et("WebGLState:",D)}}function de(){try{i.compressedTexSubImage3D(...arguments)}catch(D){et("WebGLState:",D)}}function A(){try{i.texStorage2D(...arguments)}catch(D){et("WebGLState:",D)}}function S(){try{i.texStorage3D(...arguments)}catch(D){et("WebGLState:",D)}}function N(){try{i.texImage2D(...arguments)}catch(D){et("WebGLState:",D)}}function j(){try{i.texImage3D(...arguments)}catch(D){et("WebGLState:",D)}}function q(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function ae(D,K){u[D]!==K&&(i.pixelStorei(D,K),u[D]=K)}function ce(D){ee.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ee.copy(D))}function H(D){Se.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Se.copy(D))}function Z(D,K){let fe=l.get(K);fe===void 0&&(fe=new WeakMap,l.set(K,fe));let _e=fe.get(D);_e===void 0&&(_e=i.getUniformBlockIndex(K,D.name),i.uniformBlockBinding(K,_e,_e),fe.set(D,_e))}function me(D,K,fe){let Te=l.get(K).get(D);c[Te]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,fe),c[Te]=fe)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,se={},d={},c={},f=new WeakMap,m=[],b=null,g=!1,p=null,x=null,y=null,_=null,T=null,M=null,v=null,w=new Ne(0,0,0),C=0,R=!1,P=null,L=null,F=null,k=null,G=null,ee.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ee,disable:qe,bindFramebuffer:pe,getBoundFramebuffer:le,drawBuffers:ve,useProgram:we,setBlending:te,setMaterial:Me,setFlipSided:ge,setCullFace:ke,setLineWidth:Le,setPolygonOffset:Qe,setScissorTest:je,activeTexture:ut,bindTexture:B,unbindTexture:Jt,compressedTexImage2D:it,compressedTexImage3D:Ct,texImage2D:N,texImage3D:j,pixelStorei:ae,getParameter:q,updateUBOMapping:Z,uniformBlockBinding:me,texStorage2D:A,texStorage3D:S,texSubImage2D:W,texSubImage3D:ue,compressedTexSubImage2D:oe,compressedTexSubImage3D:de,scissor:ce,viewport:H,reset:Ae}}function IS(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,b=new FinalizationRegistry(A=>m.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,S){return g?new OffscreenCanvas(A,S):Ca("canvas")}function x(A,S,N){let j=1,q=de(A);if((q.width>N||q.height>N)&&(j=N/Math.max(q.width,q.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ae=Math.floor(j*q.width),ce=Math.floor(j*q.height);d===void 0&&(d=p(ae,ce));let H=S?p(ae,ce):d;return H.width=ae,H.height=ce,H.getContext("2d").drawImage(A,0,0,ae,ce),Ke("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+ae+"x"+ce+")."),H}else return"data"in A&&Ke("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),A;return A}function y(A){return A.type===Un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function _(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,S,N,j,q,ae=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ce;j&&(ce=e.get("EXT_texture_norm16"),ce||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=S;if(S===i.RED&&(N===i.FLOAT&&(H=i.R32F),N===i.HALF_FLOAT&&(H=i.R16F),N===i.UNSIGNED_BYTE&&(H=i.R8),N===i.UNSIGNED_SHORT&&ce&&(H=ce.R16_EXT),N===i.SHORT&&ce&&(H=ce.R16_SNORM_EXT)),S===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(H=i.R8UI),N===i.UNSIGNED_SHORT&&(H=i.R16UI),N===i.UNSIGNED_INT&&(H=i.R32UI),N===i.BYTE&&(H=i.R8I),N===i.SHORT&&(H=i.R16I),N===i.INT&&(H=i.R32I)),S===i.RG&&(N===i.FLOAT&&(H=i.RG32F),N===i.HALF_FLOAT&&(H=i.RG16F),N===i.UNSIGNED_BYTE&&(H=i.RG8),N===i.UNSIGNED_SHORT&&ce&&(H=ce.RG16_EXT),N===i.SHORT&&ce&&(H=ce.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(H=i.RG8UI),N===i.UNSIGNED_SHORT&&(H=i.RG16UI),N===i.UNSIGNED_INT&&(H=i.RG32UI),N===i.BYTE&&(H=i.RG8I),N===i.SHORT&&(H=i.RG16I),N===i.INT&&(H=i.RG32I)),S===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(H=i.RGB8UI),N===i.UNSIGNED_SHORT&&(H=i.RGB16UI),N===i.UNSIGNED_INT&&(H=i.RGB32UI),N===i.BYTE&&(H=i.RGB8I),N===i.SHORT&&(H=i.RGB16I),N===i.INT&&(H=i.RGB32I)),S===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),N===i.UNSIGNED_INT&&(H=i.RGBA32UI),N===i.BYTE&&(H=i.RGBA8I),N===i.SHORT&&(H=i.RGBA16I),N===i.INT&&(H=i.RGBA32I)),S===i.RGB&&(N===i.UNSIGNED_SHORT&&ce&&(H=ce.RGB16_EXT),N===i.SHORT&&ce&&(H=ce.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),S===i.RGBA){let Z=ae?No:bt.getTransfer(q);N===i.FLOAT&&(H=i.RGBA32F),N===i.HALF_FLOAT&&(H=i.RGBA16F),N===i.UNSIGNED_BYTE&&(H=Z===Lt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&ce&&(H=ce.RGBA16_EXT),N===i.SHORT&&ce&&(H=ce.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function v(A,S){let N;return A?S===null||S===Oi||S===kr?N=i.DEPTH24_STENCIL8:S===Un?N=i.DEPTH32F_STENCIL8:S===ja&&(N=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Oi||S===kr?N=i.DEPTH_COMPONENT24:S===Un?N=i.DEPTH_COMPONENT32F:S===ja&&(N=i.DEPTH_COMPONENT16),N}function w(A,S){return y(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ft&&A.minFilter!==on?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function C(A){let S=new WeakRef(A);n.get(A).__ref=S,m.add(S),b.register(A,S,S)}function R(A){let S=n.get(A).__ref;S!==void 0&&(m.delete(S),b.unregister(S))}function P(A){F(A.target)}function L(A){k(A.target)}function F(A){A.removeEventListener("dispose",P),R(A),X(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function k(A){A.removeEventListener("dispose",L),R(A),ie(A)}function G(){for(let A of m){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?k(S):F(S))}m.clear(),u.clear()}function X(A){let S=n.get(A);if(S.__webglInit===void 0)return;let N=A.source,j=f.get(N);if(j){let q=j[S.__cacheKey];q.usedTimes--,q.usedTimes===0&&O(A),Object.keys(j).length===0&&f.delete(N)}n.remove(A)}function O(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let N=A.source,j=f.get(N);delete j[S.__cacheKey],a.memory.textures--}function ie(A){let S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let N=A.depthTexture;if(N&&N.renderTarget===A&&F(N),A.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let ae=0;ae<S.__webglFramebuffer[q].length;ae++)i.deleteFramebuffer(S.__webglFramebuffer[q][ae]);else i.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)i.deleteFramebuffer(S.__webglFramebuffer[q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let j=A.textures;for(let q=0,ae=j.length;q<ae;q++){let ce=n.get(j[q]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(j[q])}n.remove(A)}let V=0;function Q(){V=0}function se(){return V}function xe(A){V=A}function We(){let A=V;return A>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,A}function ee(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function Se(A,S){let N=n.get(A);if(A.isVideoTexture&&ue(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&N.__version!==A.version){let j=A.image;if(j===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{te(N,A,S);return}}else A.isExternalTexture&&(N.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+S)}function De(A,S){let N=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){te(N,A,S);return}else A.isExternalTexture&&(N.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+S)}function He(A,S){let N=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){te(N,A,S);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+S)}function Ee(A,S){let N=n.get(A);if(A.version>0&&N.__version!==A.version){Me(N,A,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+S)}let qe={[An]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[Aa]:i.MIRRORED_REPEAT},pe={[Ft]:i.NEAREST,[Xa]:i.NEAREST_MIPMAP_NEAREST,[hc]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[sh]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},le={[N0]:i.NEVER,[Jd]:i.ALWAYS,[F0]:i.LESS,[Kd]:i.LEQUAL,[U0]:i.EQUAL,[Yd]:i.GEQUAL,[O0]:i.GREATER,[k0]:i.NOTEQUAL};function ve(A,S){let N=S.magFilter,j=S.minFilter;if(S.type===Un&&S.format!==ts&&S.format!==cs&&e.has("OES_texture_float_linear")===!1&&((N!==Ft||j!==Ft&&j!==Xa)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=Ft,j=j!==Ft&&j!==on&&S.mipmaps.length>0?Xa:Ft),i.texParameteri(A,i.TEXTURE_WRAP_S,qe[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,qe[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,qe[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,pe[N]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,pe[j]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,le[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ft||S.minFilter!==hc&&S.minFilter!==vi||S.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function we(A,S){let N=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",P),C(S));let j=S.source,q=f.get(j);q===void 0&&(q={},f.set(j,q));let ae=ee(S);if(ae!==A.__cacheKey){q[ae]===void 0&&(q[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),q[ae].usedTimes++;let ce=q[A.__cacheKey];ce!==void 0&&(q[A.__cacheKey].usedTimes--,ce.usedTimes===0&&O(S)),A.__cacheKey=ae,A.__webglTexture=q[ae].texture}return N}function J(A,S,N){return Math.floor(Math.floor(A/N)/S)}function re(A,S,N,j){let ae=A.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,N,j,S.data);else{ae.sort((Ae,D)=>Ae.start-D.start);let ce=0;for(let Ae=1;Ae<ae.length;Ae++){let D=ae[ce],K=ae[Ae],fe=D.start+D.count,_e=J(K.start,S.width,4),Te=J(D.start,S.width,4);K.start<=fe+1&&_e===Te&&J(K.start+K.count-1,S.width,4)===_e?D.count=Math.max(D.count,K.start+K.count-D.start):(++ce,ae[ce]=K)}ae.length=ce+1;let H=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Ae=0,D=ae.length;Ae<D;Ae++){let K=ae[Ae],fe=Math.floor(K.start/4),_e=Math.ceil(K.count/4),Te=fe%S.width,Re=Math.floor(fe/S.width),Ze=_e,be=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,Te,Re,Ze,be,N,j,S.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,H),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function te(A,S,N){let j=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=i.TEXTURE_3D);let q=we(A,S),ae=S.source;t.bindTexture(j,A.__webglTexture,i.TEXTURE0+N);let ce=n.get(ae);if(ae.version!==ce.__version||q===!0){if(t.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let be=bt.getPrimaries(bt.workingColorSpace),tt=S.colorSpace===ki?null:bt.getPrimaries(S.colorSpace),Oe=S.colorSpace===ki||be===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Z=x(S.image,!1,s.maxTextureSize);Z=oe(S,Z);let me=r.convert(S.format,S.colorSpace),Ae=r.convert(S.type),D=M(S.internalFormat,me,Ae,S.normalized,S.colorSpace,S.isVideoTexture);ve(j,S);let K,fe=S.mipmaps,_e=S.isVideoTexture!==!0,Te=ce.__version===void 0||q===!0,Re=ae.dataReady,Ze=w(S,Z);if(S.isDepthTexture)D=v(S.format===cs,S.type),Te&&(_e?t.texStorage2D(i.TEXTURE_2D,1,D,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,D,Z.width,Z.height,0,me,Ae,null));else if(S.isDataTexture)if(fe.length>0){_e&&Te&&t.texStorage2D(i.TEXTURE_2D,Ze,D,fe[0].width,fe[0].height);for(let be=0,tt=fe.length;be<tt;be++)K=fe[be],_e?Re&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,K.width,K.height,me,Ae,K.data):t.texImage2D(i.TEXTURE_2D,be,D,K.width,K.height,0,me,Ae,K.data);S.generateMipmaps=!1}else _e?(Te&&t.texStorage2D(i.TEXTURE_2D,Ze,D,Z.width,Z.height),Re&&re(S,Z,me,Ae)):t.texImage2D(i.TEXTURE_2D,0,D,Z.width,Z.height,0,me,Ae,Z.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){_e&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,D,fe[0].width,fe[0].height,Z.depth);for(let be=0,tt=fe.length;be<tt;be++)if(K=fe[be],S.format!==Xn)if(me!==null)if(_e){if(Re)if(S.layerUpdates.size>0){let Oe=of(K.width,K.height,S.format,S.type);for(let Ce of S.layerUpdates){let lt=K.data.subarray(Ce*Oe/K.data.BYTES_PER_ELEMENT,(Ce+1)*Oe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,Ce,K.width,K.height,1,me,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,K.width,K.height,Z.depth,me,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,D,K.width,K.height,Z.depth,0,K.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,K.width,K.height,Z.depth,me,Ae,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,D,K.width,K.height,Z.depth,0,me,Ae,K.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{_e&&Te&&t.texStorage2D(i.TEXTURE_2D,Ze,D,fe[0].width,fe[0].height);for(let be=0,tt=fe.length;be<tt;be++)K=fe[be],S.format!==Xn?me!==null?_e?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,K.width,K.height,me,K.data):t.compressedTexImage2D(i.TEXTURE_2D,be,D,K.width,K.height,0,K.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Re&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,K.width,K.height,me,Ae,K.data):t.texImage2D(i.TEXTURE_2D,be,D,K.width,K.height,0,me,Ae,K.data)}else if(S.isDataArrayTexture)if(_e){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,D,Z.width,Z.height,Z.depth),Re)if(S.layerUpdates.size>0){let be=of(Z.width,Z.height,S.format,S.type);for(let tt of S.layerUpdates){let Oe=Z.data.subarray(tt*be/Z.data.BYTES_PER_ELEMENT,(tt+1)*be/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,Z.width,Z.height,1,me,Ae,Oe)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,me,Ae,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,Z.width,Z.height,Z.depth,0,me,Ae,Z.data);else if(S.isData3DTexture)_e?(Te&&t.texStorage3D(i.TEXTURE_3D,Ze,D,Z.width,Z.height,Z.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,me,Ae,Z.data)):t.texImage3D(i.TEXTURE_3D,0,D,Z.width,Z.height,Z.depth,0,me,Ae,Z.data);else if(S.isFramebufferTexture){if(Te)if(_e)t.texStorage2D(i.TEXTURE_2D,Ze,D,Z.width,Z.height);else{let be=Z.width,tt=Z.height;for(let Oe=0;Oe<Ze;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,D,be,tt,0,me,Ae,null),be>>=1,tt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let be=i.canvas;if(be.getAttribute("content")!=="drawable"&&be.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==be){be.appendChild(Z),u.add(S),be.onpaint=lt=>{let qt=lt.changedElements;for(let Ei of u)qt.includes(Ei.image)&&(Ei.needsUpdate=!0)},be.requestPaint();return}let tt;try{tt=be.getElementImageDefaultSize(Z)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;be.requestPaint();return}let Oe=Math.ceil(tt.width),Ce=Math.ceil(tt.height);if(Oe===0||Ce===0)return;(Te||A.__width!==Oe||A.__height!==Ce)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Oe,Ce,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Oe,A.__height=Ce),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Oe,height:Ce}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(_e&&Te){let be=de(fe[0]);t.texStorage2D(i.TEXTURE_2D,Ze,D,be.width,be.height)}for(let be=0,tt=fe.length;be<tt;be++)K=fe[be],_e?Re&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,me,Ae,K):t.texImage2D(i.TEXTURE_2D,be,D,me,Ae,K);S.generateMipmaps=!1}else if(_e){if(Te){let be=de(Z);t.texStorage2D(i.TEXTURE_2D,Ze,D,be.width,be.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Ae,Z)}else t.texImage2D(i.TEXTURE_2D,0,D,me,Ae,Z);y(S)&&S.mipmapsAutoUpdate===!0&&_(j),ce.__version=ae.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Me(A,S,N){if(S.image.length!==6)return;let j=we(A,S),q=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+N);let ae=n.get(q);if(q.version!==ae.__version||j===!0){t.activeTexture(i.TEXTURE0+N);let ce=bt.getPrimaries(bt.workingColorSpace),H=S.colorSpace===ki?null:bt.getPrimaries(S.colorSpace),Z=S.colorSpace===ki||ce===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let me=S.isCompressedTexture||S.image[0].isCompressedTexture,Ae=S.image[0]&&S.image[0].isDataTexture,D=[];for(let Ce=0;Ce<6;Ce++)!me&&!Ae?D[Ce]=x(S.image[Ce],!0,s.maxCubemapSize):D[Ce]=Ae?S.image[Ce].image:S.image[Ce],D[Ce]=oe(S,D[Ce]);let K=D[0],fe=r.convert(S.format,S.colorSpace),_e=r.convert(S.type),Te=M(S.internalFormat,fe,_e,S.normalized,S.colorSpace),Re=S.isVideoTexture!==!0,Ze=ae.__version===void 0||j===!0,be=q.dataReady,tt=w(S,K);ve(i.TEXTURE_CUBE_MAP,S);let Oe;if(S.isDepthTexture){if(Te=v(S.format===cs,S.type),Ze)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Te,K.width,K.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Te,K.width,K.height,0,fe,_e,null)}else if(me){Re&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Te,K.width,K.height);for(let Ce=0;Ce<6;Ce++){Oe=D[Ce].mipmaps;for(let lt=0;lt<Oe.length;lt++){let qt=Oe[lt];S.format!==Xn?fe!==null?Re?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt,0,0,qt.width,qt.height,fe,qt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt,Te,qt.width,qt.height,0,qt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt,0,0,qt.width,qt.height,fe,_e,qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt,Te,qt.width,qt.height,0,fe,_e,qt.data)}}}else{if(Oe=S.mipmaps,Re&&Ze){Oe.length>0&&tt++;let Ce=de(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Te,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(Ae){Re?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,D[Ce].width,D[Ce].height,fe,_e,D[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Te,D[Ce].width,D[Ce].height,0,fe,_e,D[Ce].data);for(let lt=0;lt<Oe.length;lt++){let Ei=Oe[lt].image[Ce].image;Re?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt+1,0,0,Ei.width,Ei.height,fe,_e,Ei.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt+1,Te,Ei.width,Ei.height,0,fe,_e,Ei.data)}}else{Re?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,fe,_e,D[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Te,fe,_e,D[Ce]);for(let lt=0;lt<Oe.length;lt++){let qt=Oe[lt];Re?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt+1,0,0,fe,_e,qt.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt+1,Te,fe,_e,qt.image[Ce])}}}y(S)&&S.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ae.__version=q.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ge(A,S,N,j,q,ae){let ce=r.convert(N.format,N.colorSpace),H=r.convert(N.type),Z=M(N.internalFormat,ce,H,N.normalized,N.colorSpace),me=n.get(S),Ae=n.get(N);if(Ae.__renderTarget=S,!me.__hasExternalTextures){let D=Math.max(1,S.width>>ae),K=Math.max(1,S.height>>ae);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?t.texImage3D(q,ae,Z,D,K,S.depth,0,ce,H,null):t.texImage2D(q,ae,Z,D,K,0,ce,H,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),W(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,q,Ae.__webglTexture,0,Ct(S)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,q,Ae.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(A,S,N){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let j=S.depthTexture,q=j&&j.isDepthTexture?j.type:null,ae=v(S.stencilBuffer,q),ce=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;W(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(S),ae,S.width,S.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(S),ae,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ae,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,A)}else{let j=S.textures;for(let q=0;q<j.length;q++){let ae=j[q],ce=r.convert(ae.format,ae.colorSpace),H=r.convert(ae.type),Z=M(ae.internalFormat,ce,H,ae.normalized,ae.colorSpace);W(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(S),Z,S.width,S.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(S),Z,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Z,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(A,S,N){let j=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=n.get(S.depthTexture);q.__renderTarget=S;let ae=j?S.depthTexture.image[0]:S.depthTexture.image;(!q.__webglTexture||ae.width!==S.width||ae.height!==S.height)&&(ae.width=S.width,ae.height=S.height,S.depthTexture.needsUpdate=!0),j?Ee(S.depthTexture,0):Se(S.depthTexture,0);let ce=q.__webglTexture,H=Ct(S),Z=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,me=S.depthTexture.format===cs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ts)W(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Z,ce,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,me,Z,ce,0);else if(S.depthTexture.format===cs)W(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Z,ce,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,me,Z,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(A){let S=n.get(A),N=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let j=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){let q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",q)};j.addEventListener("dispose",q),S.__depthDisposeCallback=q}S.__boundDepthTexture=j}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(N)for(let j=0;j<6;j++)Le(S.__webglFramebuffer[j],A,j);else A.texture.mipmaps.length>0?Le(S.__webglFramebuffer[0],A,0):Le(S.__webglFramebuffer,A,0);else if(N){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=i.createRenderbuffer(),ke(S.__webglDepthbuffer[j],A,!1);else{let q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=S.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,ae)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ke(S.__webglDepthbuffer,A,!1);else{let q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(A,S,N){let j=n.get(A);S!==void 0&&ge(j.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Qe(A)}function ut(A){let S=A.texture,N=n.get(A),j=n.get(S);A.addEventListener("dispose",L),C(A);let q=A.textures,ae=A.isWebGLCubeRenderTarget===!0,ce=q.length>1;if(ce||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=S.version,a.memory.textures++),ae){N.__webglFramebuffer=[];for(let H=0;H<6;H++)if(S.mipmaps.length>0){N.__webglFramebuffer[H]=[];for(let Z=0;Z<S.mipmaps.length;Z++)N.__webglFramebuffer[H][Z]=i.createFramebuffer()}else N.__webglFramebuffer[H]=i.createFramebuffer()}else{if(S.mipmaps.length>0){N.__webglFramebuffer=[];for(let H=0;H<S.mipmaps.length;H++)N.__webglFramebuffer[H]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(ce)for(let H=0,Z=q.length;H<Z;H++){let me=n.get(q[H]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&W(A)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let H=0;H<q.length;H++){let Z=q[H];N.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[H]);let me=r.convert(Z.format,Z.colorSpace),Ae=r.convert(Z.type),D=M(Z.internalFormat,me,Ae,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),K=Ct(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,D,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,N.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ke(N.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),ve(i.TEXTURE_CUBE_MAP,S);for(let H=0;H<6;H++)if(S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)ge(N.__webglFramebuffer[H][Z],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Z);else ge(N.__webglFramebuffer[H],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);y(S)?_(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let H=0,Z=q.length;H<Z;H++){let me=q[H],Ae=n.get(me),D=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(D=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Ae.__webglTexture),ve(D,me),ge(N.__webglFramebuffer,A,me,i.COLOR_ATTACHMENT0+H,D,0),y(me)&&_(D)}t.unbindTexture()}else{let H=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(H=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,j.__webglTexture),ve(H,S),S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)ge(N.__webglFramebuffer[Z],A,S,i.COLOR_ATTACHMENT0,H,Z);else ge(N.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,H,0);y(S)?_(H):S.mipmaps.length>0&&i.texParameteri(H,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Qe(A)}function B(A){let S=A.textures;for(let N=0,j=S.length;N<j;N++){let q=S[N];if(y(q)&&q.mipmapsAutoUpdate===!0){let ae=T(A),ce=n.get(q).__webglTexture;t.bindTexture(ae,ce),_(ae),t.unbindTexture()}}}let Jt=[];function it(A){if(A.samples>0){if(W(A)===!1){let S=A.textures,N=A.width,j=A.height,q=i.COLOR_BUFFER_BIT,ae=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(A),H=S.length>1;if(H)for(let me=0;me<S.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let me=0;me<S.length;me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),H){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[me]);let Ae=n.get(S[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ae,0)}i.blitFramebuffer(0,0,N,j,0,0,N,j,q,i.NEAREST),c===!0&&(Jt.length=0,Jt.push(i.COLOR_ATTACHMENT0+me),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Jt.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Jt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let me=0;me<S.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ce.__webglColorRenderbuffer[me]);let Ae=n.get(S[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ct(A){return Math.min(s.maxSamples,A.samples)}function W(A){let S=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ue(A){let S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function oe(A,S){let N=A.colorSpace,j=A.format,q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||N!==Tn&&N!==ki&&(bt.getTransfer(N)===Lt?(j!==Xn||q!==ni)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",N)),S}function de(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=We,this.resetTextureUnits=Q,this.getTextureUnits=se,this.setTextureUnits=xe,this.setTexture2D=Se,this.setTexture2DArray=De,this.setTexture3D=He,this.setTextureCube=Ee,this.rebindTextures=je,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=W,this.dispose=G}function LS(i,e){function t(n,s=ki){let r,a=bt.getTransfer(s);if(n===ni)return i.UNSIGNED_BYTE;if(n===ah)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hd)return i.BYTE;if(n===Gd)return i.SHORT;if(n===ja)return i.UNSIGNED_SHORT;if(n===rh)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===qd)return i.ALPHA;if(n===Xd)return i.RGB;if(n===Xn)return i.RGBA;if(n===ts)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===ch)return i.RED;if(n===lh)return i.RED_INTEGER;if(n===Qs)return i.RG;if(n===hh)return i.RG_INTEGER;if(n===uh)return i.RGBA_INTEGER;if(n===uc||n===dc||n===fc||n===pc)if(a===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dh||n===fh||n===ph||n===mh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ph)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gh||n===bh||n===xh||n===vh||n===_h||n===mc||n===yh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gh||n===bh)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===vh)return r.COMPRESSED_R11_EAC;if(n===_h)return r.COMPRESSED_SIGNED_R11_EAC;if(n===mc)return r.COMPRESSED_RG11_EAC;if(n===yh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mh||n===Sh||n===wh||n===Th||n===Eh||n===Ah||n===Rh||n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===Nh||n===Fh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Th)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Eh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ah)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ch)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ph)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ih)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uh||n===Oh||n===kh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Uh)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bh||n===zh||n===gc||n===Hh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var DS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NS=`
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

}`,bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ut({vertexShader:DS,fragmentShader:NS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xf=class extends ns{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,b=typeof XRWebGLBinding<"u",g=new bf,p={},x=t.getContextAttributes(),y=null,_=null,T=[],M=[],v=new he,w=null,C=null,R=new rn;R.viewport=new xt;let P=new rn;P.viewport=new xt;let L=[R,P],F=new nh,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let Se=T[ee];return Se===void 0&&(Se=new Ia,T[ee]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(ee){let Se=T[ee];return Se===void 0&&(Se=new Ia,T[ee]=Se),Se.getGripSpace()},this.getHand=function(ee){let Se=T[ee];return Se===void 0&&(Se=new Ia,T[ee]=Se),Se.getHandSpace()};function X(ee){let Se=M.indexOf(ee.inputSource);if(Se===-1)return;let De=T[Se];De!==void 0&&(De.update(ee.inputSource,ee.frame,l||a),De.dispatchEvent({type:ee.type,data:ee.inputSource}))}function O(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",ie);for(let ee=0;ee<T.length;ee++){let Se=M[ee];Se!==null&&(M[ee]=null,T[ee].disconnect(Se))}k=null,G=null,g.reset();for(let ee in p)delete p[ee];if(e.setRenderTarget(y),f=null,d=null,u=null,s=null,_=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),C!==null){let ee=C.camera;ee.fov=C.fov,ee.zoom=C.zoom,ee.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",O),s.addEventListener("inputsourceschange",ie),x.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,He=null,Ee=null;x.depth&&(Ee=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=x.stencil?cs:ts,He=x.stencil?kr:Oi);let qe={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(qe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Gt(d.textureWidth,d.textureHeight,{format:Xn,type:ni,depthTexture:new Es(d.textureWidth,d.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let De={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Gt(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),We.setContext(s),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie(ee){for(let Se=0;Se<ee.removed.length;Se++){let De=ee.removed[Se],He=M.indexOf(De);He>=0&&(M[He]=null,T[He].disconnect(De))}for(let Se=0;Se<ee.added.length;Se++){let De=ee.added[Se],He=M.indexOf(De);if(He===-1){for(let qe=0;qe<T.length;qe++)if(qe>=M.length){M.push(De),He=qe;break}else if(M[qe]===null){M[qe]=De,He=qe;break}if(He===-1)break}let Ee=T[He];Ee&&Ee.connect(De)}}function V(ee,Se){Se===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(Se.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let Se=ee.near,De=ee.far;g.texture!==null&&(g.depthNear>0&&(Se=g.depthNear),g.depthFar>0&&(De=g.depthFar)),F.near=P.near=R.near=Se,F.far=P.far=R.far=De,(k!==F.near||G!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,G=F.far),F.layers.mask=ee.layers.mask|6,R.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;let He=ee.parent,Ee=F.cameras;V(F,He);for(let qe=0;qe<Ee.length;qe++)V(Ee[qe],He);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&ee.isPerspectiveCamera&&(C={camera:ee,fov:ee.fov,zoom:ee.zoom}),Q(ee,F,He)};function Q(ee,Se,De){De===null?ee.matrix.copy(Se.matrixWorld):(ee.matrix.copy(De.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(Se.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(Se.projectionMatrix),ee.projectionMatrixInverse.copy(Se.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=_r*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(ee){c=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(ee){return p[ee]};let se=null;function xe(ee,Se){if(h=Se.getViewerPose(l||a),m=Se,h!==null){let De=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let He=!1;De.length!==F.cameras.length&&(F.cameras.length=0,He=!0);for(let le=0;le<De.length;le++){let ve=De[le],we=null;if(f!==null)we=f.getViewport(ve);else{let re=u.getViewSubImage(d,ve);we=re.viewport,le===0&&(e.setRenderTargetTextures(_,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(_))}let J=L[le];J===void 0&&(J=new rn,J.layers.enable(le),J.viewport=new xt,L[le]=J),J.matrix.fromArray(ve.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(ve.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(we.x,we.y,we.width,we.height),le===0&&(F.matrix.copy(J.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),He===!0&&F.cameras.push(J)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let le=u.getDepthInformation(De[0]);le&&le.isValid&&le.texture&&g.init(le,s.renderState)}if(Ee&&Ee.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let le=0;le<De.length;le++){let ve=De[le].camera;if(ve){let we=p[ve];we||(we=new Xo,p[ve]=we);let J=u.getCameraImage(ve);we.sourceTexture=J}}}}for(let De=0;De<T.length;De++){let He=M[De],Ee=T[De];He!==null&&Ee!==void 0&&Ee.update(He,Se,l||a)}se&&se(ee,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),m=null}let We=new vg;We.setAnimationLoop(xe),this.setAnimationLoop=function(ee){se=ee},this.dispose=function(){}}},FS=new ze,Cg=new ot;Cg.set(-1,0,0,0,1,0,0,0,1);function US(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,sf(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,y,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,x,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),y=x.envMap,_=x.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(FS.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Cg),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function OS(i,e,t,n){let s={},r={};function a(x,y){let _=y.program;n.uniformBlockBinding(x,_,s[x.id])}function o(x,y){let _=s[x.id];_===void 0&&(m(x),_=c(x),s[x.id]=_,x.addEventListener("dispose",g));let T=y.program;n.updateUBOMapping(x,T);let M=e.render.frame;r[x.id]!==M&&(l(x),r[x.id]=M)}function c(x){let y=i.createBuffer(),_=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(x){let y=s[x.id],_=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,v=_.length;M<v;M++){let w=_[M];if(Array.isArray(w))for(let C=0,R=w.length;C<R;C++)h(w[C],M,C,T);else h(w,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,y,_,T){if(d(x,y,_,T)===!0){let M=x.__offset,v=x.value;if(Array.isArray(v)){let w=0;for(let C=0;C<v.length;C++){let R=v[C],P=b(R,!0);u(R,x.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}function u(x,y,_){typeof x=="number"||typeof x=="boolean"?y[_]=x:x.isMatrix3?(y[_]=x.elements[0],y[_+1]=x.elements[1],y[_+2]=x.elements[2],y[_+3]=0,y[_+4]=x.elements[3],y[_+5]=x.elements[4],y[_+6]=x.elements[5],y[_+7]=0,y[_+8]=x.elements[6],y[_+9]=x.elements[7],y[_+10]=x.elements[8],y[_+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-_),_):x.toArray(y,_)}function d(x,y,_,T){let M=x.value,v=y+"_"+_;if(Array.isArray(M)){T[v]===void 0&&(T[v]=[]);let w=T[v],C=!1;for(let R=0;R<M.length;R++)f(M[R],w,R)===!0&&(C=!0);return C}return f(M,T,v)}function f(x,y,_){if(y[_]===void 0)return typeof x=="number"||typeof x=="boolean"?y[_]=x:ArrayBuffer.isView(x)?y[_]=x.slice():y[_]=x.clone(),!0;{let T=y[_];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return y[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function m(x){let y=x.uniforms,_=0,T=16;for(let v=0,w=y.length;v<w;v++){let C=Array.isArray(y[v])?y[v]:[y[v]];for(let R=0,P=C.length;R<P;R++){let L=C[R],F=Array.isArray(L.value)?L.value:[L.value],k=Array.isArray(y[v])||Array.isArray(L.value),G=_;for(let O=0,ie=F.length;O<ie;O++){let V=F[O],Q=b(V,k),se=_%T,xe=se%Q.boundary,We=se+xe;_+=xe,We!==0&&T-We<Q.storage&&(_+=T-We),O===0&&(G=_),_+=Q.storage}let X=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new X((_-G)/Float32Array.BYTES_PER_ELEMENT),L.__offset=G}}let M=_%T;return M>0&&(_+=T-M),x.__size=_,x.__cache={},this}function b(x,y){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(x){let y=x.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var kS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hs=null;function BS(){return hs===null&&(hs=new Ts(kS,16,16,Qs,xn),hs.name="DFG_LUT",hs.minFilter=on,hs.magFilter=on,hs.wrapS=Jn,hs.wrapT=Jn,hs.generateMipmaps=!1,hs.needsUpdate=!0),hs}var jh=class{constructor(e={}){let{canvas:t=B0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ni}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let b=f,g=new Set([uh,hh,lh]),p=new Set([ni,Oi,ja,kr,ah,oh]),x=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,v=[],w=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,L=null,F=null,k=null,G=null;this._outputColorSpace=Nt;let X=0,O=0,ie=null,V=-1,Q=null,se=new xt,xe=new xt,We=null,ee=new Ne(0),Se=0,De=t.width,He=t.height,Ee=1,qe=null,pe=null,le=new xt(0,0,De,He),ve=new xt(0,0,De,He),we=!1,J=new js,re=new Ol,te=!1,Me=!1,ge=new ze,ke=new I,Le=new xt,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function ut(){return ie===null?Ee:1}let B=n;function Jt(E,z){return t.getContext(E,z)}let it,Ct,W,ue,oe,de,A,S,N,j,q,ae,ce,H,Z,me,Ae,D,K,fe,_e,Te,Re;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),B===null){let z="webgl2";if(B=Jt(z,E),B===null)throw Jt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(E){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),et("WebGLRenderer: "+E.message),E}function Ze(){it=new J1(B),it.init(),_e=new LS(B,it),Ct=new B1(B,it,e,_e),W=new PS(B,it),Ct.reversedDepthBuffer&&d&&W.buffers.depth.setReversed(!0),F=B.createFramebuffer(),k=B.createFramebuffer(),G=B.createFramebuffer(),ue=new Q1(B),oe=new gS,de=new IS(B,it,W,oe,Ct,_e,ue),A=new Y1(R),S=new $v(B),Te=new O1(B,S),N=new Z1(B,S,ue,Te),j=new tM(B,N,S,Te,ue),D=new eM(B,Ct,de),Z=new z1(oe),q=new mS(R,A,it,Ct,Te,Z),ae=new US(R,oe),ce=new xS,H=new wS(it),Ae=new U1(R,A,W,j,m,c),me=new CS(R,j,Ct),Re=new OS(B,ue,Ct,W),K=new k1(B,it,ue),fe=new $1(B,it,ue),ue.programs=q.programs,R.capabilities=Ct,R.extensions=it,R.properties=oe,R.renderLists=ce,R.shadowMap=me,R.state=W,R.info=ue}b!==ni&&(C=new iM(b,t.width,t.height,o,s,r));let be=new xf(R,B);this.xr=be,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=it.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=it.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(E){E===void 0||E===Ee||(Ee=E,this.setSize(De,He,!1))},this.getSize=function(E){return E.set(De,He)},this.setSize=function(E,z,ne=!0){if(be.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}De=E,He=z,t.width=Math.floor(E*Ee),t.height=Math.floor(z*Ee),ne===!0&&(t.style.width=E+"px",t.style.height=z+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(De*Ee,He*Ee).floor()},this.setDrawingBufferSize=function(E,z,ne){De=E,He=z,Ee=ne,t.width=Math.floor(E*ne),t.height=Math.floor(z*ne),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(b===ni){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(se)},this.getViewport=function(E){return E.copy(le)},this.setViewport=function(E,z,ne,Y){E.isVector4?le.set(E.x,E.y,E.z,E.w):le.set(E,z,ne,Y),W.viewport(se.copy(le).multiplyScalar(ut()).round())},this.getScissor=function(E){return E.copy(ve)},this.setScissor=function(E,z,ne,Y){E.isVector4?ve.set(E.x,E.y,E.z,E.w):ve.set(E,z,ne,Y),W.scissor(xe.copy(ve).multiplyScalar(ut()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(E){W.setScissorTest(we=E)},this.setOpaqueSort=function(E){qe=E},this.setTransparentSort=function(E){pe=E},this.getClearColor=function(E){return E.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,ne=!0){let Y=0;if(E){let $=!1;if(ie!==null){let Pe=ie.texture.format;$=g.has(Pe)}if($){let Pe=ie.texture.type,Ge=p.has(Pe),Ie=Ae.getClearColor(),Be=Ae.getClearAlpha(),$e=Ie.r,rt=Ie.g,Mt=Ie.b;Ge?(x[0]=$e,x[1]=rt,x[2]=Mt,x[3]=Be,B.clearBufferuiv(B.COLOR,0,x)):(y[0]=$e,y[1]=rt,y[2]=Mt,y[3]=Be,B.clearBufferiv(B.COLOR,0,y))}else Y|=B.COLOR_BUFFER_BIT}z&&(Y|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Y|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&B.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),L=E},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),C!==null&&C.dispose(),Ae.dispose(),ce.dispose(),H.dispose(),de.dispose(),oe.dispose(),A.dispose(),j.dispose(),N.dispose(),Te.dispose(),Re.dispose(),q.dispose(),be.dispose(),be.removeEventListener("sessionstart",Qp),be.removeEventListener("sessionend",em),hr.stop()};function tt(E){E.preventDefault(),Fo("WebGLRenderer: Context Lost."),P=!0}function Oe(){Fo("WebGLRenderer: Context Restored."),P=!1;let E=ue.autoReset,z=me.enabled,ne=me.autoUpdate,Y=me.needsUpdate,$=me.type;Ze(),ue.autoReset=E,me.enabled=z,me.autoUpdate=ne,me.needsUpdate=Y,me.type=$}function Ce(E){et("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function lt(E){let z=E.target;z.removeEventListener("dispose",lt),qt(z)}function qt(E){Ei(E),oe.remove(E)}function Ei(E){let z=oe.get(E).programs;z!==void 0&&(z.forEach(function(ne){q.releaseProgram(ne)}),(E.isShaderMaterial||E.isNodeMaterial)&&q.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,ne,Y,$,Pe){z===null&&(z=Qe);let Ge=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ie=fx(E,z,ne,Y,$);W.setMaterial(Y,Ge);let Be=ne.index,$e=1;if(Y.wireframe===!0){if(Be=N.getWireframeAttribute(ne),Be===void 0)return;$e=2}let rt=ne.drawRange,Mt=ne.attributes.position,Xe=rt.start*$e,_t=(rt.start+rt.count)*$e;Pe!==null&&(Xe=Math.max(Xe,Pe.start*$e),_t=Math.min(_t,(Pe.start+Pe.count)*$e)),Be!==null?(Xe=Math.max(Xe,0),_t=Math.min(_t,Be.count)):Mt!=null&&(Xe=Math.max(Xe,0),_t=Math.min(_t,Mt.count));let sn=_t-Xe;if(sn<0||sn===1/0)return;Te.setup($,Y,Ie,ne,Be);let Ht,kt=K;if(Be!==null&&(Ht=S.get(Be),kt=fe,kt.setIndex(Ht)),$.isMesh)Y.wireframe===!0?(W.setLineWidth(Y.wireframeLinewidth*ut()),kt.setMode(B.LINES)):kt.setMode(B.TRIANGLES);else if($.isLine){let Cn=Y.linewidth;Cn===void 0&&(Cn=1),W.setLineWidth(Cn*ut()),$.isLineSegments?kt.setMode(B.LINES):$.isLineLoop?kt.setMode(B.LINE_LOOP):kt.setMode(B.LINE_STRIP)}else $.isPoints?kt.setMode(B.POINTS):$.isSprite&&kt.setMode(B.TRIANGLES);if($.isBatchedMesh)if(it.get("WEBGL_multi_draw"))kt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Cn=$._multiDrawStarts,Ve=$._multiDrawCounts,Wn=$._multiDrawCount,It=Be?S.get(Be).bytesPerElement:1,ur=oe.get(Y).currentProgram.getUniforms();for(let Pn=0;Pn<Wn;Pn++)ur.setValue(B,"_gl_DrawID",Pn),kt.render(Cn[Pn]/It,Ve[Pn])}else if($.isInstancedMesh)kt.renderInstances(Xe,sn,$.count);else if(ne.isInstancedBufferGeometry){let Cn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ve=Math.min(ne.instanceCount,Cn);kt.renderInstances(Xe,sn,Ve)}else kt.render(Xe,sn)};function $p(E,z,ne,Y){L!==null&&E.isNodeMaterial&&L.setObject(Y,E),te===!0&&Z.setState(E,ne,!1),E.transparent===!0&&E.side===$t&&E.forceSinglePass===!1?(E.side=Rn,E.needsUpdate=!0,mo(E,z,Y),E.side=os,E.needsUpdate=!0,mo(E,z,Y),E.side=$t):mo(E,z,Y)}this.compile=function(E,z,ne=null){ne===null&&(ne=E),L!==null&&L.renderStart(E,z,ne),M=H.get(ne),M.init(z),w.push(M),ne.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),E!==ne&&E.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),Me=this.localClippingEnabled,te=Z.init(this.clippingPlanes,Me),te===!0&&Z.setGlobalState(this.clippingPlanes,z),L!==null&&me.render(M.state.shadowsArray,ne,z);let Y=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Pe=$.material;if(Pe)if(Array.isArray(Pe))for(let Ge=0;Ge<Pe.length;Ge++){let Ie=Pe[Ge];$p(Ie,ne,z,$),Y.add(Ie)}else $p(Pe,ne,z,$),Y.add(Pe)}),M=w.pop(),L!==null&&L.renderEnd(),Y},this.compileAsync=function(E,z,ne=null){let Y=this.compile(E,z,ne);return new Promise($=>{function Pe(){if(Y.forEach(function(Ge){let Be=oe.get(Ge).currentProgram;(Be===void 0||Be.isReady())&&Y.delete(Ge)}),Y.size===0){$(E);return}setTimeout(Pe,10)}it.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Fu=null;function ux(E){Fu&&Fu(E)}function Qp(){hr.stop()}function em(){hr.start()}let hr=new vg;hr.setAnimationLoop(ux),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(E){Fu=E,be.setAnimationLoop(E),E===null?hr.stop():hr.start()},be.addEventListener("sessionstart",Qp),be.addEventListener("sessionend",em),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(E,z);let ne=be.enabled===!0&&be.isPresenting===!0,Y=C!==null&&(ie===null||ne)&&C.begin(R,ie);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(z),z=be.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,z,ie),M=H.get(E,w.length),M.init(z),M.state.textureUnits=de.getTextureUnits(),w.push(M),ge.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?re.setFromArrayCamera(z):J.setFromProjectionMatrix(ge,mi,z.reversedDepth),Me=this.localClippingEnabled,te=Z.init(this.clippingPlanes,Me),T=ce.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){let Ge=R.xr.getDepthSensingMesh();Ge!==null&&Uu(Ge,z,-1/0,R.sortObjects)}Uu(E,z,0,R.sortObjects),T.finish(),L!==null&&L.updateLights(M.state.lightsArray),R.sortObjects===!0&&T.sort(qe,pe),je=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,je&&Ae.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),te===!0&&Z.beginShadows();let $=M.state.shadowsArray;if(me.render($,E,z),te===!0&&Z.endShadows(),(Y&&C.hasRenderPass())===!1){let Ge=T.opaque,Ie=T.transmissive;if(M.setupLights(),z.isArrayCamera){let Be=z.cameras;if(Ie.length>0)for(let $e=0,rt=Be.length;$e<rt;$e++){let Mt=Be[$e];nm(Ge,Ie,E,Mt)}je&&Ae.render(E);for(let $e=0,rt=Be.length;$e<rt;$e++){let Mt=Be[$e];tm(T,E,Mt,Mt.viewport)}}else Ie.length>0&&nm(Ge,Ie,E,z),je&&Ae.render(E),tm(T,E,z)}ie!==null&&O===0&&(de.updateMultisampleRenderTarget(ie),de.updateRenderTargetMipmap(ie)),Y&&C.end(R),E.isScene===!0&&E.onAfterRender(R,E,z),Te.resetDefaultState(),V=-1,Q=null,w.pop(),w.length>0?(M=w[w.length-1],de.setTextureUnits(M.state.textureUnits),te===!0&&Z.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,L!==null&&L.renderEnd()};function Uu(E,z,ne,Y){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)ne=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Ge=z.isArrayCamera?re:J;if(!E.frustumCulled||E.intersectsFrustum(Ge)){Y&&Le.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ge);let Ie=j.update(E),Be=E.material;Be.visible&&T.push(E,Ie,Be,ne,Le.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let Ge=z.isArrayCamera?re:J;if(!E.frustumCulled||E.intersectsFrustum(Ge)){let Ie=j.update(E),Be=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Le.copy(E.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Le.copy(Ie.boundingSphere.center)),Le.applyMatrix4(E.matrixWorld).applyMatrix4(ge)),Array.isArray(Be)){let $e=Ie.groups;for(let rt=0,Mt=$e.length;rt<Mt;rt++){let Xe=$e[rt],_t=Be[Xe.materialIndex];_t&&_t.visible&&T.push(E,Ie,_t,ne,Le.z,Xe,z)}}else Be.visible&&T.push(E,Ie,Be,ne,Le.z,null,z)}}}let Pe=E.children;for(let Ge=0,Ie=Pe.length;Ge<Ie;Ge++)Uu(Pe[Ge],z,ne,Y)}function tm(E,z,ne,Y){let{opaque:$,transmissive:Pe,transparent:Ge}=E;M.setupLightsView(ne),te===!0&&Z.setGlobalState(R.clippingPlanes,ne),Y&&W.viewport(se.copy(Y)),$.length>0&&Gc($,z,ne),Pe.length>0&&Gc(Pe,z,ne),Ge.length>0&&Gc(Ge,z,ne),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function nm(E,z,ne,Y){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){let Xe=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new Gt(1,1,{generateMipmaps:!0,type:Xe?xn:ni,minFilter:vi,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Pe=M.state.transmissionRenderTarget[Y.id],Ge=Y.viewport||se;Pe.setSize(Ge.z*R.transmissionResolutionScale,Ge.w*R.transmissionResolutionScale);let Ie=R.getRenderTarget(),Be=R.getActiveCubeFace(),$e=R.getActiveMipmapLevel();R.setRenderTarget(Pe),R.getClearColor(ee),Se=R.getClearAlpha(),Se<1&&R.setClearColor(16777215,.5),R.clear(),je&&Ae.render(ne);let rt=R.toneMapping;R.toneMapping=hi;let Mt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),te===!0&&Z.setGlobalState(R.clippingPlanes,Y),Gc(E,ne,Y),de.updateMultisampleRenderTarget(Pe),de.updateRenderTargetMipmap(Pe),it.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let _t=0,sn=z.length;_t<sn;_t++){let Ht=z[_t],{object:kt,geometry:Cn,material:Ve,group:Wn}=Ht;if(Ve.side===$t&&kt.layers.test(Y.layers)){let It=Ve.side;Ve.side=Rn,Ve.needsUpdate=!0,im(kt,ne,Y,Cn,Ve,Wn),Ve.side=It,Ve.needsUpdate=!0,Xe=!0}}Xe===!0&&(de.updateMultisampleRenderTarget(Pe),de.updateRenderTargetMipmap(Pe))}R.setRenderTarget(Ie,Be,$e),R.setClearColor(ee,Se),Mt!==void 0&&(Y.viewport=Mt),R.toneMapping=rt}function Gc(E,z,ne){let Y=z.isScene===!0?z.overrideMaterial:null;for(let $=0,Pe=E.length;$<Pe;$++){let Ge=E[$],{object:Ie,geometry:Be,group:$e}=Ge,rt=Ge.material;rt.allowOverride===!0&&Y!==null&&(rt=Y),Ie.layers.test(ne.layers)&&im(Ie,z,ne,Be,rt,$e)}}function im(E,z,ne,Y,$,Pe){L!==null&&$.isNodeMaterial&&L.setObject(E,$),E.onBeforeRender(R,z,ne,Y,$,Pe),E.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(R,z,ne,Y,E,Pe),$.transparent===!0&&$.side===$t&&$.forceSinglePass===!1?($.side=Rn,$.needsUpdate=!0,R.renderBufferDirect(ne,z,Y,$,E,Pe),$.side=os,$.needsUpdate=!0,R.renderBufferDirect(ne,z,Y,$,E,Pe),$.side=$t):R.renderBufferDirect(ne,z,Y,$,E,Pe),E.onAfterRender(R,z,ne,Y,$,Pe)}function sm(E){let z=0;for(let ne of E)ne.texture!==null&&z++;return z}function mo(E,z,ne){z.isScene!==!0&&(z=Qe);let Y=oe.get(E),$=M.state.lights,Pe=M.state.shadowsArray,Ge=$.state.version,Ie=q.getParameters(E,$.state,Pe,z,ne,M.state.lightProbeGridArray),Be=q.getProgramCacheKey(Ie),$e=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;let rt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=A.get(E.envMap||Y.environment,rt),Y.envMapRotation=Y.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,$e===void 0&&(E.addEventListener("dispose",lt),$e=new Map,Y.programs=$e,Y.programVariants=new Map);let Mt=$e.get(Be);if(Mt!==void 0){if(Y.currentProgram===Mt&&Y.lightsStateVersion===Ge)return am(E,Ie),Mt}else Ie.uniforms=q.getUniforms(E),L!==null&&E.isNodeMaterial&&L.build(E,ne,Ie),E.onBeforeCompile(Ie,R),Mt=q.acquireProgram(Ie,Be),$e.set(Be,Mt),Y.uniforms=Ie.uniforms;let Xe=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Xe.clippingPlanes=Z.uniform),am(E,Ie),Y.needsLights=mx(E),Y.lightsStateVersion=Ge,Y.needsLights&&(Xe.ambientLightColor.value=$.state.ambient,Xe.sunLights.value=$.state.sun,Xe.sunLightShadows.value=$.state.sunShadow,Xe.directionalLights.value=$.state.directional,Xe.directionalLightShadows.value=$.state.directionalShadow,Xe.spotLights.value=$.state.spot,Xe.spotLightShadows.value=$.state.spotShadow,Xe.rectAreaLights.value=$.state.rectArea,Xe.ltc_1.value=$.state.rectAreaLTC1,Xe.ltc_2.value=$.state.rectAreaLTC2,Xe.pointLights.value=$.state.point,Xe.pointLightShadows.value=$.state.pointShadow,Xe.hemisphereLights.value=$.state.hemi,Xe.sunShadowMatrix.value=$.state.sunShadowMatrix,Xe.sunShadowCascade.value=$.state.sunShadowCascade,Xe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Xe.spotLightMatrix.value=$.state.spotLightMatrix,Xe.spotLightMap.value=$.state.spotLightMap,Xe.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=sm(M.state.lightProbeGridArray),Y.currentProgram=Mt,Y.uniformsList=null,Mt}function dx(E,z,ne,Y,$){let Pe=oe.get(E),Ge=Pe.currentProgram.id+","+Y+","+$,Ie=Pe.programVariants.get(Ge);return Ie===void 0?(Ie=mo(E,z,ne),Pe.programVariants.set(Ge,Ie)):(Pe.currentProgram=Ie,Pe.uniformsList=null,Pe.outputColorSpace=Y,Pe.toneMapping=$),Ie}function rm(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Ya.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function am(E,z){let ne=oe.get(E);ne.outputColorSpace=z.outputColorSpace,ne.batching=z.batching,ne.batchingColor=z.batchingColor,ne.instancing=z.instancing,ne.instancingColor=z.instancingColor,ne.instancingMorph=z.instancingMorph,ne.skinning=z.skinning,ne.morphTargets=z.morphTargets,ne.morphNormals=z.morphNormals,ne.morphColors=z.morphColors,ne.morphTargetsCount=z.morphTargetsCount,ne.numClippingPlanes=z.numClippingPlanes,ne.numIntersection=z.numClipIntersection,ne.vertexAlphas=z.vertexAlphas,ne.vertexTangents=z.vertexTangents,ne.toneMapping=z.toneMapping}function fx(E,z,ne,Y,$){z.isScene!==!0&&(z=Qe),de.resetTextureUnits();let Pe=z.fog,Ge=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,Ie=ie===null?R.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:bt.workingColorSpace,Be=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,$e=A.get(Y.envMap||Ge,Be),rt=Y.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Mt=!!ne.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Xe=!!ne.morphAttributes.position,_t=!!ne.morphAttributes.normal,sn=!!ne.morphAttributes.color,Ht=hi;Y.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ht=R.toneMapping);let kt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Cn=kt!==void 0?kt.length:0,Ve=oe.get(Y),Wn=M.state.lights;if(te===!0&&(Me===!0||E!==Q)){let Xt=E===Q&&Y.id===V;Z.setState(Y,E,Xt)}let It=!1,ur=!1;Y.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==Wn.state.version||$.isBatchedMesh&&Ve.batching===!1||!$.isBatchedMesh&&Ve.batching===!0||$.isBatchedMesh&&Ve.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ve.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ve.instancing===!1||!$.isInstancedMesh&&Ve.instancing===!0||$.isSkinnedMesh&&Ve.skinning===!1||!$.isSkinnedMesh&&Ve.skinning===!0||$.isInstancedMesh&&Ve.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ve.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ve.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ve.instancingMorph===!1&&$.morphTexture!==null||Ve.envMap!==$e||Y.fog===!0&&Ve.fog!==Pe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==Z.numPlanes||Ve.numIntersection!==Z.numIntersection)||Ve.vertexAlphas!==rt||Ve.vertexTangents!==Mt||Ve.morphTargets!==Xe||Ve.morphNormals!==_t||Ve.morphColors!==sn||Ve.morphTargetsCount!==Cn||Ve.numLightProbeGrids!==sm(M.state.lightProbeGridArray)?It=!0:(Ve.outputColorSpace!==Ie||Ve.toneMapping!==Ht)&&(ur=!0):(It=!0,Ve.__version=Y.version);let Pn=Ve.currentProgram;(It===!0||ur===!0)&&(Pn=ur===!0?dx(Y,z,$,Ie,Ht):mo(Y,z,$),L&&Y.isNodeMaterial&&L.onUpdateProgram(Y,Pn,Ve));let Vc=!1,zs=!1,dr=!1,Rt=Pn.getUniforms(),wn=Ve.uniforms;if(W.useProgram(Pn.program)&&(Vc=!0,zs=!0,dr=!0),Y.id!==V&&(V=Y.id,zs=!0),Vc||Q!==E){W.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Rt.setValue(B,"projectionMatrix",E.projectionMatrix),Rt.setValue(B,"viewMatrix",E.matrixWorldInverse);let bn=Rt.map.cameraPosition;bn!==void 0&&bn.setValue(B,ke.setFromMatrixPosition(E.matrixWorld)),Ct.logarithmicDepthBuffer&&Rt.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Rt.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),Q!==E&&(Q=E,zs=!0,dr=!0)}if(Ve.needsLights&&(Wn.state.sunShadowMap.length>0&&Rt.setValue(B,"sunShadowMap",Wn.state.sunShadowMap,de),Wn.state.directionalShadowMap.length>0&&Rt.setValue(B,"directionalShadowMap",Wn.state.directionalShadowMap,de),Wn.state.spotShadowMap.length>0&&Rt.setValue(B,"spotShadowMap",Wn.state.spotShadowMap,de),Wn.state.pointShadowMap.length>0&&Rt.setValue(B,"pointShadowMap",Wn.state.pointShadowMap,de)),$.isSkinnedMesh){Rt.setOptional(B,$,"bindMatrix"),Rt.setOptional(B,$,"bindMatrixInverse");let Xt=$.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),Rt.setValue(B,"boneTexture",Xt.boneTexture,de))}$.isBatchedMesh&&(Rt.setOptional(B,$,"batchingTexture"),Rt.setValue(B,"batchingTexture",$._matricesTexture,de),Rt.setOptional(B,$,"batchingIdTexture"),Rt.setValue(B,"batchingIdTexture",$._indirectTexture,de),Rt.setOptional(B,$,"batchingColorTexture"),$._colorsTexture!==null&&Rt.setValue(B,"batchingColorTexture",$._colorsTexture,de));let Ai=ne.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&D.update($,ne,Pn),(zs||Ve.receiveShadow!==$.receiveShadow)&&(Ve.receiveShadow=$.receiveShadow,Rt.setValue(B,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(wn.envMapIntensity.value=z.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=BS()),zs){if(Rt.setValue(B,"toneMappingExposure",R.toneMappingExposure),Ve.needsLights&&px(wn,dr),Pe&&Y.fog===!0&&ae.refreshFogUniforms(wn,Pe),ae.refreshMaterialUniforms(wn,Y,Ee,He,M.state.transmissionRenderTarget[E.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let Xt=_,bn=0;for(let Ji of M.state.lightProbeGridArray)Ji.texture!==null&&(Xt.textures[bn]=Ji.texture,Xt.min[bn]=Ji.boundingBox.min,Xt.max[bn]=Ji.boundingBox.max,Xt.resolution[bn]=Ji.resolution,Xt.intensity[bn]=Ji.intensity,bn++);for(let Ji in Xt)Xt[Ji].length=bn;wn.probesSH.value=Xt.textures,wn.probesMin.value=Xt.min,wn.probesMax.value=Xt.max,wn.probesResolution.value=Xt.resolution,wn.probesIntensity.value=Xt.intensity}Ya.upload(B,rm(Ve),wn,de)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ya.upload(B,rm(Ve),wn,de),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Rt.setValue(B,"center",$.center),Rt.setValue(B,"modelViewMatrix",$.modelViewMatrix),Rt.setValue(B,"normalMatrix",$.normalMatrix),Rt.setValue(B,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){let Xt=Y.uniformsGroups;for(let bn=0,Ji=Xt.length;bn<Ji;bn++){let cm=Xt[bn];Re.update(cm,Pn),Re.bind(cm,Pn)}}return Pn}function px(E,z){E.ambientLightColor.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function mx(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(E,z,ne){let Y=oe.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),oe.get(E.texture).__webglTexture=z,oe.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ne,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let ne=oe.get(E);ne.__webglFramebuffer=z,ne.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,ne=0){ie=E,X=z,O=ne;let Y=null,$=!1,Pe=!1;if(E){let Ie=oe.get(E);if(Ie.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(B.FRAMEBUFFER,Ie.__webglFramebuffer),se.copy(E.viewport),xe.copy(E.scissor),We=E.scissorTest,W.viewport(se),W.scissor(xe),W.setScissorTest(We),V=-1;return}else if(Ie.__webglFramebuffer===void 0)de.setupRenderTarget(E);else if(Ie.__hasExternalTextures)de.rebindTextures(E,oe.get(E.texture).__webglTexture,oe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let rt=E.depthTexture;if(Ie.__boundDepthTexture!==rt){if(rt!==null&&oe.has(rt)&&(E.width!==rt.image.width||E.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(E)}}let Be=E.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Pe=!0);let $e=oe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($e[z])?Y=$e[z][ne]:Y=$e[z],$=!0):E.samples>0&&de.useMultisampledRTT(E)===!1?Y=oe.get(E).__webglMultisampledFramebuffer:Array.isArray($e)?Y=$e[ne]:Y=$e,se.copy(E.viewport),xe.copy(E.scissor),We=E.scissorTest}else se.copy(le).multiplyScalar(Ee).round(),xe.copy(ve).multiplyScalar(Ee).round(),We=we;if(ne!==0&&(Y=F),W.bindFramebuffer(B.FRAMEBUFFER,Y)&&W.drawBuffers(E,Y),W.viewport(se),W.scissor(xe),W.setScissorTest(We),$){let Ie=oe.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ie.__webglTexture,ne)}else if(Pe){let Ie=z;for(let Be=0;Be<E.textures.length;Be++){let $e=oe.get(E.textures[Be]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Be,$e.__webglTexture,ne,Ie)}}else if(E!==null&&ne!==0){let Ie=oe.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ie.__webglTexture,ne)}V=-1};function om(E){let z=oe.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=Ct.textureFormatReadable(E.format),z.__typeReadable=Ct.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,ne,Y,$,Pe,Ge,Ie=0){if(!(E&&E.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=oe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(Be=Be[Ge]),Array.isArray(Be)&&(Be=Be[0]),Be){let $e=W.getBoundFramebuffer(B.READ_FRAMEBUFFER);W.bindFramebuffer(B.READ_FRAMEBUFFER,Be);try{let rt=E.textures[Ie],Mt=rt.format,Xe=rt.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ie);let _t=om(rt);if(_t.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-Y&&ne>=0&&ne<=E.height-$&&B.readPixels(z,ne,Y,$,_e.convert(Mt),_e.convert(Xe),Pe)}finally{W.bindFramebuffer(B.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(E,z,ne,Y,$,Pe,Ge,Ie=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=oe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(Be=Be[Ge]),Array.isArray(Be)&&(Be=Be[0]),Be)if(z>=0&&z<=E.width-Y&&ne>=0&&ne<=E.height-$){let $e=W.getBoundFramebuffer(B.READ_FRAMEBUFFER);W.bindFramebuffer(B.READ_FRAMEBUFFER,Be);let rt=E.textures[Ie],Mt=rt.format,Xe=rt.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ie);let _t=om(rt);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,sn),B.bufferData(B.PIXEL_PACK_BUFFER,Pe.byteLength,B.STREAM_READ),B.readPixels(z,ne,Y,$,_e.convert(Mt),_e.convert(Xe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),W.bindFramebuffer(B.READ_FRAMEBUFFER,$e);let Ht=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await H0(B,Ht,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,sn),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Pe),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(sn),B.deleteSync(Ht),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,ne=0){let Y=Math.pow(2,-ne),$=Math.floor(E.image.width*Y),Pe=Math.floor(E.image.height*Y),Ge=z!==null?z.x:0,Ie=z!==null?z.y:0;de.setTexture2D(E,0),W.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,ne,0,0,Ge,Ie,$,Pe),W.unbindTexture()},this.copyTextureToTexture=function(E,z,ne=null,Y=null,$=0,Pe=0){let Ge,Ie,Be,$e,rt,Mt,Xe,_t,sn,Ht=E.isCompressedTexture?E.mipmaps[Pe]:E.image;if(ne!==null)Ge=ne.max.x-ne.min.x,Ie=ne.max.y-ne.min.y,Be=ne.isBox3?ne.max.z-ne.min.z:1,$e=ne.min.x,rt=ne.min.y,Mt=ne.isBox3?ne.min.z:0;else{let Rt=Math.pow(2,-$);Ge=Math.floor(E.width*Rt),Ie=Math.floor(E.height*Rt),E.isDataArrayTexture?Be=Ht.depth:E.isData3DTexture?Be=Math.floor(Ht.depth*Rt):Be=1,$e=0,rt=0,Mt=0}Y!==null?(Xe=Y.x,_t=Y.y,sn=Y.z):(Xe=0,_t=0,sn=0);let kt=_e.convert(z.format),Cn=_e.convert(z.type),Ve;z.isData3DTexture?(de.setTexture3D(z,0),Ve=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(de.setTexture2DArray(z,0),Ve=B.TEXTURE_2D_ARRAY):(de.setTexture2D(z,0),Ve=B.TEXTURE_2D),W.activeTexture(B.TEXTURE0),W.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),W.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),W.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);let Wn=W.getParameter(B.UNPACK_ROW_LENGTH),It=W.getParameter(B.UNPACK_IMAGE_HEIGHT),ur=W.getParameter(B.UNPACK_SKIP_PIXELS),Pn=W.getParameter(B.UNPACK_SKIP_ROWS),Vc=W.getParameter(B.UNPACK_SKIP_IMAGES);W.pixelStorei(B.UNPACK_ROW_LENGTH,Ht.width),W.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ht.height),W.pixelStorei(B.UNPACK_SKIP_PIXELS,$e),W.pixelStorei(B.UNPACK_SKIP_ROWS,rt),W.pixelStorei(B.UNPACK_SKIP_IMAGES,Mt);let zs=E.isDataArrayTexture||E.isData3DTexture,dr=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let Rt=oe.get(E),wn=oe.get(z),Ai=oe.get(Rt.__renderTarget),Xt=oe.get(wn.__renderTarget);W.bindFramebuffer(B.READ_FRAMEBUFFER,Ai.__webglFramebuffer),W.bindFramebuffer(B.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let bn=0;bn<Be;bn++)zs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,oe.get(E).__webglTexture,$,Mt+bn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,oe.get(z).__webglTexture,Pe,sn+bn)),B.blitFramebuffer($e,rt,$e+Ge,rt+Ie,Xe,_t,Xe+Ge,_t+Ie,B.DEPTH_BUFFER_BIT,B.NEAREST);W.bindFramebuffer(B.READ_FRAMEBUFFER,null),W.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||oe.has(E)){let Rt=oe.get(E),wn=oe.get(z);W.bindFramebuffer(B.READ_FRAMEBUFFER,k),W.bindFramebuffer(B.DRAW_FRAMEBUFFER,G);for(let Ai=0;Ai<Be;Ai++)zs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rt.__webglTexture,$,Mt+Ai):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Rt.__webglTexture,$),dr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,wn.__webglTexture,Pe,sn+Ai):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,wn.__webglTexture,Pe),$!==0?B.blitFramebuffer($e,rt,$e+Ge,rt+Ie,Xe,_t,Xe+Ge,_t+Ie,B.COLOR_BUFFER_BIT,B.NEAREST):dr?B.copyTexSubImage3D(Ve,Pe,Xe,_t,sn+Ai,$e,rt,Ge,Ie):B.copyTexSubImage2D(Ve,Pe,Xe,_t,$e,rt,Ge,Ie);W.bindFramebuffer(B.READ_FRAMEBUFFER,null),W.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else dr?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Ve,Pe,Xe,_t,sn,Ge,Ie,Be,kt,Cn,Ht.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(Ve,Pe,Xe,_t,sn,Ht.width,Ht.height,Be,kt,Ht.data):B.texSubImage3D(Ve,Pe,Xe,_t,sn,Ge,Ie,Be,kt,Cn,Ht):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Pe,Xe,_t,Ge,Ie,kt,Cn,Ht.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Pe,Xe,_t,Ht.width,Ht.height,kt,Ht.data):B.texSubImage2D(B.TEXTURE_2D,Pe,Xe,_t,Ge,Ie,kt,Cn,Ht);W.pixelStorei(B.UNPACK_ROW_LENGTH,Wn),W.pixelStorei(B.UNPACK_IMAGE_HEIGHT,It),W.pixelStorei(B.UNPACK_SKIP_PIXELS,ur),W.pixelStorei(B.UNPACK_SKIP_ROWS,Pn),W.pixelStorei(B.UNPACK_SKIP_IMAGES,Vc),Pe===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&B.generateMipmap(Ve),W.unbindTexture()},this.initRenderTarget=function(E){oe.get(E).__webglFramebuffer===void 0&&de.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?de.setTextureCube(E,0):E.isData3DTexture?de.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?de.setTexture2DArray(E,0):de.setTexture2D(E,0),W.unbindTexture()},this.resetState=function(){X=0,O=0,ie=null,W.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};function zr(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new ct;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Pg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let b=0;b<a[h].length;++b)f.push(a[h][b][d]);let m=Pg(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function Pg(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Un:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new an(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let b=h.getComponent(d,m);o.setComponent(d+u,m,b)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Dg=new Float64Array(1),Ig=new Int32Array(Dg.buffer);function Ng(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let M of n)s+=M.itemSize;let r=n.length>0?n[0].count:0,a=t?t.count:r,o=e*.5,c=Math.pow(10,Math.log10(1/e)),l=o*c,h=new Float64Array(r*s),u=0;for(let M of n){let v=M.itemSize;for(let w=0;w<r;w++)for(let C=0;C<v;C++){let R=Math.trunc(M.getComponent(w,C)*c+l)+0;h[w*s+u+C]=R===R?R:.5}u+=v}let d=1;for(;d<r*2;)d<<=1;let f=d-1,m=new Uint32Array(d).fill(4294967295),b=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),p=new Uint32Array(a),x=0;for(let M=0;M<a;M++){let v=t?t.getX(M):M,w=b[v];if(w===4294967295){let C=v*s,R=-2128831035;for(let L=0;L<s;L++)Dg[0]=h[C+L],R^=Ig[0]^Ig[1],R=Math.imul(R,2654435761),R^=R>>>16;R=Math.imul(R,2246822507),R^=R>>>13,R=Math.imul(R,3266489909),R^=R>>>16;let P=R&f;for(;;){let L=m[P];if(L===4294967295){g[x]=v,w=x++,m[P]=v;break}let F=L*s,k=!0;for(let G=0;G<s;G++)if(h[F+G]!==h[C+G]){k=!1;break}if(k){w=b[L];break}P=P+1&f}b[v]=w}p[M]=w}let y=g.subarray(0,x),_=new Map,T=i.clone();for(let M in i.attributes)T.setAttribute(M,Lg(i.attributes[M],y,_));for(let M in i.morphAttributes)T.morphAttributes[M]=i.morphAttributes[M].map(v=>Lg(v,y,_));return T.setIndex(x>65535?new Sr(p.buffer,1):new Mr(p,1)),T}function vf(i,e){if(e===jd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ka||e===bc){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ka)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Lg(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?t.get(s):void 0;if(a===void 0){let c=new s.array.constructor(e.length*r);for(let l=0;l<e.length;l++)for(let h=0;h<r;h++)c[l*r+h]=s.array[e[l]*r+h];a=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&t.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}function Fg(i){let e=new Map,t=new Map,n=i.clone();return Ug(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Ug(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Ug(i.children[n],e.children[n],t)}var Jh=class extends as{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ef(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new Zh(t,vt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Zh(t,vt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new zf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ls.extractUrlBase(e);a=Ls.resolveURL(l,this.path)}else a=Ls.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new za(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Hg){try{a[vt.KHR_BINARY_GLTF]=new Hf(e)}catch(u){s&&s(u);return}r=JSON.parse(a[vt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Kf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case vt.KHR_MATERIALS_UNLIT:a[u]=new wf;break;case vt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Gf(r,this.dracoLoader);break;case vt.KHR_TEXTURE_TRANSFORM:a[u]=new Vf;break;case vt.KHR_MESH_QUANTIZATION:a[u]=new Wf;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function zS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function tn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var vt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Sf=class{constructor(e){this.parser=e,this.name=vt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ne(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Tn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new xi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Nr(h),l.distance=u;break;case"spot":l=new Dr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ds(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},wf=class{constructor(){this.name=vt.KHR_MATERIALS_UNLIT}getMaterialType(){return $n}extendParams(e,t,n){let s=[];e.color=new Ne(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Tn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Nt))}return Promise.all(s)}},Tf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ef=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(r,r)}return Promise.all(s)}},Af=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Rf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Cf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Pf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SHEEN}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Tn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Nt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},If=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Lf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_VOLUME}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(r[0],r[1],r[2],Tn),Promise.all(s)}},Df=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IOR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Nf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(r[0],r[1],r[2],Tn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Nt)),Promise.all(s)}},Ff=class{constructor(e){this.parser=e,this.name=vt.EXT_MATERIALS_BUMP}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Uf=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zt:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Of=class{constructor(e){this.parser=e,this.name=vt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},kf=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Bf=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Zh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},zf=class{constructor(e){this.name=vt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==_i.TRIANGLES&&l.mode!==_i.TRIANGLE_STRIP&&l.mode!==_i.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let b=new ze,g=new I,p=new pt,x=new I(1,1,1),y=new Di(m.geometry,m.material,d);for(let T=0;T<d;T++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,T),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,T),c.SCALE&&x.fromBufferAttribute(c.SCALE,T),y.setMatrixAt(T,b.compose(g,p,x));let _=null;for(let T in c)if(T==="_COLOR_0"){let M=c[T];y.instanceColor=new En(M.array,M.itemSize,M.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(_===null){let v=y.geometry;_=new ct,_.name=v.name;for(let w in v.attributes)_.setAttribute(w,v.attributes[w]);for(let w in v.morphAttributes)_.morphAttributes[w]=v.morphAttributes[w];v.index!==null&&_.setIndex(v.index),_.morphTargetsRelative=v.morphTargetsRelative;for(let w of v.groups)_.addGroup(w.start,w.count,w.materialIndex);v.boundingBox!==null&&(_.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(_.boundingSphere=v.boundingSphere.clone()),_.drawRange.start=v.drawRange.start,_.drawRange.count=v.drawRange.count,_.userData=Object.assign({},v.userData),y.geometry=_}let M=c[T];_.setAttribute(T,new En(M.array,M.itemSize,M.normalized))}Kt.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Hg="glTF",Sc=12,Og={JSON:1313821514,BIN:5130562},Hf=class{constructor(e){this.name=vt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Sc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Hg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Sc,r=new DataView(e,Sc),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Og.JSON){let l=new Uint8Array(e,Sc+a,o);this.content=n.decode(l)}else if(c===Og.BIN){let l=Sc+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Gf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=vt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Xf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Xf[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=$a[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let m in f.attributes){let b=f.attributes[m],g=c[m];g!==void 0&&(b.normalized=g)}u(f)},o,l,Tn,d)})})}},Vf=class{constructor(){this.name=vt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Wf=class{constructor(){this.name=vt.KHR_MESH_QUANTIZATION}},$h=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,b=m-l,g=-2*f+3*d,p=f-d,x=1-g,y=p-d+u;for(let _=0;_!==o;_++){let T=a[b+_+o],M=a[b+_+c]*h,v=a[m+_+o],w=a[m+_]*h;r[_]=x*T+y*M+g*v+p*w}return r}},HS=new pt,qf=class extends $h{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return HS.fromArray(r).normalize().toArray(r),r}},_i={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},$a={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},kg={9728:Ft,9729:on,9984:Xa,9985:sh,9986:hc,9987:vi},Bg={33071:Jn,33648:Aa,10497:An},_f={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},tr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},GS={CUBICSPLINE:void 0,LINEAR:vr,STEP:xr},yf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function VS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Tt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:os})),i.DefaultMaterial}function Hr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ds(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function WS(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function qS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function XS(i){let e,t=i.extensions&&i.extensions[vt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Mf(t.attributes):e=i.indices+":"+Mf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Mf(i.targets[n]);return e}function Mf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function jf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function jS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var KS=new ze,Kf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new zS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Pr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new cc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new za(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Hr(r,o,s),ds(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[vt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ls.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=_f[s.type],o=$a[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new an(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=_f[s.type],l=$a[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,b,g;if(f&&f!==u){let p=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(x);y||(b=new l(o,p*f,s.count*f/h),y=new wr(b,f/h),t.cache.add(x,y)),g=new Xs(y,c,d%f/h,m)}else o===null?b=new l(s.count*c):b=new l(o,d,s.count*c),g=new an(b,c,m);if(s.sparse!==void 0){let p=_f.SCALAR,x=$a[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,T=new x(a[1],y,s.sparse.count*p),M=new l(a[2],_,s.sparse.count*c);o!==null&&(g=new an(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let v=0,w=T.length;v<w;v++){let C=T[v];if(g.setX(C,M[v*c]),c>=2&&g.setY(C,M[v*c+1]),c>=3&&g.setZ(C,M[v*c+2]),c>=4&&g.setW(C,M[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=kg[d.magFilter]||on,h.minFilter=kg[d.minFilter]||vi,h.wrapS=Bg[d.wrapS]||An,h.wrapT=Bg[d.wrapT]||An,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ft&&h.minFilter!==on,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(f,m){let b=f;t.isImageBitmapLoader===!0&&(b=function(g){let p=new pn(g);p.needsUpdate=!0,f(p)}),t.load(Ls.resolveURL(d,r.path),b,void 0,m)})})}let u=h.then(function(d){return l===!0&&o.revokeObjectURL(c),ds(d,a),d.userData.mimeType=a.mimeType||jS(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[vt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[vt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[vt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Oa,Dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ua,Dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Tt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[vt.KHR_MATERIALS_UNLIT]){let u=s[vt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ne(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Tn),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Nt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=$t);let h=r.alphaMode||yf.OPAQUE;if(h===yf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===yf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==$n&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new he(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==$n&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==$n){let u=r.emissiveFactor;o.emissive=new Ne().setRGB(u[0],u[1],u[2],Tn)}return r.emissiveTexture!==void 0&&a!==$n&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Nt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),ds(u,r),t.associations.set(u,{materials:e}),r.extensions&&Hr(s,u,r),u})}createUniqueName(e){let t=Bt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[vt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return zg(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=XS(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[vt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=zg(new ct,l,t),l.mode===_i.TRIANGLE_STRIP?d=d.then(f=>vf(f,bc)):l.mode===_i.TRIANGLE_FAN&&(d=d.then(f=>vf(f,Ka))),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?VS(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let b=h[f],g=a[f],p,x=l[f];if(g.mode===_i.TRIANGLES||g.mode===_i.TRIANGLE_STRIP||g.mode===_i.TRIANGLE_FAN||g.mode===void 0){let y=r.isSkinnedMesh===!0,_=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");y&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=y&&_?new Bo(b,x):new Ye(b,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===_i.LINES)p=new Ho(b,x);else if(g.mode===_i.LINE_STRIP)p=new Er(b,x);else if(g.mode===_i.LINE_LOOP)p=new Go(b,x);else if(g.mode===_i.POINTS)p=new Ar(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&qS(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ds(p,r),g.extensions&&Hr(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Hr(s,u[0],r),u[0];let d=new st;r.extensions&&Hr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new rn(ls.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ti(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ds(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new ze;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new zo(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],m=s.samplers[f.sampler],b=f.target,g=b.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,x=s.parameters!==void 0?s.parameters[m.output]:m.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(m),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],b=u[3],g=u[4],p=[];for(let y=0,_=d.length;y<_;y++){let T=d[y],M=f[y],v=m[y],w=b[y],C=g[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let R=n._createAnimationTracks(T,M,v,w,C);if(R)for(let P=0;P<R.length;P++)p.push(R[P])}let x=new ac(r,void 0,p);return ds(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,KS)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,m=u[0];h.pivot=new I().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Fa:l.length>1?h=new st:l.length===1?h=l[0]:h=new Kt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),ds(h,r),r.extensions&&Hr(n,h,r),r.matrix!==void 0){let u=new ze;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new st;n.name&&(r.name=s.createUniqueName(n.name)),ds(r,n),n.extensions&&Hr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let d=c[h];d.parent!==null?r.add(Fg(d)):r.add(d)}let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Dn||d instanceof pn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}tr[r.path]===tr.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(tr[r.path]){case tr.weights:h=Cs;break;case tr.rotation:h=Ps;break;case tr.translation:case tr.scale:h=Js;break;default:n.itemSize===1?h=Cs:h=Js;break}let u=s.interpolation!==void 0?GS[s.interpolation]:vr,d=this._getArrayFromAccessor(n);for(let f=0,m=c.length;f<m;f++){let b=new h(c[f]+"."+tr[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=jf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ps?qf:$h;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function YS(i,e,t){let n=e.attributes,s=new ci;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){let h=jf($a[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,c=new I;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let b=jf($a[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Zn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function zg(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Xf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return bt.workingColorSpace!==Tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bt.workingColorSpace}" not supported.`),ds(i,e),YS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?WS(i,e.targets,t):i})}var Gg=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),y=0;y<p.length;++y){var _=p.charCodeAt(y);x[y]=_>96?_-97:_>64?_-39:_+4}for(var T=0,y=0;y<p.length;++y)x[T++]=x[y]<60?n[x[y]]:(x[y]-60)*64+x[++y];return x.buffer.slice(0,T)}function c(p,x,y,_,T,M,v){var w=p.exports.sbrk,C=_+3&-4,R=w(C*T),P=w(M.length),L=new Uint8Array(p.exports.memory.buffer);L.set(M,P);var F=x(R,_,T,P,M.length);if(F==0&&v&&v(R,C,T),y.set(L.subarray(R,R+_*T)),w(R-w(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(y){var _=y.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function m(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),y=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(y),T=u.length;T<p;++T)u[T]=f(_);for(var T=p;T<u.length;++T)u[T].object.postMessage({});u.length=p,URL.revokeObjectURL(_)}function b(p,x,y,_,T){for(var M=u[0],v=1;v<u.length;++v)u[v].pending<M.pending&&(M=u[v]);return new Promise(function(w,C){var R=new Uint8Array(y),P=++d;M.pending+=p,M.requests[P]={resolve:w,reject:C},M.object.postMessage({id:P,count:p,size:x,source:R,mode:_,filter:T},[R.buffer])})}function g(p){var x=p.data;self.ready.then(function(y){if(!x.id)return self.close();try{var _=new Uint8Array(x.count*x.size);c(y,y.exports[x.mode],_,x.count,x.size,x.source,y.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(T){self.postMessage({id:x.id,count:x.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,x,y,_,T){c(r,r.exports.meshopt_decodeVertexBuffer,p,x,y,_,r.exports[l[T]])},decodeIndexBuffer:function(p,x,y,_){c(r,r.exports.meshopt_decodeIndexBuffer,p,x,y,_)},decodeIndexSequence:function(p,x,y,_){c(r,r.exports.meshopt_decodeIndexSequence,p,x,y,_)},decodeGltfBuffer:function(p,x,y,_,T,M){c(r,r.exports[h[T]],p,x,y,_,r.exports[l[M]])},decodeGltfBufferAsync:function(p,x,y,_,T){return u.length>0?b(p,x,y,h[_],l[T]):a.then(function(){var M=new Uint8Array(p*x);return c(r,r.exports[h[_]],M,p,x,y,r.exports[l[T]]),M})}}})();var JS=i=>()=>(i=Math.imul(i^i>>>15,2246822519)+2654435769|0,((i^i>>>13)>>>0)/4294967296);function Zf(i,e,t){let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n}function $f(i,e){let t=new Ni(i);return t.wrapS=t.wrapT=An,t.anisotropy=8,e&&(t.colorSpace=Nt),t}function Vg(i,e,t,n){let s=new ImageData(e,t);for(let r=0;r<t;r++)for(let a=0;a<e;a++){let o=(d,f)=>i[(f+t)%t*e+(d+e)%e],c=(o(a-1,r)-o(a+1,r))*n,l=(o(a,r-1)-o(a,r+1))*n,h=Math.hypot(c,l,1),u=(r*e+a)*4;s.data[u]=(c/h*.5+.5)*255,s.data[u+1]=(-l/h*.5+.5)*255,s.data[u+2]=(1/h*.5+.5)*255,s.data[u+3]=255}return $f(Zf(e,t,r=>r.putImageData(s,0,0)))}function ZS(){let t=JS(7),n=new Float32Array(256*256),s=new Float32Array(256);for(let a of[[6,.5],[14,.55],[34,.4],[90,.22]])for(let o=0;o<a[0];o++){let c=t()*256,l=256/a[0]*.36,h=(t()*2-1)*a[1];for(let u=0;u<256;u++){let d=Math.abs(u-c);d=Math.min(d,256-d),s[u]+=h*Math.exp(-d*d/(l*l))}}for(let a=0;a<256;a++)for(let o=0;o<256;o++){let c=(a+3*Math.sin(o/256*6.283)+256)%256,l=Math.floor(c),h=c-l;n[a*256+o]=s[l]*(1-h)+s[(l+1)%256]*h}let r=new ImageData(256,256);for(let a=0;a<256*256;a++){let o=Math.max(.45,Math.min(1.35,.92+n[a]*.36));r.data[a*4]=r.data[a*4+1]=r.data[a*4+2]=Math.min(255,o*188),r.data[a*4+3]=255}return{map:$f(Zf(256,256,a=>a.putImageData(r,0,0)),!0),normal:Vg(n,256,256,1.5)}}function $S(){let e=new Float32Array(4096);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let s=n/64*Math.PI*16,r=t/64*Math.PI*16;e[t*64+n]=.5*Math.max(Math.sin(s+r*.5),Math.sin(r-s*.5))}return Vg(e,64,64,.55)}var Yf,Jf,QS;function Wg(i,{shadows:e=!0}={}){return Yf??=ZS(),Jf??=$S(),i.traverse(t=>{if(!t.isMesh)return;let n=(t.material.name||t.name).replace(/\..*/,""),s={vertexColors:!!t.geometry.attributes.color,name:n},r;n==="hair"?r=new Zt({...s,map:Yf.map,normalMap:Yf.normal,normalScale:new he(.55,.55),roughness:.56,sheen:.25,sheenRoughness:.5,sheenColor:new Ne("#7a6458")}):n==="skin"?(r=new Zt({...s,roughness:.7,sheen:.16,sheenRoughness:.6,sheenColor:new Ne("#ff9a72"),specularIntensity:.45}),ew(r)):n==="cloth"?r=new Zt({...s,side:2,roughness:.82,normalMap:Jf,normalScale:new he(.2,.2),sheen:.6,sheenRoughness:.55,sheenColor:new Ne("#7d8490"),specularIntensity:.35}):n==="band"?r=new Zt({...s,roughness:.8,normalMap:Jf,normalScale:new he(.5,.5),sheen:.3,sheenColor:new Ne("#ffc2cb")}):n==="eye"?r=new Zt({...s,roughness:.42,specularIntensity:.16}):n==="glint"?r=new $n({color:"#fffaf2"}):n==="helmet"?r=new Zt({...s,roughness:.48,clearcoat:.25,clearcoatRoughness:.35}):n==="metal"?r=new Tt({...s,metalness:.85,roughness:.32}):n==="frame"?r=new Zt({...s,metalness:.35,roughness:.42,clearcoat:.6,clearcoatRoughness:.25}):n==="chain"?r=new Tt({...s,metalness:.6,roughness:.45,map:QS??=tw()}):n==="shoe"?r=new Zt({...s,roughness:.6,sheen:.3,sheenColor:new Ne("#fff")}):r=new Tt({...s,roughness:{rubber:.8,lash:.6,strap:.65,tape:.75,glove:.8,saddle:.55}[n]??.6}),t.material=r,t.castShadow=t.receiveShadow=e&&!["glint","lash","eye","band","strap"].includes(n)}),i}function ew(i){i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
 #undef RE_Direct
 void RE_Skin(const in IncidentLight l,const in vec3 p,const in vec3 n,const in vec3 v,const in vec3 c,const in PhysicalMaterial m,inout ReflectedLight r){RE_Direct_Physical(l,p,n,v,c,m,r);
  float nl=dot(n,l.direction);vec3 w=vec3(.42,.17,.10);vec3 a=clamp((vec3(nl)+w)/((1.+w)*(1.+w)),0.,1.)-clamp(nl,0.,1.);r.directDiffuse+=max(a,vec3(-.05))*l.color*BRDF_Lambert(m.diffuseColor);}
 #define RE_Direct RE_Skin`)}}function tw(){return $f(Zf(64,16,(i,e,t)=>{i.fillStyle="#4a453f",i.fillRect(0,0,e,t);for(let n of[0,32]){i.fillStyle=n?"#e8dcc9":"#b7ab9b",i.beginPath(),i.ellipse(n+9,8,8,7,0,0,7),i.ellipse(n+23,8,8,7,0,0,7),i.rect(n+8,3,16,10),i.fill(),i.fillStyle="#5a534b";for(let s of[9,23])i.beginPath(),i.arc(n+s,8,2.6,0,7),i.fill()}}),!0)}var Qh=i=>new I(...i),eu=new I(1,0,0),nw=Math.PI*2,tu=(i,e,t)=>{let n=i.clone().normalize(),s=e.clone().addScaledVector(n,-e.dot(n)).normalize(),r=new I().crossVectors(n,s);return t.makeBasis(r,n,s)},Qa=class i{constructor(e){this.root=e.scene;let t=this.by={};this.root.traverse(o=>{t[o.name]=o});let n=this.rig=JSON.parse(t.rig.userData.rig);this.bones={},this.root.updateMatrixWorld(!0);let s=this.root.matrixWorld.clone().invert();for(let[o,c]of Object.entries(n.joints)){let l=t[o];this.bones[o]={o:l,parent:l.parent?.isBone?l.parent.name:null,p0:Qh(c),m0:new ze().multiplyMatrices(s,l.matrixWorld),R:new pt,p:Qh(c),w:new ze},l.matrixAutoUpdate=!1}this.rigInv=t.rig.matrixWorld.clone().premultiply(s).invert(),this.root.traverse(o=>{o.isSkinnedMesh&&(o.frustumCulled=!1)});let r=o=>this.bones[o].p0,a=new ze;this.limb={};for(let o of["L","R"]){let c=o==="L"?1:-1;for(let[l,h,u,d]of[["thigh","shin","foot",[.05*c,.35,1]],["upperarm","forearm","hand",null]]){let f=r(l+"_"+o),m=r(h+"_"+o),b=r(u+"_"+o),g=d?Qh(d):m.clone().sub(f.clone().add(b).multiplyScalar(.5)),p=m.clone().sub(f),x=b.clone().sub(m);this.limb[l+o]={pole:g,l1:p.length(),l2:x.length(),i1:tu(p,g,new ze).clone().transpose(),i2:tu(x,g,new ze).clone().transpose()}}}this.phase=0,this.wheel=0,this.t=0,this.effort=0,this.report={},this.set(0)}follow(e,t){let n=this.bones[e],s=this.bones[n.parent];s?(n.p.copy(n.p0).sub(s.p0).applyQuaternion(s.R).add(s.p),n.R.copy(s.R)):(n.p.copy(n.p0),n.R.identity()),t&&n.R.premultiply(t)}solve(e,t,n,s,r,a){let o=this.bones[e+"_"+s],c=this.bones[t+"_"+s],l=this.bones[n+"_"+s],h=this.limb[e+s],u=r.clone().sub(o.p),d=h.l1+h.l2,f=Math.min(u.length(),d*.9995);u.normalize();let m=(h.l1*h.l1-h.l2*h.l2+f*f)/(2*f),b=Math.sqrt(Math.max(h.l1*h.l1-m*m,0)),g=h.pole.clone().addScaledVector(u,-h.pole.dot(u)).normalize();c.p.copy(o.p).addScaledVector(u,m).addScaledVector(g,b);let p=new ze;l.p.copy(o.p).addScaledVector(u,f);let x=l.p.distanceTo(r);return o.R.setFromRotationMatrix(tu(c.p.clone().sub(o.p),h.pole,p).multiply(h.i1)),c.R.setFromRotationMatrix(tu(l.p.clone().sub(c.p),h.pole,p).multiply(h.i2)),a&&l.R.copy(a),{reach:f/d,miss:x,bend:180-ls.radToDeg(Math.acos(ls.clamp((h.l1*h.l1+h.l2*h.l2-f*f)/(2*h.l1*h.l2),-1,1)))}}static ankle(e){return ls.degToRad(9+11*Math.cos(e-3.5))}set(e){this.phase=e;let t=this.rig,n=this.by,s=this.effort,r=new pt,a=new jt,o=this.t,c=Math.sin(e),l=Math.sin(o*1.9),h=(b,g,p)=>r.setFromEuler(a.set(b,g,p));this.follow("root"),this.follow("hips",h(0,.018*c*s,.012*c*s)),this.follow("spine",h(.004*l,-.01*c*s,-.008*c*s)),this.follow("chest",h(.007*l,-.016*c*s,.012*c*s)),this.follow("neck"),this.follow("head"),this.bones.head.R.slerp(new pt,.85).premultiply(h(.012*Math.sin(o*.9)-.01*s*Math.cos(e*2)*.5,.02*Math.sin(o*.37),.008*c*s));for(let b of["L","R"]){let g=e+(b==="R"?Math.PI:0),p=b==="L"?1:-1,x=i.ankle(g),y=Qh(t.bb).add(new I(p*t.pedalX,t.crank*Math.cos(g),t.crank*Math.sin(g))),_=new pt().setFromAxisAngle(eu,x);n["pedal_"+b].position.copy(y).sub(n.bike.position),n["pedal_"+b].quaternion.copy(_);let T=y.clone().add(new I(0,t.pedalTop+t.soleH,-t.ball).applyQuaternion(_));this.follow("thigh_"+b),this.report["leg"+b]=this.solve("thigh","shin","foot",b,T,_),this.follow("upperarm_"+b),this.report["arm"+b]=this.solve("upperarm","forearm","hand",b,this.bones["hand_"+b].p0,new pt)}n.crank.quaternion.setFromAxisAngle(eu,e);let d=new ze,f=new ze,m=new I(1,1,1);for(let b in this.bones){let g=this.bones[b];f.makeTranslation(-g.p0.x,-g.p0.y,-g.p0.z),g.w.compose(g.p,g.R,m).multiply(f).multiply(g.m0)}for(let b in this.bones){let g=this.bones[b],p=g.parent?d.copy(this.bones[g.parent].w).invert():d.copy(this.rigInv);g.o.matrix.multiplyMatrices(p,g.w),g.o.matrixWorldNeedsUpdate=!0}}roll(e){this.wheel=(this.wheel+e)%nw,this.by.wheel_front.quaternion.setFromAxisAngle(eu,this.wheel),this.by.wheel_rear.quaternion.setFromAxisAngle(eu,this.wheel)}helmet(e){let t=this.by;for(let n of["helmet","straps","hair_helmet","band_helmet"])t[n]&&(t[n].visible=e);for(let n of["hair","band"])t[n]&&(t[n].visible=!e)}};var iw=i=>new I(...i),di=(i,e,t)=>new I(i,e,t),Qf=di(1,0,0),qg=new pt,ep=ls.lerp,Xg=()=>new ze;var nu=class extends Qa{constructor(e){super(e);let t=this.rig,n=o=>this.bones[o].p0,s=this.by;this.body=new st,this.bikeG=new st,this.body.rotation.order=this.bikeG.rotation.order="YXZ",this.body.add(s.rig),this.bikeG.add(s.bike);let r=this.limb.thighL;this.legLen=r.l1+r.l2,this.ankleH=t.soleH,this.stand=this.legLen*.985+this.ankleH-(n("thigh_L").y-n("hips").y);let a=n("neck").clone().sub(n("hips"));this.lean0=Math.atan2(a.z,a.y),this.crankRest=2.1}act({ride:e=1,walk:t=0,stride:n=0,tuck:s=0,crouch:r=0,look:a=0,cheer:o=0,sip:c=0}={}){if(e>=1&&!o&&!a&&!c)return;let l=this.rig,h=new pt,u=_=>h.setFromAxisAngle(Qf,_).clone(),d=1-e,f=this.bones.hips,m=Math.abs(Math.sin(t))*.022*n,b=ep(this.stand-r*.15+m+s*.02,f.p0.y,e),g=.1*n+.55*r+.25*s,p=(-this.lean0+g)*d-o*.3;this.follow("root"),this.follow("hips",u(p*.75)),f.p.y=b,f.p.z=ep(-g*.18,f.p0.z,e);let x=.008*Math.sin(this.t*2.1);this.follow("spine",u(p*.12+x)),this.follow("chest",u(p*.13+x)),this.follow("neck"),this.follow("head");let y=this.bones.head;y.R.slerp(qg,.9).premultiply(new pt().setFromEuler(new jt(.1*s-.05*o,a,0,"YXZ")));for(let _ of["L","R"]){let T=_==="L"?1:-1,M=this.phase+(_==="R"?Math.PI:0),v=t+(_==="R"?Math.PI:0),w=Qa.ankle(M),C=this.bones.hips,R=di(T*l.pedalX,l.bb[1]+l.crank*Math.cos(M),l.bb[2]+l.crank*Math.sin(M)),P=u(w),L=R.add(di(0,l.pedalTop+l.soleH,-l.ball).applyQuaternion(P)),F=Math.max(0,Math.cos(v)),k=di(T*(.062+s*.03),this.ankleH+F*.15*n+s*.26,Math.sin(v)*.24*n+s*.1),G=k.lerp(L,e),X=u(ep(-0+.5*n*Math.max(0,-Math.sin(v))+.35*s,w,e));this.follow("thigh_"+_),this.solve("thigh","shin","foot",_,G,X),this.follow("upperarm_"+_);let O=this.bones["upperarm_"+_].p,ie=this.limb["upperarm"+_],V=ie.l1+ie.l2,Q=Math.sin(v+Math.PI),se=di(O.x+T*(.055+.1*s),O.y-V*(.955-.1*n-.55*s),O.z+.02+Q*.15*n+.1*r*-1+s*.16),xe=di(O.x+T*.13,O.y+V*.94,O.z+.03),We=this.bones["hand_"+_].p0,ee=se.lerp(We,e).lerp(xe,o);if(c&&_==="R"){let He=y.p0;ee.lerp(di(-.035,He.y+.075,He.z+.2),c)}ee.x+=T*.26*Math.sin(Math.PI*o),ee.z-=.1*Math.sin(Math.PI*o);let Se=ie.pole,De=Math.max(d,o,_==="R"?c*.8:0);ie.pole=Se.clone().normalize().lerp(di(T*.55,-.1,-1).normalize(),De).normalize(),this.solve("upperarm","forearm","hand",_,ee),ie.pole=Se,this.bones["hand_"+_].R.copy(this.bones["forearm_"+_].R).slerp(qg,1-De)}this.write()}free({hip:e=[0,this.stand,0],tilt:t=0,bend:n=0,feet:s={},hands:r={},look:a=[0,0,0],twist:o=0}){let c=new pt,l=new jt,h=(f,m=0,b=0)=>c.setFromEuler(l.set(f,m,b,"YXZ")).clone(),u=this.bones.hips;this.follow("root"),this.follow("hips",h(t-this.lean0)),u.p.set(...e);let d=.008*Math.sin(this.t*2.1);this.follow("spine",h(n*.5+d,o*.5)),this.follow("chest",h(n*.5+d,o*.5)),this.follow("neck"),this.follow("head"),this.bones.head.R.copy(h(a[1],a[0],a[2]));for(let f of["L","R"]){let m=f==="L"?1:-1,b=s[f]||[m*.062,this.ankleH,0,0],g=this.limb["thigh"+f],p=g.pole;b[4]&&(g.pole=di(...b[4]).normalize()),this.follow("thigh_"+f),this.solve("thigh","shin","foot",f,di(b[0],b[1],b[2]),h(b[3]||0,m*.12)),g.pole=p,this.follow("upperarm_"+f);let x=this.bones["upperarm_"+f].p,y=this.limb["upperarm"+f],_=y.l1+y.l2,T=(typeof r[f]=="function"?r[f](x,this.bones.head.p,u.p,_):r[f])||[x.x+m*.055,x.y-_*.95,x.z+.02],M=y.pole;y.pole=di(...T[3]||[m*.6,-.5,-.7]).normalize(),this.solve("upperarm","forearm","hand",f,di(T[0],T[1],T[2])),y.pole=M,this.bones["hand_"+f].R.copy(this.bones["forearm_"+f].R)}this.write()}set(e){this.phase=e;let t=this.rig,n=this.by,s=this.effort,r=new pt,a=new jt,o=this.t,c=Math.sin(e),l=Math.sin(o*1.9),h=(p,x,y)=>r.setFromEuler(a.set(p,x,y)),u=this.aero||0,d=this.up||0;this.follow("root"),this.follow("hips",h(.13*u+.16*d,.018*c*s,.012*c*s+.05*d*c));{let p=this.bones.hips.p;p.y+=d*(.055+.012*Math.cos(e*2)),p.z+=d*.075,p.x+=d*.018*c}this.follow("spine",h(.004*l+.1*u+.03*d,-.01*c*s,-.008*c*s-.03*d*c)),this.follow("chest",h(.007*l+.1*u,-.016*c*s,.012*c*s)),this.follow("neck"),this.follow("head"),this.bones.head.R.slerp(new pt,.85).premultiply(h(.012*Math.sin(o*.9)-.01*s*Math.cos(e*2)*.5,.02*Math.sin(o*.37),.008*c*s));for(let p of["L","R"]){let x=e+(p==="R"?Math.PI:0),y=p==="L"?1:-1,_=Qa.ankle(x),T=iw(t.bb).add(new I(y*t.pedalX,t.crank*Math.cos(x),t.crank*Math.sin(x))),M=new pt().setFromAxisAngle(Qf,_);n["pedal_"+p].position.copy(T).sub(n.bike.position),n["pedal_"+p].quaternion.copy(M);let v=T.clone().add(new I(0,t.pedalTop+t.soleH,-t.ball).applyQuaternion(M));this.follow("thigh_"+p),this.report["leg"+p]=this.solve("thigh","shin","foot",p,v,M),this.follow("upperarm_"+p),this.report["arm"+p]=this.solve("upperarm","forearm","hand",p,this.bones["hand_"+p].p0,new pt)}n.crank.quaternion.setFromAxisAngle(Qf,e);let m=new ze,b=new ze,g=new I(1,1,1);for(let p in this.bones){let x=this.bones[p];b.makeTranslation(-x.p0.x,-x.p0.y,-x.p0.z),x.w.compose(x.p,x.R,g).multiply(b).multiply(x.m0)}for(let p in this.bones){let x=this.bones[p],y=x.parent?m.copy(this.bones[x.parent].w).invert():m.copy(this.rigInv);x.o.matrix.multiplyMatrices(y,x.w),x.o.matrixWorldNeedsUpdate=!0}}write(){let e=Xg(),t=Xg(),n=di(1,1,1);for(let s in this.bones){let r=this.bones[s];t.makeTranslation(-r.p0.x,-r.p0.y,-r.p0.z),r.w.compose(r.p,r.R,n).multiply(t).multiply(r.m0)}for(let s in this.bones){let r=this.bones[s],a=r.parent?e.copy(this.bones[r.parent].w).invert():e.copy(this.rigInv);r.o.matrix.multiplyMatrices(a,r.w),r.o.matrixWorldNeedsUpdate=!0}}};var jg=7,ru=()=>(jg=jg*16807%2147483647)/2147483647,Gr=(i,e)=>i+ru()*(e-i),ir=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ln=(i,e,t)=>i+(e-i)*t,jn=(i,e,t)=>{let n=ir((t-i)/(e-i));return n*n*(3-2*n)},iu=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function wc(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return ln(ln(iu(t,n),iu(t+1,n),a),ln(iu(t,n+1),iu(t+1,n+1),a),o)}var Zg=(i,e,t=4)=>{let n=0,s=.5;for(let r=0;r<t;r++)n+=s*wc(i,e),i*=2.03,e*=2.03,s*=.5;return n},sw=(i,e,t=4)=>{let n=0,s=.55;for(let r=0;r<t;r++)n+=s*(1-Math.abs(2*wc(i,e)-1)),i*=2.1,e*=2.1,s*=.48;return n},su=i=>new Ne(i),kn=class{constructor(){this.p=[],this.n=[],this.c=[]}add(e,t,n={}){let s=e.index?e.toNonIndexed():e.clone(),r=new ze().compose(new I(...n.at||[0,0,0]),new pt().setFromEuler(new jt(...n.rot||[0,0,0],n.order||"XYZ")),typeof n.s=="number"?new I(n.s,n.s,n.s):new I(...n.s||[1,1,1]));s.applyMatrix4(r),n.flat&&s.computeVertexNormals();let a=su(t),o=su(n.top??t),c=s.attributes.position,l=new Ne;s.computeBoundingBox();let h=s.boundingBox.min.y,u=Math.max(.001,s.boundingBox.max.y-h);for(let d=0;d<c.count;d++){let f=c.getX(d),m=c.getY(d),b=c.getZ(d);this.p.push(f,m,b),this.n.push(s.attributes.normal.getX(d),s.attributes.normal.getY(d),s.attributes.normal.getZ(d)),l.copy(a).lerp(o,(m-h)/u);let g=1+(n.dirt?(wc(f*n.dirt,m*n.dirt+b*n.dirt)-.5)*.5:0);this.c.push(l.r*g,l.g*g,l.b*g)}return this}geo(){let e=new ct;return e.setAttribute("position",new Fe(this.p,3)),e.setAttribute("normal",new Fe(this.n,3)),e.setAttribute("color",new Fe(this.c,3)),e}mesh(e=ip){let t=new Ye(this.geo(),e);return t.castShadow=t.receiveShadow=!0,t}},ip=new Tt({vertexColors:!0,roughness:.85}),ht=(i,e,t,n=14,s=!1)=>new Nn(i,e,t,n,1,s),mt=(i,e,t)=>new bi(i,e,t),Et=(i,e=2)=>new Cr(i,e),tp=(i,e,t=20)=>new Qn(new Fn(i.map(n=>new I(...n))),t,e,8);var Dt=2.9,Kg=195.15,Ec=200,rw=[[0,212],[0,196],[0,180],[0,150],[4,122],[26,98],[62,86],[98,52],[108,14],[160,-10],[226,-50],[222,-106],[162,-148],[104,-122],[62,-118],[18,-104],[-30,-118],[-84,-108],[-112,-66],[-100,-20],[-118,24],[-104,74],[-74,104],[-78,150],[-66,196],[-46,226],[-18,234],[-3,226]],sp=new Fn(rw.map(([i,e])=>new I(i,0,e)),!0,"centripetal");sp.arcLengthDivisions=1500;var wt=sp.getLength(),St=1200,hn=sp.getSpacedPoints(St).slice(0,St),$g=(i,e)=>jn(70,105,e)*(1-jn(45,80,Math.abs(i))),Qg=(i,e)=>(Zg(i*.012+5,e*.012+3,3)-.42)*32*(1-$g(i,e)),nr=hn.map(i=>Qg(i.x,i.z));for(let i=0;i<330;i++)nr=nr.map((e,t)=>(nr[(t+St-3)%St]+nr[(t+St-1)%St]+nr[t]+nr[(t+1)%St]+nr[(t+3)%St])/5);hn.forEach((i,e)=>i.y=nr[e]);var Fs=new I;function Pt(i,e=0,t={}){let n=(i/wt%1+1)%1*St,s=Math.floor(n)%St,r=n-Math.floor(n),a=hn[s],o=hn[(s+1)%St],c=hn[(s+St-1)%St],l=hn[(s+2)%St];Fs.set(ln(o.x-c.x,l.x-a.x,r),ln(o.y-c.y,l.y-a.y,r),ln(o.z-c.z,l.z-a.z,r)).normalize();let h=Math.hypot(Fs.x,Fs.z);return t.dir=(t.dir||new I).copy(Fs),t.yaw=Math.atan2(-Fs.x,-Fs.z),t.pitch=Math.atan2(Fs.y,h),t.pos=(t.pos||new I).set(ln(a.x,o.x,r)-Fs.z/h*e,ln(a.y,o.y,r),ln(a.z,o.z,r)+Fs.x/h*e),t}var rp=0,Yg=1e9;for(let i=0;i<St;i++)Math.abs(hn[i].x)<6&&hn[i].z>150&&Math.abs(hn[i].z-Kg)<Yg&&(Yg=Math.abs(hn[i].z-Kg),rp=i*wt/St);var sr=rp,Vt=rp+27;function ap(i,e){let t=1e9,n=0;for(let s=0;s<St;s+=4){let r=(hn[s].x-i)**2+(hn[s].z-e)**2;r<t&&(t=r,n=s)}for(let s=n-4;s<=n+4;s++){let r=(s+St)%St,a=(hn[r].x-i)**2+(hn[r].z-e)**2;a<t&&(t=a,n=r)}return[Math.sqrt(t),n]}var au=[["bulb",40,-6.6],["radio",44,6.7],["fan",48.5,-6.8],["tv",53,6.5],["dryer",57.5,-6.9],["toaster",62,6.6]],aw=au.map(([,i,e])=>{let t=Pt(Vt+i,e).pos;return[t.x,t.z]}),zi={s:322,l:-6.6,r:2.9},np=Pt(zi.s,zi.l).pos.clone(),op=(i,e)=>Math.hypot(i-np.x,e-np.z);function eb(i,e,t){if(op(i,e)<zi.r+.9+t)return!0;let[n,s]=ap(i,e),r=s*wt/St-Vt;return r>13&&r<70&&n<9.4+t||r>4&&r<=13&&n<5+t}function tb(i,e,t){if(t>14)return t;let n=op(i,e);if(n<9)return Math.min(t,Dt-.5+Math.max(0,n-zi.r+.5)*.8);let s=ap(i,e)[1]*wt/St-Vt;if(s<10||s>76)return t;let r=t;for(let[a,o]of aw)r=Math.min(r,Dt-.5+Math.max(0,Math.hypot(i-a,e-o)-1.3)*.62);return r}var Tc=i=>262+26*(wc(Math.cos(i)*3+8,Math.sin(i)*3+8)-.5)+12*(wc(Math.cos(i)*11+40,Math.sin(i)*11+40)-.5),cp=Math.atan2(26,-118),Vr=Math.cos(cp),Wr=Math.sin(cp),Us=(i,e)=>{let t=i*Vr+e*Wr,n=Math.abs(-i*Wr+e*Vr+4*Math.sin(t*.06));return t<84?0:(1-jn(4.5,11,n))*jn(84,96,t)},fs=[-162,-24];function qr(i,e){let[t,n]=ap(i,e),s=Us(i,e),r=Math.hypot(i,e),a=Qg(i,e)+(Zg(i*.05,e*.05,3)-.45)*3.4*(1-.8*$g(i,e)),o=Math.hypot(i-fs[0],e-fs[1]);return a=ln(a,13,1-jn(10,46,o)),a=ln(hn[n].y-.18,a,jn(Dt+2,Dt+34,t)),a=ln(np.y-.06,a,jn(zi.r,zi.r+7,op(i,e))),a=ln(a,hn[n].y-2.2,jn(214,232,r)*jn(120,170,i)*jn(Dt+1,Dt+9,t)),a=ln(a,2,1-jn(60,92,r)),[a-s*9.5,t,n,s]}var Ac=(i,e)=>jn(20,-45,e+14*Math.sin(i*.03))*jn(-150,-105,i+10);function nb(i,e){let t={spin:[],smoke:[],clouds:[]},n=420,s=0,r=[],a=new Ne;for(let h=0;h<n;h++){let u=h/n*Math.PI*2,d=Tc(u)+.35,f=Math.cos(u)*d,m=Math.sin(u)*d;r.push(f,qr(f,m)[0]-1.6,m)}{let h=[],u=[],d=[],m=su("#6f5238"),b=su("#241d1d");for(let x=0;x<=16;x++)for(let y=0;y<n;y+=2){let _=(s*n+y)*3,T=x/16,M=y/n*Math.PI*2,v=sw(Math.cos(M)*4+T*3,Math.sin(M)*4+T*5,4),w=x?(1-Math.pow(T,1.5))*(1+(v-.6)*.32)+.01:1;h.push(r[_]*w,x?r[_+1]*(1-T)-215*Math.pow(T,.82)-v*9:r[_+1],r[_+2]*w),a.copy(m).lerp(b,ir(T*1.4+(.6-v))),u.push(a.r,a.g,a.b);let C=n/2,R=x*C+y/2,P=x*C+(y/2+1)%C;x<16&&d.push(R,P,R+C,P,P+C,R+C)}let g=new ct;g.setAttribute("position",new Fe(h,3)),g.setAttribute("color",new Fe(u,3)),g.setIndex(d);let p=g.toNonIndexed();p.computeVertexNormals(),i.add(new Ye(p,new Tt({vertexColors:!0,roughness:1,side:$t})))}let o=h=>Us(hn[h].x,hn[h].z)>.03||Us(hn[(h+6)%St].x,hn[(h+6)%St].z)>.03||Us(hn[(h+St-6)%St].x,hn[(h+St-6)%St].z)>.03;{let h=[],u=[],d=[],f={},m=[-1.24,-1.08,-.9,-.45,0,.45,.9,1.08,1.24],b=m.length;for(let T=0;T<=St;T++){let M=T*wt/St,v=o(T%St);if(m.forEach((w,C)=>{Pt(M,w*Dt,f),u.push(f.pos.x,f.pos.y+[-.46,-.085,-.03,-.006,.006,-.006,-.03,-.085,-.46][C]-(v?.3:0),f.pos.z),h.push(w*Dt,M)}),T<St&&!v)for(let w=0;w<b-1;w++){let C=T*b+w;d.push(C,C+1,C+b,C+1,C+b+1,C+b)}}let g=new ct;g.setAttribute("position",new Fe(u,3)),g.setAttribute("uv",new Fe(h,2)),g.setIndex(d);let p=[];for(let T=0;T<=St;T++){Pt(T*wt/St,0,f);for(let M=0;M<b;M++)p.push(-f.dir.x*f.dir.y,1-f.dir.y*f.dir.y,-f.dir.z*f.dir.y)}g.setAttribute("normal",new Fe(p,3)),g.normalizeNormals();let x=new Ye(g,e);x.receiveShadow=!0,i.add(x);let y=new kn,_=!1;for(let T=0,M=0;T<wt;T+=.62,M++){let v=Math.floor(T/wt*St);if(!o(v)){_=!1;continue}if(Pt(T,0,f),y.add(mt(Dt*2.25,.14,.54),M%3?"#8a6440":"#75522f",{at:[f.pos.x,f.pos.y-.06,f.pos.z],rot:[f.pitch,f.yaw,Gr(-.01,.01)],order:"YXZ"}),M%5===0||!_){for(let w of[-1,1])if(Pt(T,w*(Dt+.25),f),y.add(ht(.16,.19,1.5,7),"#6b4a2c",{at:[f.pos.x,f.pos.y+.5,f.pos.z]}),y.add(ht(.2,.26,11,7),"#4d3520",{at:[f.pos.x,f.pos.y-5.6,f.pos.z]}),Pt(T+1.5,w*(Dt+.25),f),o(Math.floor((T+1.5)/wt*St)%St))for(let C of[.62,1.08])y.add(mt(.1,.13,3.2),"#7c5936",{at:[f.pos.x,f.pos.y+C,f.pos.z],rot:[f.pitch,f.yaw,0],order:"YXZ"})}_=!0}i.add(y.mesh())}{let h=Jg(64,256,(_,T,M)=>{_.fillStyle="#6fc4d8",_.fillRect(0,0,T,M);for(let v=0;v<90;v++)_.fillStyle=`rgba(255,255,255,${Gr(.15,.7)})`,_.fillRect(Gr(0,T),Gr(0,M),Gr(1,5),Gr(14,70))});h.wrapS=h.wrapT=An,t.water=h;let u=[],d=[],f=[],m=26,b=0,g=(_,T,M,v)=>{let w=Vr*_+Wr*4*Math.sin(_*.06),C=Wr*_-Vr*4*Math.sin(_*.06);for(let R of[-1,1])u.push(w-Wr*M*R,T,C+Vr*M*R),d.push(R>0?2:0,v);b&&f.push(b-2,b-1,b,b-1,b+1,b),b+=2},p=Tc(cp);for(let _=88;_<p+1;_+=6){let[T]=qr(Vr*_+Wr*4*Math.sin(_*.06),Wr*_-Vr*4*Math.sin(_*.06));g(_,T+1.5,6,_/m)}let x=u[u.length-2];for(let _=1;_<=12;_++)g(p+1+Math.sqrt(_)*1.6,x-_*_*.9-_*2,6+_*.3,p/m+_*.4);let y=new ct;y.setAttribute("position",new Fe(u,3)),y.setAttribute("uv",new Fe(d,2)),y.setIndex(f),y.computeVertexNormals(),i.add(new Ye(y,new Tt({map:h,roughness:.25,side:$t,transparent:!0,opacity:.92})))}t.cut={value:0},t.mills=[];let c=(h,u,d=1)=>t.mills.push([h,u,d]);c(-17.7,Ec-118),c(-62,66,.95),c(48,38,.9),c(150,26),c(84,-62,.95),c(20,-160,1.05),c(-58,-150),c(-150,-100,.9),c(-140,118),c(44,176,.8),c(-24,-84,.8),c(166,-78,.95);{let h=new kn,u=new st,d="#dcd7cc",f="#b5342a",m="#4b4540";h.add(ht(4,4.7,13,26),"#c4bdb0",{at:[0,6.5,0],top:"#eeeae0",dirt:.6});for(let g of[4.2,10.6])h.add(ht(4.5,4.6,1.1,26),"#c97f55",{at:[0,g,0]});h.add(new Ks(5.9,6,26),"#8f241d",{at:[0,16,0],top:"#d2503d"});for(let g=0;g<6;g++)h.add(new cn(5.6-g*.82,.2,5,26),f,{at:[0,13.4+g*.86,0],rot:[1.57,0,0]});h.add(ht(2.4,2.7,4.4,18),d,{at:[4,8.6,1.4],dirt:.8}).add(ht(2.8,1.4,1.6,18),"#c97f55",{at:[4,6,1.4]}).add(new Ks(3.6,4,18),"#8f241d",{at:[4,12.6,1.4],top:"#d2503d"}),h.add(Et(3,2),d,{at:[2.6,1.6,3],s:[1,1.2,.9]}).add(mt(1.9,3,.4),"#5d5146",{at:[2.6,1.6,5.7]}),h.add(ht(1.5,2,1,16),m,{at:[0,19,0]}).add(tp([[3,14,-1],[4,18,-1],[4,23,-1],[2.8,25.4,-.6]],.22),m).add(tp([[-2.6,15,0],[-3.4,18,0],[-1.6,21,0]],.18),m),h.add(tp([[-4,6,0],[-6.4,6,0],[-6.6,7,0],[-6.6,10,0]],.5),m),u.add(h.mesh());let b=new Tt({color:"#cfe06a",roughness:.1,metalness:.2,transparent:!0,opacity:.75,emissive:"#7f8a1a",emissiveIntensity:.35});for(let[g,p]of[[25.4,3.3],[21,1.8]]){let x=new st;x.add(new Ye(new Fi(p,24,10),b)),x.children[0].scale.y=.14,x.add(new kn().add(new cn(p,.22,8,30),m,{rot:[1.57,0,0]}).mesh()),x.position.set(0,g,0),x.rotation.set(.22,0,.12),u.add(x)}u.position.set(fs[0],12.6,fs[1]),u.rotation.y=1.4,i.add(u)}{let h=new kn,u="#5a3d28",d=new st;h.add(mt(6,3.4,5),"#8f7f6c",{at:[0,1.7,0],dirt:.8});for(let b of[-3,-1,1,3])for(let g of[-2.55,2.55])h.add(mt(.3,3.5,.2),u,{at:[b,1.7,g],rot:[0,0,b*.02]});for(let b of[-2.56,2.56])h.add(mt(6.3,.28,.2),u,{at:[0,3.3,b]}).add(mt(3,.22,.2),u,{at:[-1.6,1.8,b],rot:[0,0,.75]});for(let b of[-1,1])for(let g=0;g<6;g++)h.add(mt(7.4,.16,.95),g%2?"#a8622c":"#8d4d22",{at:[0,6.5-g*.58,b*(.35+g*.56)],rot:[b*.8,0,Gr(-.03,.03)]});h.add(new Nn(0,2.6,3.2,3),"#8f7f6c",{at:[2.96,4.5,0],rot:[0,0,0],s:[.05,1,1.05]}).add(mt(1.3,2.3,.3),"#4b2f1c",{at:[1.6,1.2,2.6]}).add(mt(1.1,1,.3),"#ffcf6b",{at:[-1.4,2,2.6]}),h.add(mt(.13,3,.13),u,{at:[3,7.6,0]}).add(mt(1.4,.7,.05),"#c22f2f",{at:[2.3,8.7,0],rot:[0,.2,.06]}).add(ht(.5,.6,3,10),"#7d6b5c",{at:[-2,6.4,-1]}),h.add(ht(.55,.6,1,12),"#7a5634",{at:[4.4,.5,2]}).add(ht(.55,.6,1,12),"#7a5634",{at:[5.4,.5,1.2]}),d.add(h.mesh());let f=21,m=122;d.position.set(f,qr(f,m)[0],m),d.rotation.y=-.7,i.add(d),t.smoke.push(new I(f-1,9,m))}{let h=new kn,u=t.gate=new st,d=Pt(Vt);for(let f of[-1,1])h.add(ht(.2,.28,5.4,10),"#6b4a2c",{at:[f*4.5,2.7,0],dirt:2}).add(ht(.33,.33,.3,10),"#5f9a94",{at:[f*4.5,5.4,0]}).add(Et(.7,1),"#8d8a86",{at:[f*4.5,0,0],s:[1,.6,1],flat:1});h.add(mt(9.6,.3,.3),"#6b4a2c",{at:[0,5,0]});for(let f=0;f<17;f++)h.add(new Nn(.27,0,.62,3),["#d98b98","#f0e6cf","#4fb3e8","#e8a53c"][f%4],{at:[-4.2+f*.525,4.55-Math.sin(f/16*3.14)*.35,0],s:[1,1,.12]});for(let f=0;f<12;f++)for(let m=0;m<2;m++)h.add(mt(.56,.02,.5),(f+m)%2?"#f5efe0":"#3a2c24",{at:[-3.1+f*.56,.05,m*.5]});u.add(h.mesh()),u.position.copy(d.pos),u.rotation.y=d.yaw,i.add(u)}let l=Jg(64,64,h=>{let u=h.createRadialGradient(32,32,0,32,32,31);u.addColorStop(0,"rgba(255,255,255,.9)"),u.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=u,h.fillRect(0,0,64,64)});return t.dot=l,t.puffs=t.smoke.flatMap((h,u)=>[0,1,2,3].map(d=>{let f=new ko(new Na({map:l,color:"#2c2c33",transparent:!0,depthWrite:!1}));return i.add(f),{m:f,p:h,k:d/4+u*.13}})),t.update=(h,u)=>{t.water.offset.y=-h*.55%1;for(let d of t.puffs){let f=(h*.22+d.k)%1;d.m.position.set(d.p.x+f*2.2,d.p.y+f*5,d.p.z),d.m.scale.setScalar(.8+f*3),d.m.material.opacity=.62*(1-f)}for(let d of t.clouds){let f=d.position.x,m=d.position.z,b=.0016*u;d.position.x=f-m*b,d.position.z=m+f*b}},t}function Jg(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Ni(n);return s.colorSpace=Nt,s}var Bn=(i,e,t)=>new I(i,e,t),ib=(i,e=.75)=>new Tt({color:i,roughness:e}),sb=Bn(0,1,0),ow={girl:{skin:"#e9b48f",hair:"#231a1c",top:"#efe3cf",trim:"#c08088",leg:"#6d7a55",boot:"#d9c7a6",scale:.9,bike:"#d98b98"},boy:{skin:"#edb797",hair:"#1d1617",top:"#f0e8da",trim:"#b97f80",leg:"#5f7061",boot:"#6e4330",scale:1,bike:"#4fb3e8"},smith:{skin:"#b57a55",hair:"#1f1815",top:"#dfe6ee",trim:"#8a5534",leg:"#3f86cf",boot:"#5b3a2a",scale:1.22,wide:1.45,bike:"#e8a53c"},pilot:{skin:"#a86f4d",hair:"#4a4f9c",top:"#4c55a6",trim:"#7f5b3c",leg:"#3c4384",boot:"#4a3527",scale:1.02,bike:"#7d6bc9"}};function cw(i,e){let t=new kn,n=e.skin,s=new st;t.add(Et(.2,3),n,{s:[1,.98,.95]}).add(Et(.03,2),n,{at:[0,-.03,-.2],s:[1,.9,1]});for(let r of[-1,1])t.add(Et(.062,2),n,{at:[r*.205,-.02,.02],s:[.45,1.15,.8]}),i!=="pilot"&&(t.add(Et(.056,2),"#ffffff",{at:[r*.078,.03,-.163],s:[.95,1.1,.5]}).add(Et(.036,2),"#1c1413",{at:[r*.074,.027,-.183],s:[1,1.1,.5]}).add(Et(.01,1),"#ffffff",{at:[r*.074+.012,.042,-.203]}),t.add(mt(.085,.022,.03),e.hair,{at:[r*.08,.112,-.178],rot:[0,r*-.3,r*-.14]}));if(i!=="smith"&&t.add(new cn(.03,.007,5,8,3.1),"#8c4038",{at:[0,-.09,-.183],rot:[0,0,3.14]}),i==="boy"){t.add(Et(.212,3),e.hair,{at:[0,.035,.05],s:[.98,1.02,.95]}).add(Et(.09,2),e.hair,{at:[0,-.13,.13],s:[1.3,.9,.7]});for(let[r,a,o,c]of[[-.1,.17,-.07,.1],[.01,.2,-.1,.115],[.11,.18,-.07,.1],[-.05,.215,.02,.125],[.07,.22,.03,.125],[0,.19,.11,.12],[-.12,.11,.08,.1],[.12,.11,.08,.1]])t.add(Et(c,2),e.hair,{at:[r,a,o],s:[1,.85,1.05],top:"#3a2e30"})}if(i==="girl"){t.add(Et(.208,3),e.hair,{at:[0,.045,.05],s:[1.03,.95,.95]}),t.add(new cn(.205,.02,8,28,3.5),"#d9919b",{at:[0,.03,0],rot:[-.28,0,-.18]});for(let r=0;r<46;r++){let a=1-(r+.5)/46*1.75,o=Math.sqrt(Math.max(0,1-a*a)),c=r*2.4;t.add(Et(.062+ru()*.018,1),e.hair,{at:[Math.cos(c)*o*.2,.17+a*.19,.1+Math.sin(c)*o*.185],top:"#413437"})}}if(i==="smith"){t.add(Et(.2,2),e.hair,{at:[0,0,.05],s:[1.02,.8,.92]}).add(Et(.17,2),e.hair,{at:[0,-.17,-.09],s:[1,1.15,.75]}).add(Et(.11,2),e.hair,{at:[0,-.3,-.1],s:[1,1.1,.7]});for(let r of[-1,1])t.add(Et(.06,1),"#14100e",{at:[r*.06,-.085,-.2],s:[1.3,.55,.6]})}if(i==="pilot"){t.add(Et(.222,3),e.hair,{at:[0,.04,.035],s:[1,1,.95]}).add(Et(.05,1),"#5b3524",{at:[-.05,.13,-.17],s:[1.8,.7,.6]});for(let r=0;r<12;r++)t.add(Et(.075,1),"#f1f0ee",{at:[Math.cos(r*.524)*.17,-.2,.02+Math.sin(r*.524)*.15]})}if(i==="pilot"||i==="smith"){let r=i==="smith"?.165:.035,a=i==="smith"?-.13:-.19;t.add(new cn(.21,.016,6,26),"#6b4a2c",{at:[0,r,.02],rot:[1.57,0,0]});for(let o of[-1,1])t.add(new cn(.066,.02,8,18),"#8b8f96",{at:[o*.08,r,a],rot:[0,o*-.25,0]}).add(Et(.06,2),"#4fb3e8",{at:[o*.08,r,a],s:[1,1,.3],rot:[0,o*-.25,0],top:"#c8ecff"})}return s.add(t.mesh()),s}function lw(i){let e=new st,t=new kn,n="#c9963f",s="#7a5230",r=(u,d,f,m)=>{let b=Bn(...d).sub(Bn(...u)),g=new jt().setFromQuaternion(new pt().setFromUnitVectors(sb,b.clone().normalize()));t.add(ht(f,f,b.length(),8),m,{at:Bn(...u).addScaledVector(b,.5).toArray(),rot:[g.x,g.y,g.z]})};r([0,.27,.02],[0,.56,.14],.022,i),r([0,.27,.02],[0,.55,-.27],.024,i),r([0,.5,.12],[0,.59,-.28],.022,i),r([0,.68,-.25],[0,.54,-.29],.02,n);for(let u of[-1,1])r([u*.035,.27,.02],[u*.035,.24,.42],.013,i),r([u*.03,.52,.13],[u*.035,.24,.42],.012,i),r([u*.03,.54,-.29],[u*.035,.24,-.42],.015,n),r([0,.68,-.25],[u*.19,.73,-.24],.014,n),r([u*.19,.73,-.24],[u*.21,.72,-.16],.02,s);t.add(mt(.13,.045,.23),"#5a3322",{at:[0,.575,.15],rot:[-.06,0,0]}).add(Et(.045,2),"#fff2b0",{at:[0,.66,-.34]}).add(ht(.055,.035,.07,12),n,{at:[0,.66,-.31],rot:[1.57,0,0]}),t.add(ht(.062,.062,.012,18),n,{at:[.03,.27,.02],rot:[0,0,1.57]}),t.add(mt(.2,.1,.17),s,{at:[0,.5,.42]}),r([0,.52,.5],[0,.86,.5],.008,"#2e2f33"),e.add(t.mesh());let a=[-.42,.42].map(u=>{let d=new kn;d.add(new cn(.225,.026,8,30),"#33261f",{rot:[0,1.57,0]}).add(new cn(.198,.011,6,30),n,{rot:[0,1.57,0]}).add(ht(.028,.028,.08,10),n,{rot:[0,0,1.57]});for(let m=0;m<5;m++)d.add(ht(.0055,.0055,.4,5),"#d8c69a",{rot:[m*.628,0,0]});let f=d.mesh();return f.position.set(0,.24,u),e.add(f),f}),o=new kn;for(let u of[-1,1])o.add(mt(.014,.1,.02),n,{at:[u*.06,u*.045,0]}).add(mt(.09,.018,.06),s,{at:[u*.1,u*.09,0]});let c=o.mesh();c.position.set(0,.27,.02),e.add(c);let l=new kn;for(let u=0;u<4;u++)l.add(mt(.15,.008,.045),"#efe3c2",{at:[Math.cos(u*1.57)*.09,0,-Math.sin(u*1.57)*.09],rot:[.3,u*1.57,0],order:"YXZ"});let h=l.mesh();return h.position.set(0,.87,.5),e.add(h),{G:e,roll(u,d){a.forEach(f=>f.rotation.x-=u/.25),c.rotation.x=-d,h.rotation.y+=u*.7}}}var ou=class{constructor(e){let t=this.c=ow[e];this.kind=e,this.root=new st,this.root.rotation.order="YXZ",this.root.scale.setScalar(t.scale),this.bikeRoot=new st,this.bikeRoot.rotation.order="YXZ",this.bikeRoot.scale.setScalar(t.scale),this.bike=lw(t.bike),this.bikeRoot.add(this.bike.G),this.head=cw(e,t),this.root.add(this.head);let n=this.w=t.wide||1,s=new kn,r=e==="girl";if(s.add(ht(.085*n,.125*n,.3,18),t.top,{at:[0,.15,0]}).add(Et(.09*n,2),t.top,{at:[0,.29,0],s:[1.15,.55,.95]}),s.add(ht(.125*n,(r?.185:.155)*n,r?.15:.1,18),t.top,{at:[0,r?-.06:-.04,0]}),s.add(ht(.122*n,.126*n,.045,18),t.trim,{at:[0,.03,0]}).add(ht(.05,.055,.07,12),t.skin,{at:[0,.33,0]}),e==="boy"&&s.add(mt(.02,.13,.01),t.trim,{at:[0,.24,-.098],rot:[.12,0,0]}).add(ht(.062,.068,.03,14),t.trim,{at:[0,.315,0]}),r){s.add(mt(.17,.19,.1),"#e9dcc2",{at:[0,.19,.13]}).add(mt(.13,.07,.04),"#6f8747",{at:[0,.15,.19]}).add(ht(.09,.1,.03,14),"#6f8747",{at:[0,.27,0]});for(let l of[-1,1])s.add(Et(.05,2),t.trim,{at:[l*.1,.28,0]})}if(e==="smith"){s.add(mt(.2,.18,.03),t.leg,{at:[0,.17,-.135]}).add(ht(.187,.21,.12,18),t.leg,{at:[0,-.03,0]}).add(mt(.09,.06,.02),"#bfe6ff",{at:[0,.03,-.185]}).add(Et(.1,2),"#8a4f30",{at:[-.17,.28,0],s:[1.1,.7,1.1]});for(let l of[-1,1])s.add(mt(.035,.3,.02),"#8a4f30",{at:[l*.08,.17,.125],rot:[-.1,0,0]})}e==="pilot"&&s.add(mt(.05,.05,.02),"#9fd4ff",{at:[0,.03,-.13]}).add(mt(.1,.11,.06),"#8a5534",{at:[.13,-.02,.02]}),this.body=s.mesh(),this.root.add(this.body);let a=(l,h,u)=>{let d=ht(l,h,1,12),f=new Ye(d,ib(u));return f.castShadow=!0,this.root.add(f),f},o=(l,h,u)=>{let d=new Ye(Et(l,2),ib(h));return u&&d.scale.set(...u),d.castShadow=!0,this.root.add(d),d},c=e==="smith"?1.5:1;this.arms=[-1,1].map(l=>({e:l,a:a(.036*c,.042*c,t.top),b:a(.034*c,.037*c,t.top),j:o(.037*c,t.top),k:a(.041*c,.041*c,t.trim),h:o(.041*c,e==="smith"?"#6b3f2a":t.skin)})),this.legs=[-1,1].map(l=>({e:l,a:a(.05*Math.sqrt(n),.06*n,t.leg),b:a(.045,.052,t.leg),j:o(.054,t.leg),k:a(.05,.055,t.boot),h:o(.058,t.boot,[.9,.7,1.5])})),this.crank=ru()*6,this.look=0}bone(e,t,n){let s=n.clone().sub(t),r=s.length();e.position.copy(t).addScaledVector(s,.5),e.quaternion.setFromUnitVectors(sb,s.normalize().negate()),e.scale.set(1,r,1)}limb(e,t,n,s,r,a){let o=n.clone().sub(t),c=o.length();c>(s+r)*.999&&(o.multiplyScalar((s+r)*.999/c),n=t.clone().add(o),c=o.length()),o.normalize();let l=(s*s-r*r+c*c)/(2*c),h=Math.sqrt(Math.max(0,s*s-l*l)),u=a.clone().addScaledVector(o,-a.dot(o)).normalize(),d=t.clone().addScaledVector(o,l).addScaledVector(u,h);this.bone(e.a,t,d),this.bone(e.b,d,n),e.j.position.copy(d);let f=n.clone().lerp(d,.16);this.bone(e.k,n.clone().lerp(d,.34),n.clone().lerp(d,.02)),e.h.position.copy(n)}pose({ride:e=0,walk:t=0,stride:n=0,tuck:s=0,crouch:r=0,lean:a=0,cheer:o=0}){let c=Math.abs(Math.sin(t))*.02*n,l=Math.sin(this.crank)*.012*e,h=Bn(l,ln(.47-r*.13+c,.635+Math.abs(l),e),ln(0,.13,e)),u=ln(-r*.5-n*.12,-.42-a*.3,e)*(1-o*.9)-s*.3;this.body.position.copy(h),this.body.rotation.set(u,0,l*3);let d=Bn(0,Math.cos(u),Math.sin(u)),f=h.clone().addScaledVector(d,.27),m=h.clone().addScaledVector(d,.33);this.head.position.copy(m).add(Bn(0,.165,ln(0,-.035,e))),this.head.rotation.set(u*.25+s*.15,this.look,-l*4);for(let b of this.legs){let g=this.crank+(b.e>0?0:Math.PI),p=t+(b.e>0?0:Math.PI),x=Bn(b.e*.07*this.w,.045+Math.max(0,Math.cos(p))*.11*n+s*.2,Math.sin(p)*-.17*n-s*.1+0),y=Bn(b.e*.1,.27+Math.cos(g)*.09+.045,.02-Math.sin(g)*.09-.015),_=x.lerp(y,e);this.limb(b,h.clone().add(Bn(b.e*.062*this.w,-.02,0)),_,.255,.255,Bn(b.e*.25,.25,-1)),b.h.position.z-=.025}for(let b of this.arms){let g=t+(b.e>0?Math.PI:0),p=Bn(b.e*(.17*this.w+s*.12),.385-r*.06+s*.45,Math.sin(g)*-.14*n-r*-.12-.02),x=Bn(b.e*.2,.745,-.17),y=Bn(b.e*.3,1.24,-.02),_=p.lerp(x,e).lerp(y,o);this.limb(b,f.clone().add(Bn(b.e*.1*this.w,-.005,0)),_,.19,.19,Bn(b.e,-.5,.5))}}};var hw="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Rc=(i,e)=>new Ut({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:hw,fragmentShader:`#define pow(a,b) pow(max(a,0.),b)
varying vec2 u;`+i}),cu=class{constructor(e){this.R=e,this.cam=new ti(-1,1,1,-1,0,1),this.m=new Ye(new en(2,2)),this.m.frustumCulled=!1,this.sc=new oi,this.sc.add(this.m);let t=n=>({value:n});this.down=Rc("uniform sampler2D t;uniform vec2 px;uniform float first;void main(){vec3 a=texture2D(t,u).rgb*4.;a+=texture2D(t,u+px*vec2(1.,1.)).rgb+texture2D(t,u+px*vec2(-1.,1.)).rgb+texture2D(t,u+px*vec2(1.,-1.)).rgb+texture2D(t,u-px).rgb;a/=8.;if(first>.5){if(any(isnan(a)))a=vec3(0.);a=clamp(a,0.,14.);float l=max(a.r,max(a.g,a.b));a*=smoothstep(.85,2.4,l);}gl_FragColor=vec4(a,1.);}",{t:t(null),px:t(new he),first:t(0)}),this.up=Rc("uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 a=vec3(0.);a+=texture2D(t,u+px*vec2(-2.,0.)).rgb+texture2D(t,u+px*vec2(2.,0.)).rgb+texture2D(t,u+px*vec2(0.,2.)).rgb+texture2D(t,u+px*vec2(0.,-2.)).rgb;a+=2.*(texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+px*vec2(1.,-1.)).rgb+texture2D(t,u+px*vec2(-1.,1.)).rgb);gl_FragColor=vec4(texture2D(b,u).rgb+a/12.*k,1.);}",{t:t(null),b:t(null),px:t(new he),k:t(1)}),this.ray=Rc("uniform sampler2D t;uniform vec2 s;uniform float k;void main(){vec2 d=(s-u)/40.;vec2 p=u;vec3 a=vec3(0.);float w=1.;float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5);p+=d*j*.8;for(int i=0;i<40;i++){{vec2 e=p-s;e.x*=1.6;a+=min(texture2D(t,clamp(p,0.,1.)).rgb,vec3(5.))*w*(1.-smoothstep(.04,.34,length(e)));}w*=.97;p+=d;}gl_FragColor=vec4(a/25.*k,1.);}",{t:t(null),s:t(new he),k:t(0)}),this.out=Rc(`uniform sampler2D t,b,r;uniform float speed,fade,time,asp,flash,sat;uniform vec3 fc;uniform vec2 ctr;
vec3 aces(vec3 x){x*=.62;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 d=u-ctr;float rr=length(d*vec2(asp,1.));vec3 c;float k=speed*smoothstep(.22,1.,rr);if(k>.004){c=vec3(0.);float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5);for(int i=0;i<8;i++){float f=1.-k*.085*(float(i)+j)/8.;vec2 q=ctr+d*f;c+=vec3(texture2D(t,ctr+d*(f+.004*k)).r,texture2D(t,q).g,texture2D(t,ctr+d*(f-.004*k)).b);}c/=8.;}else c=texture2D(t,u).rgb;
 if(any(isnan(c)))c=vec3(0.);c=max(c,0.)+texture2D(b,u).rgb*.16+texture2D(r,u).rgb;c=aces(c);
 float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,1.10*sat),0.);c=mix(c,c*c*(3.-2.*c),.40);c=mix(c*vec3(.955,1.01,1.03),c*vec3(1.03,1.,.955),smoothstep(.1,.6,l));
 c*=1.-.20*smoothstep(.35,1.15,length(u-.5)*1.42);c=pow(clamp(c,0.,1.),vec3(1./2.2));
 c=mix(c,vec3(1.,.96,.88),flash);c=mix(c,fc,fade);gl_FragColor=vec4(c,1.);}`,{t:t(null),b:t(null),r:t(null),speed:t(0),fade:t(0),time:t(0),asp:t(1.7),flash:t(0),sat:t(1),fc:t(new Ne(.01,.022,.06)),ctr:t(new he(.5,.5))}),this.aa=Rc(`uniform sampler2D t;uniform vec2 px;uniform float time;float L(vec3 c){return dot(c,vec3(.3,.59,.11));}
void main(){vec3 m=texture2D(t,u).rgb;float a=L(texture2D(t,u+px*vec2(-1.,-1.)).rgb),b=L(texture2D(t,u+px*vec2(1.,-1.)).rgb),c=L(texture2D(t,u+px*vec2(-1.,1.)).rgb),d=L(texture2D(t,u+px).rgb),M=L(m);float lo=min(M,min(min(a,b),min(c,d))),hi=max(M,max(max(a,b),max(c,d)));vec3 o=m;if(hi-lo>max(.035,hi*.10)){vec2 q=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=1./(min(abs(q.x),abs(q.y))+max((a+b+c+d)*.03125,.0078));q=clamp(q*r,-8.,8.)*px;vec3 A=.5*(texture2D(t,u+q*(-1./6.)).rgb+texture2D(t,u+q*(1./6.)).rgb),B=A*.5+.25*(texture2D(t,u-q*.5).rgb+texture2D(t,u+q*.5).rgb);float l=L(B);o=(l<lo||l>hi)?A:B;}
 o+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.014;gl_FragColor=vec4(o,1.);}`,{t:t(null),px:t(new he),time:t(0)}),this.levels=5,this.o=this.out.uniforms}size(e,t,n){this.rt&&[this.rt,this.ld,...this.dn,...this.upT,this.rr].forEach(o=>o.dispose());let s={type:xn,depthBuffer:!1};this.rt=new Gt(e,t,{type:xn,samples:n}),this.dn=[],this.upT=[];let r=e,a=t;for(let o=0;o<this.levels;o++)r=Math.max(2,r>>1),a=Math.max(2,a>>1),this.dn.push(new Gt(r,a,s)),this.upT.push(new Gt(r,a,s));this.rr=new Gt(Math.max(2,e>>2),Math.max(2,t>>2),s),this.o.asp.value=e/t,this.ld=new Gt(e,t,{depthBuffer:!1}),this.aa.uniforms.px.value.set(1/e,1/t)}pass(e,t){this.m.material=e,this.R.setRenderTarget(t),this.R.render(this.sc,this.cam)}render(e,t,n,s){let r=this.R;r.setRenderTarget(this.rt),r.clear(),r.render(e,t);let a=this.down.uniforms,o=this.rt;this.dn.forEach((d,f)=>{a.t.value=o.texture,a.px.value.set(1/o.width,1/o.height),a.first.value=f?0:1,this.pass(this.down,d),o=d});let c=this.dn[this.levels-1],l=this.up.uniforms;for(let d=this.levels-2;d>=0;d--)l.t.value=c.texture,l.b.value=this.dn[d].texture,l.px.value.set(1/c.width,1/c.height),l.k.value=1.05,this.pass(this.up,this.upT[d]),c=this.upT[d];let h=this.ray.uniforms;h.t.value=this.dn[1].texture,h.s.value.copy(n),h.k.value=s,this.pass(this.ray,this.rr),this.o.t.value=this.rt.texture,this.o.b.value=c.texture,this.o.r.value=this.rr.texture,this.pass(this.out,this.ld);let u=this.aa.uniforms;u.t.value=this.ld.texture,u.time.value=this.o.time.value,this.pass(this.aa,null)}};var rb=(i,e)=>{let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let[n,s]=i[t],[r,a]=i[t+1],o=Math.min(1,Math.max(0,(e-n)/(r-n)));return s+(a-s)*o*o*(3-2*o)},uw=[[-200,0],[180,0],[400,-28],[620,14],[800,-6],[960,38],[1090,-4],[1220,-34],[1330,4],[1450,48],[1590,4],[1730,42],[1850,16],[2300,16]],dw=[[-200,0],[250,.004],[720,0],[850,.045],[960,.065],[1100,.08],[1215,.062],[1300,0],[1345,0],[1440,-.055],[1600,-.068],[1720,-.052],[1830,0],[2300,0]];var Hi=Math.round(2280/2)+1,jr=new Float64Array(Hi),Xr=new Float64Array(Hi),Kr=new Float64Array(Hi),rr=new Float64Array(Hi);for(let i=0;i<Hi;i++)rr[i]=rb(uw,-120+i*2)*Math.PI/180;var ab=Math.round(120/2);for(let i=ab+1;i<Hi;i++){let e=(rr[i]+rr[i-1])/2,t=rb(dw,-120+(i-.5)*2);jr[i]=jr[i-1]+Math.sin(e)*2,Kr[i]=Kr[i-1]+Math.cos(e)*2,Xr[i]=Xr[i-1]+t*2}for(let i=ab-1;i>=0;i--)jr[i]=jr[i+1]-Math.sin(rr[i])*2,Kr[i]=Kr[i+1]-Math.cos(rr[i])*2,Xr[i]=Xr[i+1];function ob(i,e={}){let t=Math.min(Hi-1.001,Math.max(0,(i- -120)/2)),n=t|0,s=t-n,r=a=>a[n]+(a[n+1]-a[n])*s;return e.x=r(jr),e.y=r(Xr),e.z=r(Kr),e.h=r(rr),e.g=(Xr[n+1]-Xr[n])/2,e.c=(rr[Math.min(Hi-1,n+4)]-rr[Math.max(0,n-4)])/16,e}var cb=(i,e,t={})=>(ob(i,t),t.x-=Math.cos(t.h)*e,t.z+=Math.sin(t.h)*e,t),lu=(i,e)=>{let t=Math.imul(i,374761393)+Math.imul(e,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};function up(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(lu(t,n)*(1-a)+lu(t+1,n)*a)*(1-o)+(lu(t,n+1)*(1-a)+lu(t+1,n+1)*a)*o}var Cc=(i,e,t=4)=>{let n=0,s=.5,r=0;for(let a=0;a<t;a++)n+=s*up(i,e),r+=s,s*=.5,i=i*2.03+17.1,e=e*2.03-9.7;return n/r},nt=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},ar=i=>()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},lb=cb(1010,-34),j2=[{...lb,r:46,a:5}],fw=[];for(let i=0;i<Hi;i+=5)fw.push(i);var lp=1e9,hp=-1e9;for(let i=0;i<Hi;i++)lp=Math.min(lp,jr[i]),hp=Math.max(hp,jr[i]);var pw={x0:lp-90,x1:hp+90,z0:Kr[0]-90,z1:Kr[Hi-1]+110};var dp=i=>new Ne(i),Yr=(i,e,t)=>new I(i,e,t),hb=Math.PI*2,ub=(i,e,t,n=!0)=>{let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d",{willReadFrequently:!0}),i,e);let r=new Ni(s);return r.wrapS=r.wrapT=An,n&&(r.colorSpace=Nt),r.anisotropy=8,r},mw=(i,e)=>{let t=i.attributes.position,n=i.attributes.normal,s=new Float32Array(t.count*3),r=new Ne;for(let a=0;a<t.count;a++)e(r,t.getX(a),t.getY(a),t.getZ(a),n?n.getY(a):0,a),r.toArray(s,a*3);return i.setAttribute("color",new an(s,3)),i},nA=Yr(.62,.7,-.36).normalize(),Jr=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}`;var db=()=>ub(512,512,(i,e,t)=>{i.fillStyle="#a58f6c",i.fillRect(0,0,e,t);let n=ar(21),s=12,r=t/s;for(let a=0;a<s;a++){let o=-n()*40;for(;o<e;){let c=40+n()*62,l=dp("#dcc79f").lerp(dp(n()<.3?"#b89a6b":"#c9b48c"),n());i.fillStyle="#"+l.getHexString();let h=3;i.beginPath(),i.roundRect(o+h,a*r+h,c-h*2,r-h*2,8),i.fill(),o+c>e&&(i.beginPath(),i.roundRect(o+h-e,a*r+h,c-h*2,r-h*2,8),i.fill()),o+=c}}for(let a=0;a<9e3;a++){let o=n();i.fillStyle=o<.5?"rgba(90,70,40,.14)":"rgba(255,240,205,.14)",i.fillRect(n()*e,n()*t,1+n()*3,1+n()*3)}});function fb(i){let e=new Cr(1,3);e.deleteAttribute("uv"),e.deleteAttribute("normal");let t=Ng(e),n=t.attributes.position,s=ar(i),r=[];for(let o=0;o<11;o++)r.push([Yr(s()*2-1,s()*1.5-.4,s()*2-1).normalize(),.62+s()*.28]);let a=Yr(0,0,0);for(let o=0;o<n.count;o++){a.fromBufferAttribute(n,o);for(let[c,l]of r){let h=a.dot(c)-l;h>0&&a.addScaledVector(c,-h*.92)}a.multiplyScalar(.93+.15*Cc(a.x*3+i,a.y*3+a.z*2.3,3)),n.setXYZ(o,a.x*1.25,a.y*.85,a.z)}return t.computeVertexNormals(),mw(t,(o,c,l,h,u)=>{o.set("#a7a294").multiplyScalar(.62+.55*Cc(c*4+i,h*4+l*5,3)),o.lerp(dp("#6f8f35"),nt(.55,.95,u+.35*(up(c*5,h*5)-.5))*.75)})}function pb(){let i=ub(64,256,(t,n,s)=>{let r=t.createImageData(n,s);for(let a=0;a<s;a++)for(let o=0;o<n;o++){let c=(o/n-.5)*2,l=(a/s-.5)*1.5,h=d=>Math.exp(-Math.pow((l-d)/.1,2)),u=Math.max(h(-.275),h(.366))*Math.exp(-c*c*26)+.26*Math.exp(-c*c*6-Math.pow((l-.045)/.45,4));r.data[(a*n+o)*4+3]=255*Math.min(1,u)*.72*nt(1,.7,Math.abs(c))}t.putImageData(r,0,0)}),e=new Ye(new en(.62,1.5).rotateX(-Math.PI/2),new $n({map:i,color:"#000",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));return e.position.y=.004,e}function mb(i,e=!0){let t=new st,n=(m,b={})=>new Tt({color:m,roughness:.75,...b}),s=n("#4f9d92",{metalness:.25,roughness:.5}),r=n("#4c4f4e",{metalness:.5,roughness:.55}),a=n("#27313a",{roughness:.25}),o=(m,b,g=0,p=0,x=0)=>{let y=new Ye(m,b);return y.position.set(g,p,x),y.castShadow=e,y.receiveShadow=e,t.add(y),y},c=m=>6.2-2.5*nt(0,24,m)*1+.7*Math.pow(1-Math.min(1,m/5),2),l=(m,b=40)=>new As(m.map(g=>new he(...g)),b),h=[];for(let m=0;m<=16;m++){let b=m/16*23;h.push([c(b),b])}let u=l(h,e?48:16);u.attributes.uv.array.forEach((m,b,g)=>{g[b]=b%2?m*5:m*6}),o(u,new Tt({map:i,roughness:.95,bumpMap:i,bumpScale:2}));for(let[m,b,g]of[[0,1,.45],[9.6,.95,.32],[22.4,.9,.55]])o(l([[c(m),0],[c(m)+g,0],[c(m)+g,b],[c(m+b),b]]),m>20||m<1?n("#b7a27c",{map:i}):r,0,m,0);let d=[];for(let m=0;m<=12;m++){let b=m/12*Math.PI/2;d.push([4.05*Math.cos(b)+.02,3.9*Math.sin(b)])}if(o(l(d),s,0,23.2,0),e)for(let m=0;m<12;m++){let b=m/12*hb,g=[];for(let p=0;p<=8;p++){let x=p/8*1.45;g.push(Yr(Math.cos(b)*4.08*Math.cos(x),23.2+3.95*Math.sin(x),Math.sin(b)*4.08*Math.cos(x)))}o(new Qn(new Fn(g),10,.09,5),r)}o(new Nn(.42,.62,4.6,12),r,0,28.8,0),o(new Fi(.95,18,12),s,0,31.2,0);let f=new st;f.position.set(0,31.4,0);for(let m of[1,-1]){let b=new is;b.moveTo(1,-.5),b.lineTo(15.2,-1.25),b.lineTo(15.8,-.8),b.lineTo(15.8,.9),b.lineTo(1,.6);let g=new Ys(b,{depth:.18,bevelEnabled:!1}),p=new Ye(g,n("#b59f70"));if(p.rotation.set(-Math.PI/2+.16*m,0,m>0?0:Math.PI),p.castShadow=e,f.add(p),e)for(let y=0;y<7;y++){let _=new Ye(new bi(.14,.34,2.1),r);_.position.set(m*(2.4+y*2.1),.06,0),_.rotation.x=.16*m,f.add(_)}let x=new Ye(new Nn(.13,.13,9,8).rotateZ(Math.PI/2),r);x.position.set(m*4.6,.35,0),f.add(x)}if(t.add(f),e){for(let b of[0,1]){let g=[];for(let y=0;y<=26;y++){let _=y/26,T=11.8+_*7.2+b*1,M=b*.25+_*5.6;g.push(Yr(Math.cos(M)*(c(T)+.42),T,Math.sin(M)*(c(T)+.42)))}let p=b*.25+5.6,x=c(20)+.75;g.push(Yr(Math.cos(p)*x,20.6+b,Math.sin(p)*x),Yr(Math.cos(p)*x,25.4+b,Math.sin(p)*x)),o(new Qn(new Fn(g),90,.4,10),s),o(l([[.3,0],[.75,.2],[.75,.7],[.48,.9],[.48,2.1],[.7,2.2]],14),r,Math.cos(p)*x,25.4+b,Math.sin(p)*x)}for(let[b,g,p]of[[4.6,5,.3],[13,5,.9],[18.4,4,0]])for(let x=0;x<g;x++){let y=p+x/g*hb,_=c(b),T=new st;T.add(new Ye(new cn(.72,.17,8,24),s),new Ye(new Ko(.66,20),a)),T.position.set(Math.cos(y)*(_+.06),b,Math.sin(y)*(_+.06)),T.rotation.y=Math.PI/2-y,t.add(T)}let m=new Ye(new jo(1,1.5,4,18),n("#c47a2b"));m.position.set(0,1,-6.75),m.scale.z=.18,t.add(m)}return{G:t,rot:f}}var Gi=new I(.78*.956,.292,-.6258*.956).normalize(),hu=i=>i.toFixed(5),Pc=`vec3(${hu(Gi.x)},${hu(Gi.y)},${hu(Gi.z)})`,bb=`
vec3 airAt(vec3 d,float dk){float y=max(d.y,0.),mu=max(dot(d,${Pc}),0.);vec2 h=normalize(d.xz+1e-5);float az=.5+.5*dot(h,normalize(${Pc}.xz));az*=az;
 vec3 hor=mix(vec3(.52,.62,.80),vec3(1.08,.70,.38),az),mid=mix(vec3(.26,.48,.86),vec3(.74,.68,.62),az*.8),zen=vec3(.060,.215,.60);
 float a=1.-exp(-y*5.2);vec3 c=mix(mix(hor,mid,a),mix(mid,zen,a),a);
 c+=vec3(1.,.60,.26)*(pow(mu,6.)*.13+pow(mu,30.)*.36+pow(mu,220.)*.9);
 if(dk>0.){float z2=az*az;vec3 n=mix(vec3(.085,.165,.235),vec3(.030,.085,.165),smoothstep(0.,.30,y));n=mix(n,vec3(.010,.032,.085),smoothstep(.15,.85,y));
  n=mix(n,vec3(1.20,.42,.085),exp(-y*9.)*z2*.92);n+=vec3(.42,.27,.10)*exp(-y*4.)*z2*(1.-exp(-y*14.));c=mix(c,n,dk);}return c;}`,gw=.0014;function xb(){let i=ft;i.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vAir;
#endif`,i.fog_vertex=`#ifdef USE_FOG
vAir=transpose(mat3(viewMatrix))*mvPosition.xyz;
#endif`,i.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogNear,fogFar;varying vec3 vAir;${bb}
#endif`,i.fog_fragment=`#ifdef USE_FOG
{float D=length(vAir);vec3 r=vAir/max(D,1e-4);float hy=cameraPosition.y+vAir.y;float k=1.-exp(-pow(D*${hu(gw)},1.25)*(.40+.60*exp(-max(hy-6.,0.)*.016)));gl_FragColor.rgb=mix(gl_FragColor.rgb,airAt(normalize(vec3(r.x,max(r.y,.015),r.z)),fogNear)*fogColor*.92,k);}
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
#endif`),i.lights_fragment_begin.includes("gSun")||console.error("sun patch missed")}var gb=`${bb}
uniform sampler2D cl;uniform float dusk,flatA;
vec3 skyAt(vec3 d){float e=asin(clamp(d.y,-1.,1.)),mu=max(dot(d,${Pc}),0.);vec2 u=vec2(atan(d.z,d.x)/6.2831853+.5,.5+.5*sign(e)*pow(abs(e)/1.5707963,.625));
 vec3 c=airAt(vec3(d.x,max(d.y,0.),d.z),dusk);vec4 q=textureGrad(cl,u,vec2(fwidth(d.x)*.16+1e-5,0.),vec2(0.,fwidth(d.y)*.4+1e-5));float L=q.r*q.r,A=q.g,al=q.b;al=smoothstep(.07,.98,al);
 vec3 warm=mix(vec3(1.35,.98,.72),vec3(2.2,1.42,.78),pow(mu,2.)),cool=mix(vec3(.36,.47,.60),vec3(.62,.57,.54),mu);
 vec3 k=warm*L*(d.y<0.?.80:1.)+cool*(.30+.80*A);k+=warm*pow(mu,10.)*.55*(1.-al)*smoothstep(.0,.3,al);
 c=mix(c,k,al*(d.y<0.?1.:.94));
 // the sun itself
 float r=acos(clamp(dot(d,${Pc}),-1.,1.));c+=vec3(1.,.82,.52)*(1.-smoothstep(.020,.024,r))*14.*(1.-al*.9)*(1.-dusk);
 if(dusk<=0.)return c;
 // evening: the sun is just under the edge; clouds keep an orange rim on that side and go slate on the other
 vec2 hh=normalize(d.xz+1e-5);float w=.5+.5*dot(hh,normalize(${Pc}.xz));w*=w;vec3 n=airAt(vec3(d.x,max(d.y,0.),d.z),1.);
 vec3 g=normalize(d)*150.,gi=floor(g);vec3 q3=fract(gi*vec3(.1031,.1030,.0973));q3+=dot(q3,q3.yxz+33.33);float st=fract((q3.x+q3.y)*q3.z);if(st>.9955&&d.y>.05)n+=vec3(.8,.88,1.)*smoothstep(.32,.05,length(fract(g)-.5))*smoothstep(.08,.45,d.y)*(1.-w*.8);
 vec3 kd=mix(vec3(.050,.085,.125),vec3(.16,.125,.105),w)*(.55+.7*A)+mix(vec3(.05,.07,.085),vec3(1.35,.46,.12),w)*L*exp(-max(d.y,0.)*2.2);
 n=mix(n,kd,al*(d.y<0.?1.:.86));return mix(c,n,dusk);}`;function vb(i,e){let t={cl:{value:e},dusk:{value:0}};e.wrapS=An,e.generateMipmaps=!0,e.minFilter=vi,e.colorSpace=ki;let n=new Ye(new Fi(1,64,40),new Ut({side:Rn,depthWrite:!1,fog:!1,uniforms:t,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD;${gb}void main(){gl_FragColor=vec4(skyAt(normalize(vD)),1.);}`}));n.frustumCulled=!1,n.renderOrder=-10;let s=new Gt(512,256,{type:xn,colorSpace:Tn});s.texture.mapping=$s;let r=new Ye(new en(2,2),new Ut({uniforms:t,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;${gb}void main(){float a=(u.x-.5)*6.2831853,e=(u.y-.5)*3.1415927;vec3 d=vec3(cos(e)*cos(a),sin(e),cos(e)*sin(a));vec3 c=min(skyAt(d),vec3(1.8));if(d.y<0.)c=mix(c,vec3(.13,.15,.075),smoothstep(0.,-.10,d.y));gl_FragColor=vec4(c,1.);}`}));r.frustumCulled=!1;let a=new oi;a.add(r);let o=new ti(-1,1,1,-1,0,1);i.setRenderTarget(s),i.render(a,o),i.setRenderTarget(null);let c=new er(i),l=c.fromEquirectangular(s.texture).texture;return s.dispose(),{dome:n,env:l,U:t}}async function _b(i){let e=new Pr,t={};return await Promise.all(i.map(n=>new Promise((s,r)=>e.load("art/"+n+".webp",a=>{a.wrapS=a.wrapT=An,a.anisotropy=8,t[n]=a,s()},void 0,r)))),t}var nn=(i,e,t)=>new I(i,e,t),uu=i=>new Ne(i),zn=Math.PI*2,Vi=(i,e=2)=>i.toFixed(e),du=`vec3(${Vi(Gi.x,4)},${Vi(Gi.y,4)},${Vi(Gi.z,4)})`,Zr=(i,e,t,n)=>(i.onBeforeCompile=s=>{Object.assign(s.uniforms,e);for(let[r,a]of t)s.vertexShader=s.vertexShader.replace(r,a);for(let[r,a]of n)s.fragmentShader=s.fragmentShader.replace(r,a)},i),fp=[["#include <common>",`#include <common>
varying vec3 wp;`],["#include <begin_vertex>",`#include <begin_vertex>
wp=(modelMatrix*vec4(position,1.)).xyz;`]];function yb(i){i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),t=new Map;return i.traverse(n=>{if(!n.isMesh)return;let s=n.material,r=s.color.getHexString()+(s.map?"t":"")+s.metalness,a=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();for(let o in a.attributes)["position","normal","uv"].includes(o)||a.deleteAttribute(o);a.applyMatrix4(new ze().multiplyMatrices(e,n.matrixWorld)),t.has(r)||t.set(r,[s,[]]),t.get(r)[1].push(a)}),[...t.values()].map(([n,s])=>[zr(s),n])}function pp(i,e,t,n){let s=ar(i),r=[[nn(0,6.6,0),2]],a=7+(s()*3|0);for(let p=0;p<a;p++){let x=p/a*zn+s()*.8,y=1.9+s()*1.5;r.push([nn(Math.cos(x)*y,4.3+s()*2.5,Math.sin(x)*y),1.15+s()*.75])}for(let p=0;p<4;p++){let x=s()*zn,y=.7+s()*.9;r.push([nn(Math.cos(x)*y,6.9+s()*1.4,Math.sin(x)*y),1.1+s()*.5])}let o=[],c=[],l=[],h=[],u=[];for(let p=0;p<e;p++){let x=r[p%r.length],y=nn(s()*2-1,s()*1.9-.72,s()*2-1).normalize(),_=x[0].clone().addScaledVector(y,x[1]*(.7+.36*s())),T=!1;for(let Q of r)Q!==x&&_.distanceTo(Q[0])<Q[1]*.55&&(T=!0);if(T)continue;let M=_.clone().sub(nn(0,5,0)).normalize().multiplyScalar(.45).add(y).normalize(),v=y.clone().add(nn(s()-.5,s()-.5,s()-.5).multiplyScalar(1.5)).normalize(),w=nn(0,1,0).cross(v).normalize(),C=v.clone().cross(w),R=t*(.75+.6*s()),P=s()*zn,L=Math.cos(P)*R,F=Math.sin(P)*R,k=o.length/3,G=s()*4|0,X=G%2*.5,O=(G>>1)*.5,ie=(.34+.66*nt(-.7,.75,y.y))*(.62+.38*nt(3.2,7.8,_.y)),V=s();for(let[Q,se]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let xe=_.clone().addScaledVector(w,Q*L-se*F).addScaledVector(C,Q*F+se*L);o.push(xe.x,xe.y,xe.z),c.push(M.x,M.y,M.z),l.push(X+(Q+1)*.25,O+(se+1)*.25),h.push(ie*(.92+.22*V),ie,ie*(.8+.1*V))}u.push(k,k+1,k+2,k,k+2,k+3)}let d=new ct;for(let[p,x,y]of[["position",o,3],["normal",c,3],["uv",l,2],["color",h,3]])d.setAttribute(p,new Fe(x,y));d.setIndex(u);let f=(p,x,y,_,T=8)=>{let M=new Fn(p),v=new Qn(M,_,x,T),w=v.attributes.position,C=v.attributes.uv,R=M.getLength();for(let P=0;P<=_;P++){let L=P/_,F=M.getPointAt(L),k=(x+(y-x)*Math.pow(L,.7)+(p[0].y<.1?x*1.25*Math.pow(1-L,8):0))/x;for(let G=0;G<=T;G++){let X=P*(T+1)+G,O=k*(1+.16*Math.sin(G%T/T*zn*3+L*4+i)+.1*Math.sin(G%T/T*zn*5+i*2));w.setXYZ(X,F.x+(w.getX(X)-F.x)*O,F.y+(w.getY(X)-F.y)*O,F.z+(w.getZ(X)-F.z)*O),C.setXY(X,G/T*2,L*R*.42)}}return v.computeVertexNormals(),v},m=(s()-.5)*.7,b=(s()-.5)*.7,g=[f([nn(0,-.4,0),nn(m*.5,1.4,b*.4),nn(m,2.9,b),nn(m*.5,5.8,b*.3)],.36,.13,n?12:4,n?11:5)];if(n)for(let p=1;p<=a;p++){let x=r[p][0];g.push(f([nn(m*.8,2+.16*p,b*.8),nn(x.x*.42,3+.12*p,x.z*.42),nn(x.x*.75,x.y*.8,x.z*.75),x.clone().multiplyScalar(.97)],.15,.04,6,6))}return{leaf:d,wood:zr(g)}}async function Sb(i,e,{dense:t=1,phone:n=!1}={}){xb();let s=await _b(["sky","road","meadow","rock","bark","leaf","peak_c","peak_n"]);s.leaf.colorSpace=s.peak_c.colorSpace=Nt,s.leaf.wrapS=s.leaf.wrapT=Jn;let r=new Uint16Array(await(await fetch("art/peak.bin")).arrayBuffer()),a=vb(e,s.sky);i.add(a.dome),i.environment=a.env,i.environmentIntensity=.62;let o=new Lr("#b9d3e2","#837350",.95);i.add(o),i.fog=new La("#ffffff",0,2);let c=new xi("#ffb978",5.6);c.castShadow=!0,c.shadow.mapSize.set(2048,2048),c.shadow.radius=2,c.shadow.bias=-2e-4,c.shadow.normalBias=.03;let l=c.shadow.camera;l.left=l.bottom=-24,l.right=l.top=24,l.near=1,l.far=230,i.add(c,c.target);let h=new xi("#000",1e-4);h.castShadow=!0,h.shadow.mapSize.set(4096,2048),h.shadow.radius=1.4,h.shadow.bias=-.0012,h.shadow.normalBias=.35;let u=h.shadow.camera;u.left=-290,u.right=290,u.bottom=-110,u.top=130,u.near=1,u.far=760,h.target.position.set(0,10,0),h.position.copy(h.target.position).addScaledVector(Gi,380),i.add(h,h.target);let d=Zr(new Tt({roughness:.8,envMapIntensity:.8}),{rt:{value:s.road},rk:{value:s.rock}},[...fp,["#include <uv_vertex>",`#include <uv_vertex>
vU=uv;`],["#include <common>",`#include <common>
varying vec2 vU;`]],[["#include <common>",`#include <common>
varying vec3 wp;varying vec2 vU;uniform sampler2D rt,rk;float rGrit;vec3 rN;`+Jr],["#include <map_fragment>",`vec2 u=vec2(vU.x,vU.y);float ax=abs(u.x);vec3 t1=texture2D(rt,u/1.45).rgb,t2=texture2D(rt,u.yx/3.9+.37).rgb;float sh=mix(mix(t1.r,t2.r,.4),.45,smoothstep(3.,22.,length(vViewPosition))*.6);
   float big=fb(u*vec2(.55,.16)+3.),mid=fb(u*1.7+9.);vec3 c=mix(vec3(.100,.098,.092),vec3(.185,.175,.155),big)*(.45+1.25*sh);
   float lane=exp(-pow((ax-1.15)/.42,2.));c*=1.+.16*lane;                                         // polished where wheels run
   float crk=texture2D(rk,u/6.5+vec2(.0,.2)).r;c*=mix(1.,.55,smoothstep(.27,.13,crk)*smoothstep(.46,.62,fb(u*vec2(.35,.11)+20.)));         // cracks
   float wear=t1.r*.55+mid*.75,pt=smoothstep(.095,.075,abs(ax-${Vi(Dt-.36)}))*smoothstep(.93,.70,wear);c=mix(c,vec3(.80,.77,.70)*(.72+.5*sh),pt);
   float ed=ax-${Vi(Dt)}+(vn(u*vec2(3.,1.3))-.5)*.34+(vn(u*8.)-.5)*.16;rGrit=smoothstep(-.42,.05,ed+(mid-.5)*.7);vec3 gr=mix(vec3(.24,.16,.085),vec3(.40,.28,.155),mid)*(.5+1.05*t1.r);c=mix(c,gr,rGrit);
   if(ax>${Vi(Dt)}+.02+(vn(u*vec2(2.1,1.))-.5)*.30+(vn(u*9.)-.5)*.12)discard;diffuseColor.rgb=c;rN=vec3(mix(t1.gb,t2.gb,.3)-.5,pt);`],["#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.80,.66,vn(vU*vec2(.7,.12))),.95,rGrit);"],["#include <normal_fragment_maps>","{float fd=1.-smoothstep(4.,26.,length(vViewPosition));vec2 q=rN.xy*1.0*(fd*.9+.05);normal=normalize(normal+mat3(viewMatrix)*vec3(q.x,0.,q.y));}"]]);Zr(ip,{},[["#include <common>",`#include <common>
varying vec3 op;`],["#include <begin_vertex>",`#include <begin_vertex>
op=position;`]],[["#include <common>",`#include <common>
varying vec3 op;`+Jr],["#include <color_fragment>",`#include <color_fragment>
float fz=1.-smoothstep(6.,30.,length(vViewPosition)),g1=vn(vec2(op.x*26.+op.z*31.,op.y*9.))*.6+vn(vec2(op.x*71.-op.z*64.,op.y*38.))*.4;diffuseColor.rgb*=mix(1.,.72+.56*g1,.35+.65*fz)*(.86+.28*vn(op.xz*1.7+op.y));`],["#include <normal_fragment_maps>","{vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);float hx=dFdx(g1),hy=dFdy(g1);vec3 r1=cross(py,normal),r2=cross(normal,px);float dt=dot(px,r1);normal=normalize(abs(dt)*normal-sign(dt)*(hx*r1+hy*r2)*.006*fz);}"]]);let f=nb(i,d),m=3,b=204,g=-b*m/2,p=b+1,x=new Float32Array(p*p),y=new Float32Array(p*p),_=new Uint16Array(p*p*4),T=Va.toHalfFloat;for(let W=0;W<p;W++)for(let ue=0;ue<p;ue++){let oe=g+ue*m,de=g+W*m,A=Math.hypot(oe,de),S=W*p+ue;if(A>320){x[S]=-20,y[S]=200,_.set([T(-20),T(200),T(-30),0],S*4);continue}let N=Tc(Math.atan2(de,oe)),[j,q]=qr(oe,de);x[S]=j-nt(N-9,N,A)*1.6,y[S]=q,_.set([T(x[S]),T(Math.min(200,tb(oe,de,q))),T(N-A),T(Math.max(0,Math.min(1,Ac(oe,de))))],S*4)}let M=new Ts(_,p,p,Xn,xn);M.minFilter=M.magFilter=on,M.needsUpdate=!0;let v={ht:{value:M},hb:{value:new xt(g-m/2,g-m/2,1/(p*m),1/(p*m))}},w=(W,ue)=>{let oe=(W-g)/m,de=(ue-g)/m,A=Math.max(0,Math.min(p-2,oe|0)),S=Math.max(0,Math.min(p-2,de|0)),N=oe-A,j=de-S,q=S*p+A;return N+j<1?x[q]+(x[q+1]-x[q])*N+(x[q+p]-x[q])*j:x[q+p+1]+(x[q+p]-x[q+p+1])*(1-N)+(x[q+1]-x[q+p+1])*(1-j)},C="vec3 turf(vec2 w,float he,float d){float n=vn(w*.030)*.6+vn(w*.11)*.4,m=vn(w*.017+31.),y=smoothstep(.45,.80,vn(w*.052+7.)*.65+vn(w*.21)*.35);vec3 g=mix(vec3(.066,.112,.020),vec3(.190,.225,.036),n);g=mix(g,vec3(.30,.255,.055),y*.62*m*1.5);vec3 h=mix(vec3(.26,.165,.045),vec3(.47,.30,.085),n);g=mix(g,h,smoothstep(.25,.75,he+(vn(w*.09)-.5)*.6));return mix(g,g*vec3(1.35,1.12,.85),smoothstep(3.2,.4,d)*.55);}",R=Zr(new ss,{...v,mt:{value:s.meadow},rk:{value:s.rock},rt:{value:s.road}},fp,[["#include <common>",`#include <common>
varying vec3 wp;uniform sampler2D ht,mt,rk,rt;uniform vec4 hb;vec3 gN;float gG;`+Jr+C],["#include <map_fragment>",`vec4 hv=texture2D(ht,(wp.xz-hb.xy)*hb.zw);if(hv.b<0.)discard;float dist=length(wp-cameraPosition),far=smoothstep(14.,110.,dist);vec3 a=texture2D(mt,wp.xz/2.7).rgb,b=texture2D(mt,wp.zx/11.3+.31).rgb,t=mix(a,b,.30+.55*far);
   vec3 g=turf(wp.xz,hv.a,hv.g-${Vi(Dt)})*mix(.35+1.55*t.r,1.02,smoothstep(50.,300.,dist));gN=vec3(t.gb-.5,1.);
   float e=hv.g+(vn(wp.xz*1.6)-.5)*1.1+(vn(wp.xz*6.)-.5)*.5;float so=smoothstep(${Vi(Dt+1.25)},${Vi(Dt+.35)},e);vec3 q=texture2D(rt,wp.xz/1.9).rgb;g=mix(g,mix(vec3(.24,.16,.085),vec3(.40,.28,.155),vn(wp.xz*.8))*(.5+1.05*q.r),so);gN.xy=mix(gN.xy,q.gb-.5,so);
   float rr=smoothstep(8.,2.,hv.b+vn(wp.xz*.5)*4.);vec3 k=texture2D(rk,wp.xz/6.).rgb;g=mix(g,vec3(.30,.235,.175)*(.3+1.2*k.r),rr);gN.xy=mix(gN.xy,k.gb-.5,rr);gG=(1.-so)*(1.-rr);diffuseColor.rgb=g;`],["#include <normal_fragment_maps>","{float fd=1.-smoothstep(10.,130.,length(vViewPosition))*.75;normal=normalize(normal+mat3(viewMatrix)*vec3(gN.x,0.,gN.y)*1.9*fd);}"],["#include <opaque_fragment>",`{vec3 vd=normalize(wp-cameraPosition);float bk=pow(max(dot(vd,${du}),0.),3.);outgoingLight+=diffuseColor.rgb*vec3(1.9,1.45,.55)*bk*gSun*gG*1.1;}
#include <opaque_fragment>`]]),P=34;for(let W=0;W<b;W+=P)for(let ue=0;ue<b;ue+=P){let oe=[],de=[],A=[],S=!1;for(let q=0;q<=P;q++)for(let ae=0;ae<=P;ae++){let ce=g+(ue+ae)*m,H=g+(W+q)*m,Z=(W+q)*p+ue+ae,me=w(ce-3,H)-w(ce+3,H),Ae=w(ce,H-3)-w(ce,H+3),D=Math.hypot(me,6,Ae);if(oe.push(ce,x[Z],H),de.push(me/D,6/D,Ae/D),q<P&&ae<P&&Math.hypot(ce,H)<300){S=!0;let K=q*(P+1)+ae,fe=P+1;A.push(K,K+fe,K+1,K+1,K+fe,K+fe+1)}}if(!S)continue;let N=new ct;N.setAttribute("position",new Fe(oe,3)),N.setAttribute("normal",new Fe(de,3)),N.setIndex(A);let j=new Ye(N,R);j.receiveShadow=j.castShadow=!0,i.add(j)}{let ue=N=>{let j=256/N+1,q=[],ae=[],ce=[];for(let Z=0;Z<j;Z++)for(let me=0;me<j;me++)q.push(me/(j-1)-.5,r[Z*N*257+me*N]/65535*130-4,Z/(j-1)-.5),ae.push(me/(j-1),1-Z/(j-1));for(let Z=0;Z<j-1;Z++)for(let me=0;me<j-1;me++){let Ae=me/(j-1)*2-1,D=Z/(j-1)*2-1;if(Ae*Ae+D*D>1.02)continue;let K=Z*j+me;ce.push(K,K+j,K+1,K+1,K+j,K+j+1)}let H=new ct;return H.setAttribute("position",new Fe(q,3)),H.setAttribute("uv",new Fe(ae,2)),H.setIndex(ce),H.computeVertexNormals(),H},oe=N=>Zr(new ss({map:s.peak_c,transparent:N}),{pn:{value:s.peak_n},rk:{value:s.rock},yaw:{value:0}},[...fp,["varying vec3 wp;","varying vec3 wp;varying mat3 oN;"],["wp=(modelMatrix*vec4(position,1.)).xyz;","wp=(modelMatrix*vec4(position,1.)).xyz;oN=normalMatrix;"]],[["#include <common>",`#include <common>
varying vec3 wp;varying mat3 oN;uniform sampler2D pn,rk;`+Jr],["#include <map_fragment>",`#include <map_fragment>
${N?"diffuseColor.a*=smoothstep(-150.,-20.,wp.y+90.*(vn(wp.xz*.009)-.5)+40.*(vn(wp.xz*.03)-.5));":"vec3 on=abs(normalize(cross(dFdx(wp),dFdy(wp))));vec2 wq=on.x>on.z?wp.zy:wp.xy;vec2 g1=dFdx(wp.xy+wp.zz),g2=dFdy(wp.xy+wp.zz);vec3 kk=mix(textureGrad(rk,wq/vec2(17.,21.),g1/17.,g2/17.).rgb,textureGrad(rk,wq.yx/vec2(5.1,4.6),g1/5.,g2/5.).rgb,.42);float snw=smoothstep(.55,.85,diffuseColor.b);float bnd=vn(vec2(wp.y*.55+vn(wp.xz*.06)*9.,3.));diffuseColor.rgb*=mix((.10+1.95*kk.r)*(.78+.42*bnd),1.,snw);"}`],["#include <normal_fragment_maps>",`{vec2 q=texture2D(pn,vMapUv).rg*2.-1.;${N?"":"q+=(kk.gb-.5)*2.3*(1.-snw*.8);"}vec3 o=vec3(q.x,sqrt(max(1.-dot(q,q),.03)),q.y);normal=normalize(oN*o);}`]]),de=new Ye(ue(1),oe(!1));de.scale.set(176,.94,176),de.position.y=1.2,de.castShadow=de.receiveShadow=!0,i.add(de);let A=ue(4),S=oe(!0);for(let[N,j,q,ae,ce]of[[-.95,1250,1050,3.6,-190],[-.3,1900,1700,5.2,-260],[.55,1500,1150,3.4,-210],[1.45,1750,1500,4.6,-250],[2.35,1300,1e3,3.3,-200],[3.15,2e3,1700,4.8,-260],[4.1,1500,1200,4,-230],[4.75,2300,1900,5.4,-280]]){let H=new Ye(A,S);H.position.set(Math.cos(N)*j,ce,Math.sin(N)*j),H.rotation.y=N*3.1,H.scale.set(q,ae,q),H.renderOrder=-5,i.add(H)}}let L=db(),F=[],k=new ze,G=new pt,X=new jt;{let W=mb(L),ue=W.rot;W.G.remove(ue);let oe=ue.position.y;ue.position.set(0,0,0);let de=ue.clone();de.rotation.y=Math.PI/2;let A=new st;A.add(ue,de);let S=.6,N=f.mills.map(([q,ae,ce],H)=>({x:q,z:ae,s:ce*S,y:w(q,ae)-.5,a:H*1.7+2.2})),j=(q,ae,ce)=>{let H=new Di(q,ae,N.length);return H.castShadow=H.receiveShadow=ce,H.frustumCulled=!1,i.add(H),H};for(let[q,ae]of yb(W.G)){let ce=j(q,ae,!0);N.forEach((H,Z)=>ce.setMatrixAt(Z,k.compose(nn(H.x,H.y,H.z),G.setFromEuler(X.set(0,H.a,0)),nn(H.s,H.s,H.s))))}for(let[q,ae]of yb(A))F.push(j(q,ae,!0));f.towers=N,f.turn=q=>{for(let ae of F)N.forEach((ce,H)=>ae.setMatrixAt(H,k.compose(nn(ce.x,ce.y+oe*ce.s,ce.z),G.setFromEuler(X.set(0,q*(.55+.12*(H%4))+H,0)),nn(ce.s,ce.s,ce.s)))),ae.instanceMatrix.needsUpdate=!0};for(let q of N)for(let ae of[0,1]){let ce=ae*.25+5.6-q.a,H=5.05*q.s;f.smoke.push(nn(q.x+Math.cos(ce)*H,q.y+(27.8+ae)*q.s,q.z+Math.sin(ce)*H))}}let O=ar(41),ie={value:0},V={value:0},Q=[],se=Zr(new ss({map:s.leaf,alphaTest:.38,side:$t,vertexColors:!0}),{wt:ie},[["#include <common>",`#include <common>
uniform float wt;varying vec3 wp;`],["#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
float wq=wt*1.3+instanceMatrix[3].x+position.y*.6;transformed.xz+=vec2(sin(wq),cos(wq*.8))*.05*smoothstep(3.,8.,position.y);wp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
#endif`]],[["#include <common>",`#include <common>
varying vec3 wp;`],["#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;"],["#include <opaque_fragment>",`{vec3 vd=normalize(wp-cameraPosition);float bk=max(dot(vd,${du}),0.);outgoingLight+=diffuseColor.rgb*vec3(1.40,1.16,.36)*(.26+1.4*pow(bk,4.))*gSun*(1.-dkk);}
#include <opaque_fragment>`],["varying vec3 wp;","varying vec3 wp;uniform float dkk;"]]);{let W=se.onBeforeCompile;se.onBeforeCompile=ue=>{W(ue),ue.uniforms.dkk=V}}let xe=new Tt({map:s.bark,color:"#ffffff",roughness:.95});Zr(xe,{},[],[["#include <map_fragment>","vec3 bk=texture2D(map,vMapUv).rgb;diffuseColor.rgb*=mix(vec3(.060,.040,.028),vec3(.30,.215,.150),bk.r);"],["#include <normal_fragment_maps>","{vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition);vec2 q=(bk.gb-.5);normal=normalize(normal-normalize(cross(normal,vec3(0.,1.,0.)))*q.x*1.5);}"]]);let We=Zr(new Tt({vertexColors:!0,roughness:.92}),{rk:{value:s.rock}},[["#include <common>",`#include <common>
varying vec3 wp;varying vec3 wn;`],["#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;wn=mat3(instanceMatrix)*normal;
#endif`]],[["#include <common>",`#include <common>
varying vec3 wp;varying vec3 wn;uniform sampler2D rk;`+Jr],["#include <map_fragment>","vec3 an=pow(abs(normalize(wn)),vec3(3.));an/=an.x+an.y+an.z;vec3 kx=texture2D(rk,wp.zy/2.6).rgb,ky=texture2D(rk,wp.xz/2.6).rgb,kz=texture2D(rk,wp.xy/2.6).rgb;vec3 kk=kx*an.x+ky*an.y+kz*an.z;vec3 dN=vec3(0.,kx.b-.5,kx.g-.5)*an.x+vec3(ky.g-.5,0.,ky.b-.5)*an.y+vec3(kz.g-.5,kz.b-.5,0.)*an.z;float ms=smoothstep(.45,.85,normalize(wn).y+(vn(wp.xz*3.)-.5)*.7);diffuseColor.rgb=mix(mix(vec3(.20,.17,.145),vec3(.46,.40,.34),kk.r)*(.5+.8*kk.r),vec3(.115,.150,.030)*(.6+.9*vn(wp.xz*9.)),ms*.8);"],["#include <color_fragment>",""],["#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*dN*2.4);"]]),ee=[1,2,3].map(W=>pp(W*31,560*t,.62,!0)),Se=[1,2,3].map(W=>pp(W*31,120,1.22,!1)),De=[],He=[4,5].map(W=>pp(W*31,130,1.15,!1)),Ee=[1,2,3].map(fb),qe=new Map,pe=[],le=[],ve={},we=(W,ue,oe,de,A,S,N=A,j=0)=>{let q=W+"_"+Math.floor((Math.atan2(de,ue)+Math.PI)/.45),ae=k.compose(nn(ue,oe,de),G.setFromEuler(X.set(j*(O()-.5),O()*zn,j*(O()-.5))),nn(A,N,A)).clone(),ce=W[0]==="r"?1.2*A:W[0]==="b"?3.4*A:2.2*A;eb(ue,de,ce)||(Q.push([ue,de,ce]),qe.has(q)||qe.set(q,[]),qe.get(q).push([ae,S]))},J=()=>{let W=O();return(W<.1?new Ne(1.75,.98,.42):W<.28?new Ne(1.45,1.16,.62):new Ne(.8,.92,.66)).multiplyScalar(.8+.35*O())},re=(W,ue,oe,de)=>{let A=Math.hypot(W,ue);if(A<92||A>Tc(Math.atan2(ue,W))-7)return 0;let S=qr(W,ue)[1];if(S<Dt+de||Us(W,ue)>.02||Math.hypot(W-fs[0],ue-fs[1])<13||Math.hypot(W-21,ue-122)<9)return 0;for(let[N,j]of f.mills)if(Math.hypot(W-N,ue-j)<7+oe)return 0;for(let N of pe)if(Math.abs(W-N[0])<oe+N[2]&&Math.hypot(W-N[0],ue-N[1])<oe+N[2])return 0;return S},te=(W,ue)=>{for(let oe of[197,186,175,163]){let de=W*.78+(ue-oe)*-.6258,A=Math.abs(W*.6258+(ue-oe)*.78);if(de>3&&de<62&&A<6.5)return!0}return!1},Me=(W,ue)=>te(W,ue)||ue>70&&ue<212&&Math.abs(W+1)<5.5+(Ec-ue)*.16,ge=(W,ue,oe,de)=>{if(te(W,ue))return;let A=re(W,ue,de?1.5:2.6*oe,2.4);A&&(pe.push([W,ue,2.4*oe]),we(A<30?"n"+(O()*3|0):"m"+(O()*2|0),W,w(W,ue)-.12,ue,oe,J(),oe*(.92+.2*O())))};for(let[W,ue,oe]of[[-11,176,.78],[9.6,171,.86],[16.5,178,1.05],[23,183,1.1],[-20,171,1],[-28,178,1.1],[-30,160,1.05],[27,165,1.1],[34,173,1.15],[12,148,.8],[-15,140,.85],[-38,168,1.15],[40,186,1.2]])ge(W,ue,oe,!0);for(let W=0;W<2600&&pe.length<430;W++){let ue=O()*zn,oe=Math.sqrt(.13+.87*O())*262,de=Math.cos(ue)*oe,A=Math.sin(ue)*oe;Me(de,A)||O()<Ac(de,A)*1||Cc(de*.02+9,A*.02,2)<.4||ge(de,A,.68+O()*.55)}for(let W=0;W<wt;W+=15+O()*14)for(let ue of[-1,1]){Pt(W,ue*(Dt+3.6+Math.pow(O(),1.6)*12),ve);let{x:oe,z:de}=ve.pos;Me(oe,de)||O()<.3||O()<Ac(oe,de)*.9||ge(oe,de,.75+O()*.5)}for(let[W,ue,oe]of[[4.9,189.5,.62],[-4.8,185,.55],[-6,192.5,.42],[6.4,178,.75]])we("r"+(O()*3|0),W,w(W,ue)-.12,ue,oe,uu("#fff"),oe);for(let W=0;W<620;W++){Pt(O()*wt,(O()<.5?-1:1)*(Dt+1.5+O()*O()*30),ve);let{x:ue,z:oe}=ve.pos,de=Ac(ue,oe);if(!(Me(ue,oe)&&O()<.75)){if(O()<.4+de*.35){let S=(.18+O()*.55)*(O()<.14?2.6:1);re(ue,oe,.3,.6+S*1.3)&&we("r"+(O()*3|0),ue,w(ue,oe)-S*.18,oe,S,uu("#fff"),S,.5)}else if(O()>de*.6&&re(ue,oe,.3,1.6)){let S=.12+O()*.13;we("b"+(O()*2|0),ue,w(ue,oe)-3.3*S,oe,S*1.2,J().multiplyScalar(.9),S)}}}for(let W=0;W<460;W++){let ue=O()*zn,oe=79+O()*16+(O()<.2?5:0),de=Math.cos(ue)*oe,A=Math.sin(ue)*oe,S=qr(de,A)[1];if(S<Dt+2.2||Us(de,A)>.02)continue;let N=(.5+O()*O()*3.4)*(S<9?.5:1);if(we("r"+(O()*3|0),de,Math.max(w(de,A),1)-N*.25,A,N,uu("#fff"),N*(.8+.5*O()),.7),O()<.35&&S>5){let j=.13+O()*.15;we("b"+(O()*2|0),de+N*1.4,w(de+N*1.4,A)-3.3*j,A+1,j*1.2,J().multiplyScalar(.85),j)}}for(let[W,ue]of qe){let oe=W[0],de=+W[1],A=(S,N)=>S.map(([j,q])=>{let ae=new Di(j,q,ue.length);return ue.forEach(([ce,H],Z)=>{ae.setMatrixAt(Z,ce),ae.setColorAt(Z,q===xe?uu("#fff"):H)}),ae.castShadow=N,ae.receiveShadow=!0,ae.computeBoundingSphere(),i.add(ae),N&&le.push(ae),ae});if(oe==="n"){let S=A([[ee[de].leaf,se],[ee[de].wood,xe]],!0),N=A([[Se[de].leaf,se],[Se[de].wood,xe]],!1);De.push([S,N,S[0].boundingSphere]);for(let j of N)j.visible=!1}else A(oe==="r"?[[Ee[de],We]]:oe==="b"?[[He[de].leaf,se]]:[[He[de].leaf,se],[He[de].wood,xe]],!0)}let ke=[],Le=(W,ue,oe,de,A,S)=>{let N=new Ds;N.index=W.index;for(let H in W.attributes)N.setAttribute(H,W.attributes[H]);let j=new Float32Array(ue*4);for(let H=0;H<ue;H++)j.set([O()*oe,O()*oe,O()*zn,O()],H*4);N.setAttribute("ofs",new En(j,4)),N.instanceCount=ue;let q={...v,wt:ie,ctr:{value:new he},S:{value:oe},dkk:V},ae=new ss({side:$t});ae.onBeforeCompile=H=>{Object.assign(H.uniforms,q),H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ofs;${W.attributes.rim?"attribute float rim;":""}uniform sampler2D ht;uniform vec4 hb;uniform float wt,S;uniform vec2 ctr;varying vec3 gc;varying vec4 gw;`+Jr+C).replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(vec3(sin(ofs.z*3.)*.5,1.,cos(ofs.z*5.)*.5));").replace("#include <begin_vertex>",`vec2 w=ctr+mod(ofs.xy-ctr,S)-S*.5;vec4 hv=texture2D(ht,(w-hb.xy)*hb.zw);float ed=length(w-ctr)/(S*.5),cs=cos(ofs.z),sn=sin(ofs.z),land=step(2.,hv.b);vec3 transformed=position;float up=position.y,tl=0.;${S}
   transformed.xz=mat2(cs,-sn,sn,cs)*transformed.xz;float gst=vn(w*.09-vec2(wt*.9,wt*.35));transformed.xz+=(vec2(sin(wt*1.7+w.x*.35+w.y*.2),cos(wt*1.3+w.y*.4))*.5+vec2(-.9,.6)*gst)*up*up*${de};transformed+=vec3(w.x,hv.r-.04,w.y);gw=vec4(transformed,tl);`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 gc;varying vec4 gw;uniform float dkk;`).replace("#include <map_fragment>","diffuseColor.rgb=gc;").replace("#include <opaque_fragment>",`{float bk=max(dot(normalize(gw.xyz-cameraPosition),${du}),0.);outgoingLight+=diffuseColor.rgb*vec3(2.3,1.85,.60)*(.16+2.0*pow(bk,3.))*gSun*gw.w*(1.-dkk);}
#include <opaque_fragment>`)};let ce=new Ye(N,ae);ce.frustumCulled=!1,ce.receiveShadow=!0,ce.userData={u:q,ahead:A},i.add(ce),ke.push(ce)},Qe=(W,ue,oe,de,A)=>{let S=[],N=[],j=ar(ue);for(let ae=0;ae<W;ae++){let ce=j()*zn,H=Math.sqrt(j())*de,Z=Math.cos(ce)*H,me=Math.sin(ce)*H,Ae=.55+j()*.45,D=j()*zn,K=(.25+j()*.55)*Ae,fe=Math.cos(D)*oe,_e=Math.sin(D)*oe,Te=Math.cos(D+1.4),Re=Math.sin(D+1.4),Ze=S.length/3;for(let tt=0;tt<=A;tt++){let Oe=tt/A,Ce=K*Oe*Oe,lt=Ae*(Oe-.18*Oe*Oe*K/Ae),qt=1-Oe*Oe*.9;tt<A?S.push(Z-fe*qt+Te*Ce,lt,me-_e*qt+Re*Ce,Z+fe*qt+Te*Ce,lt,me+_e*qt+Re*Ce):S.push(Z+Te*Ce,lt,me+Re*Ce)}for(let tt=0;tt<A-1;tt++){let Oe=Ze+tt*2;N.push(Oe,Oe+1,Oe+2,Oe+2,Oe+1,Oe+3)}let be=Ze+(A-1)*2;N.push(be,be+1,be+2)}let q=new ct;return q.setAttribute("position",new Fe(S,3)),q.setIndex(N),q},je=`float de=hv.g-${Vi(Dt)}+(ofs.w-.5)*.7;float tall=mix(.16,.34,smoothstep(.3,2.6,de))+.30*smoothstep(1.,4.,de)*smoothstep(.48,.75,vn(w*.16+3.));tall=mix(tall,.62,smoothstep(.4,.8,hv.a)*smoothstep(.6,2.,de));float sz=(.65+.6*fract(ofs.w*7.3))*smoothstep(.20,.75,de)*land;`,ut="vec3 g0=turf(w,hv.a,de);gc=g0*mix(.34,1.55,smoothstep(0.,.75,position.y))*(.8+.4*ofs.w);gc=mix(gc,gc*vec3(1.5,1.22,.8),smoothstep(.55,1.,position.y)*step(.55,fract(ofs.w*3.7)));tl=smoothstep(.1,.9,position.y);";Le(Qe(7,12,.01,.2,3),15e3*t|0,30,".55",.36,je+"sz*=1.-smoothstep(.78,1.,ed);transformed*=vec3(1.15,tall,1.15)*vec3(1.,1.,1.)*sz;transformed.xz*=1.;up=transformed.y;"+ut),Le(Qe(6,19,.026,.42,2),13e3*t|0,104,".5",.4,je+"sz*=smoothstep(.20,.30,ed)*(1.-smoothstep(.82,1.,ed));transformed*=vec3(1.3,tall*1.12,1.3)*sz;up=transformed.y;"+ut);{let W=[],ue=ar(4),oe=6;for(let de=0;de<5;de++){let A=[],S=[],N=[];for(let D=0;D<oe;D++){let K=D/oe*zn,fe=A.length/3,_e=(Te,Re,Ze)=>A.push(Math.cos(Te)*Re,Ze,Math.sin(Te)*Re);_e(K,.007,.004),_e(K-.42,.03,.012),_e(K,.043,.01),_e(K+.42,.03,.012),S.push(1,1,1,1),N.push(fe,fe+2,fe+1,fe,fe+3,fe+2)}{let D=A.length/3;A.push(0,.014,0),S.push(0);for(let K=0;K<4;K++)A.push(Math.cos(K/4*zn)*.014,.009,Math.sin(K/4*zn)*.014),S.push(0);for(let K=0;K<4;K++)N.push(D,D+1+(K+1)%4,D+1+K)}let j=new ct;j.setAttribute("position",new Fe(A,3)),j.setAttribute("rim",new Fe(S,1)),j.setIndex(N);let q=.85+ue()*.45;j.scale(q,1,q),j.rotateX((ue()-.5)*1.5),j.rotateZ((ue()-.5)*1.5);let ae=ue()*zn,ce=.06+ue()*.26,H=.24+ue()*.16,Z=Math.cos(ae)*ce,me=Math.sin(ae)*ce;j.translate(Z,H,me),W.push(j);let Ae=new ct;Ae.setAttribute("position",new Fe([Z-.004,0,me,Z+.004,0,me,Z,H,me],3)),Ae.setAttribute("rim",new Fe([2,2,2],1)),Ae.setIndex([0,1,2]),W.push(Ae)}Le(zr(W),6e3*t|0,64,".5",.38,`float de=hv.g-${Vi(Dt)};float p1=vn(w*.085+40.),p2=vn(w*.07+9.);float on=max(smoothstep(.46,.62,p1),smoothstep(.56,.68,p2));float or=step(p1,p2+.04);float sz=(.95+.7*ofs.w)*step(ofs.w,on+.02)*smoothstep(.55,1.1,de)*(1.-smoothstep(.80,1.,ed))*land*step(hv.a,.5);transformed*=sz*(1.+ed*.8);tl=rim>1.5?.3:.55;vec3 pc=mix(vec3(.80,.78,.70),mix(vec3(.80,.27,.015),vec3(.90,.44,.03),fract(ofs.w*9.)),or);gc=rim>1.5?vec3(.10,.18,.03):mix(vec3(.80,.38,.02),pc,rim);`)}let B=(()=>{let ue=new Float32Array(780);for(let N=0;N<260;N++)ue.set([O()*26,O()*7,O()*26],N*3);let oe=new ct;oe.setAttribute("position",new an(ue,3));let de={c:{value:nn(0,0,0)},t:ie,h:{value:1},dk:V},A=new Ut({uniforms:de,transparent:!0,depthWrite:!1,blending:Ui,vertexShader:`uniform vec3 c;uniform float t,h;varying float a;void main(){vec3 p=position;p.x-=t*.35;p.z+=t*.22;p.y+=sin(t*.5+position.x*3.)*.25;p.xz=c.xz+mod(p.xz-c.xz,26.)-13.;p.y+=c.y-1.4;vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(h*(.010+.012*fract(position.x*7.))/max(-q.z,.3),h*.010);vec3 d=normalize(p-cameraPosition);a=(.05+1.*pow(max(dot(d,${du}),0.),3.))*smoothstep(.6,2.5,-q.z)*(1.-smoothstep(9.,13.,-q.z));}`,fragmentShader:"uniform float dk;varying float a;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.6,1.05,.5)*a*pow(max(1.-r,0.),2.)*(1.-dk),1.);}"}),S=new Ar(oe,A);return S.frustumCulled=!1,i.add(S),{p:S,u:de}})(),Jt=(()=>{let ue=new Ds,oe=new en(.075,.045);ue.index=oe.index;for(let N in oe.attributes)ue.setAttribute(N,oe.attributes[N]);let de=new Float32Array(280);for(let N=0;N<70;N++)de.set([O()*34,O()*34,O()*zn,O()],N*4);ue.setAttribute("ofs",new En(de,4)),ue.instanceCount=70;let A=new ss({side:$t});A.onBeforeCompile=N=>{Object.assign(N.uniforms,v,{wt:ie,c:B.u.c}),N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ofs;uniform sampler2D ht;uniform vec4 hb;uniform float wt;uniform vec3 c;varying vec3 gc;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>","vec2 w=ofs.xy+vec2(-1.9,1.2)*wt*(.7+.6*ofs.w);w=c.xz+mod(w-c.xz,34.)-17.;float a=ofs.z+wt*(3.+4.*ofs.w),e=ofs.z*3.+wt*2.3;vec3 transformed=position;transformed.yz=mat2(cos(a),-sin(a),sin(a),cos(a))*transformed.yz;transformed.xz=mat2(cos(e),-sin(e),sin(e),cos(e))*transformed.xz;float y=pow(ofs.w,2.2)*2.6+.05+abs(sin(wt*1.3+ofs.z*5.))*.35;transformed+=vec3(w.x,texture2D(ht,(w-hb.xy)*hb.zw).r+.2+y,w.y);gc=mix(vec3(.62,.24,.03),vec3(.55,.42,.06),fract(ofs.w*7.));"),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 gc;`).replace("#include <map_fragment>","diffuseColor.rgb=gc;")};let S=new Ye(ue,A);return S.frustumCulled=!1,i.add(S),S})();for(let W of F)W.castShadow=!1;h.shadow.autoUpdate=!1,h.shadow.needsUpdate=!0,c.shadow.autoUpdate=!1;{let W=new Gt(8,8),ue=new rn(50,1,.1,10);ue.position.set(0,400,0),ue.updateMatrixWorld(),e.setRenderTarget(W),e.render(i,ue),e.setRenderTarget(null),W.dispose()}c.shadow.autoUpdate=!0;for(let W of F)W.castShadow=!0;if(n)for(let W of le)W.castShadow=!1;let it=nn(0,0,0),Ct={W:f,sun:c,height:w,dusk:V,things:Q,sky:a,motes:B,update(W,ue,oe,de,A,S=!0){ie.value=W,f.update(W,ue),f.turn(W);let N=A?7:22;l.right!==N&&(l.left=l.bottom=-N,l.right=l.top=N,l.updateProjectionMatrix()),oe.getWorldDirection(it),it.y=0,it.normalize();for(let ce of ke){ce.visible=S;let{u:H,ahead:Z}=ce.userData,me=H.S.value;H.ctr.value.set(oe.position.x+it.x*me*Z,oe.position.z+it.z*me*Z)}for(let[ce,H,Z]of De){let me=Z.center.distanceTo(oe.position)-Z.radius>(n?26:48);for(let Ae of ce)Ae.visible=!me;for(let Ae of H)Ae.visible=me}B.p.visible=Jt.visible=S,B.u.c.value.copy(oe.position).addScaledVector(it,9),e.getDrawingBufferSize(Mb),B.u.h.value=Mb.y,o.intensity=.95*(1-.9*V.value);let j=de.x+(A?0:it.x*10),q=de.z+(A?0:it.z*10),ae=N/256;c.target.position.set(Math.round(j/ae)*ae,Math.round(de.y/ae)*ae,Math.round(q/ae)*ae),c.position.copy(c.target.position).addScaledVector(Gi,120)}};return f.world=Ct,Ct}var Mb=new he;var Ic=new I;function yi(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ic.copy(e),Ic[n]=0,Ic.normalize();let l=.5*a/(a+o),h=1-Ic.angleTo(i)/c;return Math.sign(Ic[t])===1?h*l:o/(a+o)+l+l*(1-h)}var eo=class i extends bi{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new I,l=new I,h=new I(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,b=new I,g=.5/a;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:b.set(1,0,0),f[x+0]=yi(b,l,"z","y",r,n),f[x+1]=1-yi(b,l,"y","z",r,t);break;case 1:b.set(-1,0,0),f[x+0]=1-yi(b,l,"z","y",r,n),f[x+1]=1-yi(b,l,"y","z",r,t);break;case 2:b.set(0,1,0),f[x+0]=1-yi(b,l,"x","z",r,e),f[x+1]=yi(b,l,"z","x",r,n);break;case 3:b.set(0,-1,0),f[x+0]=1-yi(b,l,"x","z",r,e),f[x+1]=1-yi(b,l,"z","x",r,n);break;case 4:b.set(0,0,1),f[x+0]=1-yi(b,l,"x","y",r,e),f[x+1]=1-yi(b,l,"y","x",r,t);break;case 5:b.set(0,0,-1),f[x+0]=yi(b,l,"x","y",r,e),f[x+1]=1-yi(b,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Yt=(i,e,t)=>new I(i,e,t),fi=i=>new Ne(i),gp=Math.PI*2,fu=Yt(0,1,0),vA=Vt+20,_A=Vt+34,bw=au.map(i=>i[0]),Mi=12,Eb=13,Ab=14,Rb="#c9753a",bp="#33363b",$r="#c99a45";var to="#efe2c6",xw="#0b1526",mn=[.38,.75],un=[.32,.05],vw=[.85,0],no=[.7,0],Lc=class extends kn{constructor(){super(),this.fx=[],this.ax=[],this.m=null,this.ch=-1}put(e,t,n={}){let s=this.p.length;this.add(e,t,n);let r=this.p.length,a=Yt(0,0,0),o=Yt(...n.push||[0,0,0]),[c,l]=n.mat||vw,h=this.m&&new pt().setFromRotationMatrix(this.m);h&&o.applyQuaternion(h);for(let u=s;u<r;u+=3)h&&(a.fromArray(this.p,u).applyMatrix4(this.m).toArray(this.p,u),a.fromArray(this.n,u).applyQuaternion(h).toArray(this.n,u)),this.fx.push(c,l,this.ch,n.glow||0),n.along?this.ax.push(n.along(this.p[u],this.p[u+1],this.p[u+2]),0,0):this.ax.push(o.x,o.y,o.z);return this}geo(){let e=super.geo();return e.setAttribute("fx",new Fe(this.fx,4)),e.setAttribute("ax",new Fe(this.ax,3)),e}},Kn=(i,e,t,n=.15,s=2)=>new eo(i,e,t,s,n),Qr=(i,e=24)=>new As(i.map(t=>new he(...t)),e),ea=(i,e,t=28,n=6)=>new cn(i,e,n,t),wb=(i,e,t=8,n=5)=>new Qn(new Fn(i.map(s=>s.isVector3?s:Yt(...s))),t,e,n),Je=.3;function _w(i){i.put(ht(1.42,1.5,.5,26),"#6b4729",{at:[0,.05,0],top:"#9b6d42"}),i.put(ea(1.44,.05,30,5),bp,{at:[0,.2,0],rot:[Math.PI/2,0,0],mat:mn})}var yw={bulb(i){i.put(Qr([[0,0],[.74,0],[.78,.08],[.7,.16],[.36,.24],[.27,.42],[.36,.58],[.42,.62],[.42,.7],[0,.7]]),"#c8632c",{at:[0,Je,0],mat:un}),i.put(ht(.37,.33,.5,20),$r,{at:[0,Je+.9,0],mat:mn});for(let e=0;e<4;e++)i.put(ea(.375,.045,22),"#e0b560",{at:[0,Je+.74+e*.115,0],rot:[Math.PI/2+.06,0,0],mat:mn});i.put(Qr([[.34,1.12],[.38,1.22],[.45,1.36],[.62,1.56],[.78,1.78],[.86,2.02],[.84,2.26],[.72,2.48],[.52,2.64],[.27,2.73],[0,2.755]],28),"#f4ecd6",{at:[0,Je,0],mat:[.12,0],glow:1.75})},radio(i){for(let e of[-.85,.85])i.put(Kn(.34,.22,.7,.06,1),"#4b2f1c",{at:[e,Je+.1,0]});i.put(Kn(2.5,1.62,.96,.26,3),"#a35a26",{at:[0,Je+1,0],mat:[.45,0],top:"#b96a30"}),i.put(Kn(2.22,1.34,.12,.06,2),to,{at:[0,Je+1,.46],mat:un}),i.put(ht(.56,.56,.1,30).rotateX(Math.PI/2),xw,{at:[-.46,Je+1,.5]}),i.put(ea(.56,.055,32),$r,{at:[-.46,Je+1,.55],mat:mn}),i.put(Qr([[.2,.02],[.34,.06],[.47,.1]],26).rotateX(Math.PI/2),"#4a3a30",{at:[-.46,Je+1,.5],mat:no,push:[0,0,1]}),i.put(Et(.2,2),"#e07a2c",{at:[-.46,Je+1,.52],s:[1,1,.45],mat:un,push:[0,0,1.4],glow:.7}),i.put(ht(.4,.4,.08,26,!1).rotateX(Math.PI/2),"#e9c98c",{at:[.62,Je+1.18,.5],mat:[.2,0],glow:3.4}),i.put(ea(.4,.045,26),$r,{at:[.62,Je+1.18,.54],mat:mn});for(let e=0;e<9;e++){let t=-.5+e/8*(Math.PI+1);i.put(mt(.03,e%2?.07:.12,.02),"#4b2f1c",{at:[.62-Math.cos(t)*.3,Je+1.18+Math.sin(t)*.3,.55],rot:[0,0,Math.PI/2-t]})}i.put(mt(.045,.34,.03),"#c22f2f",{at:[.7,Je+1.29,.56],rot:[0,0,-.6]});for(let e of[.36,.88])i.put(ht(.13,.15,.16,16).rotateX(Math.PI/2),$r,{at:[e,Je+.56,.57],mat:mn});i.put(wb([[-.8,1.8,0],[-.7,2.12,0],[0,2.2,0],[.7,2.12,0],[.8,1.8,0]],.065,14,6),"#5a3520",{at:[0,Je-.02,0]}),i.put(ht(.025,.035,1.25,6),"#d8d4c8",{at:[1.13,Je+2.3,-.25],rot:[0,0,-.32],mat:mn}).put(Et(.07,1),"#e4552a",{at:[1.33,Je+2.9,-.25],mat:un})},fan(i){let e=Je+1.72;i.put(Qr([[0,0],[.78,0],[.82,.08],[.72,.2],[.3,.32],[.17,.44],[.13,.7],[.13,1.3],[0,1.3]]),"#0f86c8",{at:[0,Je,-.25],mat:un}),i.put(ht(.1,.1,.07,12),to,{at:[.36,Je+.27,.13],rot:[.5,0,0],mat:un}).put(ht(.1,.1,.07,12),"#f7a83a",{at:[0,Je+.25,.25],rot:[.6,0,0],mat:un,glow:2.5}),i.put(Qr([[0,-.5],[.2,-.46],[.31,-.3],[.34,0],[.3,.2],[0,.2]],20).rotateX(Math.PI/2),"#0f86c8",{at:[0,e,-.28],mat:un});for(let[t,n,s]of[[1.06,.1,.05],[.98,.3,.026],[.98,-.1,.026],[.62,.36,.02]])i.put(ea(t,s,38,5),s>.04?to:"#e6dcc6",{at:[0,e,n],mat:mn});for(let t=0;t<18;t++){let n=t/18*gp,s=Math.cos(n),r=Math.sin(n);i.put(mt(.86,.022,.022),"#e6dcc6",{at:[s*.57,e+r*.57,.345],rot:[0,.16,n],order:"ZYX",mat:mn}),t%2&&i.put(mt(.86,.022,.022),"#e6dcc6",{at:[s*.6,e+r*.6,-.13],rot:[0,0,n],mat:mn})}i.put(ht(.17,.17,.05,20).rotateX(Math.PI/2),"#f7682a",{at:[0,e,.385],mat:un})},tv(i){for(let e of[-1,1])for(let t of[-1,1])i.put(ht(.075,.05,.56,8),"#5a3a22",{at:[e*.86,Je+.24,t*.3],rot:[t*.2,0,-e*.24]});i.put(Kn(2.56,1.72,1.02,.24,3),"#e05a22",{at:[0,Je+1.3,0],mat:un,top:"#f07434"}),i.put(Kn(.9,.9,.5,.2,1),"#8a3a18",{at:[0,Je+1.3,-.55],mat:un}),i.put(Kn(2.3,1.46,.12,.06,2),to,{at:[0,Je+1.3,.49],mat:un}),i.put(Kn(1.72,1.28,.1,.05,1),"#20242b",{at:[-.22,Je+1.3,.53],mat:no});for(let[e,t,n]of[[1.72,.15,$r],[1.32,.15,$r]])i.put(ht(t*.9,t,.14,18).rotateX(Math.PI/2),n,{at:[.9,Je+e,.6],mat:mn}).put(mt(.03,t*1.5,.04),"#4b2f1c",{at:[.9,Je+e,.68],rot:[0,0,e]});for(let e=0;e<4;e++)i.put(mt(.3,.035,.03),"#6b5238",{at:[.9,Je+.98-e*.085,.56]});i.put(Et(.05,1),"#ff7a30",{at:[.9,Je+1.1,.57],glow:5}),i.put(Et(.17,2),"#3a3d42",{at:[0,Je+2.18,-.1],s:[1.3,.7,1.3]});for(let e of[-1,1])i.put(ht(.018,.028,.95,6),"#d8d4c8",{at:[e*.3,Je+2.6,-.1],rot:[0,0,-e*.6],mat:mn}).put(Et(.055,1),"#d8d4c8",{at:[e*.57,Je+2.99,-.1],mat:mn})},dryer(i){let e=Je+1.86;i.put(Qr([[0,0],[.7,0],[.74,.08],[.62,.17],[.16,.28],[.1,.5],[.1,1.02],[0,1.02]],20),"#7a5433",{at:[-.3,Je,0]}),i.put(ea(.25,.06,18),$r,{at:[-.3,Je+1.02,0],rot:[Math.PI/2,0,0],mat:mn});let t=n=>Qr(n,26).rotateZ(-Math.PI/2);i.put(t([[0,-.92],[.34,-.9],[.54,-.74],[.6,-.45],[.58,-.05],[.46,.38],[.38,.62]]),"#0c8fd2",{at:[-.12,e,0],mat:un}),i.put(t([[.38,.58],[.43,.6],[.43,.72],[.37,.74]]),to,{at:[-.12,e,0],mat:un}),i.put(t([[.37,.72],[.34,1],[.36,1.22],[.41,1.25],[.36,1.27],[.3,1.2]]),Rb,{at:[-.12,e,0],mat:mn}),i.put(t([[.31,1.17],[.14,1.19],[0,1.19]]),"#b8532a",{at:[-.12,e,0],glow:7});for(let n of[.12,.22])i.put(ea(n,.018,20,4),bp,{at:[-.12+1.23,e,0],rot:[0,Math.PI/2,0],mat:mn});for(let n=0;n<6;n++)i.put(mt(.03,.8-Math.abs(n-2.5)*.09,.04),"#075f92",{at:[-.5+n*.13,e,.575-Math.abs(n-1.5)*.012],mat:no});i.put(Kn(.4,1.02,.34,.13,2),"#0c8fd2",{at:[-.34,e-.84,0],rot:[0,0,-.16],mat:un}),i.put(Kn(.12,.34,.1,.04,1),"#f7a83a",{at:[-.12,e-.78,0],rot:[0,0,-.16],mat:un,glow:1.6}),i.put(ht(.42,.5,.1,22).rotateZ(Math.PI/2),to,{at:[-1.06,e,0],mat:un})},toaster(i){for(let e of[-.8,.8])i.put(Kn(.3,.2,.86,.06,1),"#2b2a2c",{at:[e,Je+.08,0],mat:no});i.put(Kn(2.46,1.56,1.3,.36,4),"#f0a834",{at:[0,Je+.94,0],mat:un,top:"#f8c057"}),i.put(Kn(2.5,.16,1.34,.07,1),"#d9d4c8",{at:[0,Je+.3,0],mat:mn}),i.put(Kn(1.66,.74,.1,.05,2),"#d9d4c8",{at:[-.1,Je+.98,.63],mat:mn}),i.put(mt(1.46,.56,.04),"#1c1210",{at:[-.1,Je+.98,.67],mat:no});for(let e=0;e<3;e++){let t=[];for(let n=0;n<=12;n++)t.push([-.66+n*.11,n%2?.055:-.055,0]);i.put(wb(t,.03,24,4),"#7d3f22",{at:[-.1,Je+.81+e*.17,.71],glow:9})}i.put(mt(.09,.8,.05),"#2b2a2c",{at:[.95,Je+.98,.63],mat:no}).put(Kn(.3,.14,.22,.05,1),"#e05a22",{at:[.95,Je+.72,.74],mat:un,push:[0,.8,0]});for(let e of[-.27,.27]){i.put(Kn(1.78,.05,.34,.02,1),"#2a1a14",{at:[-.05,Je+1.72,e]});let t=new is;t.moveTo(-.6,-.5),t.lineTo(.6,-.5),t.lineTo(.6,.25),t.bezierCurveTo(.86,.3,.82,.66,.45,.66),t.lineTo(-.45,.66),t.bezierCurveTo(-.82,.66,-.86,.3,-.6,.25),i.put(new Ys(t,{depth:.16,bevelEnabled:!1,curveSegments:5}),"#a8602a",{at:[-.05,Je+1.2,e-.08],push:[0,1,0]}),i.put(new sc(t,5),"#e9b566",{at:[-.05,Je+1.24,e+.083],s:[.88,.88,1],push:[0,1,0]})}}},xp=`uniform float lv[${Ab}],tm;`,Cb="float ripple(float k,float p){return smoothstep(0.,1.,k*2.2-p*1.2);}";function Mw(i,e={}){let t=new Tt({vertexColors:!0,...e});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,i),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 fx;attribute vec3 ax;attribute float ph;varying vec4 vF;varying float vD;uniform float amp[6];${xp}${Cb}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 {int c=int(fx.z+.5);float st=1.;vD=0.;if(fx.z>-.5){st=lv[c];if(c==${Mi})st=ripple(st,ph);else if(c==${Eb})st*=pow(.5+.5*sin(ax.x*1.15-tm*9.),7.);else if(c>5){vD=1.;transformed+=ax*amp[c-6];}}vF=vec4(fx.xy,st,fx.w);}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vF;varying float vD;`).replace("#include <color_fragment>",`#include <color_fragment>
 if(vD>.5){float on=clamp(vF.z,0.,1.);vec3 q=dot(diffuseColor.rgb,vec3(.3,.59,.11))*vec3(1.16,1.,.70);diffuseColor.rgb=mix(mix(q,diffuseColor.rgb,.50)*.64,diffuseColor.rgb,on);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vF.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vF.y;").replace("#include <emissivemap_fragment>","if(vF.w>0.)totalEmissiveRadiance+=vF.z*vF.w*(vD>.5?diffuseColor.rgb*mix(vec3(.60,.27,.05),vec3(1.05,.74,.34),pow(max(0.,dot(normal,normalize(vViewPosition))),1.6)):vec3(.72,.33,.055));")},t}var mp=(i,e,t,n={})=>new Ut({uniforms:i,transparent:!0,depthWrite:!1,blending:Ui,side:$t,vertexShader:xp+Cb+e,fragmentShader:t,...n}),Tb=(i,e)=>{for(let[t,[n,s]]of Object.entries(e))i.setAttribute(t,new Fe(n,s));return i};function Pb(i,e,t,n={}){let s=e.height?e:e.world,r=s.W,a=s.height,o={},c=new st;i.add(c);let l=new Array(Ab).fill(0),h=new Array(6).fill(0),u={lv:{value:l},amp:{value:h},tm:{value:0}},d=(pe,le,ve)=>{let we=new Ye(pe,le);return we.castShadow=we.receiveShadow=!!ve,c.add(we),we},f=Mw(u),m=new Lc,b=[],g=(pe,le,ve,we,J,re,te=1)=>b.push([pe.x,pe.y,pe.z,le,ve,we,J,re,te]),p={position:[],uv:[],ch:[],col:[],idx:[]};function x(pe,le,ve,we,J,re){let te=p.position.length/3;for(let Me=0;Me<=le;Me++)for(let ge=0;ge<=le;ge++){let ke=ge/le*2-1,Le=Me/le*2-1,Qe=pe(ke,Le);if(p.position.push(Qe.x,Qe.y,Qe.z),p.uv.push(ke,Le),p.ch.push(ve,we,re),p.col.push(J.r,J.g,J.b),ge<le&&Me<le){let je=te+Me*(le+1)+ge;p.idx.push(je,je+1,je+le+1,je+1,je+le+2,je+le+1)}}}let y=(pe,le)=>{let ve=a(pe,le);return Yt(pe,ve+.1,le)},_=(pe,le,ve,we,J,re,te)=>x((Me,ge)=>{Pt(pe+ge*ve,le+Me*ve,o);let ke=y(o.pos.x,o.pos.z);return Math.abs(le+Me*ve)<Dt+.8&&(ke.y=Math.max(ke.y,o.pos.y+.06)),ke},5,we,J,fi(re).multiplyScalar(te),0),T=6,M={devices:[]},v=[];au.forEach(([pe,le,ve],we)=>{let J=Pt(Vt+le,ve).pos,re=Pt(Vt+le-15,0).pos,te=new ze;J.y=a(J.x,J.z),te.compose(J,new pt().setFromAxisAngle(fu,Math.atan2(re.x-J.x,re.z-J.z)),Yt(1.06,1.06,1.06)),v.push(te),m.m=te,m.ch=-1,_w(m),m.ch=6+we,yw[pe](m),M.devices.push({id:pe,pos:Yt(0,1.5,0).applyMatrix4(te)}),_(Vt+le,ve*.8,4.2,6+we,0,["#ffb04a","#ffa040","#ffb868","#8fc4d8","#ff8a3c","#ff7a2a"][we],[.5,.35,.28,.22,.4,.45][we])}),m.m=null;let w=d(m.geo(),f,!0);w.name="station";let C=(()=>{let pe=new Lc;pe.ch=8;for(let ve=0;ve<4;ve++){let we=new is;we.moveTo(.1,-.08),we.bezierCurveTo(.3,-.42,.84,-.5,.9,-.16),we.bezierCurveTo(.94,.12,.5,.2,.1,.1);let J=new Ys(we,{depth:.035,bevelEnabled:!1,curveSegments:7});J.rotateX(.34).rotateZ(ve*Math.PI/2),pe.put(J,ve%2?"#f7682a":"#f7a83a",{mat:un})}pe.put(ht(.15,.19,.26,14).rotateX(Math.PI/2),"#f7682a",{at:[0,0,.06],mat:un});let le=d(pe.geo(),f,!0);return le.matrixAutoUpdate=!1,le})(),R=v[2].clone().multiply(new ze().makeTranslation(0,Je+1.72,.1)),P=new ze,L=(()=>{let pe=new en(1.56,1.14,10,8),le=pe.attributes.position;for(let ve=0;ve<le.count;ve++)le.setZ(ve,.07*(1-(le.getX(ve)/.78)**2)*(1-(le.getY(ve)/.57)**2));return pe.translate(-.22,Je+1.3,.59),pe.applyMatrix4(v[3]),d(pe,new Ut({uniforms:{...u,day:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform float day;${xp}
 float disc(vec2 p,float r){return 1.-smoothstep(r-.012,r+.012,length(p));}
 void main(){float k=lv[9];vec2 c=u-.5,p=c*vec2(1.37,1.),q=abs(c)-vec2(.5-.09);float edge=1.-smoothstep(.075,.09,length(max(q,0.)));
  vec3 off=(vec3(.020,.028,.040)+vec3(.10,.13,.17)*smoothstep(.16,.0,abs(p.x+p.y*.8-.28))*.5*smoothstep(-.3,.4,p.y))*day;
  float open=clamp(k*1.25,0.,1.);float band=step(abs(p.y),.5*pow(open,1.5)+.012);
  vec3 a=vec3(.04,.36,.78);float t=tm*1.6,j=abs(sin(t));vec2 s=p-vec2(-.24+.12*sin(t*.5),-.02+.26*j);s.y*=1.+.25*(1.-smoothstep(0.,.25,j));a=mix(a,vec3(1.6,.62,.06),disc(s,.13));
  vec2 m=p-vec2(.36,.10);a=mix(a,vec3(.95,.90,.78),step(abs(m.x),.022+max(0.,-m.y)*.07)*step(m.y,0.));float an=atan(m.y,m.x)+tm*2.2,r=length(m);a=mix(a,vec3(1.4,1.3,1.1),step(r,.24)*smoothstep(.10,.06,abs(sin(an*2.))*r*1.6+.0));
  a=mix(a,vec3(.10,.42,.12),smoothstep(.01,-.01,p.y+.20-.07*sin(p.x*5.+tm*.7)));a=mix(a,vec3(.05,.26,.10),smoothstep(.01,-.01,p.y+.31-.05*sin(p.x*7.-tm*1.1+1.)));
  a*=(.90+.10*sin(u.y*260.))*(1.-.45*dot(c,c)*2.);a=mix(vec3(2.),a,smoothstep(.55,1.,k));gl_FragColor=vec4(mix(off,a*1.5*band,step(.02,k))*edge,1.);}`}))})(),F=(()=>{let pe=[],le=[],ve=[];for(let re=0;re<22;re++){let te=re*2.4,Me=.06+.2*Math.sqrt(re*.377%1),ge=pe.length/3;for(let ke=0;ke<=4;ke++)for(let Le of[-1,1])pe.push(ke/4,Math.cos(te)*Me,Math.sin(te)*Me),le.push(Le,re*.618%1,.7+re*.531%1*.6);for(let ke=0;ke<4;ke++){let Le=ge+ke*2;ve.push(Le,Le+1,Le+2,Le+1,Le+3,Le+2)}}let we=Tb(new ct,{position:[pe,3],q:[le,3]});we.setIndex(ve);let J=d(we,mp(u,"attribute vec3 q;varying vec3 f;void main(){float t=fract(tm*.85+q.y),x=t*2.7+position.x*.62;vec3 p=vec3(1.02+x,position.yz*(1.+x*.75));p.y+=sin(x*3.2-tm*5.+q.y*6.)*.05*x+q.x*(.028+.012*x);f=vec3(position.x,q.x,(1.-smoothstep(1.2,3.2,x))*smoothstep(0.,.03,t)*lv[10]);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}","varying vec3 f;void main(){gl_FragColor=vec4(vec3(1.35,.60,.10)*f.z*sin(f.x*3.1416)*(1.-f.y*f.y),1.);}"));return J.frustumCulled=!1,J.matrixAutoUpdate=!1,J.matrix.copy(v[4]).multiply(new ze().makeTranslation(-.12,Je+1.86,0)),J.visible=!1,J})(),k=n.lamps||40,G=[];for(let pe=0;pe<k;pe++){let le=(pe+.5)/k*wt,ve=-1e9,we=null;for(let J of[pe%2?1:-1,pe%2?-1:1])for(let re=-10;re<=10;re+=2.5){let te=le+re;if(te<5||te>wt-6||te>14&&te<70)continue;let Me=J*(Dt+1.45),ge=Pt(Vt+te,Me).pos;if(Us(ge.x,ge.z)>.01)continue;let ke=3;for(let[Le,Qe,je]of s.things)Math.abs(Le-ge.x)<7&&(ke=Math.min(ke,Math.hypot(Le-ge.x,Qe-ge.z)-je));ke-=Math.abs(re)*.06+(J===(pe%2?1:-1)?0:1),ke>ve&&(ve=ke,we={d:te,l:Me,p:ge})}we&&G.push(we)}{let pe=new Lc;pe.put(ht(.055,.1,2.5,6,!0),"#6b4a2c",{at:[0,1.05,0],top:"#8d6540"}).put(Et(.2,0),"#8d8a86",{s:[1.1,.7,1.1]}),pe.put(mt(.62,.07,.07),"#5a3a22",{at:[.2,2.24,0]}).put(mt(.05,.42,.05),"#5a3a22",{at:[.16,2.06,0],rot:[0,0,-.8]}),pe.put(new Ks(.21,.15,6),Rb,{at:[.42,2.12,0],mat:mn}).put(ht(.13,.13,.04,6),bp,{at:[.42,1.74,0],mat:mn}),pe.ch=Mi,pe.put(ht(.13,.1,.3,6,!0),"#e8c88a",{at:[.42,1.9,0],mat:[.3,0],glow:6});let le=pe.geo();le.setAttribute("ph",new En(new Float32Array(G.map(re=>re.d/wt)),1));let ve=new Di(le,f,G.length);ve.castShadow=ve.receiveShadow=!0,ve.frustumCulled=!1,c.add(ve);let we=new ze,J=new pt;G.forEach((re,te)=>{Pt(Vt+re.d,re.l,o);let Me=a(re.p.x,re.p.z);we.compose(Yt(re.p.x,Me,re.p.z),J.setFromAxisAngle(fu,o.yaw+(re.l>0?Math.PI:0)),Yt(1.1,1.1,1.1)),ve.setMatrixAt(te,we),g(Yt(.42,1.9,0).applyMatrix4(we),1.05,.02,Mi,re.d/wt,fi("#ffa03c")),_(Vt+re.d,re.l*.8,3.6,Mi,re.d/wt,"#ff9a3a",.34)})}{let pe=new ze,le=re=>6.2-2.5*jn(0,24,re)+.7*Math.pow(1-Math.min(1,re/5),2),ve=fi("#ffb04c").multiplyScalar(1.5);r.towers.forEach((re,te)=>{pe.compose(Yt(re.x,re.y,re.z),new pt().setFromAxisAngle(fu,re.a),Yt(re.s,re.s,re.s));let Me=te*.37%1;for(let[ge,ke,Le]of[[4.6,5,.3],[13,5,.9],[18.4,4,0]])for(let Qe=0;Qe<ke;Qe++){let je=Le+Qe/ke*gp,ut=le(ge)+.11,B=Yt(Math.cos(je)*ut,ge,Math.sin(je)*ut),Jt=Yt(-Math.sin(je),0,Math.cos(je));x((it,Ct)=>B.clone().addScaledVector(Jt,it*.68).add(Yt(0,Ct*.68,0)).applyMatrix4(pe),1,Mi,Me,ve,1),ge<18&&g(Yt(Math.cos(je)*(ut+.3),ge,Math.sin(je)*(ut+.3)).applyMatrix4(pe),1.5,.0085,Mi,Me,fi("#ffab4a"),.55)}});let we=new ze().compose(Yt(21,0,122),new pt().setFromAxisAngle(fu,-.7),Yt(1,1,1)),J=a(21,122);we.setPosition(21,J,122),x((re,te)=>Yt(-1.4+re*.5,2+te*.45,2.78).applyMatrix4(we),1,Mi,.05,ve,2),g(Yt(-1.4,2,3).applyMatrix4(we),1.7,.006,Mi,.05,fi("#ffab4a"),.7),g(Yt(fs[0],38,fs[1]),5,.012,Mi,.5,fi("#ffd06a"),.8)}g(M.devices[0].pos.clone().add(Yt(0,.75,0)),2.9,.024,6,0,fi("#ffbc50"),.38),g(Yt(1.2,Je+1.86,0).applyMatrix4(v[4]),1.1,.009,10,0,fi("#ff7a2c"),.6),g(Yt(-.1,Je+.98,1).applyMatrix4(v[5]),1.5,.011,11,0,fi("#ff6a22"),.4),g(Yt(.62,Je+1.18,.8).applyMatrix4(v[1]),.9,.009,7,0,fi("#ffb04a"),.4);let X=(()=>{let pe=Tb(new ct,{position:[p.position,3],uv:[p.uv,2],ch:[p.ch,3],col:[p.col,3]});pe.setIndex(p.idx);let le=d(pe,mp(u,`attribute vec3 ch,col;varying vec3 c;varying vec3 f;void main(){float k=lv[int(ch.x+.5)];if(ch.x>${Mi}.-.5)k=ripple(k,ch.y);c=col*k;f=vec3(uv,ch.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,"varying vec3 c;varying vec3 f;void main(){float r=length(f.xy),a;if(f.z<.5){a=max(0.,1.-r);a=a*a*(1.+a);}else{vec2 b=abs(f.xy);a=(f.z<1.5?1.-smoothstep(.9,.97,r):1.)*smoothstep(.05,.09,min(b.x,b.y));}gl_FragColor=vec4(c*a,1.);}",{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return le.frustumCulled=!1,le.visible=!1,le.renderOrder=1,le})(),O=(()=>{let pe=new Ds;pe.setAttribute("position",new Fe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),pe.setIndex([0,1,2,0,2,3]);let le=[],ve=[],we=[];for(let[re,te,Me,ge,ke,Le,Qe,je,ut]of b)le.push(re,te,Me,ge),ve.push(ke,Le,Qe,ut),we.push(je.r,je.g,je.b);pe.setAttribute("a",new En(new Float32Array(le),4)),pe.setAttribute("b",new En(new Float32Array(ve),4)),pe.setAttribute("col",new En(new Float32Array(we),3)),pe.instanceCount=b.length;let J=d(pe,mp(u,`attribute vec4 a,b;attribute vec3 col;varying vec3 c;varying vec3 f;void main(){float k=lv[int(b.y+.5)];if(b.y>${Mi}.-.5)k=ripple(k,b.z);vec4 p=viewMatrix*vec4(a.xyz,1.);float d=max(.1,-p.z),far=smoothstep(120.,420.,d);p.xyz*=1.-min(.5,(a.w*.5+far*16.)/d);d=max(.1,-p.z);float r=max(a.w,b.x*min(1.,projectionMatrix[1][1]/projectionMatrix[0][0]*1.25)*2.*d/projectionMatrix[1][1]);p.xy+=position.xy*r;c=col*k*b.w*mix(1.,b.y<11.5?4.:1.7,far);f=vec3(position.xy,far);gl_Position=k<.004?vec4(2.,2.,2.,1.):projectionMatrix*p;}`,"varying vec3 c;varying vec3 f;void main(){float r=length(f.xy),h=max(0.,1.-r);float a=h*h*h*.75+exp(-r*r*34.)*mix(.9,3.2,f.z);gl_FragColor=vec4(c*a+vec3(.9,.8,.6)*exp(-r*r*60.)*f.z*dot(c,vec3(.4)),1.);}"));return J.frustumCulled=!1,J.visible=!1,J.renderOrder=3,J})(),ie=new Lr("#7fb0d6","#3c4038",0);i.add(ie);let V={sun:t.color.clone(),si:t.intensity,env:i.environmentIntensity,fog:i.fog.color.clone(),clouds:r.clouds.map(pe=>pe.material.color.clone()),puffs:r.puffs.map(pe=>pe.m.material.color.clone())},Q={sun:fi("#ff9a58"),si:1.5,env:.4,fog:fi("#ffffff"),cloud:fi("#51718a")};M.dusk=pe=>{pe=ir(pe);let le=pe*pe*(3-2*pe);t.color.copy(V.sun).lerp(Q.sun,le),t.intensity=ln(V.si,Q.si,le),ie.intensity=1.5*le,i.environmentIntensity=ln(V.env,Q.env,le),i.fog.color.copy(V.fog).lerp(Q.fog,le),r.clouds.forEach((ve,we)=>ve.material.color.copy(V.clouds[we]).lerp(Q.cloud,le)),r.puffs.forEach((ve,we)=>ve.m.material.color.copy(V.puffs[we]).lerp(Q.cloud,le*.5)),s.dusk.value=le,i.fog.near=le,s.sky&&(s.sky.U.dusk.value=le),L.material.uniforms.day.value=1-.8*le};let se=new Array(6).fill(!1),xe=new Array(6).fill(0),We=new Array(6).fill(9),ee=new Array(T).fill(0),Se=0,De=0,He=0,Ee=0,qe=pe=>1+2.4*(pe-1)**3+1.4*(pe-1)**2;return M.pulse=(pe,le=1)=>{pe>=0&&pe<T&&(ee[pe]=Math.max(ee[pe],ir(le)))},M.device=(pe,le)=>{let ve=bw.indexOf(pe);ve<0||se[ve]===!!le||(se[ve]=!!le,We[ve]=0)},M.lamps=pe=>{Se=ir(pe)},M.update=(pe,le,ve)=>{u.tm.value=pe%1e3;let we=0,J=0;for(let te=0;te<T;te++)ee[te]*=Math.exp(-le*2.6),ee[te]<.004&&(ee[te]=0),l[te]=ee[te],J=Math.max(J,ee[te]);for(let te=0;te<6;te++)We[te]+=le,xe[te]=ir(xe[te]+(se[te]?le/.4:-le/.3)),l[6+te]=se[te]?Math.max(0,qe(xe[te])):xe[te]*xe[te],we=Math.max(we,xe[te]);xe[0]>0&&xe[0]<.5&&se[0]&&(l[6]*=.35+.65*Math.abs(Math.sin(pe*60))),h[1]=xe[1]*(.035+.05*Math.abs(Math.sin(pe*7.2))*(.6+.4*Math.sin(pe*3.1)));{let te=ir((We[5]-.3)/.55),Me=se[5]?te<1?.62*te+1.25*te*(1-te)*1.6:.62:.62*xe[5];h[5]=Me}De+=((se[2]?15:0)-De)*(1-Math.exp(-le*(se[2]?5:1.6))),!se[2]&&De<.02&&(De=0),He=(He-De*le)%gp,C.matrix.copy(R).multiply(P.makeRotationZ(He)),C.matrixWorldNeedsUpdate=!0,l[Mi]=Se;let re=Math.max(J,we*.55);Ee+=(re-Ee)*(1-Math.exp(-le*6)),l[Eb]=Ee<.004?0:Ee,F.visible=xe[4]>0,X.visible=O.visible=J>0||we>0||Se>0},M.reset=()=>{ee.fill(0),se.fill(!1),xe.fill(0),We.fill(9),l.fill(0),h.fill(0),Se=De=Ee=0,M.lamps(0),M.dusk(0),M.update(u.tm.value,0)},M.reset(),c.updateMatrixWorld(!0),M}var wp={};bx(wp,{B:()=>At,SCALE:()=>io,cp:()=>pu,drink:()=>Sp,eat:()=>Mp,fresh:()=>vp,heavy:()=>Dc,levels:()=>mu,limit:()=>_p,live:()=>yp});var io=18,At={cp:225,wcap:2e4,low:.62,eff:.24,tire:.05,wear:.8,carbShare:i=>.45+.35*Math.min(1,i/225)+Math.max(0,i-225)/175*.9,carb0:130,carbLow:45,absorb:.016666666666666666,banana:27,bananas:4,sip:.2,sips:9,empty:.0003055555555555556,sweat:i=>(.35+.0058*i)/3600,mass:70,dry:.013,wet:-.006,fullL:.45,fullG:46},Wi=(i,e=0,t=1)=>Math.min(t,Math.max(e,i));function vp(){return{w:At.wcap,cap:At.wcap,worn:0,carb:At.carb0,gutG:0,gutL:0,water:0,spent:!1,heat:.15,bananas:At.bananas,sips:At.sips,ate:0,drank:0,work:0,fuel:0,sweat:0}}var Dc=i=>Wi(Math.max((i.gutL-At.fullL)/.35,(i.gutG-At.fullG)/30));function pu(i){let e=Wi(i.carb/At.carbLow),t=-i.water/At.mass,n=Wi((t-At.dry)/.022),s=Wi((-t+At.wet)/.012);return At.cp*(1-i.worn)*(.7+.3*e)*(1-.2*n)*(1-.1*s)*(1-.14*Dc(i))}var _p=i=>i.spent?pu(i)*At.low:400;function yp(i,e,t){let n=t*18,s=pu(i);e>s?i.w-=(e-s)*n:i.w+=(s-e)*(1-i.w/i.cap)*n,i.w=Wi(i.w,0,i.cap),i.w<=0&&!i.spent?(i.spent=!0,i.worn=Math.min(.25,i.worn+At.tire),i.cap*=At.wear):i.spent&&i.w>i.cap*.35&&(i.spent=!1);let r=Math.min(i.gutG,At.absorb*n),a=Math.min(i.gutL,At.empty*n),o=e*n/At.eff,c=At.sweat(e)*n;i.gutG-=r,i.gutL-=a,i.carb=Math.max(0,i.carb+r-o*At.carbShare(e)/16700),i.water+=a-c,i.sweat+=c,i.work+=e*n,i.fuel+=o+80*n;let l=Wi(.1+(e-90)/420+Wi((-i.water/At.mass-.006)/.026)*.75);i.heat+=(l-i.heat)*(1-Math.exp(-t/5))}function Mp(i){return i.bananas?(i.bananas--,i.ate++,i.gutG+=At.banana,!0):!1}function Sp(i){return i.sips?(i.sips--,i.drank+=At.sip,i.gutL+=At.sip,!0):!1}var mu=i=>({fuel:Wi(i.carb/At.carb0),fuelNext:Wi((i.carb+i.gutG)/At.carb0),water:Wi(1+i.water/At.mass/.034),waterNext:Wi(1+(i.water+i.gutL)/At.mass/.034),legs:i.w/At.wcap,heavy:Dc(i),cp:pu(i)});var Sw=(i,e,t)=>new I(i,e,t),Hn=(i,e=.5,t=0,n={})=>new Tt({color:i,roughness:e,metalness:t,...n}),ww=Hn("#d07a3a",.34,.8),Nc=Hn("#3a3f46",.45,.75),so=Hn("#c99a45",.32,.8),Tp=Hn("#a06f42",.8),Tw=Hn("#15213a",.55),Ew=Hn("#efe2c6",.5),Aw=Hn("#c8261c",.38,.1),Rw=Hn("#1766b0",.38,.1),Cw=Hn("#1a1c20",.85),wA=Hn("#e9ecf0",.4),Pw=Hn("#f7682a",.45),zt=(i,e,t,n=[0,0,0],s=[0,0,0])=>{let r=new Ye(e,t);return r.position.set(...n),r.rotation.set(...s),r.castShadow=r.receiveShadow=!0,i.add(r),r},qi=(i,e,t,n=.004)=>new eo(i,e,t,2,n),ps=(i,e,t,n=28)=>new Nn(i,e,t,n),Ib=i=>{let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle="#fff",t.font="700 104px Arial,sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,64,70);let n=new Ni(e);return n.colorSpace=Nt,n.anisotropy=4,new Tt({map:n,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2})},Lb,Db;function Ep(){Lb??=Ib("N"),Db??=Ib("S");let i=new st;zt(i,qi(.034,.034,.038),Aw,[0,0,.0188]),zt(i,qi(.034,.034,.038),Rw,[0,0,-.0188]);for(let[e,t]of[[Lb,.0195],[Db,-.0195]])for(let n of[1,-1]){let s=zt(i,new en(.026,.026),e,[n*.01715,0,t],[0,n*Math.PI/2,0]);s.castShadow=!1}return i}function gu(){let i=new st,e=9,t=.0019,n=[];for(let s=0;s<2;s++)for(let r=0;r<e;r++){let a=new cn(.0225+s*.0032,t,7,36);a.translate(0,0,(r-(e-1)/2)*t*1.98+(s?t*.6:0)),n.push(a)}zt(i,zr(n),ww),zt(i,ps(.0215,.0215,.034).rotateX(Math.PI/2),Hn("#6d3517",.7));for(let s of[-.0195,.0195])zt(i,ps(.03,.03,.004).rotateX(Math.PI/2),Ew,[0,0,s]);return zt(i,ps(.0095,.0095,.052).rotateX(Math.PI/2),Nc),i}function Ap(){let i=new st;zt(i,qi(.052,.08,.128,.008),Tw),zt(i,qi(.0535,.02,.1295,.006),Pw,[0,.022,0]);for(let t of[-.038,.038])zt(i,ps(.0085,.0095,.01,18),so,[0,.044,t]);let e=[];for(let t=0;t<4;t++)for(let n of[1,-1]){let s=e[t]??=Hn("#101826",.4,0,{emissive:"#57e08a",emissiveIntensity:0});zt(i,qi(.003,.024,.017,.001),s,[n*.0262,-.012,-.036+t*.024])}return i.level=t=>e.forEach((n,s)=>n.emissiveIntensity=2.2*Math.min(1,Math.max(0,t*4-s))),i.level(0),i}function Rp(){let i=new st;zt(i,new As([[0,-.045],[.016,-.043],[.028,-.025],[.034,.01],[.037,.03],[.0375,.036],[.033,.036]].map(t=>new he(...t)),32).rotateX(Math.PI/2),Hn("#c9ced6",.24,.85)),zt(i,new cn(.036,.0035,10,32),so,[0,0,.035]);let e=Hn("#6d747c",.25,0,{emissive:"#ffdf9e",emissiveIntensity:0});return zt(i,new Fi(.036,24,10,0,Math.PI*2,0,1.15).scale(1,.42,1).rotateX(Math.PI/2),e,[0,0,.021]),zt(i,qi(.014,.036,.016,.003),Nc,[0,-.036,-.004]),i.lens=e,i}var Iw={vertexShader:"varying float s;void main(){s=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*.0016,1.);}",fragmentShader:"varying float s;uniform float tm,k,len;void main(){float a=fract(s*len*26.-tm*2.2);a=smoothstep(.0,.30,a)*smoothstep(.66,.32,a);gl_FragColor=vec4(vec3(1.15,.56,.10)*(a+.12)*k,1.);}"},Xi={tm:{value:0},k:{value:0}};function ta(i,e=.0042,t="#7c3b18"){let n=new st,s=new Fn(i.map(l=>Sw(...l)),!1,"centripetal"),r=s.getLength(),a=new Qn(s,Math.ceil(r/.012),e,8);zt(n,a,Hn(t,.42,.45));let o={tm:Xi.tm,k:Xi.k,len:{value:r}},c=new Ye(a,new Ut({...Iw,uniforms:o,transparent:!0,depthWrite:!1,blending:Ui}));return c.renderOrder=2,n.add(c),n}function Cp(i=1){let e=new st,t=new st,n={group:e,gen:t};e.scale.setScalar(i);let s=.486,r=-.275,a=.098;zt(t,qi(.15,.012,.19),Tp,[.088,.418,r]),zt(t,qi(.01,.1,.03),Tp,[.043,.462,r]),zt(t,qi(.012,.02,.18),Nc,[.022,.42,r]);for(let u of[-1,1])zt(t,ps(.0055,.0055,.012,6),so,[.052,.4265,r+u*.078]);let o=n.rotor=new st;o.position.set(0,s,r),t.add(o),zt(o,ps(.0055,.0055,.158,14).rotateZ(Math.PI/2),Nc,[.07,0,0]),zt(o,ps(.029,.029,.024,30).rotateZ(Math.PI/2),Cw);for(let u of[-1,1])zt(o,ps(.0305,.0305,.004,30).rotateZ(Math.PI/2),so,[u*.013,0,0]);let c=Ep();c.position.x=a,o.add(c),zt(o,ps(.008,.008,.006,16).rotateZ(Math.PI/2),so,[a+.021,0,0]),zt(t,ps(.0115,.0115,.013,20).rotateZ(Math.PI/2),so,[.043,s,r]);for(let u of[-1,1]){let d=gu();d.position.set(a,s,r+u*.0655),t.add(d),zt(t,qi(.03,.036,.034),Tp,[a,.44,r+u*.0655])}t.add(ta([[a+.012,s-.026,r-.07],[a+.028,.438,r-.05],[a+.034,.4275,r],[a+.028,.438,r+.05],[a+.012,s-.026,r+.07]],.0026,"#d07a3a")),e.add(t);let l=n.battery=Ap();l.position.set(0,.405,.03),l.rotation.x=-.1,e.add(l),t.add(ta([[a,s+.03,r+.074],[a-.01,.52,r+.1],[.05,.5,r+.15],[.034,.478,-.07],[.018,.466,-.03],[.004,.454,-.008]],.0036)),t.add(ta([[0,.452,.066],[.034,.486,.03],[.04,.52,-.05],[.052,.548,-.14],[.08,.56,-.22],[.098,.56,-.285],[a+.002,.545,r-.062],[a,s+.03,r-.074]],.0036)),e.add(ta([[.004,.452,-.004],[-.012,.48,.05],[-.012,.505,.13],[-.014,.545,.22],[-.012,.58,.31],[-.01,.61,.352]],.0036)),e.add(ta([[0,.45,.068],[.01,.47,.095],[.02,.5,.13],[.022,.54,.22],[.016,.575,.31],[.002,.606,.352]],.0036));let h=n.lamp=Rp();return h.position.set(0,.64,.392),e.add(h),zt(e,qi(.016,.014,.066,.004),Nc,[0,.606,.36]),n}function Nb(){let t=[],n=[],s=[];for(let h=0;h<=12;h++){let u=h/12,d=.03+u*9*.2;for(let f=0;f<=36;f++){let m=f/36*Math.PI*2;if(t.push(Math.cos(m)*d,Math.sin(m)*d*.75,u*9),n.push(u,Math.cos(m),Math.sin(m)),h<12&&f<36){let b=h*37+f;s.push(b,b+1,b+36+1,b+1,b+36+2,b+36+1)}}}let r=new ct;r.setAttribute("position",new Fe(t,3)),r.setAttribute("q",new Fe(n,3)),r.setIndex(s),r.computeVertexNormals();let a={k:{value:0}},o=new st,c=new Ye(r,new Ut({uniforms:a,transparent:!0,depthWrite:!1,side:$t,blending:Ui,vertexShader:"attribute vec3 q;varying float s,e;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);e=abs(dot(n,normalize(p.xyz)));s=q.x;gl_Position=projectionMatrix*p;}",fragmentShader:"varying float s,e;uniform float k;void main(){gl_FragColor=vec4(vec3(1.,.80,.46)*k*.55*pow(e,2.)*pow(1.-s,2.4)*smoothstep(0.,.03,s),1.);}"}));c.frustumCulled=!1,c.renderOrder=4,o.add(c);let l=new Ye(new en(1,1),new Ut({uniforms:a,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ui,vertexShader:"varying vec2 p;varying float f;void main(){p=position.xy*2.;vec3 d=normalize((modelMatrix*vec4(0.,0.,1.,0.)).xyz);vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);f=pow(max(0.,dot(d,normalize(cameraPosition-(modelMatrix*vec4(0.,0.,0.,1.)).xyz))),1.5);c.xy+=position.xy*1.1;c.z+=.1;gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 p;varying float f;uniform float k;void main(){float r=length(p),a=exp(-r*r*70.)*3.+exp(-r*7.)*.8+exp(-abs(p.y)*46.)*exp(-abs(p.x)*4.)*.55;gl_FragColor=vec4(vec3(1.,.84,.55)*a*k*f*smoothstep(1.,.6,r),1.);}"}));return l.frustumCulled=!1,l.renderOrder=6,o.add(l),o.k=a.k,o}var Fb=(i,e,t)=>new I(i,e,t),Os=Math.PI,ji=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),Lw=[304,zi.s,zi.s,zi.s,Vt+598],bu=[4.8,5,5.2,7,5];function Ub({scene:i,R3:e,W:t}){let n={},s=new Kt,r=new Dr("#ffdca0",0,34,.36,.75,1.1);i.add(r,r.target,s);let a=new Nr("#ffb978",0,6,1.6);i.add(a);let o={boy:Cp(1),girl:Cp(.83)},c=Nb();for(let P in o)e[P].bike.add(o[P].group);o.boy.lamp.add(c);let l=new st;i.add(l);let h=new Ye(new en(.95,.62,24,16).rotateX(-Os/2),new Tt({color:"#1f5a6b",roughness:.95}));{let P=h.geometry.attributes.position;for(let L=0;L<P.count;L++)P.setY(L,.008+.006*Math.sin(P.getX(L)*17+P.getZ(L)*9)*Math.sin(P.getZ(L)*13));h.geometry.computeVertexNormals()}h.receiveShadow=!0,l.add(h);let u=Ep(),d=gu(),f=gu(),m=Ap(),b=Rp();for(let P of[u,d,f])P.scale.setScalar(1.9);m.scale.setScalar(1.25),i.add(u,d),l.add(f,m,b),f.position.set(.2,.065,.1),f.rotation.x=Os/2,m.position.set(-.02,.062,.06),m.rotation.y=Os/2,b.position.set(-.28,.05,.12),b.rotation.y=.5,l.add(ta([[.2,.03,.16],[.12,.014,.2],[.04,.014,.15],[.1,.014,.22],[0,.014,.24],[-.12,.014,.2],[-.2,.014,.2],[-.27,.03,.08]],.004));let g=Fb(0,0,0),p={},x=(P,L,F,k,G=0,X=0,O=0)=>{Pt(n.s+k,n.l-L,p),P.position.copy(p.pos),n.l&&(P.position.y=t.height(p.pos.x,p.pos.z)),P.position.y+=F+.012,P.rotation.set(X-p.pitch*Math.cos(G),p.yaw+Os+G,O),P.scale.setScalar(1)},y=(P,L,F,k=Fb(0,0,0))=>(Pt(n.s,n.l,p),s.position.copy(p.pos),n.l&&(s.position.y=t.height(p.pos.x,p.pos.z)),s.rotation.set(0,p.yaw+Os,0),s.updateMatrixWorld(),s.localToWorld(k.set(P,L,F))),_=(P,L,F)=>{e[P].body.visible=L,e[P].bike.visible=F},T=(P,L,F,k,G,X,O=5)=>{let ie=e[P],V=ie.q;V.t=k+(P==="girl"?2:0),V.effort=.7,V.aero=0,V.up=0,V.set(1.9+k*O+(P==="girl"?.7:0)),V.roll(G*X/V.rig.wheelR),x(e[P].bike,L,0,F),x(e[P].body,L,0,F)},M=-1,v=0,w=0,C=(P,L=0,F=0)=>new jt(P,L,F);n.frame=(P,L,F)=>{let k=P===M?Math.min(.1,Math.max(0,L-v)):0;P!==M&&(w=0),M=P,v=L,n.s=Lw[P],n.l=P>0&&P<4?zi.l:0,l.visible=P===2,u.visible=d.visible=P===2;let G=0;for(let V in o)o[V].gen.visible=P>=3,o[V].battery.level(P<3?0:P===3?.08+.72*ji(1.2,6.4,L):.9),o[V].lamp.lens.emissiveIntensity=0;Xi.k.value=0,o.girl.group.visible=!1,_("smith",!1,!1),_("pilot",!1,!1);for(let V of["boy","girl"])e[V].q.helmet(P===0||P===4);let X=e.boy,O=e.girl,ie;if(a.intensity=0,P===0){let V=Math.max(0,L-2.2),Q=Math.max(1.2,2.8-.5*V);n.s+=2.8*L-(V<3.2?.25*V*V:.25*3.2*3.2),_("boy",!0,!0),_("girl",!0,!0),T("boy",.42,0,L,Q,k,4.2),T("girl",-.42,-.35,L,Q,k,4.6),G=L<1.1?.85:L<2.1?.85*(1-(L-1.1))*(Math.sin(L*47)+Math.sin(L*31)>-.4?1:.12):0;let se=ji(1.7,2.5,L),xe=ji(2.2,2.9,L);X.q.act({ride:1,look:.001}),X.q.bones.head.R.setFromEuler(C(.34*se,-.05*se)),X.q.write(),O.q.act({ride:1,look:.02+.55*xe}),ie=[y(-.25,.66,2.95-.1*L),y(.02,.62,-.2),F?54:36]}else if(P===1){_("boy",!0,!0),_("girl",!0,!1);let V=We=>{let ee=L-We;return ee>0&&ee<.55?Math.sin(Math.PI*ee/.55):0},Q=V(.35)+V(1.35),se=ji(2.5,3,L);for(let We of[.5,1.5])L>=We&&L-k<We&&(w+=6.5);w=Math.max(w*Math.exp(-k*.16),P===1&&!k&&L>.2?6:0),x(X.bike,0,.622,0,Os/2,0,0),X.bike.rotation.z=Os,X.bike.rotation.x=.13,X.q.roll(w*k),x(O.body,-.52,0,-.42,.5),O.q.t=L,O.q.free({hip:[0,.36+.02*se,-.06],tilt:.3-.16*se+.06*Q,bend:.12-.06*se,feet:{L:[.09,O.q.ankleH,.06,0],R:[-.08,O.q.ankleH-.01,-.06,.25]},hands:{L:[.16,.5-.15*Q,.3+.03*Q],R:[-.06-.1*se,.4+.34*se+.012*Math.sin(L*5)*se,.28-.06*se]},look:[.1+.42*se,.1-.16*se+.05*Q,0]});let xe=L>3.5?Math.sin((L-3.5)*8)*Math.exp(-(L-3.5)*1.4)*.16:0;x(X.body,.62,0,-.38,-.75),X.q.t=L,X.q.free({tilt:.16-.05*se,hip:[0,X.q.stand-.03,-.04],hands:{L:[.13,.62+.05*se,.15],R:[-.13,.62+.05*se,.15]},look:[-.1-.3*se,.22-.12*se+xe,0]}),ie=[y(-.35-.05*L,.78,2.42-.04*L),y(.02,.5,-.3),F?56:36]}else if(P===2){_("boy",!0,!1),_("girl",!0,!1);let V=(ee,Se)=>ji(ee,ee+.35,L)*(1-ji(Se,Se+.5,L)),Q=V(.4,1.5),se=V(1.6,2.8),xe=V(2.9,4.3),We=.05*Math.sin(L*1.3);x(l,0,0,.18,0),x(X.body,.4,0,-.2,-.42),X.q.t=L,X.q.free({hip:[0,.235,-.09],tilt:.12,bend:.06-.04*Q,feet:{L:[.085,.055,-.17,1.25,[.2,-.5,1]],R:[-.085,.055,-.17,1.25,[-.2,-.5,1]]},hands:{L:[.06,.4+.09*Q,.235+.02*Q],R:[-.1,.3+.05*xe,.2+.1*xe]},look:[-.12-.34*se+.22*Q,.12+.05*xe-.1*Q+We*.4,.04]}),x(O.body,-.36,0,-.2,.42),O.q.t=L,O.q.free({hip:[0,.195,-.08],tilt:.12,bend:.06-.04*se,feet:{L:[.075,.045,-.14,1.25,[.2,-.5,1]],R:[-.075,.045,-.14,1.25,[-.2,-.5,1]]},hands:{L:[.07,.3+.09*se,.2+.02*se],R:[-.05,.315+.09*se,.2+.02*se]},look:[.18+.22*Q-.25*se,.1+.08*xe-.1*se,-.04]}),X.body.updateMatrixWorld(!0),O.body.updateMatrixWorld(!0),u.position.copy(X.body.localToWorld(g.set(.06,.455+.09*Q,.265+.02*Q))),u.rotation.set(0,X.body.rotation.y+Os/2+.1+.7*Q*Math.sin(L*2.4),.25),d.position.copy(O.body.localToWorld(g.set(.01,.355+.09*se,.25+.02*se))),d.rotation.set(.35,O.body.rotation.y+.35+.6*se*Math.sin(L*2.4),0),m.position.y=.062+.1*xe,m.rotation.y=Os/2+.5*xe*Math.sin((L-2.9)*2.2),m.rotation.z=0,ie=[y(.02,1.1,2.12-.025*L),y(.02,.345,0),F?58:39]}else if(P===3){_("boy",!1,!0),_("girl",!1,!1),x(X.bike,0,0,0);let V=!k&&L>.2?1:ji(.4,2,L);X.q.roll(V*7*k),o.boy.rotor.rotation.x=k?o.boy.rotor.rotation.x-V*11*k:.62,Xi.k.value=ji(.12,.8,V),Xi.tm.value+=V*k,ie=F?[y(.8,.74,-.02),y(.045,.455,-.15),50]:[y(.6,.7,.06-.012*L),y(.04,.445,-.145),32],a.position.copy(y(.45,.95,-.55)),a.intensity=1.1}else{n.s+=3.2*L,_("boy",!0,!0),_("girl",!0,!0),T("boy",-.3,.25,L,3.2,k),T("girl",.62,-.3,L,3.2,k,5.4);let Q=L-.9;G=!k&&L>.2?1:Q<0?0:Q<.28?Q*22%2<1?.7:.1:1,k&&(o.boy.rotor.rotation.x-=11*k,Xi.tm.value+=k),Xi.k.value=.8;let se=ji(1.5,2.1,L)*(1-ji(3.4,4.2,L));se>0&&(O.q.act({ride:1,look:-.6*se}),X.q.act({ride:1,look:.5*se})),ie=[y(-1.35+.1*L,1.16+.05*L,-2.62-.1*L),y(.1,.5,1.9),F?58:40]}return R("boy",G),ie};let R=(P,L)=>{let F=o[P].lamp;c.parent!==F&&F.add(c);for(let k in o)o[k].lamp.lens.emissiveIntensity=k===P?L*9:0;c.k.value=L,c.visible=L>0,e[P].bike.updateMatrixWorld(!0),F.getWorldPosition(r.position),r.intensity=L*230,r.target.position.copy(F.localToWorld(g.set(0,-.62,6))),r.target.updateMatrixWorld()};return n.race=(P,L,F,k,G)=>{for(let X in o)o[X].group.visible=o[X].gen.visible=!0,o[X].rotor.rotation.x-=Math.min(14,k*2.2)*G,o[X].battery.level(L);Xi.k.value=.75*ji(.5,4,k),Xi.tm.value+=G*Math.min(1.3,k/8),R(P,F)},n.off=()=>{l.visible=u.visible=d.visible=!1,c.visible=!1,r.intensity=a.intensity=0,Xi.k.value=0;for(let P in o)o[P].group.visible=!0;o.boy.lamp.lens.emissiveIntensity=o.girl.lamp.lens.emissiveIntensity=0},n.G=o,n.off(),n}var ye=i=>document.querySelector(i),co=Math.PI*2,Cu=new URLSearchParams(location.search),gn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Wt=(i,e,t)=>i+(e-i)*t,lo={ar:{title:"\u0639\u062C\u0644\u0629 \u0627\u0644\u0637\u0627\u0642\u0629",skipit:"\u062A\u062E\u0637",pick:"\u0645\u0646 \u0633\u064A\u0642\u0648\u062F \u0627\u0644\u062F\u0631\u0627\u062C\u0629\u061F",hint:"\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0646\u0648\u0631\u0629 \u0623\u0648 \u0633\u0627\u0645\u064A",boy:"\u0633\u0627\u0645\u064A",girl:"\u0646\u0648\u0631\u0629",smith:"\u0627\u0644\u062D\u062F\u0627\u062F",pilot:"\u0635\u0627\u062D\u0628\u0629 \u0627\u0644\u0646\u0638\u0627\u0631\u0627\u062A",you:"\u0623\u0646\u062A",load:"\u0646\u062C\u0647\u0632 \u0627\u0644\u062C\u0632\u064A\u0631\u0629",water:"\u0645\u0627\u0621",food:"\u0645\u0648\u0632",lap:i=>`\u0627\u0644\u0644\u0641\u0629 ${i} \u0645\u0646 2`,scale:"\u0643\u0644 \u062B\u0627\u0646\u064A\u0629 \u0647\u0646\u0627 18 \u062B\u0627\u0646\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642",stored:i=>`\u062E\u0632\u0646\u062A ${i} \u0643\u064A\u0644\u0648\u062C\u0648\u0644 \u0641\u064A \u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639`,back:"\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639 \u064A\u0639\u0648\u062F \u0633\u0631\u0639\u0629\u060C \u062E\u0641\u0641 \u0648\u0627\u0631\u062A\u062D",tired:"\u0627\u0644\u0633\u0627\u0642\u0627\u0646 \u0645\u062A\u0639\u0628\u062A\u0627\u0646\u060C \u062E\u0641\u0641 \u0642\u0644\u064A\u0644\u0627",fueled:"\u0627\u0644\u0637\u0639\u0627\u0645 \u0648\u0642\u0648\u062F\u060C \u064A\u0635\u0644 \u0628\u0639\u062F \u0642\u0644\u064A\u0644",cooled:"\u0627\u0644\u0645\u0627\u0621 \u064A\u0628\u0631\u062F \u062C\u0633\u0645\u0643",full:"\u0627\u0644\u0645\u0639\u062F\u0629 \u0645\u0645\u062A\u0644\u0626\u0629",hungry:"\u0627\u0644\u0648\u0642\u0648\u062F \u064A\u0642\u0644",hot:"\u0627\u0644\u062C\u0633\u0645 \u064A\u0633\u062E\u0646",none:"\u0646\u0641\u062F",last:"\u0627\u0644\u0644\u0641\u0629 \u0627\u0644\u0623\u062E\u064A\u0631\u0629",tale:"\u0627\u0644\u0642\u0635\u0629",light:"\u0636\u0648\u0621",full2:"\u0631\u0643\u0648\u0628\u0643 \u0634\u062D\u0646 \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629",lamp3:"\u0645\u0646 \u0636\u0648\u0621 \u0645\u0635\u0628\u0627\u062D \u0627\u0644\u062F\u0631\u0627\u062C\u0629\u060C 3 \u0648\u0627\u0637",dev:(i,e)=>`${i}\u060C ${e} \u0648\u0627\u0637`,tabb:"\u0628\u0637\u0627\u0631\u064A\u062A\u0643",tabj:"\u0631\u062D\u0644\u0629 \u0637\u0627\u0642\u062A\u0643",lit:"\u0636\u0648\u0621 \u0645\u0635\u0628\u0627\u062D \u0627\u0644\u062F\u0631\u0627\u062C\u0629:",cmp:"\u0648\u0644\u0648 \u0634\u063A\u0644\u062A \u0628\u0647\u0627 \u062C\u0647\u0627\u0632\u0627 \u0622\u062E\u0631",bulb:"\u0627\u0644\u0645\u0635\u0628\u0627\u062D",radio:"\u0627\u0644\u0645\u0630\u064A\u0627\u0639",fan:"\u0627\u0644\u0645\u0631\u0648\u062D\u0629",tv:"\u0627\u0644\u062A\u0644\u0641\u0627\u0632",dryer:"\u0645\u062C\u0641\u0641 \u0627\u0644\u0634\u0639\u0631",toaster:"\u0645\u062D\u0645\u0635 \u0627\u0644\u062E\u0628\u0632",approx:"\u0623\u0631\u0642\u0627\u0645 \u062A\u0642\u0631\u064A\u0628\u064A\u0629\u060C \u0644\u0648 \u0623\u0639\u0637\u062A \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0643\u0644 \u0637\u0627\u0642\u062A\u0647\u0627",journey:"\u0631\u062D\u0644\u0629 \u0637\u0627\u0642\u062A\u0643",jfood:"\u0645\u0646 \u0627\u0644\u0637\u0639\u0627\u0645",jheat:"\u062D\u0631\u0627\u0631\u0629 \u0645\u0646 \u062C\u0633\u0645\u0643",jair:"\u062F\u0641\u0639 \u0627\u0644\u0647\u0648\u0627\u0621",jroad:"\u0627\u0644\u0637\u0631\u064A\u0642 \u0648\u0627\u0644\u0633\u0644\u0633\u0644\u0629 \u0648\u0627\u0644\u0645\u0648\u0644\u062F",jup:"\u062E\u0632\u0646\u062A\u0647\u0627 \u0641\u064A \u0627\u0644\u0635\u0639\u0648\u062F \u0648\u0639\u0627\u062F\u062A \u0633\u0631\u0639\u0629",jel:"\u0643\u0647\u0631\u0628\u0627\u0621 \u0648\u0635\u0644\u062A \u0625\u0644\u0649 \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629",kj:"\u0643\u064A\u0644\u0648\u062C\u0648\u0644",eq:(i,e)=>`\u0644\u0639\u0628\u062A ${i}\u060C \u0648\u0647\u0630\u0627 \u064A\u0645\u062B\u0644 ${e} \u062F\u0642\u064A\u0642\u0629 \u0639\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642 \u0644\u0631\u064A\u0627\u0636\u064A \u0628\u0627\u0644\u063A`,tips:{spent:"\u062C\u0631\u0628: \u062E\u0641\u0641 \u0642\u0628\u0644 \u0623\u0646 \u062A\u0641\u0631\u063A \u0627\u0644\u0633\u0627\u0642\u0627\u0646",food:"\u062C\u0631\u0628: \u0643\u0644 \u0642\u0628\u0644 \u0623\u0646 \u064A\u0642\u0644 \u0627\u0644\u0648\u0642\u0648\u062F",water:"\u062C\u0631\u0628: \u0627\u0634\u0631\u0628 \u0631\u0634\u0641\u0627\u062A \u0635\u063A\u064A\u0631\u0629 \u0645\u0628\u0643\u0631\u0627",full:"\u062C\u0631\u0628: \u0643\u0645\u064A\u0627\u062A \u0623\u0635\u063A\u0631 \u0639\u0644\u0649 \u0641\u062A\u0631\u0627\u062A",down:"\u062C\u0631\u0628: \u0627\u0631\u062A\u062D \u0641\u064A \u0627\u0644\u0645\u0646\u062D\u062F\u0631 \u0648\u0627\u062F\u0641\u0639 \u0641\u064A \u0627\u0644\u0635\u0639\u0648\u062F",good:"\u0623\u062D\u0633\u0646\u062A \u0625\u062F\u0627\u0631\u0629 \u0637\u0627\u0642\u062A\u0643"},harder:"\u0623\u0642\u0648\u0649",easier:"\u0623\u0647\u062F\u0623",watt:"\u0648\u0627\u0637",kmh:"\u0643\u0645/\u0633",left:"\u0645\u062A\u0628\u0642",m:"\u0645",pause:"\u0627\u0633\u062A\u0631\u0627\u062D\u0629",resume:"\u062A\u0627\u0628\u0639 \u0627\u0644\u0633\u0628\u0627\u0642",again:"\u0623\u0639\u062F \u0627\u0644\u0633\u0628\u0627\u0642",home:"\u0627\u062E\u062A\u0631 \u0627\u0644\u0631\u0627\u0643\u0628",win:"\u0648\u0635\u0644\u062A \u0623\u0648\u0644\u0627",place:i=>`\u0648\u0635\u0644\u062A \u0641\u064A \u0627\u0644\u0645\u0631\u0643\u0632 ${i}`,avg:"\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u0642\u062F\u0631\u0629",top:"\u0623\u0639\u0644\u0649 \u0633\u0631\u0639\u0629",climb:"\u0635\u0639\u0648\u062F",down:"\u0645\u0646\u062D\u062F\u0631",flat:"\u0633\u0647\u0644",finish:"\u0625\u0644\u0649 \u0627\u0644\u0628\u0648\u0627\u0628\u0629",ahead:"\u0628\u0639\u062F \u0642\u0644\u064A\u0644",go:"\u0627\u0646\u0637\u0644\u0642",keys:"\u0623\u0639\u0644\u0649 \u0648\u0623\u0633\u0641\u0644 \u0644\u0644\u062C\u0647\u062F\u060C \u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0644\u0644\u0627\u0633\u062A\u0631\u0627\u062D\u0629",mute:"\u0623\u0648\u0642\u0641 \u0627\u0644\u0635\u0648\u062A",unmute:"\u0634\u063A\u0644 \u0627\u0644\u0635\u0648\u062A",fail:"\u062A\u0639\u0630\u0631 \u0641\u062A\u062D \u0627\u0644\u0639\u0631\u0636 \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632."},en:{title:"Energy Bike",skipit:"Skip",pick:"Who takes the bike?",hint:"Tap Noura or Sami",boy:"Sami",girl:"Noura",smith:"The smith",pilot:"The goggled pilot",you:"You",load:"Building the island",water:"Water",food:"Banana",lap:i=>`Lap ${i} of 2`,scale:"Each second here is 18 seconds on the road",stored:i=>`You stored ${i} kilojoules in height`,back:"Height turns back into speed, ease off",tired:"Tired legs, ease off a little",fueled:"Food is fuel, it arrives in a while",cooled:"Water cools your body",full:"Your stomach is full",hungry:"Fuel is running low",hot:"You are heating up",none:"Gone",last:"Last lap",tale:"The story",light:"light",full2:"Your ride charged the battery",lamp3:"of light from the 3 watt bike lamp",dev:(i,e)=>`${i}, ${e} watts`,tabb:"Your battery",tabj:"Your energy",lit:"lights the bike lamp for",cmp:"If it ran something else instead",bulb:"Bulb",radio:"Radio",fan:"Fan",tv:"TV",dryer:"Hair dryer",toaster:"Toaster",approx:"Approximate, if the battery gave all its energy",journey:"The journey of your energy",jfood:"from food",jheat:"heat from your body",jair:"pushing air",jroad:"road, chain and generator",jup:"stored on climbs, back as speed",jel:"electricity stored in the battery",kj:"kJ",eq:(i,e)=>`You played ${i}. It stands for ${e} minutes on the road for an adult athlete`,tips:{spent:"Try easing off before your legs run empty",food:"Try eating before the fuel runs low",water:"Try small sips, early",full:"Try smaller amounts, spread out",down:"Try resting on the descent and pushing on the climb",good:"You managed your energy well"},harder:"Harder",easier:"Easier",watt:"watts",kmh:"km/h",left:"left",m:"m",pause:"Paused",resume:"Keep riding",again:"Race again",home:"Choose rider",win:"You came first",place:i=>`You came in at number ${i}`,avg:"Average power",top:"Top speed",climb:"Climb",down:"Descent",flat:"Flat",finish:"To the gate",ahead:"soon",go:"Go",keys:"Up and down for effort, space to pause",mute:"Sound off",unmute:"Sound on",fail:"This device could not open the 3D view."}},Pp={s:["\u062B\u0627\u0646\u064A\u0629","\u062B\u0627\u0646\u064A\u062A\u0627\u0646","\u062B\u0648\u0627\u0646"],m:["\u062F\u0642\u064A\u0642\u0629","\u062F\u0642\u064A\u0642\u062A\u0627\u0646","\u062F\u0642\u0627\u0626\u0642"],h:["\u0633\u0627\u0639\u0629","\u0633\u0627\u0639\u062A\u0627\u0646","\u0633\u0627\u0639\u0627\u062A"]},Dw={s:["second","seconds"],m:["minute","minutes"],h:["hour","hours"]},ro=(i,e)=>Yn==="ar"?i===1?Pp[e][0]:i===2?Pp[e][1]:`${i} ${Pp[e][i>2&&i<11?2:0]}`:`${i} ${Dw[e][i===1?0:1]}`,ho=i=>{if(i<90)return ro(Math.max(1,Math.round(i)),"s");let e=Math.round(i/60);if(e<60)return ro(e,"m");let t=Math.floor(e/60),n=Math.round(e%60/5)*5;return n===60?ro(t+1,"h"):n?ro(t,"h")+(Yn==="ar"?` \u0648${ro(n,"m")}`:` ${n} min`):ro(t,"h")},Yn=Cu.get("lang")==="en"?"en":"ar",yt=i=>lo[Yn][i],ii=["girl","boy","smith","pilot"],Su={girl:-.45,boy:.55,smith:-1.75,pilot:1.75},Yb={girl:171,boy:171,smith:196,pilot:183},Jb={girl:"#ff8fa3",boy:"#5cc8ff",smith:"#f7a83a",pilot:"#7ee0c0"},U={mode:"load",pick:"boy",T:0,t:0,count:0,want:200,work:0,vmax:0,endT:0,hover:null},at={},yn={m:78,g:9.81,crr:.005,cda:.32,rho:1.2,eff:.97,max:400,step:20},kp=2,Bs=kp*wt,sa=[["bulb",10,40],["radio",30,44],["fan",60,48.5],["tv",150,53],["dryer",800,57.5],["toaster",1e3,62]],Ip=[0,.5,2,2.8,4.7,7,7],Ob=.65,kb=.85,Xp=10*3600,jp=3,Lp=i=>{let e=Math.min(5.999,Math.max(0,i*3.6/5)),t=e|0;return Ip[t]+(Ip[t+1]-Ip[t])*(e-t)},Sn={},ia={},fo=i=>Math.tan(Pt(i,0,ia).pitch);function Nw(i,e){let t=fo(i.s),n=1/Math.hypot(1,t),s=i.P*yn.eff/Math.max(i.v,1.2)-yn.m*yn.g*(t*n+yn.crr*n)-.5*yn.rho*yn.cda*i.v*i.v-Lp(i.v)/Ob/Math.max(i.v,1.2);i.v=Math.max(i.P>40?.6:0,i.v+s/yn.m*e);let r=i.v*e;if(i.s+=r,i.d=i.s-Vt,i.book){let a=i.book,o=yn.m*yn.g*t*n*r;a.air+=.5*yn.rho*yn.cda*i.v*i.v*r,a.road+=yn.m*yn.g*yn.crr*n*r+i.P*(1-yn.eff)*e+Lp(i.v)*(1/Ob-kb)*e,a.bat+=Lp(i.v)*kb*e,o>0&&(a.up+=o,a.climb+=o)}}var oo=(()=>{let i=[];for(let t=0;t<=wt;t+=5){let n=0;for(let s=-4;s<=4;s++)n+=fo(Vt+t+s*5);i.push(n/9)}let e=[];i.forEach((t,n)=>{let s=t>.025?"climb":t<-.02?"down":"flat",r=e.at(-1);r&&r.k===s?r.b=n*5+5:e.push({k:s,a:n*5,b:n*5+5})});for(let t=0;t<e.length;t++)e[t].b-e[t].a<45&&e.length>1&&(t?(e[t-1].b=e[t].b,e.splice(t,1),e[t]&&e[t].k===e[t-1].k&&(e[t-1].b=e[t].b,e.splice(t,1))):(e[1].a=e[0].a,e.splice(0,1)),t=Math.max(-1,t-2));return e.push({k:"finish",a:wt-90,b:wt}),e.at(-2).b=wt-90,e.filter(t=>t.b>t.a)})(),Ot;try{Ot=new jh({canvas:ye("#c"),antialias:!1,powerPreference:"high-performance"})}catch(i){throw Lu(),ye("#load").textContent=yt("fail"),i}Ot.shadowMap.enabled=!0;Ot.shadowMap.type=Fr;Ot.toneMapping=hi;Ot.info.autoReset=!1;Lu();await new Promise(i=>setTimeout(i,40));var Fw=performance.now(),wi=new oi,gt=new rn(50,1,.1,5200),Si=new cu(Ot),wu=matchMedia("(pointer:coarse)").matches,Yi=await Sb(wi,Ot,{dense:wu?.7:1,phone:wu}),Uw=performance.now()-Fw,Ow=new Ne("#ffd2a0");U.sat0=Si.o.sat.value;var Mn=new xi("#dfeaff",0);wi.add(Mn,Mn.target);var Ti=Pb(wi,Yi,Yi.sun),kw=new Jh().setMeshoptDecoder(Gg),Bw=Cu.get("models")||"../models/",Dp={boy:0,girl:0},Bb=i=>new Promise((e,t)=>kw.load(Bw+i+".glb",e,n=>{n.lengthComputable&&(Dp[i]=n.loaded/n.total,ye("#bar").style.width=50*(Dp.boy+Dp.girl)+"%")},t)),Pu=null,zb={ar:[["boy","\u0627\u0646\u0637\u0641\u0623 \u0627\u0644\u0645\u0635\u0628\u0627\u062D. \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629 \u0641\u0627\u0631\u063A\u0629!"],["girl","\u0627\u0644\u0639\u062C\u0644\u0629 \u062A\u062F\u0648\u0631. \u0645\u0627\u0630\u0627 \u0644\u0648 \u0623\u0646\u062A\u062C\u0646\u0627 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621 \u0645\u0646\u0647\u0627\u061F"],["boy","\u0645\u063A\u0646\u0627\u0637\u064A\u0633\u060C \u0648\u0633\u0644\u0643 \u0646\u062D\u0627\u0633\u060C \u0648\u0628\u0637\u0627\u0631\u064A\u0629."],["girl","\u062D\u064A\u0646 \u064A\u062F\u0648\u0631 \u0627\u0644\u0645\u063A\u0646\u0627\u0637\u064A\u0633 \u0642\u0631\u0628 \u0627\u0644\u0633\u0644\u0643\u060C \u064A\u062A\u0648\u0644\u062F \u0641\u064A\u0647 \u062A\u064A\u0627\u0631 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u064A\u0634\u062D\u0646 \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629."],["boy","\u0637\u0627\u0642\u062A\u0646\u0627 \u062A\u0646\u064A\u0631 \u0627\u0644\u0637\u0631\u064A\u0642. \u0647\u064A\u0627!"]],en:[["boy","The light went out. The battery is empty!"],["girl","The wheel keeps turning. What if it made our electricity?"],["boy","A magnet, copper wire and a battery."],["girl","When the magnet turns near the wire, it drives a current that charges the battery."],["boy","Our energy lights the way. Let\u2019s go!"]]};async function zw(){let[i,e]=await Promise.all([Bb("boy"),Bb("girl")]);for(let[t,n]of[["boy",i],["girl",e]]){Wg(n.scene),n.scene.traverse(r=>{r.material&&"envMapIntensity"in r.material&&(r.material.envMapIntensity=.9)});let s=new nu(n);at[t]={kind:t,q:s,body:s.body,bike:s.bikeG}}for(let t of["smith","pilot"]){let n=new ou(t);for(let a of[n.root,n.bikeRoot])a.traverse(o=>{o.isMesh&&(o.castShadow=o.receiveShadow=!0)});let s=new st,r=new st;s.rotation.order=r.rotation.order="YXZ",n.root.rotation.y=n.bikeRoot.rotation.y=Math.PI,s.add(n.root),r.add(n.bikeRoot),at[t]={kind:t,q:n,body:s,bike:r,simple:!0}}for(let t of ii){let n=at[t];n.bike.add(pb()),wi.add(n.body,n.bike)}Pu=Ub({scene:wi,R3:at,W:Yi})}function ra(i,e,t,n=0,s=0,r=!1){Pt(e,t,Sn),i.position.copy(Sn.pos),i.position.y+=n+.012,i.rotation.set(r?0:-Sn.pitch,Sn.yaw+Math.PI,s)}function Bp(i,e,t,n=!0){let s=n&&i.P>8?(62+34*nt(2,9,i.v)-10*nt(.02,.07,fo(i.s))*(1-nt(4,9,i.v)))/60*co:0;if(i.cv=(i.cv||0)+(s-(i.cv||0))*(1-Math.exp(-t*4)),i.ph=((i.ph||0)+i.cv*t)%co,i.simple){i.q.crank=i.ph,i.q.bike.roll(e,i.ph);return}let r=i.q;r.effort=i.P/260*2.1;{let o=n&&i.P>240&&i.v<8.5?nt(240,310,i.P)*(1-nt(6.5,8.5,i.v)):0,c=1-Math.exp(-t*2.2);r.up=(r.up||0)+(o-(r.up||0))*c,r.aero=(r.aero||0)+(nt(5,11,i.v)*(1-o)-(r.aero||0))*c}r.t=Gn+(i.kind==="girl"?2:0),r.set(i.ph),r.roll(e/r.rig.wheelR);let a=r.by.chain_chain?.material.map;a&&(a.offset.x=(a.offset.x+i.cv*t*40/co/2)%1)}var Zb=new oi,$b=new ti(-1,1,1,-1,0,1),Tu=null,vu=null,aa=!0,Iu=-9,Qb="void main(){gl_Position=vec4(position.xy,0.,1.);}",ex=i=>{let e=new Ye(new en(2,2),i);return e.frustumCulled=!1,e},Eu=new Ut({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},res:{value:new he},k:{value:1}},vertexShader:Qb,fragmentShader:"uniform sampler2D t;uniform vec2 res;void main(){gl_FragColor=vec4(texture2D(t,gl_FragCoord.xy/res).rgb,1.);}"}),Vn={t:{value:null},res:{value:new he},wave:{value:0},c:{value:new he},g:{value:new xt},b:{value:new xt},lg:{value:0},lb:{value:0}};Zb.add(ex(new Ut({uniforms:Vn,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:Qb,fragmentShader:`uniform sampler2D t;uniform vec2 res,c;uniform vec4 g,b;uniform float wave,lg,lb;
 vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5);}
 float el(vec2 p,vec4 q){return 1.-smoothstep(.8,1.35,length((p-q.xy)/q.zw));}
 vec3 pic(vec2 px){vec2 p=px+res*.5;vec3 k=texture2D(t,clamp(p/res,0.,1.)).rgb;float on=max(lg,lb),lit=max(el(p,g)*lg,el(p,b)*lb);return k*mix(1.,mix(.62,1.10,lit),on);}
 void main(){vec2 px=gl_FragCoord.xy-res*.5;if(wave<=0.){gl_FragColor=vec4(pic(px),1.);return;}
  float S=min(res.x,res.y)*.058;vec2 q=px/S,i=floor(q);float best=9.,sec=9.;vec2 bc=vec2(0.),id=vec2(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 n=i+vec2(x,y),o=n+.15+.7*h2(n);float d=length(q-o);if(d<best){sec=best;best=d;bc=o;id=n;}else if(d<sec)sec=d;}
  float far=length(res)*.62,a=(wave*1.5-(length(bc*S-c)/far)-h2(id).x*.16)/.3;if(a<=0.){gl_FragColor=vec4(pic(px),1.);return;}
  vec3 k=mix(pic(px),pic(bc*S),smoothstep(0.,.35,a));float rim=smoothstep(.0,.12,sec-best);k=mix(vec3(.97,.94,.86),k,mix(1.,rim,smoothstep(0.,.3,a)));k+=vec3(.5,.38,.2)*smoothstep(.25,.0,abs(a-.28))*.45;
  float r=(1.-smoothstep(.35,1.,a))*.95;gl_FragColor=vec4(k,step(best,r)*(1.-smoothstep(.85,1.,a)));}`})));var tx=new oi;tx.add(ex(Eu));function Hw(){Ot.copyFramebufferToTexture(Tu),Eu.uniforms.t.value=Tu,Ot.setRenderTarget(vu),Ot.render(tx,$b),Ot.setRenderTarget(null),Iu=Gn}var dn,_u,cr,lr=!1;try{lr=localStorage.getItem("eb-mute")==="1"}catch{}function nx(){if(dn)return void dn.resume?.();try{dn=new(window.AudioContext||window.webkitAudioContext),cr=dn.createGain(),cr.gain.value=lr?0:.5;let i=dn.createDynamicsCompressor();cr.connect(i).connect(dn.destination);let e=dn.createBuffer(1,dn.sampleRate*2,dn.sampleRate),t=e.getChannelData(0);for(let a=0;a<t.length;a++)t[a]=Math.random()*2-1;let n=dn.createBufferSource();n.buffer=e,n.loop=!0;let s=dn.createBiquadFilter();s.type="bandpass",s.frequency.value=500,s.Q.value=.6;let r=dn.createGain();r.gain.value=0,n.connect(s).connect(r).connect(cr),n.start(),_u={f:s,g:r}}catch{dn=null}}function si(i,e=.15,t="triangle",n=.3,s=i,r=0){if(!dn||lr)return;let a=dn.createOscillator(),o=dn.createGain(),c=dn.currentTime+r;a.type=t,a.frequency.setValueAtTime(i,c),a.frequency.exponentialRampToValueAtTime(s,c+e),o.gain.setValueAtTime(n,c),o.gain.exponentialRampToValueAtTime(.001,c+e),a.connect(o).connect(cr),a.start(c),a.stop(c+e)}var zp,Gw;function Lu(){document.documentElement.lang=Yn,document.documentElement.dir=Yn==="ar"?"rtl":"ltr",document.title=yt("title"),document.querySelectorAll("[data-t]").forEach(i=>i.textContent=yt(i.dataset.t)),ye("#lang").textContent=Yn==="ar"?"English":"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",ye("#pz").setAttribute("aria-label",yt("pause")),ye("#snd").textContent=yt(lr?"unmute":"mute"),zp=Gw="",U.mode==="end"&&Du(),U.mode==="story"&&cx()}var Hp=i=>{let e=Math.floor(i*10+1e-6);return`${Math.floor(e/600)}:${String(Math.floor(e/10)%60).padStart(2,"0")}.${e%10}`},yu=(()=>{let i=[];for(let n=0;n<=120;n++)i.push(Pt(Vt+n/120*wt,0,Sn).pos.y);let e=Math.min(...i),t=Math.max(...i);return i.map(n=>35-(n-e)/(t-e)*29)})(),Hb=i=>{let e=gn(i)*120,t=Math.min(119,e|0);return yu[t]+(yu[t+1]-yu[t])*(e-t)};{let i=yu.map((e,t)=>`${t?"L":"M"}${(t*2.5).toFixed(1)} ${e.toFixed(1)}`).join("");ye("#pf").setAttribute("d",i+"L300 38L0 38Z"),ye("#pb").setAttribute("d",i+"L300 38L0 38Z"),ye("#pl").setAttribute("d",i);for(let e of ii){let t=document.createElementNS("http://www.w3.org/2000/svg","circle");t.setAttribute("r",4),t.setAttribute("fill",Jb[e]),t.id="dot-"+e,ye("#dots").append(t)}}var Gp=co*52*.75,Vp=co*41*.75,Gb=co*31;for(let[i,e]of[["#ra",Gp],["#rb",Gp],["#rl",Vp],["#rk",Vp]])ye(i).style.strokeDasharray=`${e} 999`;var ix=()=>[...ii].sort((i,e)=>(at[i].end||1e9)-(at[e].end||1e9)||at[e].d-at[i].d),Uc=0,Oc=new Set;function ms(i,e,t=3,n=!0){if(n&&Oc.has(i))return;n&&Oc.add(i);let s=ye("#say");s.textContent=e,s.classList.add("on"),Uc=t}var Vb=(i,e,t)=>{ye(i+" .lv").style.strokeDasharray=`${Gb*e} 999`,ye(i+" .nx").style.strokeDasharray=`${Gb*t} 999`},Wp=-1;function Vw(){let i=at[U.pick],e=U.body,t=mu(e);ye("#clock").textContent=Hp(U.t),ye("#w").textContent=Math.round(i.P),ye("#kmh").textContent=Math.round(i.v*3.6),ye("#rb").style.strokeDasharray=`${Gp*i.P/yn.max} 999`,ye("#rl").style.strokeDasharray=`${Vp*t.legs} 999`,ye("#rl").classList.toggle("low",t.legs<.25||e.spent),ye("#cp").style.transform=`rotate(${270*t.cp/yn.max}deg)`;{let u=ks(),d=gn(u/Xp);ye("#bat i").style.setProperty("--k",d),ye("#bat span").textContent=`${yt("light")} ${ho(u/jp)}`}ye("#pos").textContent=ix().indexOf(U.pick)+1;let n=(i.d%wt+wt)%wt,s=Math.min(kp,Math.floor(Math.max(0,i.d)/wt)+1);for(let u of ii){let d=ye("#dot-"+u),f=gn((at[u].d%wt+wt)%wt/wt);d.setAttribute("cx",(f*300).toFixed(1)),d.setAttribute("cy",Hb(f).toFixed(1)),d.classList.toggle("me",u===U.pick)}ye("#tank").setAttribute("y",Hb(n/wt).toFixed(2)),Vb("#eat",t.fuel,t.fuelNext),Vb("#sip",t.water,t.waterNext),ye("#eat").classList.toggle("need",t.fuelNext<.52&&e.bananas>0),ye("#sip").classList.toggle("need",t.waterNext<.72&&e.sips>0);for(let[u,d]of[["#eat",e.bananas],["#sip",e.sips]])ye(u+" b").textContent=d,ye(u).classList.toggle("out",!d),ye(u).classList.toggle("full",t.heavy>0);let r=e.spent?3:e.heat>.62?2:e.heat>.36?1:0;r!==Wp&&U.faces?.[U.pick]&&(Wp=r,ye("#face").replaceChildren(U.faces[U.pick][r]));let a=oo.findIndex(u=>n<u.b&&(u.k!=="finish"||1)),o=oo[a+1],c=o?o.a-n:99,l=u=>u==="finish"&&s<kp?yt("flat"):yt(u),h=o&&c<=45&&l(o.k)!==l(oo[a].k)?`${l(o.k)} ${yt("ahead")}`:oo[a]?l(oo[a].k):"";h!==zp&&(ye("#zone").textContent=zp=h),ye("#lapn").textContent=lo[Yn].lap(s)}function Ww(i){let e=at[U.pick],t=U.body,n=mu(t),s=Math.floor(e.d/wt),r=fo(e.s);s!==U.lap&&(U.lap=s,Oc=new Set([...Oc].filter(o=>o==="fueled"||o==="cooled"||o==="scale")),s===1&&ms("last",yt("last"),2.4)),r>.02?U.up+=e.v*i:r<.005&&U.up>35&&(ms("crest"+Math.floor(e.d/80),lo[Yn].stored(Math.round((e.book.climb-U.c0)*18/1e3)),3.2,!1),U.c0=e.book.climb,U.up=0,U.downAt=U.t+3.4),U.downAt&&U.t>U.downAt&&r<-.02&&(U.downAt=0,ms("back",yt("back"))),Uc<=0&&(t.spent?ms("tired",yt("tired")):n.heavy>.05?ms("full",yt("full")):n.fuelNext<.45&&t.bananas?ms("hungry",yt("hungry")):n.waterNext<.6&&t.sips&&ms("hot",yt("hot")));let a=U.diag;t.spent&&(a.spent+=i),a.food+=i*gn(1-t.carb/At.carbLow),a.water+=i*gn((-t.water/At.mass-At.dry)/.022),a.full+=n.heavy*i,r<-.02&&e.P>n.cp*1.15&&(a.down+=i)}function kc(i){let e=U.body;if(U.mode!=="ride"||at[U.pick].end||!(i==="eat"?Mp(e):Sp(e)))return;U.sipT=0,U.sipK=i,Dc(e)>.05?ms("full",yt("full"),2.4):ms(i==="eat"?"fueled":"cooled",yt(i==="eat"?"fueled":"cooled"),2.6),i==="eat"?(si(240,.09,"triangle",.25,160),si(210,.09,"triangle",.22,140,.16)):(si(300,.12,"sine",.25,520),si(340,.12,"sine",.22,600,.17))}function Kp(i){ye("#end").dataset.tab=i;for(let e of["bat","jour"])ye("#tab"+e).setAttribute("aria-pressed",e===i)}function Du(){let i=at[U.pick],e=ix(),t=U.body,n=U.fin,s=b=>Math.round(b*18/1e3),r=b=>b.toLocaleString("en-US"),a=U.diag;ye("#head").textContent=i.place===1?yt("win"):yt("place")(i.place),ye("#list").replaceChildren(...e.map((b,g)=>{let p=document.createElement("li"),x=document.createElement("b"),y=document.createElement("i"),_=document.createElement("span"),T=document.createElement("output");return p.className=b===U.pick?"me":"",x.textContent=g+1,y.style.background=Jb[b],_.textContent=b===U.pick?yt("you"):yt(b),T.textContent=at[b].end?Hp(at[b].end):"",p.append(x,y,_,T),p}));let o=Math.round(t.fuel/1e3),c=s(n.air),l=s(n.road),h=Math.max(0,o-Math.round(t.work/1e3));ye("#jf").textContent=r(o);let u=[["heat",h,yt("jheat")],["air",c,yt("jair")],["road",l,yt("jroad")]],d=h+c+l;ye("#bar3").replaceChildren(...u.map(b=>{let g=document.createElement("i");return g.className=b[0],g.style.flex=b[1]/d,g}));let f=(b,g,p)=>{let x=document.createElement("li"),y=document.createElement("i"),_=document.createElement("output"),T=document.createElement("span");return y.className=b,_.textContent=g,T.textContent=p,x.append(y,_,T),(b==="up"||b==="el")&&(x.className="long"),x};ye("#legend").replaceChildren(...u.map(b=>f(b[0],r(b[1]),b[2])),f("up",r(s(n.up)),yt("jup")),f("el",r(Math.round(ks()/1e3)),yt("jel"))),ye("#bt").textContent=ho(ks()/jp),ye("#cells").style.setProperty("--k",gn(ks()/Xp)),ye("#devs").replaceChildren(...sa.map(([b,g])=>{let p=document.createElement("li"),x=document.createElement("span"),y=document.createElement("small"),_=document.createElement("b");return x.textContent=yt(b),y.textContent=`${g} ${yt("watt")}`,_.textContent=ho(ks()/g),p.append(x,y,_),p})),ye("#eq").textContent=lo[Yn].eq(Hp(i.end).slice(0,-2),Math.round(i.end*18/60));let m=i.place===1?"good":a.spent>6?"spent":a.full>14?"full":a.food>40?"food":a.water>22?"water":a.down>9?"down":"good";U.tip=m,ye("#tip").textContent=lo[Yn].tips[m]}function gs(i){U.mode=i,document.body.dataset.mode=i,ye("#menu").hidden=i!=="menu",ye("#story").hidden=i!=="story",ye("#hud").hidden=!["ride","pause"].includes(i)||!!at[U.pick]?.end,ye("#fin").hidden=i!=="ride"||!at[U.pick]?.end,ye("#pause").hidden=i!=="pause",ye("#end").hidden=i!=="end"}var qw={girl:-.62,boy:.62},Bc=1;function sx(){for(let i of ii){let e=at[i];Object.assign(e,{s:sr,l:Su[i],d:-Vt+sr,v:0,P:0,end:0,place:0,cv:0,ph:1.9,landed:!1,fov:0}),e.simple?e.body.visible=e.bike.visible=!1:(e.q.helmet(!1),e.bike.visible=!1,e.q.set(1.9))}U.T=0,U.t=0,U.count=0,U.work=U.vmax=U.endT=0,U.want=200,U.yaw=null,U.far=0,U.body=vp(),U.join=0,U.gen={on:0,lit:-1},U.diag={spent:0,food:0,water:0,full:0,down:0},U.lap=0,U.up=0,U.c0=0,U.downAt=0,U.sipT=9,U.fz=0,U.dusk=0,ye("#fin").classList.remove("done"),Oc=new Set,Uc=0,Wp=-1,ye("#say").classList.remove("on");for(let i of ii)at[i].book=null;at[U.pick].book={air:0,road:0,up:0,climb:0,bat:0},Ti.reset(),qp(0)}function po(){gt.clearViewOffset(),Pu.off(),sx(),aa=!0,Vn.wave.value=0,Vn.lg.value=Vn.lb.value=0,U.hover=null,Iu=-9,Bc=1,gs("menu")}function Yp(i,e){nx(),e&&(U.pick=i,sx()),U.pick=i;for(let t of ii)at[t].book=null;if(at[i].book={air:0,road:0,up:0,climb:0,bat:0},U.other=i==="girl"?"boy":"girl",U.T=e?1.5:0,aa=!e,!e){Vn.lg.value=i==="girl"?1:0,Vn.lb.value=i==="boy"?1:0;let t=Vn[i==="girl"?"g":"b"].value;Vn.c.value.set(t.x-Vn.res.value.x/2,t.y-Vn.res.value.y/2),si(330,.7,"sine",.25,1320),[0,.12,.24,.36].forEach((n,s)=>si(880*(1+s*.25),.4,"sine",.1,880*(1+s*.25),n))}Bc=e?1:0,gt.clearViewOffset(),gs("morph")}function Xw(i,e){let t=at[i],n=i==="girl",s=t.joy=(t.joy||0)+((U.hover===i?1:0)-(t.joy||0))*(1-Math.exp(-Ru*7)),r=e.t,a=Math.sin(r*1.15),o=s*Math.abs(Math.sin(r*5.2))*.05,c=Math.sin(r*8.5),l=(n?nt(-.35,.1,Math.sin(r*.62+.9)):nt(.55,.85,Math.sin(r*.5+2)))*(1-s),h=(d,f,m)=>[Wt(d[0],f[0],m),Wt(d[1],f[1],m),Wt(d[2],f[2],m),d[3].map((b,g)=>Wt(b,f[3][g],m))],u=d=>(f,m,b,g)=>{let p=Math.abs(f.x),x=[d*(p+.05),f.y-g*.93,f.z+.03+.01*a*d,[d*.5,-.3,-1]],y=[d*(p+.012),b.y+.045,b.z+.055,[d,-.05,-.5]],_=[d*(p+g*.42+.03*c),f.y+g*.62,f.z+.07,[d,-.8,-.3]],T=[d*(p+g*.56+.015*c),f.y+g*.76,f.z+.04,[d,-.2,-.4]];return h(h(n&&d<0?x:y,_,d<0?l:0),T,s)};e.free({hip:[.018*a+(n?.012:-.012),e.stand+o-.012,0],tilt:.02,bend:-.02+.05*s,twist:.05*a,feet:{L:[.08,e.ankleH+o,.015,0],R:[-.08,e.ankleH+o,-.01,0]},hands:{L:u(1),R:u(-1)},look:[(t.look||0)*.42,-.03-.05*s+.02*a,(n?.07:-.05)*(1+.5*a)]})}var jw=3.1,or=7.2,rx=5;function qp(i){for(let e of["girl","boy"]){let t=at[e],n=t.q,s=qw[e],r=Su[e],a=e===U.pick?0:.3,o=1.35+a,c=o+.8,l=c+.62,h=gn((i-o)/(c-o)),u=gn((i-c)/(l-c)),d=sr+jw;if(n.t=Gn+(e==="girl"?2:0),i<l){let f=Wt(sr,d-.95,h*h*(2-h))+u*.95,m=Wt(s,r,nt(0,1,h*.72+u*.28)),b=Math.sin(Math.PI*u)*.5;ra(t.body,f,m,b,0,!0),t.body.rotation.y+=(r-s)*.35*Math.sin(Math.PI*h)+(e==="girl"?-1:1)*(Math.PI-(e==="girl"?.16:-.16)*-1)*(1-nt(.95,1.5,i-a));let g=U.mode==="menu"?(t.look||0)*.42:0;n.act({ride:nt(.42,1,u),walk:h*10.5,stride:nt(0,.15,h)*(1-nt(.85,1,h)),crouch:nt(.72,1,h)*(1-nt(0,.3,u)),tuck:Math.sin(Math.PI*nt(.05,.9,u)),look:g}),U.mode==="menu"&&Xw(e,n),u>.35&&n.helmet(!0);let p=nt(.55,.95,i);t.bike.visible=p>0,ra(t.bike,d,r),t.bike.scale.setScalar(Math.max(.001,p+Math.sin(p*3.14)*.22)),t.s=d,t.l=r}else{t.landed||(t.landed=!0,n.helmet(!0),t.bike.scale.setScalar(1),t.P=150,si(130,.18,"sine",.5,60),si(1400,.25,"sine",.1,1500,.05));let f=gn((i-l)/(or-l)),m=Vt-.6-a*3-d,b=or-l,g=rx*b/m,p=d+m*((g-1)*f*f*f+(2-g)*f*f),x=Math.max(0,p-t.s);t.s=p,t.v=b?m/b*(3*(g-1)*f*f+2*(2-g)*f):0,t.l=r,Bp(t,x,Ru);let y=Math.abs(Math.sin((i-l)*20))*Math.max(0,1-(i-l)/.4)*.03,_=Math.sin(i*5)*.04*(1-f);ra(t.bike,p,r,0,_),ra(t.body,p,r,-y,_)}}for(let e of["smith","pilot"]){let t=at[e],n=gn((i-1.5)/(or-1.5)),s=Wt(sr-9,Vt-1.8,n),r=t.on?Math.max(0,s-t.s):0;t.on=i>1.5,t.s=s,t.v=i>1.5?6:0,t.P=150,t.l=Su[e],r<3&&Bp(t,r,Ru),ax(t,Math.sin(i*4+1)*.03),t.body.visible=t.bike.visible=t.on}}function ax(i,e,t=0,n=0){if(ra(i.bike,i.s,i.l,0,e),ra(i.body,i.s,i.l,0,e),i.simple)i.q.root.position.set(0,0,0),i.q.pose({ride:1,lean:gn((i.v-6)/12),cheer:t});else{(t||n)&&i.q.act({ride:1,cheer:t,sip:n});for(let s of["sip","eat"])Wb[s].visible=!1;if(n>.25&&i.kind===U.pick){let s=Wb[U.sipK];i.body.add(s),s.visible=!0,s.position.copy(i.q.bones.hand_R.p),s.position.z+=.03,s.position.y+=.03}}}var Wb=(()=>{let i=new st,e=(a,o=.5)=>new Tt({color:a,roughness:o}),t=new Ye(new Nn(.033,.033,.13,16),e("#0098df")),n=new Ye(new Nn(.016,.03,.04,14),e("#f4f1ea"));n.position.y=.083,i.add(t,n),i.rotation.x=-2;let s=new st,r=new Ye(new cn(.075,.019,10,18,1.9),e("#f2c230",.6));r.rotation.set(0,Math.PI/2,0),r.position.y=-.05,s.add(r);for(let a of[i,s])a.visible=!1,a.traverse(o=>o.castShadow=!0);return{sip:i,eat:s}})();function Kw(i){let e=i>=or?4:i>or-.9?3:i>or-1.8?2:i>or-2.7?1:0;if(e&&e!==U.count){U.count=e;let t=ye("#cd");t.textContent=e===4?yt("go"):4-e,t.classList.remove("hit"),t.offsetWidth,t.classList.add("hit"),si(e===4?784:392,e===4?.6:.2,"triangle",.4),e===4&&si(1175,.6,"triangle",.25)}if(i>=or){for(let t of ii){let n=at[t];n.d=n.s-Vt,n.v=rx,n.P=t===U.pick?U.want:Yb[t]}gs("ride")}}var ks=()=>((at[U.pick].book||U.fin)?.bat||0)*18;function Yw(i,e){let t=i.d-Bs,n=U.mode==="end"?4.2:t<34?4.6:t<64?3:4.2;i.v+=(n-i.v)*(1-Math.exp(-e*(t<34?.9:1.6)));let s=U.gen;t>7&&!s.on&&(s.on=1,si(660,.5,"sine",.2,990),ye("#fh").textContent=yt("full2"),ye("#fw").textContent=ho(ks()/jp),ye("#fl").textContent=yt("lamp3"));for(let r=s.lit+1;r<sa.length;r++){let[a,o,c]=sa[r];if(t<c-8)break;s.lit>=0&&Ti.device(sa[s.lit][0],!1),s.lit=r,Ti.device(a,!0),si(392*Math.pow(1.122,r*2),.4,"triangle",.22),ye("#fh").textContent=lo[Yn].dev(yt(a),o),ye("#fw").textContent=ho(ks()/o),ye("#fl").textContent=""}t>62&&(U.fz+=e,s.lit===5&&(s.lit=6,Ti.device(sa[5][0],!1),ye("#fin").classList.add("done"))),U.fz>1.6&&U.mode==="ride"&&(Du(),gs("end"))}function Nu(){let i=at[U.pick];if(!(U.mode!=="ride"||!i.end||U.t-i.end<.6)){for(let e of sa)Ti.device(e[0],!1);U.gen.on=1,U.gen.lit=6,i.s+=Math.max(0,Bs+66-i.d),i.d=i.s-Vt,U.fz=1.7,U.dusk=1,Bc=1,Du(),gs("end")}}var Jw=i=>Yb[i]*(1+gn(fo(at[i].s)*3.2,-.22,.28)),Np=0;function Zw(i){Np+=i;let e=1/120,t=at[U.pick];for(let n of ii)at[n].s0=at[n].s;for(;Np>=e;){Np-=e,U.t+=e;for(let n of ii){let s=at[n],r=n===U.pick,a=s.end?r?U.mode==="end"?95:0:110:r?Math.min(U.want,_p(U.body)):Jw(n);s.P+=gn(a-s.P,-520*e,420*e);let o=s.d;Nw(s,e),r&&!s.end&&yp(U.body,s.P,e),s.end&&(r?Yw(s,e):U.join&&n===U.other||(s.v=Math.max(5,s.v-(s.v>6.5?2.2*e:0)))),r&&!s.end&&(U.work+=s.P*e,U.vmax=Math.max(U.vmax,s.v)),!s.end&&s.d>=Bs&&(s.end=U.t-e+e*(Bs-o)/(s.d-o),s.place=ii.filter(c=>at[c].end).length,r?([523,659,784,1047].forEach((c,l)=>si(c,.5,"triangle",.3,c,l*.13)),U.fin=s.book,s.book=null,ye("#cd").classList.remove("hit"),ye("#hud").hidden=!0,ye("#fin").hidden=!1,ye("#fh").textContent=s.place===1?yt("win"):yt("place")(s.place),ye("#fw").textContent="",ye("#fl").textContent=""):U.mode==="end"&&Du())}}if(t.end||(U.t>1.5&&ms("scale",yt("scale"),4),Ww(i),Uc>0&&(Uc-=i)<=0&&ye("#say").classList.remove("on")),U.mode==="end"){let n=at[U.other];n&&!U.join&&n.end&&(U.join=1,n.s=t.s-8,n.s0=n.s),U.join&&(n.v=Math.max(1,t.v+gn((t.s-.75-n.s)*.7,-1.5,2.2)),n.d=n.s-Vt)}for(let n of ii){let s=at[n],r=Su[n]*(n==="smith"||n==="pilot"?.8:1);for(let f of ii){let m=at[f],b=m.d-s.d;f!==n&&b>-.8&&b<5&&Math.abs(m.l-r)<.85&&(r=m.l+(m.l>0?-1.05:1.05))}r=gn(r,-Dt+.6,Dt-.6);let a=gn((r-s.l)*1.6,-1.3,1.3)*Math.min(1,s.v/4);s.lv=(s.lv||0)+(a-(s.lv||0))*(1-Math.exp(-i*5)),s.l+=s.lv*i,Pt(s.s+3,0,Sn);let o=Sn.yaw;Pt(s.s-3,0,Sn);let c=o-Sn.yaw;c=Math.atan2(Math.sin(c),Math.cos(c))/6;let l=-Math.atan(s.v*s.v*c/9.81)*.85+s.lv*.06;s.lean=(s.lean||0)+(l-(s.lean||0))*(1-Math.exp(-i*3)),Bp(s,s.s-s.s0,i,!(s.end&&n===U.pick&&U.mode!=="end"));let h=s.d-Bs,u=s.end?n===U.pick?nt(62,64,h)*(1-nt(68,71,h)):s.place===1?nt(.2,.8,U.t-s.end)*(1-nt(3,4,U.t-s.end)):0:0,d=n===U.pick?nt(0,.28,U.sipT)*(1-nt(.85,1.2,U.sipT)):0;n===U.pick&&(U.sipT+=i),ax(s,s.lean+Math.sin(s.ph)*.03*nt(150,320,s.P)*(s.end?0:1),u,d)}}var Fp=new I,Up=new I,na=new I,ao=new I,Ki=new I,Au=new he,ox=new I(0,1,0),xu=new I,Gn=0,Ru=0,qb=0,Xb=i=>{Pt(sr,0,Sn);let e=Sn.pos.y;return[[Sn.pos.x+.1,e+(i?1.35:1.22),Ec+(i?.6:-.35)],[Sn.pos.x+(i?-.05:.1),e+(i?.92:1.02),195.15],i?56:42]};function $w(i,e){let t=U.mode,n=U.T,s=at[U.pick],r=gt.aspect<1,a=s?.body.position,o,c=9;if(t==="menu"||t==="load"||t==="morph"&&n<1.45){let[u,d,f]=Xb(r);na.set(...u),ao.set(...d),o=f,e=!0}else{Pt(s.s,0,Sn);let u=Sn.yaw+Math.PI;U.yaw==null&&(U.yaw=u);let d=u-U.yaw;U.yaw+=Math.atan2(Math.sin(d),Math.cos(d))*Math.min(1,i*4);let f=nt(3,16,s.v);Pt(s.s+16,0,ia);let m=ia.yaw-Sn.yaw;m=Math.atan2(Math.sin(m),Math.cos(m)),U.side=(U.side??.3)+((m>.1?-.32:m<-.1?.32:U.side<0?-.26:.26)-(U.side??.3))*Math.min(1,i*.7);let b=s.end?0:1,g=U.side*b*(r?.34:1),p=Wt(r?4.5:3.9,r?3.5:2.75,b)+f*.55,x=Wt(1.72,r?1.3:1.12,b)+.1*f,y=Wt(.95,.86,b),_=9;if(o=Wt(r?56:46,r?64:56,b)+f*9,t==="morph"){let M=U.pick==="girl"?1:-1,v=nt(1.5,3.2,n),w=nt(4.4,6.4,n),C=v*(1-w);g=M*2.5*C+g*w,p=Wt(p,r?3.5:3,C),x=Wt(x,.95,C),y=Wt(y,r?.45:.72,C),_*=1-C,o=Wt(o,r?50:42,C),c=5}if(U.fz>0){let M=nt(0,2.2,U.fz);qb+=i;let v=Math.sin(qb*.16);g=Wt(g,(U.pick==="boy"?-.46:.46)+.16*v,M),p=Wt(p,r?3.9:3.2,M),x=Wt(x,1.22+.12*v,M),y=Wt(y,r?-.35:.62,M),_=Wt(_,3.2,M),o=Wt(o,r?56:44,M),c=8}let T=U.yaw+g;if(!s.end&&t==="ride"){let M=nt(5,14,s.v);x+=(Math.sin(Gn*9.1)+Math.sin(Gn*13.7+1))*.006*M,y+=Math.sin(Gn*7.3)*.004*M}if(na.set(a.x-Math.sin(T)*p,a.y+x,a.z-Math.cos(T)*p),Pt(s.s-Math.cos(g)*p,0,Sn),na.y=Math.max(na.y,Sn.pos.y+(t==="ride"||t==="pause"?.85:g?.5:1.45)),Pt(s.s+_,0,ia),ao.set(Wt(a.x,ia.pos.x,_/9*(b?.62:.85)),a.y+y+(_?gn((ia.pos.y-a.y)*.45,-1,1.2):0),Wt(a.z,ia.pos.z,_/9*(b?.62:.85))),s.end&&U.gen.on){let M=s.d-Bs,v=Ti.devices[(R=>R<0?5:R)(sa.findIndex(R=>M<R[2]-5))],w=nt(33,38,M)*(1-nt(52,58,M)),C=w*(r?.25:.28);v&&(ao.lerp(v.pos,C*1.15),o=Wt(o,r?74:52,w),c=2.6)}if(t==="morph"&&n<2.6){let M=nt(1.45,2.6,n),[v,w,C]=Xb(r);na.lerp(xu.set(...v),1-M),ao.lerp(xu.set(...w),1-M),o=Wt(C,o,M),e=!0}}let l=0;if(e||Bc)Fp.copy(na),Up.copy(ao),gt.fov=o,Bc=0;else{let u=1-Math.exp(-i*c);Fp.lerp(na,u),Up.lerp(ao,u),gt.fov+=(o-gt.fov)*u}gt.position.copy(Fp),xu.copy(Up),Yi.W.cut.value=l>0?(r?1e3:560)*l:0;{let u=nt(1,2.6,U.fz);U.vx=t==="end"||u>0?u:0;let d=innerWidth,f=innerHeight;U.vx&&!r?gt.setViewOffset(d,f,(Yn==="ar"?1:-1)*d*.17*-1*U.vx,0,d,f):gt.view?.enabled&&gt.clearViewOffset()}for(let u of Yi.W.clouds)u.material.opacity=(u.userData.o??=u.material.opacity)*(l>0?nt(260,620,u.position.distanceTo(gt.position)):1);let h=l>0?-999:Yi.height(gt.position.x,gt.position.z)+.45;return gt.position.y<h&&(gt.position.y=h),gt.up.copy(ox),gt.lookAt(xu),gt.updateProjectionMatrix(),gt.updateMatrixWorld(),l}function Qw(){let i=innerWidth,e=innerHeight,t=Ot.getPixelRatio();for(let[n,s]of[["girl",Vn.g.value],["boy",Vn.b.value]]){let r=at[n].body.position,a=n==="girl"?1.12:1.34;Ki.set(r.x,r.y,r.z).project(gt);let o=(Ki.x+1)/2*i,c=(1-Ki.y)/2*e;Ki.set(r.x,r.y+a,r.z).project(gt);let l=(1-Ki.y)/2*e,h=c-l;s.set(o*t,(e-(c+l)/2)*t,h*.36*t,h*.62*t);let u=ye("#pick"+n).style,d=Math.max(96,h*.52);u.left=o-d/2+"px",u.width=d+"px",u.top=l+"px",u.height=h+"px"}}var Mu=1;function Jp(){let i=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio,wu?1.6:1.75)*Mu;Ot.setPixelRatio(t),Ot.setSize(i,e,!1),gt.aspect=i/e;let n=Ot.domElement.width,s=Ot.domElement.height;Si.size(n,s,wu?2:4),Tu?.dispose(),vu?.dispose(),Tu=new Vo(n,s),vu=new Gt(n,s,{depthBuffer:!1}),Vn.t.value=vu.texture,Vn.res.value.set(n,s),Eu.uniforms.res.value.set(n,s),Eu.uniforms.k.value=Math.max(1,Math.min(n,s)/720),Iu=-9}function Hc(){U.mode==="story"&&U.auto&&(U.si<4?zc(U.si+1,!0):po())}function eT(i){if(U.st+=i,U.auto&&U.st>=bu[U.si]&&(Hc(),U.mode!=="story"))return uo(0,!0);ye("#fade").style.opacity=U.auto?Math.max(1-U.st/.35,(U.st-bu[U.si]+.3)/.3,0):0;let e=gt.aspect<1,[t,n,s]=Pu.frame(U.si,U.st,e);gt.position.copy(t),gt.up.copy(ox),gt.fov=s,gt.lookAt(n);{let r=innerWidth,a=innerHeight;gt.setViewOffset(r,a,0,(ye("#talk").offsetHeight-a*.05)/2,r,a)}gt.updateProjectionMatrix(),gt.updateMatrixWorld(),Yi.W.cut.value=0,U.dk!==(U.dusk=U.si===4?1:.86)&&(U.dk=U.dusk,Ti.dusk(U.dusk),Si.o.sat.value=U.sat0*.95,Ti.lamps(0)),U.si===4&&!U.dim&&(U.dim=1,Yi.sun.intensity*=.45,wi.environmentIntensity*=.6),Mn.color.set("#ffd9b0"),Mn.intensity=U.si===4?.7:1.55,Mn.position.copy(t),Mn.position.y+=1,Mn.target.position.copy(n),Mn.target.updateMatrixWorld(),Yi.update(Gn,i,gt,at.boy.bike.position,!0,!0),Ti.update(Gn,i,gt),Si.o.speed.value=0,Si.o.time.value=Gn%10,Ot.info.reset(),Si.render(wi,gt,Au.set(2,2),0)}function zc(i,e=!1){U.auto=e,aa=!1,U.si=i,U.st=0,U.dk=-1,U.dim=0,gs("story"),cx(),e&&i&&si([0,440,494,587,659][i],.5,"sine",.1)}function cx(){let i=U.si,[e,t]=zb[Yn][i];ye("#talk b").textContent=yt(e),ye("#talk span").textContent=t,ye("#talk i").replaceChildren(U.faces[e][0].cloneNode()),ye("#talk canvas").getContext("2d").drawImage(U.faces[e][0],0,0),ye("#story ol").replaceChildren(...zb.ar.map((n,s)=>{let r=document.createElement("li");return r.className=s===i?"on":s<i?"did":"",r}))}function uo(i,e){Gn+=i,Ru=i;let t=U.mode;if(t==="load")return;if(t==="story")return eT(i);if(t==="pause"&&(i=0),t==="menu"){for(let l of["girl","boy"]){let h=at[l],u=U.hover===l,d=l==="girl"?-.55*nt(.75,.95,Math.sin(Gn*.55)):.5*nt(.8,.95,Math.sin(Gn*.41+2)),f=u?l==="girl"?1.25:-1.25:d;h.look=(h.look||0)+(f-(h.look||0))*(1-Math.exp(-i*6));let m=Vn[l==="girl"?"lg":"lb"];m.value+=((u?1:0)-m.value)*Math.min(1,i*9)}qp(0)}t==="morph"&&(U.T+=i,Vn.wave.value=gn(U.T/1.45),U.T>1.5&&(aa=!1),qp(U.T),Kw(U.T)),(U.mode==="ride"||U.mode==="end")&&i&&Zw(i);let n=$w(i,e),s=at[U.pick],r=U.mode==="menu"||U.mode==="morph"||U.fz>0&&n===0;if(t==="ride"||t==="end"||t==="pause"){for(let l of ii)if(l!==U.pick){let h=at[l],u=h.body.position.distanceTo(gt.position),d=s.end?l===U.other&&U.join?0:!h.end||h.end>s.end||U.fz>0||Math.abs(h.d-s.d)<12:h.d<s.d-.4&&Math.abs(h.l-s.l)<1.25&&u<6;h.body.visible=h.bike.visible=u>(s.end?1.6:3.6)&&!d}}if(s.end&&i&&s.d-Bs>18&&(U.dusk=Math.min(1,U.dusk+i/5)),U.dusk!==U.dk){U.dk=U.dusk,Ti.dusk(U.dusk),Si.o.sat.value=U.sat0*(1-.05*U.dusk);let l=nt(.5,1,U.dusk);Yi.sun.intensity*=1-.5*l,wi.environmentIntensity*=1-.35*l}if(t==="ride"||t==="pause"||t==="end"||t==="morph"){let l=s.d-Bs,h=s.end?U.mode==="end"?1:nt(7,7.3,l)*(l<8.4&&Math.sin(l*26)<-.2?.2:1)*nt(.12,.4,U.dusk):0;Pu.race(U.pick,gn(ks()/Xp),h,U.mode==="morph"?0:s.v,i)}Mn.intensity=(U.mode==="menu"?.9:t==="morph"?Wt(1,.95,nt(5,6.5,U.T)):(s.end,.95))*(1-n),Mn.color.set("#dfeaff").lerp(Ow,s.end?U.dusk:0),Mn.position.copy(gt.position),Mn.position.y+=1.4,Mn.target.position.copy(s.body.position),Mn.target.updateMatrixWorld();let a=U.mode==="menu"||U.T<1.45?at.boy.body.position:s.body.position;if(Yi.update(Gn,i,gt,a,r,n<.3),Ti.update(Gn,i,gt),U.mode==="ride"&&Vw(),_u){let l=U.mode==="ride"?s.v:0;_u.g.gain.setTargetAtTime(l/23*.2,dn.currentTime,.15),_u.f.frequency.setTargetAtTime(280+l*42,dn.currentTime,.15)}Ki.copy(Gi).multiplyScalar(1e3).add(gt.position).project(gt);let o=Ki.z<1&&Math.abs(Ki.x)<1.4&&Math.abs(Ki.y)<1.4?1:0;Au.set(Ki.x*.5+.5,Ki.y*.5+.5),Si.o.speed.value=U.mode==="ride"?.55*nt(4,14,s.v):0,Si.o.time.value=Gn%10,Ot.info.reset();let c=aa&&U.mode==="menu"&&(Gn-Iu>.03||e);if((!aa||U.mode!=="menu"||c)&&(Si.render(wi,gt,Au,o*.42),c&&(Hw(),Qw())),aa){let l=Ot.autoClear;Ot.autoClear=!1,Ot.setRenderTarget(null),Ot.render(Zb,$b),Ot.autoClear=l}}addEventListener("resize",()=>{Jp(),U.mode!=="load"&&uo(0,!0)});var Fc=i=>{(U.mode==="ride"||U.mode==="morph")&&(U.want=gn(U.want+i*yn.step,0,yn.max))};ye("#skipit").onclick=po;ye("#tale").onclick=()=>{nx(),zc(0,!0)};ye("#talk").onclick=Hc;ye("#c").addEventListener("click",Hc);ye("#tabbat").onclick=()=>Kp("bat");ye("#tabjour").onclick=()=>Kp("jour");Kp("bat");ye("#eat").onclick=()=>kc("eat");ye("#sip").onclick=()=>kc("sip");ye("#c").addEventListener("click",Nu);ye("#fin").addEventListener("click",Nu);var Zp=()=>{U.mode==="ride"&&!at[U.pick].end&&gs("pause")},lx=()=>{U.mode==="pause"&&gs("ride")};ye("#pz").onclick=Zp;ye("#re").onclick=lx;for(let i of document.querySelectorAll(".again"))i.onclick=()=>Yp(U.pick,!0);for(let i of document.querySelectorAll(".home"))i.onclick=po;ye("#lang").onclick=()=>{Yn=Yn==="ar"?"en":"ar",Lu()};ye("#snd").onclick=()=>{lr=!lr;try{localStorage.setItem("eb-mute",lr?"1":"0")}catch{}cr&&(cr.gain.value=lr?0:.5),Lu()};for(let i of["girl","boy"]){let e=ye("#pick"+i);for(let t of["pointerenter","focus"])e.addEventListener(t,()=>U.hover=i);for(let t of["pointerleave","blur"])e.addEventListener(t,()=>{U.hover===i&&(U.hover=null)});e.addEventListener("click",()=>U.mode==="menu"&&Yp(i))}document.addEventListener("visibilitychange",()=>{document.hidden&&Zp()});for(let[i,e]of[["#up",1],["#dn",-1]]){let t,n=ye(i),s=()=>{clearInterval(t),t=0};n.addEventListener("pointerdown",r=>{r.preventDefault(),n.setPointerCapture(r.pointerId),Fc(e),s(),t=setInterval(()=>Fc(e),170)});for(let r of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(r,s);n.addEventListener("click",r=>{r.detail===0&&Fc(e)}),n.addEventListener("contextmenu",r=>r.preventDefault())}addEventListener("keydown",i=>{if(U.mode==="story"){i.key==="Escape"?po():i.target.tagName!=="BUTTON"&&[" ","Enter","ArrowRight","ArrowLeft"].includes(i.key)&&(i.preventDefault(),Hc());return}if(U.mode==="menu"){i.key==="ArrowLeft"&&ye("#pickgirl").focus(),i.key==="ArrowRight"&&ye("#pickboy").focus();return}i.key==="ArrowUp"?(Fc(1),i.preventDefault()):i.key==="ArrowDown"?(Fc(-1),i.preventDefault()):i.key==="ArrowLeft"?kc("sip"):i.key==="ArrowRight"?kc("eat"):(i.key===" "||i.key==="Enter")&&at[U.pick]?.end&&U.mode==="ride"?Nu():(i.key===" "||i.key==="Escape")&&["ride","pause"].includes(U.mode)&&(i.preventDefault(),U.mode==="ride"?Zp():lx())});gs("load");function tT(){let i=new rn(24,1,.1,20),e=new Map,t=[];U.faces={},wi.traverse(s=>{(s.isMesh||s.isPoints||s.isSprite)&&s.visible&&t.push(s)});let n=wi.fog.far;for(let s of["girl","boy"]){let r=at[s],a=new Set;r.body.traverse(f=>a.add(f));for(let f of t)f.visible=a.has(f);r.q.helmet(!0),r.q.set(1.9),ra(r.body,sr,0,0,0,!0),r.body.updateMatrixWorld(!0);let o=r.q.bones.head.p,c=r.body.localToWorld(new I(o.x,o.y+.11,o.z)),l=r.body.localToWorld(new I(o.x+.22,o.y+.1,o.z+1.45));i.position.copy(l),i.lookAt(c),i.updateMatrixWorld(),Mn.intensity=1.5,Mn.position.copy(l),Mn.target.position.copy(c),Mn.updateMatrixWorld(),Mn.target.updateMatrixWorld();let h=[];r.body.traverse(f=>{f.material?.name==="skin"&&!h.includes(f.material)&&h.push(f.material)});let u=Ot.domElement.width,d=Ot.domElement.height;i.aspect=u/d,i.fov=u>d?15:2*Math.atan(Math.tan(7.5*Math.PI/180)*d/u)*180/Math.PI,i.updateProjectionMatrix(),U.faces[s]=[0,.3,.7,1].map((f,m)=>{for(let x of h)x.color.setRGB(1,1-.36*f,1-.42*f);Si.o.speed.value=0,Si.render(wi,i,Au.set(2,2),0);let b=document.createElement("canvas"),g=Math.min(u,d);b.width=b.height=132;let p=b.getContext("2d");if(p.drawImage(Ot.domElement,(u-g)/2,(d-g)/2,g,g,0,0,132,132),m>1){p.fillStyle="#8fd6ff";for(let[x,y,_]of m>2?[[30,52,7],[104,46,8],[99,78,6]]:[[104,48,7]])p.beginPath(),p.moveTo(x,y-_*1.7),p.quadraticCurveTo(x+_*1.2,y,x,y+_),p.quadraticCurveTo(x-_*1.2,y,x,y-_*1.7),p.fill()}return b});for(let f of h)f.color.setRGB(1,1,1)}for(let s of t)s.visible=!0}var hx=zw().then(()=>{Jp(),tT(),Cu.has("still")?po():zc(0,!0),ye("#load").classList.add("off"),uo(0,!0)}).catch(i=>{console.error(i),ye("#load span").textContent=yt("fail")}),jb=0,Op=0,Kb=0;Cu.has("still")||hx.then(()=>Ot.setAnimationLoop(i=>{let e=i/1e3,t=e-jb;jb=e,t<.5&&U.mode!=="menu"&&(Op+=t,++Kb===60&&(Op/60>1/38&&Mu>.6&&U.mode==="ride"&&(Mu=Math.max(.6,Mu*.85),Jp()),Op=Kb=0)),uo(Math.min(.1,t))}));window.EB={play:()=>zc(0,!0),next:Hc,stored:ks,dur:ho,LAST:bu,S0:Vt,at:i=>Pt(i,0,Sn).pos.toArray(),S:U,R3:at,Y:wp,F:Ti,TOTAL:Bs,use:kc,skip:Nu,gradeAt:fo,step:uo,mode:gs,choose:Yp,menu:po,tell:zc,ready:hx,R:Ot,cam:gt,built:Uw,zones:oo,LEN:wt,audioState:()=>dn&&{ac:dn,master:cr},run(i,e=1/30){for(let t=0;t<i/e;t++)uo(e)}};export{yn as PH};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
