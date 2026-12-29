var Db=Object.defineProperty;var Nb=(i,e)=>{for(var t in e)Db(i,t,{get:e[t],enumerable:!0})};var Om=0,gd=1,km=2;var Ar=1,Bm=2,Da=3,Yi=0,En=1,on=2,Rr=0,Na=1,Cr=2,bd=3,xd=4,zm=5;var Pr=100,Hm=101,Gm=102,Vm=103,Wm=104,qm=200,Xm=201,jm=202,Km=203,vd=204,_d=205,Ym=206,Jm=207,Zm=208,$m=209,Qm=210,eg=211,tg=212,ng=213,ig=214,dl=0,fl=1,pl=2,ma=3,ml=4,gl=5,bl=6,xl=7,Gl=0,sg=1,rg=2,oi=0,yd=1,Md=2,Sd=3,wd=4,Ed=5,Td=6,Ad=7,td="attached",ag="detached",Rd=300,ys=301,zs=302,Hs=303,jo=304,wn=1e3,Wn=1001,ga=1002,Ut=1003,Fa=1004;var Ko=1005;var an=1006,Vl=1007;var bi=1008;var Jn=1009,Cd=1010,Pd=1011,Ua=1012,Wl=1013,Ri=1014,Ln=1015,xn=1016,ql=1017,Xl=1018,Ir=1020,Id=35902,Ld=35899,Dd=1021,Nd=1022,Gn=1023,Vi=1026,Ji=1027,jl=1028,Kl=1029,Gs=1030,Yl=1031;var Jl=1033,Yo=33776,Jo=33777,Zo=33778,$o=33779,Zl=35840,$l=35841,Ql=35842,eh=35843,th=36196,nh=37492,ih=37496,sh=37488,rh=37489,Qo=37490,ah=37491,oh=37808,ch=37809,lh=37810,hh=37811,uh=37812,dh=37813,fh=37814,ph=37815,mh=37816,gh=37817,bh=37818,xh=37819,vh=37820,_h=37821,yh=36492,Mh=36494,Sh=36495,wh=36283,Eh=36284,ec=36285,Th=36286;var ur=2300,dr=2301,hl=2302,nd=2303,id=2400,sd=2401,rd=2402,og=2500;var Fd=0,tc=1,Oa=2,cg=3200;var nc=0,lg=1,Ci="",Bt="srgb",Mn="srgb-linear",go="linear",Lt="srgb";var ul=7680;var hg=519,ug=512,dg=513,fg=514,Ud=515,pg=516,mg=517,Od=518,kd=519,Bd=35044;var zd="300 es",fi=2e3,ba=2001;function Fb(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Ub={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ub.Float16Array=Float16Array);function Ob(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gg(){let i=xa("canvas");return i.style.display="block",i}var zp={},va=null;function bo(...i){let e="THREE."+i.shift();va?va("log",e,...i):console.log(e,...i)}function bg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=bg(i);let e="THREE."+i.shift();if(va)va("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=bg(i);let e="THREE."+i.shift();if(va)va("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function pi(...i){let e=i.join(" ");e in zp||(zp[e]=!0,Ke(...i))}function xg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vg={[dl]:dl,[pl]:bl,[ml]:ml,[ma]:gl,[fl]:fl,[bl]:pl,[xl]:xl,[gl]:ma},Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hp=1234567,uo=Math.PI/180,fr=180/Math.PI;function Pi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function Hd(i,e){return(i%e+e)%e}function kb(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Bb(i,e,t){return i!==e?(t-i)/(e-i):0}function fo(i,e,t){return(1-t)*i+t*e}function zb(i,e,t,n){return fo(i,e,1-Math.exp(-t*n))}function Hb(i,e=1){return e-Math.abs(Hd(i,e*2)-e)}function Gb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Vb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wb(i,e){return i+Math.floor(Math.random()*(e-i+1))}function qb(i,e){return i+Math.random()*(e-i)}function Xb(i){return i*(.5-Math.random())}function jb(i){i!==void 0&&(Hp=i);let e=Hp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kb(i){return i*uo}function Yb(i){return i*fr}function Jb(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Zb(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ic(i){return Math.pow(2,Math.floor(Math.log2(i)))}function $b(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*f,o*h,o*l);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ah(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ah(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Vd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ah(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Zi={DEG2RAD:uo,RAD2DEG:fr,generateUUID:Pi,clamp:ft,euclideanModulo:Hd,mapLinear:kb,inverseLerp:Bb,lerp:fo,damp:zb,pingpong:Hb,smoothstep:Gb,smootherstep:Vb,randInt:Wb,randFloat:qb,randFloatSpread:Xb,seededRandom:jb,degToRad:Kb,radToDeg:Yb,isPowerOfTwo:Jb,ceilPowerOfTwo:Zb,floorPowerOfTwo:ic,setQuaternionFromProperEuler:$b,normalize:Vd,denormalize:Gd},ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||c!==d||l!==f||h!==m){let g=c*d+l*f+h*m+u*x;g<0&&(d=-d,f=-f,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let b=Math.acos(g),y=Math.sin(b);p=Math.sin(p*b)/y,o=Math.sin(o*b)/y,c=c*p+d*o,l=l*p+f*o,h=h*p+m*o,u=u*p+x*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+m*o,u=u*p+x*o;let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-o*f,e[t+2]=l*m+h*f+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Eu.copy(this).projectOnVector(e),this.sub(Eu)}reflect(e){return this.sub(Eu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Eu=new P,Gp=new mt,ct=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],b=s[1],y=s[4],_=s[7],E=s[2],M=s[5],v=s[8];return r[0]=a*x+o*b+c*E,r[3]=a*g+o*y+c*M,r[6]=a*p+o*_+c*v,r[1]=l*x+h*b+u*E,r[4]=l*g+h*y+u*M,r[7]=l*p+h*_+u*v,r[2]=d*x+f*b+m*E,r[5]=d*g+f*y+m*M,r[8]=d*p+f*_+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tu.makeScale(e,t)),this}rotate(e){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tu.makeRotation(-e)),this}translate(e,t){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tu=new ct,Vp=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wp=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qb(){let i={enabled:!0,workingColorSpace:Mn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Lt&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(s.r=pa(s.r),s.g=pa(s.g),s.b=pa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mn]:{primaries:e,whitePoint:n,transfer:go,toXYZ:Vp,fromXYZ:Wp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:Vp,fromXYZ:Wp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),i}var gt=Qb();function hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Jr,vl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Jr===void 0&&(Jr=xa("canvas")),Jr.width=e.width,Jr.height=e.height;let s=Jr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Jr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hs(t[n]/255)*255):t[n]=hs(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ex=0,pr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Au(s[a].image)):r.push(Au(s[a]))}else r=Au(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Au(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var tx=0,Ru=new P,fn=class i extends Wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=an,a=bi,o=Gn,c=Jn,l=i.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=Pi(),this.name="",this.source=new pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ru).x}get height(){return this.source.getSize(Ru).y}get depth(){return this.source.getSize(Ru).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wn:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case ga:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wn:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case ga:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Rd;fn.DEFAULT_ANISOTROPY=1;var bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ft(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(f+1)/2,E=(p+1)/2,M=(h+d)/4,v=(u+x)/4,w=(m+g)/4;return y>_&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=v/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=w/r),this.set(n,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_l=class extends Wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new pr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gt=class extends _l{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xo=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Oe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,x,g)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Zr.setFromMatrixColumn(e,0).length(),r=1/Zr.setFromMatrixColumn(e,1).length(),a=1/Zr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d+x*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d-x*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*c,f=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nx,e,ix)}lookAt(e,t,n){let s=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Ps.crossVectors(n,ei),Ps.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Ps.crossVectors(n,ei)),Ps.normalize(),Cc.crossVectors(ei,Ps),s[0]=Ps.x,s[4]=Cc.x,s[8]=ei.x,s[1]=Ps.y,s[5]=Cc.y,s[9]=ei.y,s[2]=Ps.z,s[6]=Cc.z,s[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],b=n[3],y=n[7],_=n[11],E=n[15],M=s[0],v=s[4],w=s[8],C=s[12],R=s[1],N=s[5],B=s[9],F=s[13],W=s[2],q=s[6],re=s[10],U=s[14],le=s[3],Q=s[7],he=s[11],Me=s[15];return r[0]=a*M+o*R+c*W+l*le,r[4]=a*v+o*N+c*q+l*Q,r[8]=a*w+o*B+c*re+l*he,r[12]=a*C+o*F+c*U+l*Me,r[1]=h*M+u*R+d*W+f*le,r[5]=h*v+u*N+d*q+f*Q,r[9]=h*w+u*B+d*re+f*he,r[13]=h*C+u*F+d*U+f*Me,r[2]=m*M+x*R+g*W+p*le,r[6]=m*v+x*N+g*q+p*Q,r[10]=m*w+x*B+g*re+p*he,r[14]=m*C+x*F+g*U+p*Me,r[3]=b*M+y*R+_*W+E*le,r[7]=b*v+y*N+_*q+E*Q,r[11]=b*w+y*B+_*re+E*he,r[15]=b*C+y*F+_*U+E*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15],b=c*f-l*d,y=o*f-l*u,_=o*d-c*u,E=a*f-l*h,M=a*d-c*h,v=a*u-o*h;return t*(x*b-g*y+p*_)-n*(m*b-g*E+p*M)+s*(m*y-x*E+p*v)-r*(m*_-x*M+g*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],b=t*o-n*a,y=t*c-s*a,_=t*l-r*a,E=n*c-s*o,M=n*l-r*o,v=s*l-r*c,w=h*x-u*m,C=h*g-d*m,R=h*p-f*m,N=u*g-d*x,B=u*p-f*x,F=d*p-f*g,W=b*F-y*B+_*N+E*R-M*C+v*w;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/W;return e[0]=(o*F-c*B+l*N)*q,e[1]=(s*B-n*F-r*N)*q,e[2]=(x*v-g*M+p*E)*q,e[3]=(d*M-u*v-f*E)*q,e[4]=(c*R-a*F-l*C)*q,e[5]=(t*F-s*R+r*C)*q,e[6]=(g*_-m*v-p*y)*q,e[7]=(h*v-d*_+f*y)*q,e[8]=(a*B-o*R+l*w)*q,e[9]=(n*R-t*B-r*w)*q,e[10]=(m*M-x*_+p*b)*q,e[11]=(u*_-h*M-f*b)*q,e[12]=(o*C-a*N-c*w)*q,e[13]=(t*N-n*C+s*w)*q,e[14]=(x*y-m*E-g*b)*q,e[15]=(h*E-u*y+d*b)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,x=a*h,g=a*u,p=o*u,b=c*l,y=c*h,_=c*u,E=n.x,M=n.y,v=n.z;return s[0]=(1-(x+p))*E,s[1]=(f+_)*E,s[2]=(m-y)*E,s[3]=0,s[4]=(f-_)*M,s[5]=(1-(d+p))*M,s[6]=(g+b)*M,s[7]=0,s[8]=(m+y)*v,s[9]=(g-b)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Zr.set(s[0],s[1],s[2]).length(),o=Zr.set(s[4],s[5],s[6]).length(),c=Zr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Si.copy(this);let l=1/a,h=1/o,u=1/c;return Si.elements[0]*=l,Si.elements[1]*=l,Si.elements[2]*=l,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=u,Si.elements[9]*=u,Si.elements[10]*=u,t.setFromRotationMatrix(Si),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=fi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===fi)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ba)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=fi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===fi)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===ba)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zr=new P,Si=new Oe,nx=new P(0,0,0),ix=new P(1,1,1),Ps=new P,Cc=new P,ei=new P,qp=new Oe,Xp=new mt,Kt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xp.setFromEuler(this),this.setFromQuaternion(Xp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kt.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sx=0,jp=new P,$r=new mt,is=new Oe,Pc=new P,Za=new P,rx=new P,ax=new mt,Kp=new P(1,0,0),Yp=new P(0,1,0),Jp=new P(0,0,1),Zp={type:"added"},ox={type:"removed"},Qr={type:"childadded",child:null},Cu={type:"childremoved",child:null},Pu=!0,Iu=!0,$t=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Kt,n=new mt,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new ct}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=Pu,this.matrixWorldAutoUpdate=Iu,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.multiply($r),this}rotateOnWorldAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.premultiply($r),this}rotateX(e){return this.rotateOnAxis(Kp,e)}rotateY(e){return this.rotateOnAxis(Yp,e)}rotateZ(e){return this.rotateOnAxis(Jp,e)}translateOnAxis(e,t){return jp.copy(e).applyQuaternion(this.quaternion),this.position.add(jp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kp,e)}translateY(e){return this.translateOnAxis(Yp,e)}translateZ(e){return this.translateOnAxis(Jp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pc.copy(e):Pc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Za,Pc,this.up):is.lookAt(Pc,Za,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),$r.setFromRotationMatrix(is),this.quaternion.premultiply($r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zp),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ox),Cu.child=e,this.dispatchEvent(Cu),Cu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zp),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,e,rx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,ax,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Iu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Iu=e}};$t.DEFAULT_UP=new P(0,1,0);var yt=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},cx={type:"move"},_a=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_g={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},ar={h:0,s:0,l:0};function Lu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=Hd(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Lu(a,r,e+1/3),this.g=Lu(a,r,e),this.b=Lu(a,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=_g[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=pa(e.r),this.g=pa(e.g),this.b=pa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return gt.workingToColorSpace(Cn.copy(this),e),Math.round(ft(Cn.r*255,0,255))*65536+Math.round(ft(Cn.g*255,0,255))*256+Math.round(ft(Cn.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,s=Cn.g,r=Cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=Bt){gt.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,s=Cn.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(ar),wi.s===0&&(wi.h=ar.h),ar.s===0&&(ar.h=wi.h);let n=fo(wi.h,ar.h,t),s=fo(wi.s,ar.s,t),r=fo(wi.l,ar.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Le;Le.NAMES=_g;var ya=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ni=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kt,this.environmentIntensity=1,this.environmentRotation=new Kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new P,ss=new P,Du=new P,rs=new P,ea=new P,ta=new P,$p=new P,Nu=new P,Fu=new P,Uu=new P,Ou=new bt,ku=new bt,Bu=new bt,Ma=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ei.subVectors(e,t),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ei.subVectors(s,t),ss.subVectors(n,t),Du.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(ss),c=Ei.dot(Du),l=ss.dot(ss),h=ss.dot(Du),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,rs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,rs.x),c.addScaledVector(a,rs.y),c.addScaledVector(o,rs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ou.setScalar(0),ku.setScalar(0),Bu.setScalar(0),Ou.fromBufferAttribute(e,t),ku.fromBufferAttribute(e,n),Bu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ou,r.x),a.addScaledVector(ku,r.y),a.addScaledVector(Bu,r.z),a}static isFrontFacing(e,t,n,s){return Ei.subVectors(n,t),ss.subVectors(e,t),Ei.cross(ss).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Ei.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ea.subVectors(s,n),ta.subVectors(r,n),Nu.subVectors(e,n);let c=ea.dot(Nu),l=ta.dot(Nu);if(c<=0&&l<=0)return t.copy(n);Fu.subVectors(e,s);let h=ea.dot(Fu),u=ta.dot(Fu);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(ea,a);Uu.subVectors(e,r);let f=ea.dot(Uu),m=ta.dot(Uu);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(ta,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return $p.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector($p,o);let p=1/(g+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(ea,a).addScaledVector(ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ii=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ti):Ti.fromBufferAttribute(r,a),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ic.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ic.copy(n.boundingBox)),Ic.applyMatrix4(e.matrixWorld),this.union(Ic)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter($a),Lc.subVectors(this.max,$a),na.subVectors(e.a,$a),ia.subVectors(e.b,$a),sa.subVectors(e.c,$a),!zu(lx,na,ia,sa,Lc)))return!1;Is.subVectors(ia,na),Ls.subVectors(sa,ia),or.subVectors(na,sa);let t=[0,-Is.z,Is.y,0,-Ls.z,Ls.y,0,-or.z,or.y,Is.z,0,-Is.x,Ls.z,0,-Ls.x,or.z,0,-or.x,-Is.y,Is.x,0,-Ls.y,Ls.x,0,-or.y,or.x,0];return zu(t,na,ia,sa,Lc)?(Dc.crossVectors(Is,Ls),t=[Dc.x,Dc.y,Dc.z],zu(t,na,ia,sa,Lc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new P,new P,new P,new P,new P,new P,new P,new P],Ti=new P,Ic=new ii,na=new P,ia=new P,sa=new P,Is=new P,Ls=new P,or=new P,$a=new P,Lc=new P,Dc=new P,cr=new P,lx=[1,0,0,0,1,0,0,0,1];function zu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){cr.fromArray(i,r);let o=s.x*Math.abs(cr.x)+s.y*Math.abs(cr.y)+s.z*Math.abs(cr.z),c=e.dot(cr),l=t.dot(cr),h=n.dot(cr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var dn=new P,Nc=new ue,hx=0,rn=class extends Wi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bd,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?Ah(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nc.fromBufferAttribute(this,t),Nc.applyMatrix3(e),this.setXY(t,Nc.x,Nc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vd(e,this.array)}};var mr=class extends rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var gr=class extends rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ke=class extends rn{constructor(e,t,n){super(new Float32Array(e),t,n)}},ux=new ii,Qa=new P,Hu=new P,qn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ux.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qa.subVectors(e,this.center);let t=Qa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qa.copy(e.center).add(Hu)),this.expandByPoint(Qa.copy(e.center).sub(Hu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dx=0,di=new Oe,Gu=new $t,ra=new P,ti=new ii,eo=new ii,Bi=new P,Fc=new P,Uc=new P,lt=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fb(e)?gr:mr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,n){return di.makeTranslation(e,t,n),this.applyMatrix4(di),this}scale(e,t,n){return di.makeScale(e,t,n),this.applyMatrix4(di),this}lookAt(e){return Gu.lookAt(e),Gu.updateMatrix(),this.applyMatrix4(Gu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ra).negate(),this.translate(ra.x,ra.y,ra.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Fc.addVectors(this.boundingBox.min,ti.min),Uc.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(Fc),this.boundingBox.expandByPoint(Uc)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];eo.setFromBufferAttribute(o),this.morphTargetsRelative?(Fc.addVectors(ti.min,eo.min),Uc.addVectors(ti.max,eo.max),ti.expandByPoint(Fc),ti.expandByPoint(Uc)):(ti.expandByPoint(eo.min),ti.expandByPoint(eo.max))}ti.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Bi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Bi.fromBufferAttribute(o,l),c&&(ra.fromBufferAttribute(e,l),Bi.add(ra)),s=Math.max(s,n.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new P,c[C]=new P;let h=new P,u=new P,d=new P,f=new ue,m=new ue,x=new ue,g=new P,p=new P;function b(C,R,N){l[C]=l[R]=l[N]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,N),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),u.sub(h),d.sub(h),m.sub(f),x.sub(f);let B=1/(m.x*x.y-x.x*m.y);isFinite(B)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(B),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(B),o[C].add(g),o[R].add(g),o[N].add(g),c[C].add(p),c[R].add(p),c[N].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,R=y.length;C<R;++C){let N=y[C],B=N.start,F=N.count;for(let W=B,q=Math.min(e.count,B+F);W<q;W+=3)b(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let _=new P,E=new P,M=new P,v=new P;function w(C){M.fromBufferAttribute(s,C),v.copy(M);let R=o[C];_.copy(R),_.sub(M.multiplyScalar(M.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(v.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(v,_).normalize()),E.crossVectors(v,R);let B=E.dot(c[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,B)}for(let C=0,R=n.count;C<R;++C)l[C]&&w(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bi.fromBufferAttribute(e,t),Bi.normalize(),e.setXYZ(t,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new rn(d,h,u)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},br=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bd,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Qp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Pi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Hn=new P,Fs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ah(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){bo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new rn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){bo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vd(e,this.data.array)}},Vu=new P,fx=new P,px=new ct,Ai=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Vu.subVectors(n,t).cross(fx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Vu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||px.getNormalMatrix(e),s=this.coplanarPoint(Vu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mx=0,Pn=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Na,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vd,this.blendDst=_d,this.blendEquation=Pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=ma,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ul,this.stencilZFail=ul,this.stencilZPass=ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ai().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Sa=class extends Pn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},aa,to=new P,oa=new P,ca=new P,la=new ue,no=new ue,yg=new Oe,Oc=new P,io=new P,kc=new P,em=new ue,Wu=new ue,tm=new ue,_o=class extends $t{constructor(e=new Sa){if(super(),this.isSprite=!0,this.type="Sprite",aa===void 0){aa=new lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new br(t,5);aa.setIndex([0,1,2,0,2,3]),aa.setAttribute("position",new Fs(n,3,0,!1)),aa.setAttribute("uv",new Fs(n,2,3,!1))}this.geometry=aa,this.material=e,this.center=new ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&nt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),oa.setFromMatrixScale(this.matrixWorld),yg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ca.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&oa.multiplyScalar(-ca.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Bc(Oc.set(-.5,-.5,0),ca,a,oa,s,r),Bc(io.set(.5,-.5,0),ca,a,oa,s,r),Bc(kc.set(.5,.5,0),ca,a,oa,s,r),em.set(0,0),Wu.set(1,0),tm.set(1,1);let o=e.ray.intersectTriangle(Oc,io,kc,!1,to);if(o===null&&(Bc(io.set(-.5,.5,0),ca,a,oa,s,r),Wu.set(0,1),o=e.ray.intersectTriangle(Oc,kc,io,!1,to),o===null))return;let c=e.ray.origin.distanceTo(to);c<e.near||c>e.far||t.push({distance:c,point:to.clone(),uv:Ma.getInterpolation(to,Oc,io,kc,em,Wu,tm,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Bc(i,e,t,n,s,r){la.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(no.x=r*la.x-s*la.y,no.y=s*la.x+r*la.y):no.copy(la),i.copy(e),i.x+=no.x,i.y+=no.y,i.applyMatrix4(yg)}var os=new P,qu=new P,zc=new P,Hc=new P,xr=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){qu.copy(e).add(t).multiplyScalar(.5),zc.copy(t).sub(e).normalize(),Hc.copy(this.origin).sub(qu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(zc),o=Hc.dot(this.direction),c=-Hc.dot(zc),l=Hc.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qu).addScaledVector(zc,d),f}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let n=os.dot(this.direction),s=os.dot(os)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,x=t.y-a.y,g=t.z-a.z,p=n.x-a.x,b=n.y-a.y,y=n.z-a.z,_=Math.abs(c),E=Math.abs(l),M=Math.abs(h),v,w,C,R,N,B,F,W,q,re,U,le;if(_>=E&&_>=M?(C=c,B=u,q=m,le=p,c>=0?(v=l,w=h,R=d,N=f,F=x,W=g,re=b,U=y):(v=h,w=l,R=f,N=d,F=g,W=x,re=y,U=b)):E>=M?(C=l,B=d,q=x,le=b,l>=0?(v=h,w=c,R=f,N=u,F=g,W=m,re=y,U=p):(v=c,w=h,R=u,N=f,F=m,W=g,re=p,U=y)):(C=h,B=f,q=g,le=y,h>=0?(v=c,w=l,R=u,N=d,F=m,W=x,re=p,U=b):(v=l,w=c,R=d,N=u,F=x,W=m,re=b,U=p)),C===0)return null;let Q=v/C,he=w/C,Me=1/C,Te=R-Q*B,Qe=N-he*B,ae=F-Q*q,Ee=W-he*q,Fe=re-Q*le,Be=U-he*le,Se=Fe*Ee-Be*ae,Ve=Te*Be-Qe*Fe,vt=ae*Qe-Ee*Te;if(s){if(Se<0||Ve<0||vt<0)return null}else if((Se<0||Ve<0||vt<0)&&(Se>0||Ve>0||vt>0))return null;let je=Se+Ve+vt;if(je===0)return null;let tt=Me*(Se*B+Ve*q+vt*le);return(je>0?tt<0:tt>0)?null:this.at(tt/je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xn=class extends Pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nm=new Oe,lr=new xr,Gc=new qn,im=new P,Vc=new P,Wc=new P,qc=new P,sm=new P,rm=new P,am=new P,Xc=new ue,jc=new ue,Kc=new ue,Xu=new bt,Yc=new bt,om=new P,Jc=new P,et=class extends $t{constructor(e=new lt,t=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Yc.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(Xu.fromBufferAttribute(a[l],t),o?Yc.addScaledVector(Xu,u):Yc.addScaledVector(Xu.sub(n),u))}n.add(Yc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gc.copy(n.boundingSphere),Gc.applyMatrix4(r),lr.copy(e.ray).recast(e.near),!(Gc.containsPoint(lr.origin)===!1&&(lr.intersectSphere(Gc,im)===null||lr.origin.distanceToSquared(im)>(e.far-e.near)**2))&&(nm.copy(r).invert(),lr.copy(e.ray).applyMatrix4(nm),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,lr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,E=y;_<E;_+=3){let M=o.getX(_),v=o.getX(_+1),w=o.getX(_+2);s=Zc(this,p,e,n,l,h,u,M,v,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);s=Zc(this,a,e,n,l,h,u,b,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,E=y;_<E;_+=3){let M=_,v=_+1,w=_+2;s=Zc(this,p,e,n,l,h,u,M,v,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=g,y=g+1,_=g+2;s=Zc(this,a,e,n,l,h,u,b,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function gx(i,e,t,n,s,r,a,o){let c;if(e.side===En?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Yi,o),c===null)return null;Jc.copy(o),Jc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Jc);return l<t.near||l>t.far?null:{distance:l,point:Jc.clone(),object:i}}function Zc(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Vc),i.getVertexAttribute("position",c,Wc),i.getVertexAttribute("position",l,qc);let h=gx(i,e,t,n,Vc,Wc,qc,om);if(h){let u=new P;Ma.getBarycoord(om,Vc,Wc,qc,u),s&&(i.getVertexAttribute("uv",o,Xc),i.getVertexAttribute("uv",c,jc),i.getVertexAttribute("uv",l,Kc),h.uv=new ue().addScaledVector(Xc,u.x).addScaledVector(jc,u.y).addScaledVector(Kc,u.z)),r&&(i.getVertexAttribute("uv1",o,Xc),i.getVertexAttribute("uv1",c,jc),i.getVertexAttribute("uv1",l,Kc),h.uv1=new ue().addScaledVector(Xc,u.x).addScaledVector(jc,u.y).addScaledVector(Kc,u.z)),a&&(i.getVertexAttribute("normal",o,sm),i.getVertexAttribute("normal",c,rm),i.getVertexAttribute("normal",l,am),h.normal=new P().addScaledVector(sm,u.x).addScaledVector(rm,u.y).addScaledVector(am,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new P,materialIndex:0};Ma.getNormal(Vc,Wc,qc,d.normal),h.face=d,h.barycoord=u}return h}var so=new bt,cm=new bt,lm=new bt,hm=new bt,ro=new bt,$c=new P,ju=new qn,um=new Oe,Ku=new xr,yo=class extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=td,this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ii),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$c),this.boundingBox.expandByPoint($c)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$c),this.boundingSphere.expandByPoint($c)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ju.copy(this.boundingSphere),ju.applyMatrix4(s),e.ray.intersectsSphere(ju)!==!1&&(um.copy(s).invert(),Ku.copy(e.ray).applyMatrix4(um),!(this.boundingBox!==null&&Ku.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ku)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ro.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ro),n.x=ro.x,n.y=ro.y,n.z=ro.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===td?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ag?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;cm.fromBufferAttribute(s.attributes.skinIndex,e),lm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(so.copy(t),t.set(0,0,0,0)):(so.set(t.x,t.y,t.z,1),t.set(0,0,0)),so.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=lm.getComponent(r);if(a!==0){let o=cm.getComponent(r);hm.copy(so).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(hm,a)}}return t.isVector4&&(t.w=so.w),t.applyMatrix4(this.bindMatrixInverse)}},wa=class extends $t{constructor(){super(),this.isBone=!0,this.type="Bone"}},us=class extends fn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Ut,h=Ut,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dm=new Oe,bx=new Oe,Mo=class i{constructor(e=[],t=[]){this.uuid=Pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Oe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:bx;dm.multiplyMatrices(o,t[r]),dm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new us(t,e,e,Gn,Ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ke("Skeleton: No bone found with UUID:",r),a=new wa),this.bones.push(a),this.boneInverses.push(new Oe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},mn=class extends rn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ha=new Oe,fm=new Oe,Qc=[],pm=new ii,xx=new Oe,ao=new et,oo=new qn,si=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ha),pm.copy(e.boundingBox).applyMatrix4(ha),this.boundingBox.union(pm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ha),oo.copy(e.boundingSphere).applyMatrix4(ha),this.boundingSphere.union(oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ao.geometry=this.geometry,ao.material=this.material,ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(n),e.ray.intersectsSphere(oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ha),fm.multiplyMatrices(n,ha),ao.matrixWorld=fm,ao.raycast(e,Qc);for(let a=0,o=Qc.length;a<o;a++){let c=Qc[a];c.instanceId=r,c.object=this,t.push(c)}Qc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new mn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new us(new Float32Array(s*this.count),s,this.count,jl,Ln));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hr=new qn,vx=new ue(.5,.5),el=new P,Us=class{constructor(e=new Ai,t=new Ai,n=new Ai,s=new Ai,r=new Ai,a=new Ai){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],b=r[12],y=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-a,f-h,p-m,E-b).normalize(),s[1].setComponents(l+a,f+h,p+m,E+b).normalize(),s[2].setComponents(l+o,f+u,p+x,E+y).normalize(),s[3].setComponents(l-o,f-u,p-x,E-y).normalize(),n)s[4].setComponents(c,d,g,_).normalize(),s[5].setComponents(l-c,f-d,p-g,E-_).normalize();else if(s[4].setComponents(l-c,f-d,p-g,E-_).normalize(),t===fi)s[5].setComponents(l+c,f+d,p+g,E+_).normalize();else if(t===ba)s[5].setComponents(c,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){hr.center.set(0,0,0);let t=vx.distanceTo(e.center);return hr.radius=.7071067811865476+t,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(el.x=s.normal.x>0?e.max.x:e.min.x,el.y=s.normal.y>0?e.max.y:e.min.y,el.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(el)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mm=new Oe,Ml=class i{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];mm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Us),n[s].setFromProjectionMatrix(mm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Us),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ea=class extends Pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sl=new P,wl=new P,gm=new Oe,co=new xr,tl=new qn,Yu=new P,bm=new P,vr=class extends $t{constructor(e=new lt,t=new Ea){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Sl.fromBufferAttribute(t,s-1),wl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Sl.distanceTo(wl);e.setAttribute("lineDistance",new ke(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(s),tl.radius+=r,e.ray.intersectsSphere(tl)===!1)return;gm.copy(s).invert(),co.copy(e.ray).applyMatrix4(gm);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),b=h.getX(x+1),y=nl(this,e,co,c,p,b,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=nl(this,e,co,c,x,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){let p=nl(this,e,co,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=nl(this,e,co,c,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nl(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Sl.fromBufferAttribute(o,s),wl.fromBufferAttribute(o,r),t.distanceSqToSegment(Sl,wl,Yu,bm)>n)return;Yu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Yu);if(!(l<e.near||l>e.far))return{distance:l,point:bm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var xm=new P,vm=new P,So=class extends vr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)xm.fromBufferAttribute(t,s),vm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+xm.distanceTo(vm);e.setAttribute("lineDistance",new ke(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wo=class extends vr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ta=class extends Pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_m=new Oe,ad=new xr,il=new qn,sl=new P,_r=class extends $t{constructor(e=new lt,t=new Ta){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(s),il.radius+=r,e.ray.intersectsSphere(il)===!1)return;_m.copy(s).invert(),ad.copy(e.ray).applyMatrix4(_m);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);sl.fromBufferAttribute(u,g),ym(sl,g,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,x=f;m<x;m++)sl.fromBufferAttribute(u,m),ym(sl,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ym(i,e,t,n,s,r,a){let o=ad.distanceSqToPoint(i);if(o<t){let c=new P;ad.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Eo=class extends fn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Ut,this.minFilter=Ut,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this}};var To=class extends fn{constructor(e=[],t=ys,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ds=class extends fn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fs=class extends fn{constructor(e,t,n=Ri,s,r,a,o=Ut,c=Ut,l,h=Vi,u=1){if(h!==Vi&&h!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ao=class extends fs{constructor(e,t=Ri,n=ys,s,r,a=Ut,o=Ut,c,l=Vi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ro=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mi=class i extends lt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(u,2));function m(x,g,p,b,y,_,E,M,v,w,C){let R=_/v,N=E/w,B=_/2,F=E/2,W=M/2,q=v+1,re=w+1,U=0,le=0,Q=new P;for(let he=0;he<re;he++){let Me=he*N-F;for(let Te=0;Te<q;Te++){let Qe=Te*R-B;Q[x]=Qe*b,Q[g]=Me*y,Q[p]=W,l.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[p]=M>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Te/v),u.push(1-he/w),U+=1}}for(let he=0;he<w;he++)for(let Me=0;Me<v;Me++){let Te=d+Me+q*he,Qe=d+Me+q*(he+1),ae=d+(Me+1)+q*(he+1),Ee=d+(Me+1)+q*he;c.push(Te,Qe,Ee),c.push(Qe,ae,Ee),le+=6}o.addGroup(f,le,C),f+=le,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Co=class i extends lt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,m=n*2+r,x=s+1,g=new P,p=new P;for(let b=0;b<=m;b++){let y=0,_=0,E=0,M=0;if(b<=n){let C=b/n,R=C*Math.PI/2;_=-h-e*Math.cos(R),E=e*Math.sin(R),M=-e*Math.cos(R),y=C*u}else if(b<=n+r){let C=(b-n)/r;_=-h+C*t,E=e,M=0,y=u+C*d}else{let C=(b-n-r)/n,R=C*Math.PI/2;_=h+e*Math.sin(R),E=e*Math.cos(R),M=e*Math.sin(R),y=u+d+C*u}let v=Math.max(0,Math.min(1,y/f)),w=0;b===0?w=-.5/s:b===m&&(w=.5/s);for(let C=0;C<=s;C++){let R=C/s,N=R*Math.PI*2,B=Math.sin(N),F=Math.cos(N);p.x=-E*F,p.y=_,p.z=E*B,o.push(p.x,p.y,p.z),g.set(-E*F,M,E*B),g.normalize(),c.push(g.x,g.y,g.z),l.push(R+w,v)}if(b>0){let C=(b-1)*x;for(let R=0;R<s;R++){let N=C+R,B=C+R+1,F=b*x+R,W=b*x+R+1;a.push(N,B,F),a.push(B,W,F)}}}this.setIndex(a),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Po=class i extends lt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new P,h=new ue;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(o,3)),this.setAttribute("uv",new ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},jn=class i extends lt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;b(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(f,2));function b(){let _=new P,E=new P,M=0,v=(t-e)/n;for(let w=0;w<=r;w++){let C=[],R=w/r,N=R*(t-e)+e;for(let B=0;B<=s;B++){let F=B/s,W=F*c+o,q=Math.sin(W),re=Math.cos(W);E.x=N*q,E.y=-R*n+g,E.z=N*re,u.push(E.x,E.y,E.z),_.set(q,v,re).normalize(),d.push(_.x,_.y,_.z),f.push(F,1-R),C.push(m++)}x.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){let R=x[C][w],N=x[C+1][w],B=x[C+1][w+1],F=x[C][w+1];(e>0||C!==0)&&(h.push(R,N,F),M+=3),(t>0||C!==r-1)&&(h.push(N,B,F),M+=3)}l.addGroup(p,M,0),p+=M}function y(_){let E=m,M=new ue,v=new P,w=0,C=_===!0?e:t,R=_===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),m++;let N=m;for(let B=0;B<=s;B++){let W=B/s*c+o,q=Math.cos(W),re=Math.sin(W);v.x=C*re,v.y=g*R,v.z=C*q,u.push(v.x,v.y,v.z),d.push(0,R,0),M.x=q*.5+.5,M.y=re*.5*R+.5,f.push(M.x,M.y),m++}for(let B=0;B<s;B++){let F=E+B,W=N+B;_===!0?h.push(W,W+1,F):h.push(W+1,W,F),w+=3}l.addGroup(p,w,_===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Os=class i extends jn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},El=class i extends lt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(r.slice(),3)),this.setAttribute("uv",new ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let y=new P,_=new P,E=new P;for(let M=0;M<t.length;M+=3)f(t[M+0],y),f(t[M+1],_),f(t[M+2],E),c(y,_,E,b)}function c(b,y,_,E){let M=E+1,v=[];for(let w=0;w<=M;w++){v[w]=[];let C=b.clone().lerp(_,w/M),R=y.clone().lerp(_,w/M),N=M-w;for(let B=0;B<=N;B++)B===0&&w===M?v[w][B]=C:v[w][B]=C.clone().lerp(R,B/N)}for(let w=0;w<M;w++)for(let C=0;C<2*(M-w)-1;C++){let R=Math.floor(C/2);C%2===0?(d(v[w][R+1]),d(v[w+1][R]),d(v[w][R])):(d(v[w][R+1]),d(v[w+1][R+1]),d(v[w+1][R]))}}function l(b){let y=new P;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(b),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let b=new P;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let _=g(b)/2/Math.PI+.5,E=p(b)/Math.PI+.5;a.push(_,1-E)}m(),u()}function u(){for(let b=0;b<a.length;b+=6){let y=a[b+0],_=a[b+2],E=a[b+4],M=Math.max(y,_,E),v=Math.min(y,_,E);M>.9&&v<.1&&(y<.2&&(a[b+0]+=1),_<.2&&(a[b+2]+=1),E<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,y){let _=b*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function m(){let b=new P,y=new P,_=new P,E=new P,M=new ue,v=new ue,w=new ue;for(let C=0,R=0;C<r.length;C+=9,R+=6){b.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),M.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),E.copy(b).add(y).add(_).divideScalar(3);let N=g(E);x(M,R+0,b,N),x(v,R+2,y,N),x(w,R+4,_,N)}}function x(b,y,_,E){E<0&&b.x===1&&(a[y]=b.x-1),_.x===0&&_.z===0&&(a[y]=E/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ue:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,c=new Oe;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ft(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ft(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Aa=class extends ri{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Tl=class extends Aa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Wd(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Mm=new P,Sm=new P,Ju=new Wd,Zu=new Wd,$u=new Wd,In=class extends ri{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Sm.subVectors(s[0],s[1]).add(s[0]),l=Sm);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Mm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Ju.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,g),Zu.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,g),$u.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Ju.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Zu.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),$u.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Ju.calc(c),Zu.calc(c),$u.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function _x(i,e){let t=1-i;return t*t*e}function yx(i,e){return 2*(1-i)*i*e}function Mx(i,e){return i*i*e}function po(i,e,t,n){return _x(i,e)+yx(i,t)+Mx(i,n)}function Sx(i,e){let t=1-i;return t*t*t*e}function wx(i,e){let t=1-i;return 3*t*t*i*e}function Ex(i,e){return 3*(1-i)*i*i*e}function Tx(i,e){return i*i*i*e}function mo(i,e,t,n,s){return Sx(i,e)+wx(i,t)+Ex(i,n)+Tx(i,s)}var Io=class extends ri{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mo(e,s.x,r.x,a.x,o.x),mo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Al=class extends ri{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mo(e,s.x,r.x,a.x,o.x),mo(e,s.y,r.y,a.y,o.y),mo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lo=class extends ri{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rl=class extends ri{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends ri{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(po(e,s.x,r.x,a.x),po(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends ri{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(po(e,s.x,r.x,a.x),po(e,s.y,r.y,a.y),po(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(wm(o,c.x,l.x,h.x,u.x),wm(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:Tl,CatmullRomCurve3:In,CubicBezierCurve:Io,CubicBezierCurve3:Al,EllipseCurve:Aa,LineCurve:Lo,LineCurve3:Rl,QuadraticBezierCurve:Do,QuadraticBezierCurve3:No,SplineCurve:Fo}),Pl=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Cl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Uo=class extends Pl{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Lo(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Do(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Io(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Aa(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qi=class extends Uo{constructor(e){super(e),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Uo().fromJSON(s))}return this}};function Ax(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Mg(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Lx(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<o&&(o=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Oo(r,a,t,o,c,l,0),a}function Mg(i,e,t,n,s){let r;if(s===Vx(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Em(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Em(a/n|0,i[a],i[a+1],r);return r&&Ra(r,r.next)&&(Bo(r),r=r.next),r}function yr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ra(t,t.next)||Zt(t.prev,t,t.next)===0)){if(Bo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Oo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Ox(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Cx(i,n,s,r):Rx(i)){e.push(c.i,i.i,l.i),Bo(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Px(yr(i),e),Oo(i,e,t,n,s,r,2)):a===2&&Ix(i,e,t,n,s,r):Oo(yr(i),e,t,n,s,r,1);break}}}function Rx(i){let e=i.prev,t=i,n=i.next;if(Zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&lo(s,o,r,c,a,l,m.x,m.y)&&Zt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Cx(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Zt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),m=Math.min(h,u,d),x=Math.max(o,c,l),g=Math.max(h,u,d),p=od(f,m,e,t,n),b=od(x,g,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=b;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&lo(o,h,c,u,l,d,y.x,y.y)&&Zt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&lo(o,h,c,u,l,d,_.x,_.y)&&Zt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&lo(o,h,c,u,l,d,y.x,y.y)&&Zt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&lo(o,h,c,u,l,d,_.x,_.y)&&Zt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Px(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ra(n,s)&&wg(n,t,t.next,s)&&ko(n,s)&&ko(s,n)&&(e.push(n.i,t.i,s.i),Bo(t),Bo(t.next),t=i=s),t=t.next}while(t!==i);return yr(t)}function Ix(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zx(a,o)){let c=Eg(a,o);a=yr(a,a.next),c=yr(c,c.next),Oo(a,e,t,n,s,r,0),Oo(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Lx(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Mg(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Bx(l))}s.sort(Dx);for(let r=0;r<s.length;r++)t=Nx(s[r],t);return t}function Dx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Nx(i,e){let t=Fx(i,e);if(!t)return e;let n=Eg(t,i);return yr(n,n.next),yr(t,t.next)}function Fx(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ra(i,t))return t;do{if(Ra(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Sg(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ko(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Ux(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Ux(i,e){return Zt(i.prev,i,e.prev)<0&&Zt(e.next,i,i.next)<0}function Ox(i,e,t,n){let s=i;do s.z===0&&(s.z=od(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kx(s)}function kx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function od(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Bx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Sg(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function lo(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Sg(i,e,t,n,s,r,a,o)}function zx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Hx(i,e)&&(ko(i,e)&&ko(e,i)&&Gx(i,e)&&(Zt(i.prev,i,e.prev)||Zt(i,e.prev,e))||Ra(i,e)&&Zt(i.prev,i,i.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ra(i,e){return i.x===e.x&&i.y===e.y}function wg(i,e,t,n){let s=al(Zt(i,e,t)),r=al(Zt(i,e,n)),a=al(Zt(t,n,i)),o=al(Zt(t,n,e));return!!(s!==r&&a!==o||s===0&&rl(i,t,e)||r===0&&rl(i,n,e)||a===0&&rl(t,i,n)||o===0&&rl(t,e,n))}function rl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function al(i){return i>0?1:i<0?-1:0}function Hx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&wg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ko(i,e){return Zt(i.prev,i,i.next)<0?Zt(i,e,i.next)>=0&&Zt(i,i.prev,e)>=0:Zt(i,e,i.prev)<0||Zt(i,i.next,e)<0}function Gx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Eg(i,e){let t=cd(i.i,i.x,i.y),n=cd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Em(i,e,t,n){let s=cd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function cd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vx(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ld=class{static triangulate(e,t,n=2){return Ax(e,t,n)}},Hi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Tm(e),Am(n,e);let a=e.length;t.forEach(Tm);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Am(n,t[c]);let o=ld.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Tm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Am(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ks=class i extends lt{constructor(e=new qi([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new ke(s,3)),this.setAttribute("uv",new ke(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Wx,y,_=!1,E,M,v,w;if(p){y=p.getSpacedPoints(h),_=!0,d=!1;let de=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(h,de),M=new P,v=new P,w=new P}d||(g=0,f=0,m=0,x=0);let C=o.extractPoints(l),R=C.shape,N=C.holes;!Hi.isClockWise(R)&&(R=R.reverse());for(let de=0,Ae=N.length;de<Ae;de++){let H=N[de];Hi.isClockWise(H)&&(N[de]=H.reverse())}function F(de){let H=10000000000000001e-36,Z=de[0];for(let $=1;$<=de.length;$++){let xe=$%de.length,fe=de[xe],ye=fe.x-Z.x,_e=fe.y-Z.y,Ge=ye*ye+_e*_e,D=Math.max(Math.abs(fe.x),Math.abs(fe.y),Math.abs(Z.x),Math.abs(Z.y)),Ze=H*D*D;if(Ge<=Ze){de.splice(xe,1),$--;continue}Z=fe}}F(R),N.forEach(F);let W=N.length,q=R;for(let de=0;de<W;de++){let Ae=N[de];R=R.concat(Ae)}function re(de,Ae,H){return Ae||nt("ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(Ae,H)}let U=R.length;function le(de,Ae,H){let Z,$,xe,fe=de.x-Ae.x,ye=de.y-Ae.y,_e=H.x-de.x,Ge=H.y-de.y,D=fe*fe+ye*ye,Ze=fe*Ge-ye*_e;if(Math.abs(Ze)>Number.EPSILON){let ze=Math.sqrt(D),rt=Math.sqrt(_e*_e+Ge*Ge),O=Ae.x-ye/ze,te=Ae.y+fe/ze,se=H.x-Ge/rt,ee=H.y+_e/rt,T=((se-O)*Ge-(ee-te)*_e)/(fe*Ge-ye*_e);Z=O+fe*T-de.x,$=te+ye*T-de.y;let S=Z*Z+$*$;if(S<=2)return new ue(Z,$);xe=Math.sqrt(S/2)}else{let ze=!1;fe>Number.EPSILON?_e>Number.EPSILON&&(ze=!0):fe<-Number.EPSILON?_e<-Number.EPSILON&&(ze=!0):Math.sign(ye)===Math.sign(Ge)&&(ze=!0),ze?(Z=-ye,$=fe,xe=Math.sqrt(D)):(Z=fe,$=ye,xe=Math.sqrt(D/2))}return new ue(Z/xe,$/xe)}let Q=[];for(let de=0,Ae=q.length,H=Ae-1,Z=de+1;de<Ae;de++,H++,Z++)H===Ae&&(H=0),Z===Ae&&(Z=0),Q[de]=le(q[de],q[H],q[Z]);let he=[],Me,Te=Q.concat();for(let de=0,Ae=W;de<Ae;de++){let H=N[de];Me=[];for(let Z=0,$=H.length,xe=$-1,fe=Z+1;Z<$;Z++,xe++,fe++)xe===$&&(xe=0),fe===$&&(fe=0),Me[Z]=le(H[Z],H[xe],H[fe]);he.push(Me),Te=Te.concat(Me)}let Qe;if(g===0)Qe=Hi.triangulateShape(q,N);else{let de=[],Ae=[];for(let H=0;H<g;H++){let Z=H/g,$=f*Math.cos(Z*Math.PI/2),xe=m*Math.sin(Z*Math.PI/2)+x;for(let fe=0,ye=q.length;fe<ye;fe++){let _e=re(q[fe],Q[fe],xe);Ve(_e.x,_e.y,-$),Z===0&&de.push(_e)}for(let fe=0,ye=W;fe<ye;fe++){let _e=N[fe];Me=he[fe];let Ge=[];for(let D=0,Ze=_e.length;D<Ze;D++){let ze=re(_e[D],Me[D],xe);Ve(ze.x,ze.y,-$),Z===0&&Ge.push(ze)}Z===0&&Ae.push(Ge)}}Qe=Hi.triangulateShape(de,Ae)}let ae=Qe.length,Ee=m+x;for(let de=0;de<U;de++){let Ae=d?re(R[de],Te[de],Ee):R[de];_?(v.copy(E.normals[0]).multiplyScalar(Ae.x),M.copy(E.binormals[0]).multiplyScalar(Ae.y),w.copy(y[0]).add(v).add(M),Ve(w.x,w.y,w.z)):Ve(Ae.x,Ae.y,0)}for(let de=1;de<=h;de++)for(let Ae=0;Ae<U;Ae++){let H=d?re(R[Ae],Te[Ae],Ee):R[Ae];_?(v.copy(E.normals[de]).multiplyScalar(H.x),M.copy(E.binormals[de]).multiplyScalar(H.y),w.copy(y[de]).add(v).add(M),Ve(w.x,w.y,w.z)):Ve(H.x,H.y,u/h*de)}for(let de=g-1;de>=0;de--){let Ae=de/g,H=f*Math.cos(Ae*Math.PI/2),Z=m*Math.sin(Ae*Math.PI/2)+x;for(let $=0,xe=q.length;$<xe;$++){let fe=re(q[$],Q[$],Z);Ve(fe.x,fe.y,u+H)}for(let $=0,xe=N.length;$<xe;$++){let fe=N[$];Me=he[$];for(let ye=0,_e=fe.length;ye<_e;ye++){let Ge=re(fe[ye],Me[ye],Z);_?Ve(Ge.x,Ge.y+y[h-1].y,y[h-1].x+H):Ve(Ge.x,Ge.y,u+H)}}}Fe(),Be();function Fe(){let de=s.length/3;if(d){let Ae=0,H=U*Ae;for(let Z=0;Z<ae;Z++){let $=Qe[Z];vt($[2]+H,$[1]+H,$[0]+H)}Ae=h+g*2,H=U*Ae;for(let Z=0;Z<ae;Z++){let $=Qe[Z];vt($[0]+H,$[1]+H,$[2]+H)}}else{for(let Ae=0;Ae<ae;Ae++){let H=Qe[Ae];vt(H[2],H[1],H[0])}for(let Ae=0;Ae<ae;Ae++){let H=Qe[Ae];vt(H[0]+U*h,H[1]+U*h,H[2]+U*h)}}n.addGroup(de,s.length/3-de,0)}function Be(){let de=s.length/3,Ae=0;Se(q,Ae),Ae+=q.length;for(let H=0,Z=N.length;H<Z;H++){let $=N[H];Se($,Ae),Ae+=$.length}n.addGroup(de,s.length/3-de,1)}function Se(de,Ae){let H=de.length;for(;--H>=0;){let Z=H,$=H-1;$<0&&($=de.length-1);for(let xe=0,fe=h+g*2;xe<fe;xe++){let ye=U*xe,_e=U*(xe+1),Ge=Ae+Z+ye,D=Ae+$+ye,Ze=Ae+$+_e,ze=Ae+Z+_e;je(Ge,D,Ze,ze)}}}function Ve(de,Ae,H){c.push(de),c.push(Ae),c.push(H)}function vt(de,Ae,H){tt(de),tt(Ae),tt(H);let Z=s.length/3,$=b.generateTopUV(n,s,Z-3,Z-2,Z-1);ht($[0]),ht($[1]),ht($[2])}function je(de,Ae,H,Z){tt(de),tt(Ae),tt(Z),tt(Ae),tt(H),tt(Z);let $=s.length/3,xe=b.generateSideWallUV(n,s,$-6,$-3,$-2,$-1);ht(xe[0]),ht(xe[1]),ht(xe[3]),ht(xe[1]),ht(xe[2]),ht(xe[3])}function tt(de){s.push(c[de*3+0]),s.push(c[de*3+1]),s.push(c[de*3+2])}function ht(de){r.push(de.x),r.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return qx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Cl[s.type]().fromJSON(s)),new i(n,e.options)}},Wx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ue(r,a),new ue(o,c),new ue(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ue(a,1-c),new ue(l,1-u),new ue(d,1-m),new ue(x,1-p)]:[new ue(o,1-c),new ue(h,1-u),new ue(f,1-m),new ue(g,1-p)]}};function qx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Mr=class i extends El{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Sr=class i extends lt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ft(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new P,d=new ue,f=new P,m=new P,x=new P,g=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let b=0;b<=t;b++){let y=n+b*h*s,_=Math.sin(y),E=Math.cos(y);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*_,u.y=e[M].y,u.z=e[M].x*E,a.push(u.x,u.y,u.z),d.x=b/t,d.y=M/(e.length-1),o.push(d.x,d.y);let v=c[3*M+0]*_,w=c[3*M+1],C=c[3*M+0]*E;l.push(v,w,C)}}for(let b=0;b<t;b++)for(let y=0;y<e.length-1;y++){let _=y+b*e.length,E=_,M=_+e.length,v=_+e.length+1,w=_+1;r.push(E,M,w),r.push(v,w,M)}this.setIndex(r),this.setAttribute("position",new ke(a,3)),this.setAttribute("uv",new ke(o,2)),this.setAttribute("normal",new ke(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var gn=class i extends lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let b=p*d-a;for(let y=0;y<l;y++){let _=y*u-r;m.push(_,-b,0),x.push(0,0,1),g.push(y/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let y=b+l*p,_=b+l*(p+1),E=b+1+l*(p+1),M=b+1+l*p;f.push(y,_,M),f.push(_,E,M)}this.setIndex(f),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var zo=class i extends lt{constructor(e=new qi([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(r,3)),this.setAttribute("uv",new ke(a,2));function l(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,m=d.holes;Hi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let b=m[g];Hi.isClockWise(b)===!0&&(m[g]=b.reverse())}let x=Hi.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let b=m[g];f=f.concat(b)}for(let g=0,p=f.length;g<p;g++){let b=f[g];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let g=0,p=x.length;g<p;g++){let b=x[g],y=b[0]+u,_=b[1]+u,E=b[2]+u;n.push(y,_,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Xx(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Xx(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ps=class i extends lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new P,d=new P,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let b=[],y=p/n,_=a+y*o,E=e*Math.cos(_),M=Math.sqrt(e*e-E*E),v=0;p===0&&a===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let C=w/t,R=s+C*r;u.x=-M*Math.cos(R),u.y=E,u.z=M*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(C+v,1-y),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let y=h[p][b+1],_=h[p][b],E=h[p+1][b],M=h[p+1][b+1];(p!==0||a>0)&&f.push(y,_,M),(p!==n-1||c<Math.PI)&&f.push(_,E,M)}this.setIndex(f),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bn=class i extends lt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new P,f=new P,m=new P;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let p=0;p<=s;p++){let b=p/s*r;f.x=(e+t*Math.cos(g))*Math.cos(b),f.y=(e+t*Math.cos(g))*Math.sin(b),f.z=t*Math.sin(g),l.push(f.x,f.y,f.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(p/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let p=(s+1)*x+g-1,b=(s+1)*(x-1)+g-1,y=(s+1)*(x-1)+g,_=(s+1)*x+g;c.push(p,b,_),c.push(b,y,_)}this.setIndex(c),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ai=class i extends lt{constructor(e=new No(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,c=new P,l=new ue,h=new P,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(f,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),b(),p()}function g(y){h=e.getPointAt(y/t,h);let _=a.normals[y],E=a.binormals[y];for(let M=0;M<=s;M++){let v=M/s*Math.PI*2,w=Math.sin(v),C=-Math.cos(v);c.x=C*_.x+w*E.x,c.y=C*_.y+w*E.y,c.z=C*_.z+w*E.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let E=(s+1)*(y-1)+(_-1),M=(s+1)*y+(_-1),v=(s+1)*y+_,w=(s+1)*(y-1)+_;m.push(E,M,w),m.push(M,v,w)}}function b(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)l.x=y/t,l.y=_/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Cl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Lr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Rm(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Rm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Dn(i){let e={};for(let t=0;t<i.length;t++){let n=Lr(i[t]);for(let s in n)e[s]=n[s]}return e}function Rm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var Tg={clone:Lr,merge:Dn},Kx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends Pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kx,this.fragmentShader=Yx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lr(e.uniforms),this.uniformsGroups=jx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Il=class extends Xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dt=class extends Pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nc,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yt=class extends Dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return pi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){pi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Xi=class extends Pn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nc,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=Gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ll=class extends Pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dl=class extends Pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ns(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ho(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Jx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Cm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Zx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var ji=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nl=class extends ji{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:id,endingEnd:id}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sd:r=e,o=2*t-n;break;case rd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case sd:a=e,c=2*n-t;break;case rd:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,b=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*x+.5*m,_=f*g-f*x;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+b*a[l+E]+y*a[c+E]+_*a[u+E];return r}},Fl=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Ul=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ol=class extends ji{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),x=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*m;return r}let d=o*2,f=e-1;for(let m=0;m!==o;++m){let x=a[l+m],g=a[c+m],p=f*d+m*2,b=u[p],y=u[p+1],_=e*d+m*2,E=h[_],M=h[_+1],v=Qx(n,t,b,E,s);r[m]=Ag(v,x,y,M,g)}return r}};function Ag(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function $x(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Qx(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ag(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=$x(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ns(t,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ns(e.times,Array),values:Ns(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ho(e.settings)&&(n.settings={inTangents:Ns(e.settings.inTangents,Array),outTangents:Ns(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ol(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ur:t=this.InterpolantFactoryMethodDiscrete;break;case dr:t=this.InterpolantFactoryMethodLinear;break;case hl:t=this.InterpolantFactoryMethodSmooth;break;case nd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return dr;case this.InterpolantFactoryMethodSmooth:return hl;case this.InterpolantFactoryMethodBezier:return nd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ho(this.settings)&&(Pm(this.settings.inTangents,e),Pm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ho(this.settings)&&(Im(this.settings.inTangents,e),Im(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){nt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){nt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Ob(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){nt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ho(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Im(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=dr;var ms=class extends Kn{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=ur;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};Ho.prototype.ValueTypeName="color";var gs=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};gs.prototype.ValueTypeName="number";var kl=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)mt.slerpFlat(r,0,a,l-o,a,l,c);return r}},bs=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}};bs.prototype.ValueTypeName="quaternion";bs.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Kn{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=ur;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};Bs.prototype.ValueTypeName="vector";var Go=class{constructor(e="",t=-1,n=[],s=og){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Pi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(tv(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Kn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Jx(c);c=Cm(c,1,h),l=Cm(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new gs(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ev(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gs;case"vector":case"vector2":case"vector3":case"vector4":return Bs;case"color":return Ho;case"quaternion":return bs;case"bool":case"boolean":return ms;case"string":return xs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function tv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ev(i.type);if(i.times===void 0){let n=[],s=[];Zx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ho(i.settings)&&(t.settings={inTangents:Ns(i.settings.inTangents,Float32Array),outTangents:Ns(i.settings.outTangents,Float32Array)}),t}var Gi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Lm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Lm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Lm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Bl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rg=new Bl,Ki=class{constructor(e){this.manager=e!==void 0?e:Rg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var cs={},hd=class extends Error{constructor(e,t){super(e),this.response=t}},Ca=class extends Ki{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Gi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(cs[e]!==void 0){cs[e].push({onLoad:t,onProgress:n,onError:s});return}cs[e]=[],cs[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=cs[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,g=new ReadableStream({start(p){b();function b(){u.read().then(({done:y,value:_})=>{if(y)p.close();else{x+=_.byteLength;let E=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let M=0,v=h.length;M<v;M++){let w=h[M];w.onProgress&&w.onProgress(E)}p.enqueue(_),b()}},y=>{p.error(y)})}}});return new Response(g)}else throw new hd(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Gi.add(`file:${e}`,l);let h=cs[e];delete cs[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=cs[e];if(h===void 0)throw this.manager.itemError(e),l;delete cs[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ua=new WeakMap,zl=class extends Ki{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Gi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ua.get(a);u===void 0&&(u=[],ua.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=xa("img");function c(){h(),t&&t(this);let u=ua.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}ua.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Gi.remove(`image:${e}`);let d=ua.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}ua.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Gi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var wr=class extends Ki{constructor(e){super(e)}load(e,t,n,s){let r=new fn,a=new zl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Er=class extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Tr=class extends Er{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qu=new Oe,Dm=new P,Nm=new P,Pa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Dm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dm),Nm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Qu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Qu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ba||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Qu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ol=new P,cl=new mt,zi=new P,Vo=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ol,cl,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,cl,zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ol,cl,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,cl,zi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ds=new P,Fm=new ue,Um=new ue,sn=class extends Vo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z)}getViewSize(e,t){return this.getViewBounds(e,Fm,Um),t.subVectors(Um,Fm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ud=class extends Pa{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=fr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Wo=class extends Er{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ud}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},dd=class extends Pa{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},qo=class extends Er{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new dd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Yn=class extends Vo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fd=class extends Pa{constructor(){super(new Yn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gi=class extends Er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new fd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var vs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},_s=class extends lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ed=new WeakMap,Xo=class extends Ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Gi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{ed.has(a)===!0?(s&&s(ed.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Gi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ed.set(c,l),Gi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Gi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var da=-90,fa=1,Ia=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(da,fa,e,t);s.layers=this.layers,this.add(s);let r=new sn(da,fa,e,t);r.layers=this.layers,this.add(r);let a=new sn(da,fa,e,t);a.layers=this.layers,this.add(a);let o=new sn(da,fa,e,t);o.layers=this.layers,this.add(o);let c=new sn(da,fa,e,t);c.layers=this.layers,this.add(c);let l=new sn(da,fa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Hl=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Xd="\\[\\]\\.:\\/",nv=new RegExp("["+Xd+"]","g"),jd="[^"+Xd+"]",iv="[^"+Xd.replace("\\.","")+"]",sv=/((?:WC+[\/:])*)/.source.replace("WC",jd),rv=/(WCOD+)?/.source.replace("WCOD",iv),av=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jd),ov=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jd),cv=new RegExp("^"+sv+rv+av+ov+"$"),lv=["material","materials","bones","map"],ll=["__proto__","constructor","prototype"],pd=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nv,"")}static parseTrackName(e){let t=cv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(ll.includes(n)||ll.includes(t.objectIndex)||ll.includes(s)||ll.includes(r)){nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=pd;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hw=new Float32Array(1);var md=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var ls=hv();function hv(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function uv(i){Math.abs(i)>65504&&Ke("DataUtils.toHalfFloat(): Value out of range."),i=ft(i,-65504,65504),ls.floatView[0]=i;let e=ls.uint32View[0],t=e>>23&511;return ls.baseTable[t]+((e&8388607)>>ls.shiftTable[t])}function dv(i){let e=i>>10;return ls.uint32View[0]=ls.mantissaTable[ls.offsetTable[e]+(i&1023)]+ls.exponentTable[e],ls.floatView[0]}var La=class{static toHalfFloat(e){return uv(e)}static fromHalfFloat(e){return dv(e)}};function Kd(i,e,t,n){let s=fv(n);switch(t){case Dd:return i*e;case jl:return i*e/s.components*s.byteLength;case Kl:return i*e/s.components*s.byteLength;case Gs:return i*e*2/s.components*s.byteLength;case Yl:return i*e*2/s.components*s.byteLength;case Nd:return i*e*3/s.components*s.byteLength;case Gn:return i*e*4/s.components*s.byteLength;case Jl:return i*e*4/s.components*s.byteLength;case Yo:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zo:case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $l:case eh:return Math.max(i,16)*Math.max(e,8)/4;case Zl:case Ql:return Math.max(i,8)*Math.max(e,8)/2;case th:case nh:case sh:case rh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ih:case Qo:case ah:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ch:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case uh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ph:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case mh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case gh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _h:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yh:case Mh:case Sh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wh:case Eh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ec:case Th:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fv(i){switch(i){case Jn:case Cd:return{byteLength:1,components:1};case Ua:case Pd:case xn:return{byteLength:2,components:1};case ql:case Xl:return{byteLength:2,components:4};case Ri:case Wl:case Ln:return{byteLength:4,components:1};case Id:case Ld:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jg(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mv(i){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let x=d[f],g=d[m];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,d[f]=g)}d.length=f+1;for(let m=0,x=d.length;m<x;m++){let g=d[m];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var gv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bv=`#ifdef USE_ALPHAHASH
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
#endif`,xv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_v=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mv=`#ifdef USE_AOMAP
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
#endif`,Sv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wv=`#ifdef USE_BATCHING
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
#endif`,Ev=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Av=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cv=`#ifdef USE_IRIDESCENCE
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
#endif`,Pv=`#ifdef USE_BUMPMAP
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
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bv=`#define PI 3.141592653589793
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
} // validated`,zv=`vec3 transformedNormal = objectNormal;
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
#endif`,Hv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jv=`#ifdef USE_ENVMAP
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
#endif`,Kv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yv=`#ifdef USE_ENVMAP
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
#endif`,Jv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zv=`#ifdef USE_ENVMAP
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
#endif`,$v=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n_=`#ifdef USE_GRADIENTMAP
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
}`,i_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,o_=`#ifdef USE_ANISOTROPY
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
#endif`,c_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d_=`PhysicalMaterial material;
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
#endif`,f_=`uniform sampler2D dfgLUT;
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
}`,p_=`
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
#endif`,m_=`#if defined( RE_IndirectDiffuse )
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
#endif`,g_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,x_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E_=`#if defined( USE_POINTS_UV )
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
#endif`,T_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C_=`#if defined( USE_MORPHCOLORS )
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
#endif`,P_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`#ifdef USE_MORPHTARGETS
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
#endif`,L_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,k_=`#ifdef USE_NORMALMAP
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
#endif`,B_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ey=`float getShadowMask() {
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
}`,ty=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ny=`#ifdef USE_SKINNING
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
#endif`,iy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sy=`#ifdef USE_SKINNING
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
#endif`,ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ay=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ly=`#ifdef USE_TRANSMISSION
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
#endif`,hy=`#ifdef USE_TRANSMISSION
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,my=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gy=`uniform sampler2D t2D;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`uniform float backgroundBlurriness;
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_y=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`#include <common>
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
}`,My=`#if DEPTH_PACKING == 3200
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
}`,Sy=`#define DISTANCE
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
}`,wy=`#define DISTANCE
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ty=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`uniform float scale;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Cy=`#include <common>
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
}`,Py=`uniform vec3 diffuse;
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
}`,Iy=`#define LAMBERT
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
}`,Ly=`#define LAMBERT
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
}`,Dy=`#define MATCAP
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
}`,Ny=`#define MATCAP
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
}`,Fy=`#define NORMAL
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
}`,Uy=`#define NORMAL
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
}`,Oy=`#define PHONG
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
}`,ky=`#define PHONG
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
}`,By=`#define STANDARD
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
}`,zy=`#define STANDARD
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
}`,Hy=`#define TOON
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
}`,Gy=`#define TOON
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
}`,Vy=`uniform float size;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,qy=`#include <common>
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
}`,Xy=`uniform vec3 color;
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
}`,jy=`uniform float rotation;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:gv,alphahash_pars_fragment:bv,alphamap_fragment:xv,alphamap_pars_fragment:vv,alphatest_fragment:_v,alphatest_pars_fragment:yv,aomap_fragment:Mv,aomap_pars_fragment:Sv,batching_pars_vertex:wv,batching_vertex:Ev,begin_vertex:Tv,beginnormal_vertex:Av,bsdfs:Rv,iridescence_fragment:Cv,bumpmap_pars_fragment:Pv,clipping_planes_fragment:Iv,clipping_planes_pars_fragment:Lv,clipping_planes_pars_vertex:Dv,clipping_planes_vertex:Nv,color_fragment:Fv,color_pars_fragment:Uv,color_pars_vertex:Ov,color_vertex:kv,common:Bv,defaultnormal_vertex:zv,displacementmap_pars_vertex:Hv,displacementmap_vertex:Gv,emissivemap_fragment:Vv,emissivemap_pars_fragment:Wv,colorspace_fragment:qv,colorspace_pars_fragment:Xv,envmap_fragment:jv,envmap_common_pars_fragment:Kv,envmap_pars_fragment:Yv,envmap_pars_vertex:Jv,envmap_physical_pars_fragment:o_,envmap_vertex:Zv,fog_vertex:$v,fog_pars_vertex:Qv,fog_fragment:e_,fog_pars_fragment:t_,gradientmap_pars_fragment:n_,lightmap_pars_fragment:i_,lights_lambert_fragment:s_,lights_lambert_pars_fragment:r_,lights_pars_begin:a_,lights_toon_fragment:c_,lights_toon_pars_fragment:l_,lights_phong_fragment:h_,lights_phong_pars_fragment:u_,lights_physical_fragment:d_,lights_physical_pars_fragment:f_,lights_fragment_begin:p_,lights_fragment_maps:m_,lights_fragment_end:g_,lightprobes_pars_fragment:b_,logdepthbuf_fragment:x_,logdepthbuf_pars_fragment:v_,logdepthbuf_pars_vertex:__,logdepthbuf_vertex:y_,map_fragment:M_,map_pars_fragment:S_,map_particle_fragment:w_,map_particle_pars_fragment:E_,metalnessmap_fragment:T_,metalnessmap_pars_fragment:A_,morphinstance_vertex:R_,morphcolor_vertex:C_,morphnormal_vertex:P_,morphtarget_pars_vertex:I_,morphtarget_vertex:L_,normal_fragment_begin:D_,normal_fragment_maps:N_,normal_pars_fragment:F_,normal_pars_vertex:U_,normal_vertex:O_,normalmap_pars_fragment:k_,clearcoat_normal_fragment_begin:B_,clearcoat_normal_fragment_maps:z_,clearcoat_pars_fragment:H_,iridescence_pars_fragment:G_,opaque_fragment:V_,packing:W_,premultiplied_alpha_fragment:q_,project_vertex:X_,dithering_fragment:j_,dithering_pars_fragment:K_,roughnessmap_fragment:Y_,roughnessmap_pars_fragment:J_,shadowmap_pars_fragment:Z_,shadowmap_pars_vertex:$_,shadowmap_vertex:Q_,shadowmask_pars_fragment:ey,skinbase_vertex:ty,skinning_pars_vertex:ny,skinning_vertex:iy,skinnormal_vertex:sy,specularmap_fragment:ry,specularmap_pars_fragment:ay,tonemapping_fragment:oy,tonemapping_pars_fragment:cy,transmission_fragment:ly,transmission_pars_fragment:hy,uv_pars_fragment:uy,uv_pars_vertex:dy,uv_vertex:fy,worldpos_vertex:py,background_vert:my,background_frag:gy,backgroundCube_vert:by,backgroundCube_frag:xy,cube_vert:vy,cube_frag:_y,depth_vert:yy,depth_frag:My,distance_vert:Sy,distance_frag:wy,equirect_vert:Ey,equirect_frag:Ty,linedashed_vert:Ay,linedashed_frag:Ry,meshbasic_vert:Cy,meshbasic_frag:Py,meshlambert_vert:Iy,meshlambert_frag:Ly,meshmatcap_vert:Dy,meshmatcap_frag:Ny,meshnormal_vert:Fy,meshnormal_frag:Uy,meshphong_vert:Oy,meshphong_frag:ky,meshphysical_vert:By,meshphysical_frag:zy,meshtoon_vert:Hy,meshtoon_frag:Gy,points_vert:Vy,points_frag:Wy,shadow_vert:qy,shadow_frag:Xy,sprite_vert:jy,sprite_frag:Ky},ac=class extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new To(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new Xt({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Rr});r.uniforms.tEquirect.value=t;let a=new et(s,r),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=an),new Ia(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ph=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ia(1,10,null),this._boxMesh=new et(new mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ys||e.mapping===zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ih(i,e,t){return new ac(i,{minFilter:bi,generateMipmaps:e,type:xn,colorSpace:Mn,depthBuffer:t})}function Ba(i,e,t){return new Xt({name:i,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:En,blending:Rr,depthTest:!1,depthWrite:!1})}function Cg(i){return Ba(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pg(i){return Ba(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Yy=256,Ig=256,Jy=512,Zd=class{constructor(e){this._cubeMapGenerator=new Ph(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ic(6/r),16),Yy),o=Math.min(2*a,Ig),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ih(a,!1,!1),n.texture.minFilter=an);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Zy());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ys||e.mapping===zs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ic(s),Ig),Jy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ih(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Zy(){return Ba("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var De={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Qi={basic:{uniforms:Dn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Dn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Dn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Dn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Dn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Le(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Dn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Dn([De.points,De.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Dn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Dn([De.common,De.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Dn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Dn([De.sprite,De.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:Dn([De.common,De.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:Dn([De.lights,De.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Qi.physical={uniforms:Dn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Rh={r:0,b:0,g:0},$y=new Oe,Zg=new ct;Zg.set(-1,0,0,0,1,0,0,0,1);function Qy(i,e,t,n,s,r){let a=new Le(0),o=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,m=null;function x(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let v=M.mapping;(v===ys||v===zs||v===Hs||v===jo)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(E):M=e.get(M)}return M}function g(E){let M=E.background,v=f.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(E,v));let w=E.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==w){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new Zd(i)),v.renderTarget=m.fromTexture(M,w,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function p(E){let M=!1,v=x(E);v===null?y(a,o):v&&v.isColor&&(y(v,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(E,M){let v=x(M);v&&v.isCubeTexture?(l===void 0&&(l=new et(new mi(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:Lr(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4($y.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Zg),l.material.toneMapped=gt.getTransfer(v.colorSpace)!==Lt,(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new et(new gn(2,2),new Xt({name:"BackgroundMaterial",uniforms:Lr(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=gt.getTransfer(v.colorSpace)!==Lt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function y(E,M){E.getRGB(Rh,qd(i)),t.buffers.color.setClear(Rh.r,Rh.g,Rh.b,M,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,y(a,o)},render:p,addToRenderList:b,dispose:_}}function e1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(N,B,F,W,q){let re=!1,U=u(N,W,F,B);r!==U&&(r=U,l(r.object)),re=f(N,W,F,q),re&&m(N,W,F,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(re||a)&&(a=!1,_(N,B,F,W),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,B,F,W){let q=W.wireframe===!0,re=n[B.id];re===void 0&&(re={},n[B.id]=re);let U=N.isInstancedMesh===!0?N.id:0,le=re[U];le===void 0&&(le={},re[U]=le);let Q=le[F.id];Q===void 0&&(Q={},le[F.id]=Q);let he=Q[q];return he===void 0&&(he=d(c()),Q[q]=he),he}function d(N){let B=[],F=[],W=[];for(let q=0;q<t;q++)B[q]=0,F[q]=0,W[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:F,attributeDivisors:W,object:N,attributes:{},index:null}}function f(N,B,F,W){let q=r.attributes,re=B.attributes,U=0,le=F.getAttributes();for(let Q in le)if(le[Q].location>=0){let Me=q[Q],Te=re[Q];if(Te===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(Te=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(Te=N.instanceColor)),Me===void 0||Me.attribute!==Te||Te&&Me.data!==Te.data)return!0;U++}return r.attributesNum!==U||r.index!==W}function m(N,B,F,W){let q={},re=B.attributes,U=0,le=F.getAttributes();for(let Q in le)if(le[Q].location>=0){let Me=re[Q];Me===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(Me=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(Me=N.instanceColor));let Te={};Te.attribute=Me,Me&&Me.data&&(Te.data=Me.data),q[Q]=Te,U++}r.attributes=q,r.attributesNum=U,r.index=W}function x(){let N=r.newAttributes;for(let B=0,F=N.length;B<F;B++)N[B]=0}function g(N){p(N,0)}function p(N,B){let F=r.newAttributes,W=r.enabledAttributes,q=r.attributeDivisors;F[N]=1,W[N]===0&&(i.enableVertexAttribArray(N),W[N]=1),q[N]!==B&&(i.vertexAttribDivisor(N,B),q[N]=B)}function b(){let N=r.newAttributes,B=r.enabledAttributes;for(let F=0,W=B.length;F<W;F++)B[F]!==N[F]&&(i.disableVertexAttribArray(F),B[F]=0)}function y(N,B,F,W,q,re,U){U===!0?i.vertexAttribIPointer(N,B,F,q,re):i.vertexAttribPointer(N,B,F,W,q,re)}function _(N,B,F,W){x();let q=W.attributes,re=F.getAttributes(),U=B.defaultAttributeValues;for(let le in re){let Q=re[le];if(Q.location>=0){let he=q[le];if(he===void 0&&(le==="instanceMatrix"&&N.instanceMatrix&&(he=N.instanceMatrix),le==="instanceColor"&&N.instanceColor&&(he=N.instanceColor)),he!==void 0){let Me=he.normalized,Te=he.itemSize,Qe=e.get(he);if(Qe===void 0)continue;let ae=Qe.buffer,Ee=Qe.type,Fe=Qe.bytesPerElement,Be=Ee===i.INT||Ee===i.UNSIGNED_INT||he.gpuType===Wl;if(he.isInterleavedBufferAttribute){let Se=he.data,Ve=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,vt=he.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let je=0;je<Q.locationSize;je++)p(Q.location+je,Se.meshPerAttribute);N.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let je=0;je<Q.locationSize;je++)g(Q.location+je);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let je=0;je<Q.locationSize;je++)y(Q.location+je,Te/Q.locationSize,Ee,Me,Ve*Fe,(vt+Te/Q.locationSize*je)*Fe,Be)}else{if(he.isInstancedBufferAttribute){for(let Se=0;Se<Q.locationSize;Se++)p(Q.location+Se,he.meshPerAttribute);N.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Se=0;Se<Q.locationSize;Se++)g(Q.location+Se);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Se=0;Se<Q.locationSize;Se++)y(Q.location+Se,Te/Q.locationSize,Ee,Me,Te*Fe,Te/Q.locationSize*Se*Fe,Be)}}else if(U!==void 0){let Me=U[le];if(Me!==void 0)switch(Me.length){case 2:i.vertexAttrib2fv(Q.location,Me);break;case 3:i.vertexAttrib3fv(Q.location,Me);break;case 4:i.vertexAttrib4fv(Q.location,Me);break;default:i.vertexAttrib1fv(Q.location,Me)}}}}b()}function E(){C();for(let N in n){let B=n[N];for(let F in B){let W=B[F];for(let q in W){let re=W[q];for(let U in re)h(re[U].object),delete re[U];delete W[q]}}delete n[N]}}function M(N){if(n[N.id]===void 0)return;let B=n[N.id];for(let F in B){let W=B[F];for(let q in W){let re=W[q];for(let U in re)h(re[U].object),delete re[U];delete W[q]}}delete n[N.id]}function v(N){for(let B in n){let F=n[B];for(let W in F){let q=F[W];if(q[N.id]===void 0)continue;let re=q[N.id];for(let U in re)h(re[U].object),delete re[U];delete q[N.id]}}}function w(N){for(let B in n){let F=n[B],W=N.isInstancedMesh===!0?N.id:0,q=F[W];if(q!==void 0){for(let re in q){let U=q[re];for(let le in U)h(U[le].object),delete U[le];delete q[re]}delete F[W],Object.keys(F).length===0&&delete n[B]}}}function C(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function t1(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function n1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Gn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let w=v===xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Jn&&v!==Ln&&!w&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:_,maxSamples:E,samples:M}}function i1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ai,o=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let b=r?0:n,y=b*4,_=p.clippingState||null;c.value=_,_=h(m,d,y,f);for(let E=0;E!==y;++E)_[E]=t[E];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=f;y!==x;++y,_+=4)a.copy(u[y]).applyMatrix4(b,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Lg=256,s1=3,r1=20,$g=256,Qg=16,a1=3,o1=new P,c1=new Le,Vs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ph(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=o1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(c1));let g=new Ia(n,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lg,ic(e))}_fromTexture(e,t){e.mapping===ys||e.mapping===zs?this._setSize(e.image.length===0?Lg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ih(e,!1,!1),n=Math.log2(e)-s1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ih(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=l1(),this._integrationMaterial=h1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Qg);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-a1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/($g*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=u1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function l1(){return Ba("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$g}u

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
	`)}function h1(){return Ba("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qg}},`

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
	`)}function u1(){return Ba("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r1}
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
	`)}function d1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Hs||f===jo)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new ac(m.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Hs||f===jo,x=f===ys||f===zs;if(m||x){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Vs(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let b=d.image;return m&&b&&b.height>0||x&&b&&c(b)?(n===null&&(n=new Vs(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Hs?d.mapping=ys:f===jo&&(d.mapping=zs),d}function c(d){let f=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function l(d){let f=d.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function f1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&pi("WebGLRenderer: "+n+" extension not supported."),s}}}function p1(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function u(m){let x=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let b=x!==null?x.count:g.count-1,y=g.count>=65535?gr:mr,_=new y(Math.ceil(b/3)*6,1),E=_.array;if(x!==null){let v=x.array;p=x.version;for(let w=0,C=0;w<b;w+=3){let R=v[w+0],N=v[w+1],B=v[w+2];E[C++]=R,E[C++]=N,E[C++]=N,E[C++]=B,E[C++]=B,E[C++]=R}}else{p=g.version;for(let v=0,w=0;v<b;v+=3){let C=v+0,R=v+1,N=v+2;E[w++]=C,E[w++]=R,E[w++]=R,E[w++]=N,E[w++]=N,E[w++]=C}}_.version=p;let M=r.get(m);M&&e.remove(M),r.set(m,_)}function d(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function m1(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function g1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function b1(i,e,t){let n=new WeakMap,s=new bt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let C=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*E*4*u),v=new xo(M,_,E,u);v.type=Ln,v.needsUpdate=!0;let w=y*4;for(let R=0;R<u;R++){let N=g[R],B=p[R],F=b[R],W=_*E*4*R;for(let q=0;q<N.count;q++){let re=q*w;f===!0&&(s.fromBufferAttribute(N,q),M[W+re+0]=s.x,M[W+re+1]=s.y,M[W+re+2]=s.z,M[W+re+3]=0),m===!0&&(s.fromBufferAttribute(B,q),M[W+re+4]=s.x,M[W+re+5]=s.y,M[W+re+6]=s.z,M[W+re+7]=0),x===!0&&(s.fromBufferAttribute(F,q),M[W+re+8]=s.x,M[W+re+9]=s.y,M[W+re+10]=s.z,M[W+re+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new ue(_,E)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function x1(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var v1={[yd]:"LINEAR_TONE_MAPPING",[Md]:"REINHARD_TONE_MAPPING",[Sd]:"CINEON_TONE_MAPPING",[wd]:"ACES_FILMIC_TONE_MAPPING",[Td]:"AGX_TONE_MAPPING",[Ad]:"NEUTRAL_TONE_MAPPING",[Ed]:"CUSTOM_TONE_MAPPING"};function _1(i,e,t,n,s,r){let a=new Gt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new lt;h.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ke([0,2,0,0,2,0],2));let u=new Il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new et(h,u),f=new Yn(-1,1,1,-1,0,1),m=null,x=null,g=!1,p,b=null,y=[],_=!1,E=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),c!==null&&c.setSize(M,v);for(let w=0;w<y.length;w++){let C=y[w];C.setSize&&C.setSize(M,v)}},this.setEffects=function(M){y=M,_=y.length>0&&y[0].isRenderPass===!0;let v=a.width,w=a.height;y.length>0&&o===null&&(o=new Gt(v,w,{type:xn,depthBuffer:!1,stencilBuffer:!1}),c=new Gt(v,w,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&y.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new fs(v,w),r===!0&&(l.format=Ji,l.type=Ir)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<y.length;R++){let N=y[R];N.setSize&&N.setSize(v,w),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(M,v){if(g||M.toneMapping===oi&&y.length===0)return!1;if(b=v,v!==null){let w=v.width,C=v.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return _===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=oi,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=p,g=!0;let v=performance.now(),w=(v-E)/1e3;E=v;let C=a,R=o;for(let N=0;N<y.length;N++){let B=y[N];B.enabled!==!1&&(B.render(M,R,C,w),B.needsSwap!==!1&&(C=R,R=R===o?c:o))}if(m!==M.outputColorSpace||x!==M.toneMapping){m=M.outputColorSpace,x=M.toneMapping,u.defines={},gt.getTransfer(m)===Lt&&(u.defines.SRGB_TRANSFER="");let N=v1[x];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(b),M.render(d,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var e0=new fn,t0=new fs(1,1),n0=new Ao(1),i0=new xo,s0=new yl,r0=new To,Dg=[],Ng=[],Fg=new Float32Array(16),Ug=new Float32Array(9),Og=new Float32Array(4);function za(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Dg[s];if(r===void 0&&(r=new Float32Array(s),Dg[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Dh(i,e){let t=Ng[e];t===void 0&&(t=new Int32Array(e),Ng[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function y1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function M1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function w1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function E1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,n))return;Og.set(n),i.uniformMatrix2fv(this.addr,!1,Og),_n(t,n)}}function T1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,n))return;Ug.set(n),i.uniformMatrix3fv(this.addr,!1,Ug),_n(t,n)}}function A1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,n))return;Fg.set(n),i.uniformMatrix4fv(this.addr,!1,Fg),_n(t,n)}}function R1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function P1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function I1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function L1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function D1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function N1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function F1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function Nh(i){return i.version===0&&(i.compareFunction=kd,i.needsUpdate=!0),i}function U1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nh(t0):r=e0,t.setTexture2D(e||r,s)}function O1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||s0,s)}function k1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nh(n0):r=r0,t.setTextureCube(e||r,s)}function B1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||i0,s)}function z1(i){switch(i){case 5126:return y1;case 35664:return M1;case 35665:return S1;case 35666:return w1;case 35674:return E1;case 35675:return T1;case 35676:return A1;case 5124:case 35670:return R1;case 35667:case 35671:return C1;case 35668:case 35672:return P1;case 35669:case 35673:return I1;case 5125:return L1;case 36294:return D1;case 36295:return N1;case 36296:return F1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return O1;case 35680:case 36300:case 36308:case 36293:return k1;case 36289:case 36303:case 36311:case 36292:return B1}}function H1(i,e){i.uniform1fv(this.addr,e)}function G1(i,e){let t=za(e,this.size,2);i.uniform2fv(this.addr,t)}function V1(i,e){let t=za(e,this.size,3);i.uniform3fv(this.addr,t)}function W1(i,e){let t=za(e,this.size,4);i.uniform4fv(this.addr,t)}function q1(i,e){let t=za(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function X1(i,e){let t=za(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function j1(i,e){let t=za(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function K1(i,e){i.uniform1iv(this.addr,e)}function Y1(i,e){i.uniform2iv(this.addr,e)}function J1(i,e){i.uniform3iv(this.addr,e)}function Z1(i,e){i.uniform4iv(this.addr,e)}function $1(i,e){i.uniform1uiv(this.addr,e)}function Q1(i,e){i.uniform2uiv(this.addr,e)}function eM(i,e){i.uniform3uiv(this.addr,e)}function tM(i,e){i.uniform4uiv(this.addr,e)}function nM(i,e,t){let n=this.cache,s=e.length,r=Dh(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Nh(t0):a=e0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function iM(i,e,t){let n=this.cache,s=e.length,r=Dh(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||s0,r[a])}function sM(i,e,t){let n=this.cache,s=e.length,r=Dh(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Nh(n0):a=r0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function rM(i,e,t){let n=this.cache,s=e.length,r=Dh(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||i0,r[a])}function aM(i){switch(i){case 5126:return H1;case 35664:return G1;case 35665:return V1;case 35666:return W1;case 35674:return q1;case 35675:return X1;case 35676:return j1;case 5124:case 35670:return K1;case 35667:case 35671:return Y1;case 35668:case 35672:return J1;case 35669:case 35673:return Z1;case 5125:return $1;case 36294:return Q1;case 36295:return eM;case 36296:return tM;case 35678:case 36198:case 36298:case 36306:case 35682:return nM;case 35679:case 36299:case 36307:return iM;case 35680:case 36300:case 36308:case 36293:return sM;case 36289:case 36303:case 36311:case 36292:return rM}}var $d=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=z1(t.type)}},Qd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=aM(t.type)}},ef=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Yd=/(\w+)(\])?(\[|\.)?/g;function kg(i,e){i.seq.push(e),i.map[e.id]=e}function oM(i,e,t){let n=i.name,s=n.length;for(Yd.lastIndex=0;;){let r=Yd.exec(n),a=Yd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){kg(t,l===void 0?new $d(o,i,e):new Qd(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new ef(o),kg(t,u)),t=u}}}var ka=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);oM(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Bg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var cM=37297,lM=0;function hM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var zg=new ct;function uM(i){gt._getMatrix(zg,gt.workingColorSpace,i);let e=`mat3( ${zg.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case go:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+hM(i.getShaderSource(e),o)}else return r}function dM(i,e){let t=uM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fM={[yd]:"Linear",[Md]:"Reinhard",[Sd]:"Cineon",[wd]:"ACESFilmic",[Td]:"AgX",[Ad]:"Neutral",[Ed]:"Custom"};function pM(i,e){let t=fM[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ch=new P;function mM(){gt.getLuminanceCoefficients(Ch);let i=Ch.x.toFixed(4),e=Ch.y.toFixed(4),t=Ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rc).join(`
`)}function bM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function rc(i){return i!==""}function Gg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vM=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(i){return i.replace(vM,_M)}function _M(i,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return tf(t)}var yM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wg(i){return i.replace(yM,MM)}function MM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var SM={[Ar]:"SHADOWMAP_TYPE_PCF",[Da]:"SHADOWMAP_TYPE_VSM"};function wM(i){return SM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var EM={[zs]:"ENVMAP_MODE_REFRACTION"};function TM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":EM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var AM={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[sg]:"ENVMAP_BLENDING_MIX",[rg]:"ENVMAP_BLENDING_ADD"};function RM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":AM[i.combine]||"ENVMAP_BLENDING_NONE"}function CM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=wM(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=TM(t),u=RM(t),d=gM(t),f=bM(r),m=s.createProgram(),x,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(rc).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(rc).join(`
`),g.length>0&&(g+=`
`)):(x=[qg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rc).join(`
`),g=[qg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?pt.tonemapping_pars_fragment:"",t.toneMapping!==oi?pM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,dM("linearToOutputTexel",t.outputColorSpace),mM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rc).join(`
`)),a=tf(a),a=Gg(a,t),a=Vg(a,t),o=tf(o),o=Gg(o,t),o=Vg(o,t),a=Wg(a),o=Wg(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=p+x+a,y=p+g+o,_=Bg(s,s.VERTEX_SHADER,b),E=Bg(s,s.FRAGMENT_SHADER,y);s.attachShader(m,_),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(_)||"",F=s.getShaderInfoLog(E)||"",W=N.trim(),q=B.trim(),re=F.trim(),U=!0,le=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,E);else{let Q=Hg(s,_,"vertex"),he=Hg(s,E,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+Q+`
`+he)}else W!==""?Ke("WebGLProgram: Program Info Log:",W):(q===""||re==="")&&(le=!1);le&&(R.diagnostics={runnable:U,programLog:W,vertexShader:{log:q,prefix:x},fragmentShader:{log:re,prefix:g}})}s.deleteShader(_),s.deleteShader(E),v=new ka(s,m),w=xM(s,m)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,cM)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lM++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=E,this}var PM=0,nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sf(e),t.set(e,n)),n}},sf=class{constructor(e){this.id=PM++,this.code=e,this.usedTimes=0}};function IM(i){return i===Gs||i===Qo||i===ec}function LM(i,e,t,n,s,r){let a=new vo,o=new nf,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,w,C,R,N,B){let F=R.fog,W=N.geometry,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,re=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=e.get(v.envMap||q,re),le=d[v.type],Q=n.precision;v.precision!==null&&(Q=n.getMaxPrecision(v.precision),Q!==v.precision&&Ke("WebGLProgram.getParameters:",v.precision,"not supported, using",Q,"instead."));let he=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Me=he!==void 0?he.length:0,Te=0;W.morphAttributes.position!==void 0&&(Te=1),W.morphAttributes.normal!==void 0&&(Te=2),W.morphAttributes.color!==void 0&&(Te=3);let Qe,ae,Ee,Fe;if(le){let we=Qi[le];Qe=we.vertexShader,ae=we.fragmentShader}else{Qe=v.vertexShader,ae=v.fragmentShader;let we=o.getVertexShaderStage(v),at=o.getFragmentShaderStage(v);o.update(v,we,at),Ee=we.id,Fe=at.id}let Be=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Ve=N.isInstancedMesh===!0,vt=N.isBatchedMesh===!0,je=!!v.map,tt=!!v.matcap,ht=!!U,de=ht&&U.isPMREMTexture===!0,Ae=!!v.aoMap,H=!!v.lightMap,Z=!!v.bumpMap&&v.wireframe===!1,$=!!v.normalMap,xe=!!v.displacementMap,fe=!!v.emissiveMap,ye=!!v.metalnessMap,_e=!!v.roughnessMap,Ge=v.anisotropy>0,D=v.clearcoat>0,Ze=v.diffuseRoughness>0,ze=v.dispersion>0,rt=v.retroreflectivity>0,O=v.iridescence>0,te=v.sheen>0,se=v.transmission>0,ee=Ge&&!!v.anisotropyMap,T=D&&!!v.clearcoatMap,S=D&&!!v.clearcoatNormalMap,I=D&&!!v.clearcoatRoughnessMap,X=Ze&&!!v.diffuseRoughnessMap,G=O&&!!v.iridescenceMap,oe=O&&!!v.iridescenceThicknessMap,ce=te&&!!v.sheenColorMap,z=te&&!!v.sheenRoughnessMap,Y=!!v.specularMap,me=!!v.specularColorMap,Re=!!v.specularIntensityMap,L=se&&!!v.transmissionMap,j=se&&!!v.thicknessMap,pe=!!v.gradientMap,ne=!!v.alphaMap,ge=v.alphaTest>0,ve=!!v.alphaHash,He=!!v.extensions,be=oi;v.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(be=i.toneMapping);let Ye=de?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ce={shaderID:le,shaderType:v.type,shaderName:v.name,vertexShader:Qe,fragmentShader:ae,defines:v.defines,customVertexShaderID:Ee,customFragmentShaderID:Fe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Q,batching:vt,batchingColor:vt&&N._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&N.instanceColor!==null,instancingMorph:Ve&&N.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:je,matcap:tt,envMap:ht,envMapMode:ht&&U.mapping,envMapPMREM:de,envMapMaxLod:de?Ye.length-1:null,envMapSize:de?Ye[0].width:null,aoMap:Ae,lightMap:H,bumpMap:Z,normalMap:$,displacementMap:xe,emissiveMap:fe,normalMapObjectSpace:$&&v.normalMapType===lg,normalMapTangentSpace:$&&v.normalMapType===nc,packedNormalMap:$&&v.normalMapType===nc&&IM(v.normalMap.format),metalnessMap:ye,roughnessMap:_e,anisotropy:Ge,anisotropyMap:ee,clearcoat:D,clearcoatMap:T,clearcoatNormalMap:S,clearcoatRoughnessMap:I,diffuseRoughness:Ze,diffuseRoughnessMap:X,dispersion:ze,retroreflection:rt,iridescence:O,iridescenceMap:G,iridescenceThicknessMap:oe,sheen:te,sheenColorMap:ce,sheenRoughnessMap:z,specularMap:Y,specularColorMap:me,specularIntensityMap:Re,transmission:se,transmissionMap:L,thicknessMap:j,gradientMap:pe,opaque:v.transparent===!1&&v.blending===Na&&v.alphaToCoverage===!1,alphaMap:ne,alphaTest:ge,alphaHash:ve,combine:v.combine,mapUv:je&&f(v.map.channel),aoMapUv:Ae&&f(v.aoMap.channel),lightMapUv:H&&f(v.lightMap.channel),bumpMapUv:Z&&f(v.bumpMap.channel),normalMapUv:$&&f(v.normalMap.channel),displacementMapUv:xe&&f(v.displacementMap.channel),emissiveMapUv:fe&&f(v.emissiveMap.channel),metalnessMapUv:ye&&f(v.metalnessMap.channel),roughnessMapUv:_e&&f(v.roughnessMap.channel),anisotropyMapUv:ee&&f(v.anisotropyMap.channel),clearcoatMapUv:T&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:X&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:G&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:z&&f(v.sheenRoughnessMap.channel),specularMapUv:Y&&f(v.specularMap.channel),specularColorMapUv:me&&f(v.specularColorMap.channel),specularIntensityMapUv:Re&&f(v.specularIntensityMap.channel),transmissionMapUv:L&&f(v.transmissionMap.channel),thicknessMapUv:j&&f(v.thicknessMap.channel),alphaMapUv:ne&&f(v.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&($||Ge),vertexNormals:!!W.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&(je||ne),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||W.attributes.normal===void 0&&$===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Se,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Te,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:je&&v.map.isVideoTexture===!0&&gt.getTransfer(v.map.colorSpace)===Lt,decodeVideoTextureEmissive:fe&&v.emissiveMap.isVideoTexture===!0&&gt.getTransfer(v.emissiveMap.colorSpace)===Lt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===on,flipSided:v.side===En,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:He&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&v.extensions.multiDraw===!0||vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)w.push(C),w.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(g(w,v),p(w,v)),w.push(v.customProgramCacheKey),w.join()}function g(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function p(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let w=d[v.type],C;if(w){let R=Qi[w];C=Tg.clone(R.uniforms)}else C=v.uniforms;return C}function y(v,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new CM(i,w,v,s),l.push(C),h.set(w,C)),C}function _(v){if(--v.usedTimes===0){let w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:b,acquireProgram:y,releaseProgram:_,releaseShaderCache:E,programs:l,dispose:M}}function DM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function NM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Xg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,x,g,p){let b=i[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:p},i[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=m,b.materialVariant=a(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=g,b.group=p),e++,b}function c(d,f,m,x,g,p,b){b.reversedDepth===!0&&(g=-g);let y=o(d,f,m,x,g,p);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):t.push(y)}function l(d,f,m,x,g,p){let b=o(d,f,m,x,g,p);m.transmission>0?n.unshift(b):m.transparent===!0?s.unshift(b):t.unshift(b)}function h(d,f){t.length>1&&t.sort(d||NM),n.length>1&&n.sort(f||Xg),s.length>1&&s.sort(f||Xg)}function u(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function FM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new jg,i.set(n,[a])):s>=r.length?(a=new jg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function UM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Le};break;case"SpotLight":t={position:new P,direction:new P,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function OM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var kM=0;function BM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zM(i){let e=new UM,t=OM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Oe,a=new Oe;function o(l){let h=0,u=0,d=0,f=0,m=0,x=0,g=0,p=0,b=0,y=0,_=0,E=0,M=0,v=0,w=0,C=0;l.sort(BM);for(let N=0,B=l.length;N<B;N++){let F=l[N],W=F.color,q=F.intensity,re=F.distance,U=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Gs?U=F.shadow.map.texture:U=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=W.r*q,u+=W.g*q,d+=W.b*q;else if(F.isSunLight){let le=e.get(F);if(le.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Q=F.shadow,he=t.get(F);he.shadowIntensity=Q.intensity,he.shadowBias=Q.bias,he.shadowNormalBias=Q.normalBias,he.shadowRadius=Q.radius,he.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[m]=he,n.sunShadowMap[m]=U;let Me=Q.getViewportCount();for(let Te=0;Te<Me;Te++)n.sunShadowMatrix[x+Te]=Q.getMatrix(Te),n.sunShadowCascade[x+Te]=Q._cascadeData[Te];x+=Me,m++}n.sun[f]=le,f++}else if(F.isDirectionalLight){let le=e.get(F);if(le.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Q=F.shadow,he=t.get(F);he.shadowIntensity=Q.intensity,he.shadowBias=Q.bias,he.shadowNormalBias=Q.normalBias,he.shadowRadius=Q.radius,he.shadowMapSize=Q.mapSize,n.directionalShadow[g]=he,n.directionalShadowMap[g]=U,n.directionalShadowMatrix[g]=F.shadow.matrix,E++}n.directional[g]=le,g++}else if(F.isSpotLight){let le=e.get(F);le.position.setFromMatrixPosition(F.matrixWorld),le.color.copy(W).multiplyScalar(q),le.distance=re,le.coneCos=Math.cos(F.angle),le.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),le.decay=F.decay,n.spot[b]=le;let Q=F.shadow;if(F.map&&(n.spotLightMap[w]=F.map,w++,Q.updateMatrices(F),F.castShadow&&C++),n.spotLightMatrix[b]=Q.matrix,F.castShadow){let he=t.get(F);he.shadowIntensity=Q.intensity,he.shadowBias=Q.bias,he.shadowNormalBias=Q.normalBias,he.shadowRadius=Q.radius,he.shadowMapSize=Q.mapSize,n.spotShadow[b]=he,n.spotShadowMap[b]=U,v++}b++}else if(F.isRectAreaLight){let le=e.get(F);le.color.copy(W).multiplyScalar(q),le.halfWidth.set(F.width*.5,0,0),le.halfHeight.set(0,F.height*.5,0),n.rectArea[y]=le,y++}else if(F.isPointLight){let le=e.get(F);if(le.color.copy(F.color).multiplyScalar(F.intensity),le.distance=F.distance,le.decay=F.decay,F.castShadow){let Q=F.shadow,he=t.get(F);he.shadowIntensity=Q.intensity,he.shadowBias=Q.bias,he.shadowNormalBias=Q.normalBias,he.shadowRadius=Q.radius,he.shadowMapSize=Q.mapSize,he.shadowCameraNear=Q.camera.near,he.shadowCameraFar=Q.camera.far,n.pointShadow[p]=he,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=F.shadow.matrix,M++}n.point[p]=le,p++}else if(F.isHemisphereLight){let le=e.get(F);le.skyColor.copy(F.color).multiplyScalar(q),le.groundColor.copy(F.groundColor).multiplyScalar(q),n.hemi[_]=le,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==p||R.spotLength!==b||R.rectAreaLength!==y||R.hemiLength!==_||R.numSunShadows!==m||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=g,n.spot.length=b,n.rectArea.length=y,n.point.length=p,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=g,R.pointLength=p,R.spotLength=b,R.rectAreaLength=y,R.hemiLength=_,R.numSunShadows=m,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=w,n.version=kM++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=0,p=h.matrixWorldInverse;for(let b=0,y=l.length;b<y;b++){let _=l[b];if(_.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),u++}else if(_.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),d++}else if(_.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function Kg(i){let e=new zM(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function HM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Kg(i),e.set(s,[o])):r>=a.length?(o=new Kg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var GM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VM=`uniform sampler2D shadow_pass;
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
}`,WM=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],qM=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Yg=new Oe,sc=new P,Jd=new P;function XM(i,e,t){let n=new Us,s=new ue,r=new ue,a=new bt,o=new Ll,c=new Dl,l={},h=t.maxTextureSize,u={[Yi]:En,[En]:Yi,[on]:on},d=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:GM,fragmentShader:VM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new lt;m.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new et(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ar;let p=this.type;this.render=function(M,v,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Bm&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ar);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Rr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let F=p!==this.type;F&&v.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(q=>q.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,q=M.length;W<q;W++){let re=M[W],U=re.shadow;if(U===void 0){Ke("WebGLShadowMap:",re,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let le=U.getFrameExtents();s.multiply(le),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,U.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=Q,U.map===null||F===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Da){if(re.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Gt(s.x,s.y,{format:Gs,type:xn,minFilter:an,magFilter:an,generateMipmaps:!1}),U.map.texture.name=re.name+".shadowMap",U.map.depthTexture=new fs(s.x,s.y,Ln),U.map.depthTexture.name=re.name+".shadowMapDepth",U.map.depthTexture.format=Vi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ut,U.map.depthTexture.magFilter=Ut}else re.isPointLight?(U.map=new ac(s.x),U.map.depthTexture=new Ao(s.x,Ri)):(U.map=new Gt(s.x,s.y),U.map.depthTexture=new fs(s.x,s.y,Ri)),U.map.depthTexture.name=re.name+".shadowMap",U.map.depthTexture.format=Vi,this.type===Ar?(U.map.depthTexture.compareFunction=Q?Od:Ud,U.map.depthTexture.minFilter=an,U.map.depthTexture.magFilter=an):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ut,U.map.depthTexture.magFilter=Ut);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let he=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();re.isPointLight!==!0&&U.updateMatrices(re,w);let Me=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:w.layers;for(let Te=0;Te<he;Te++){let Qe=U.getCamera(Te);if(re.isPointLight){let ae=U.camera,Ee=U.matrix,Fe=re.distance||ae.far;Fe!==ae.far&&(ae.far=Fe,ae.updateProjectionMatrix()),sc.setFromMatrixPosition(re.matrixWorld),ae.position.copy(sc),Jd.copy(ae.position),Jd.add(WM[Te]),ae.up.copy(qM[Te]),ae.lookAt(Jd),ae.updateMatrixWorld(),Ee.makeTranslation(-sc.x,-sc.y,-sc.z),Yg.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Yg,ae.coordinateSystem,ae.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,Te),i.clear();else{Te===0&&(i.setRenderTarget(U.map),i.clear());let ae=U.getViewport(Te);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),B.viewport(a)}n=U.getFrustum(Te),_(v,w,Qe,re,Me,this.type)}U.isPointLightShadow!==!0&&this.type===Da&&b(U,w),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(C,R,N)};function b(M,v){let w=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Gt(s.x,s.y,{format:Gs,type:xn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(v,null,w,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(v,null,w,f,x,null)}function y(M,v,w,C){let R=null,N=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)R=N;else if(R=w.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=R.uuid,F=v.uuid,W=l[B];W===void 0&&(W={},l[B]=W);let q=W[F];q===void 0&&(q=R.clone(),W[F]=q,v.addEventListener("dispose",E)),R=q}if(R.visible=v.visible,R.wireframe=v.wireframe,C===Da?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=i.properties.get(R);B.light=w}return R}function _(M,v,w,C,R,N){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===Da)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let W=e.update(M),q=M.material;if(Array.isArray(q)){let re=W.groups;for(let U=0,le=re.length;U<le;U++){let Q=re[U],he=q[Q.materialIndex];if(he&&he.visible){let Me=y(M,he,C,N);M.onBeforeShadow(i,M,v,w,W,Me,Q),i.renderBufferDirect(w,null,W,Me,M,Q),M.onAfterShadow(i,M,v,w,W,Me,Q)}}}else if(q.visible){let re=y(M,q,C,N);M.onBeforeShadow(i,M,v,w,W,re,null),i.renderBufferDirect(w,null,W,re,M,null),M.onAfterShadow(i,M,v,w,W,re,null)}}let F=M.children;for(let W=0,q=F.length;W<q;W++)_(F[W],v,w,C,R,N)}function E(M){M.target.removeEventListener("dispose",E);for(let w in l){let C=l[w],R=M.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function jM(i,e){function t(){let L=!1,j=new bt,pe=null,ne=new bt(0,0,0,0);return{setMask:function(ge){pe!==ge&&!L&&(i.colorMask(ge,ge,ge,ge),pe=ge)},setLocked:function(ge){L=ge},setClear:function(ge,ve,He,be,Ye){Ye===!0&&(ge*=be,ve*=be,He*=be),j.set(ge,ve,He,be),ne.equals(j)===!1&&(i.clearColor(ge,ve,He,be),ne.copy(j))},reset:function(){L=!1,pe=null,ne.set(-1,0,0,0)}}}function n(){let L=!1,j=!1,pe=null,ne=null,ge=null;return{setReversed:function(ve){if(j!==ve){let He=e.get("EXT_clip_control");ve?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),j=ve;let be=ge;ge=null,this.setClear(be)}},getReversed:function(){return j},setTest:function(ve){ve?Se(i.DEPTH_TEST):Ve(i.DEPTH_TEST)},setMask:function(ve){pe!==ve&&!L&&(i.depthMask(ve),pe=ve)},setFunc:function(ve){if(j&&(ve=vg[ve]),ne!==ve){switch(ve){case dl:i.depthFunc(i.NEVER);break;case fl:i.depthFunc(i.ALWAYS);break;case pl:i.depthFunc(i.LESS);break;case ma:i.depthFunc(i.LEQUAL);break;case ml:i.depthFunc(i.EQUAL);break;case gl:i.depthFunc(i.GEQUAL);break;case bl:i.depthFunc(i.GREATER);break;case xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=ve}},setLocked:function(ve){L=ve},setClear:function(ve){ge!==ve&&(ge=ve,j&&(ve=1-ve),i.clearDepth(ve))},reset:function(){L=!1,pe=null,ne=null,ge=null,j=!1}}}function s(){let L=!1,j=null,pe=null,ne=null,ge=null,ve=null,He=null,be=null,Ye=null;return{setTest:function(Ce){L||(Ce?Se(i.STENCIL_TEST):Ve(i.STENCIL_TEST))},setMask:function(Ce){j!==Ce&&!L&&(i.stencilMask(Ce),j=Ce)},setFunc:function(Ce,we,at){(pe!==Ce||ne!==we||ge!==at)&&(i.stencilFunc(Ce,we,at),pe=Ce,ne=we,ge=at)},setOp:function(Ce,we,at){(ve!==Ce||He!==we||be!==at)&&(i.stencilOp(Ce,we,at),ve=Ce,He=we,be=at)},setLocked:function(Ce){L=Ce},setClear:function(Ce){Ye!==Ce&&(i.clearStencil(Ce),Ye=Ce)},reset:function(){L=!1,j=null,pe=null,ne=null,ge=null,ve=null,He=null,be=null,Ye=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],x=null,g=!1,p=null,b=null,y=null,_=null,E=null,M=null,v=null,w=new Le(0,0,0),C=0,R=!1,N=null,B=null,F=null,W=null,q=null,re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,le=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(Q)[1]),U=le>=1):Q.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),U=le>=2);let he=null,Me={},Te=i.getParameter(i.SCISSOR_BOX),Qe=i.getParameter(i.VIEWPORT),ae=new bt().fromArray(Te),Ee=new bt().fromArray(Qe);function Fe(L,j,pe,ne){let ge=new Uint8Array(4),ve=i.createTexture();i.bindTexture(L,ve),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<pe;He++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(j+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ve}let Be={};Be[i.TEXTURE_2D]=Fe(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=Fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=Fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=Fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(i.DEPTH_TEST),a.setFunc(ma),$(!1),xe(gd),Se(i.CULL_FACE),H(Rr);function Se(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Ve(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function vt(L,j){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===j&&d[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),d[i.DRAW_FRAMEBUFFER]=j,d[i.READ_FRAMEBUFFER]=j,!0):d[L]===j?!1:(i.bindFramebuffer(L,j),d[L]=j,!0)}function je(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function tt(L,j){let pe=m,ne=!1;if(L){pe=f.get(j),pe===void 0&&(pe=[],f.set(j,pe));let ge=L.textures;if(pe.length!==ge.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,He=ge.length;ve<He;ve++)pe[ve]=i.COLOR_ATTACHMENT0+ve;pe.length=ge.length,ne=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,ne=!0);ne&&i.drawBuffers(pe)}function ht(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let de={[Pr]:i.FUNC_ADD,[Hm]:i.FUNC_SUBTRACT,[Gm]:i.FUNC_REVERSE_SUBTRACT};de[Vm]=i.MIN,de[Wm]=i.MAX;let Ae={[qm]:i.ZERO,[Xm]:i.ONE,[jm]:i.SRC_COLOR,[vd]:i.SRC_ALPHA,[Qm]:i.SRC_ALPHA_SATURATE,[Zm]:i.DST_COLOR,[Ym]:i.DST_ALPHA,[Km]:i.ONE_MINUS_SRC_COLOR,[_d]:i.ONE_MINUS_SRC_ALPHA,[$m]:i.ONE_MINUS_DST_COLOR,[Jm]:i.ONE_MINUS_DST_ALPHA,[eg]:i.CONSTANT_COLOR,[tg]:i.ONE_MINUS_CONSTANT_COLOR,[ng]:i.CONSTANT_ALPHA,[ig]:i.ONE_MINUS_CONSTANT_ALPHA};function H(L,j,pe,ne,ge,ve,He,be,Ye,Ce){if(L===Rr){g===!0&&(Ve(i.BLEND),g=!1);return}if(g===!1&&(Se(i.BLEND),g=!0),L!==zm){if(L!==p||Ce!==R){if((b!==Pr||E!==Pr)&&(i.blendEquation(i.FUNC_ADD),b=Pr,E=Pr),Ce)switch(L){case Na:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cr:i.blendFunc(i.ONE,i.ONE);break;case bd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",L);break}else switch(L){case Na:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bd:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xd:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",L);break}y=null,_=null,M=null,v=null,w.set(0,0,0),C=0,p=L,R=Ce}return}ge=ge||j,ve=ve||pe,He=He||ne,(j!==b||ge!==E)&&(i.blendEquationSeparate(de[j],de[ge]),b=j,E=ge),(pe!==y||ne!==_||ve!==M||He!==v)&&(i.blendFuncSeparate(Ae[pe],Ae[ne],Ae[ve],Ae[He]),y=pe,_=ne,M=ve,v=He),(be.equals(w)===!1||Ye!==C)&&(i.blendColor(be.r,be.g,be.b,Ye),w.copy(be),C=Ye),p=L,R=!1}function Z(L,j){L.side===on?Ve(i.CULL_FACE):Se(i.CULL_FACE);let pe=L.side===En;j&&(pe=!pe),$(pe),L.blending===Na&&L.transparent===!1?H(Rr):H(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ne=L.stencilWrite;o.setTest(ne),ne&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ye(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):Ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(L){N!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),N=L)}function xe(L){L!==Om?(Se(i.CULL_FACE),L!==B&&(L===gd?i.cullFace(i.BACK):L===km?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ve(i.CULL_FACE),B=L}function fe(L){L!==F&&(U&&i.lineWidth(L),F=L)}function ye(L,j,pe){L?(Se(i.POLYGON_OFFSET_FILL),(W!==j||q!==pe)&&(W=j,q=pe,a.getReversed()&&(j=-j,pe=-pe),i.polygonOffset(j,pe))):Ve(i.POLYGON_OFFSET_FILL)}function _e(L){L?Se(i.SCISSOR_TEST):Ve(i.SCISSOR_TEST)}function Ge(L){L===void 0&&(L=i.TEXTURE0+re-1),he!==L&&(i.activeTexture(L),he=L)}function D(L,j,pe){pe===void 0&&(he===null?pe=i.TEXTURE0+re-1:pe=he);let ne=Me[pe];ne===void 0&&(ne={type:void 0,texture:void 0},Me[pe]=ne),(ne.type!==L||ne.texture!==j)&&(he!==pe&&(i.activeTexture(pe),he=pe),i.bindTexture(L,j||Be[L]),ne.type=L,ne.texture=j)}function Ze(){let L=Me[he];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ze(){try{i.compressedTexImage2D(...arguments)}catch(L){nt("WebGLState:",L)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(L){nt("WebGLState:",L)}}function O(){try{i.texSubImage2D(...arguments)}catch(L){nt("WebGLState:",L)}}function te(){try{i.texSubImage3D(...arguments)}catch(L){nt("WebGLState:",L)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(L){nt("WebGLState:",L)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(L){nt("WebGLState:",L)}}function T(){try{i.texStorage2D(...arguments)}catch(L){nt("WebGLState:",L)}}function S(){try{i.texStorage3D(...arguments)}catch(L){nt("WebGLState:",L)}}function I(){try{i.texImage2D(...arguments)}catch(L){nt("WebGLState:",L)}}function X(){try{i.texImage3D(...arguments)}catch(L){nt("WebGLState:",L)}}function G(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function oe(L,j){u[L]!==j&&(i.pixelStorei(L,j),u[L]=j)}function ce(L){ae.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ae.copy(L))}function z(L){Ee.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Ee.copy(L))}function Y(L,j){let pe=l.get(j);pe===void 0&&(pe=new WeakMap,l.set(j,pe));let ne=pe.get(L);ne===void 0&&(ne=i.getUniformBlockIndex(j,L.name),i.uniformBlockBinding(j,ne,ne),pe.set(L,ne))}function me(L,j,pe){let ge=l.get(j).get(L);c[ge]!==pe&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,pe),c[ge]=pe)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},he=null,Me={},d={},c={},f=new WeakMap,m=[],x=null,g=!1,p=null,b=null,y=null,_=null,E=null,M=null,v=null,w=new Le(0,0,0),C=0,R=!1,N=null,B=null,F=null,W=null,q=null,ae.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:Ve,bindFramebuffer:vt,getBoundFramebuffer:je,drawBuffers:tt,useProgram:ht,setBlending:H,setMaterial:Z,setFlipSided:$,setCullFace:xe,setLineWidth:fe,setPolygonOffset:ye,setScissorTest:_e,activeTexture:Ge,bindTexture:D,unbindTexture:Ze,compressedTexImage2D:ze,compressedTexImage3D:rt,texImage2D:I,texImage3D:X,pixelStorei:oe,getParameter:G,updateUBOMapping:Y,uniformBlockBinding:me,texStorage2D:T,texStorage3D:S,texSubImage2D:O,texSubImage3D:te,compressedTexSubImage2D:se,compressedTexSubImage3D:ee,scissor:ce,viewport:z,reset:Re}}function KM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,x=new FinalizationRegistry(T=>m.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,S){return g?new OffscreenCanvas(T,S):xa("canvas")}function b(T,S,I){let X=1,G=ee(T);if((G.width>I||G.height>I)&&(X=I/Math.max(G.width,G.height)),X<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let oe=Math.floor(X*G.width),ce=Math.floor(X*G.height);d===void 0&&(d=p(oe,ce));let z=S?p(oe,ce):d;return z.width=oe,z.height=ce,z.getContext("2d").drawImage(T,0,0,oe,ce),Ke("WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+oe+"x"+ce+")."),z}else return"data"in T&&Ke("WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),T;return T}function y(T){return T.type===Ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function _(T){i.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,S,I,X,G,oe=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ce;X&&(ce=e.get("EXT_texture_norm16"),ce||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=S;if(S===i.RED&&(I===i.FLOAT&&(z=i.R32F),I===i.HALF_FLOAT&&(z=i.R16F),I===i.UNSIGNED_BYTE&&(z=i.R8),I===i.UNSIGNED_SHORT&&ce&&(z=ce.R16_EXT),I===i.SHORT&&ce&&(z=ce.R16_SNORM_EXT)),S===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(z=i.R8UI),I===i.UNSIGNED_SHORT&&(z=i.R16UI),I===i.UNSIGNED_INT&&(z=i.R32UI),I===i.BYTE&&(z=i.R8I),I===i.SHORT&&(z=i.R16I),I===i.INT&&(z=i.R32I)),S===i.RG&&(I===i.FLOAT&&(z=i.RG32F),I===i.HALF_FLOAT&&(z=i.RG16F),I===i.UNSIGNED_BYTE&&(z=i.RG8),I===i.UNSIGNED_SHORT&&ce&&(z=ce.RG16_EXT),I===i.SHORT&&ce&&(z=ce.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(z=i.RG8UI),I===i.UNSIGNED_SHORT&&(z=i.RG16UI),I===i.UNSIGNED_INT&&(z=i.RG32UI),I===i.BYTE&&(z=i.RG8I),I===i.SHORT&&(z=i.RG16I),I===i.INT&&(z=i.RG32I)),S===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(z=i.RGB8UI),I===i.UNSIGNED_SHORT&&(z=i.RGB16UI),I===i.UNSIGNED_INT&&(z=i.RGB32UI),I===i.BYTE&&(z=i.RGB8I),I===i.SHORT&&(z=i.RGB16I),I===i.INT&&(z=i.RGB32I)),S===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(z=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(z=i.RGBA16UI),I===i.UNSIGNED_INT&&(z=i.RGBA32UI),I===i.BYTE&&(z=i.RGBA8I),I===i.SHORT&&(z=i.RGBA16I),I===i.INT&&(z=i.RGBA32I)),S===i.RGB&&(I===i.UNSIGNED_SHORT&&ce&&(z=ce.RGB16_EXT),I===i.SHORT&&ce&&(z=ce.RGB16_SNORM_EXT),I===i.UNSIGNED_INT_5_9_9_9_REV&&(z=i.RGB9_E5),I===i.UNSIGNED_INT_10F_11F_11F_REV&&(z=i.R11F_G11F_B10F)),S===i.RGBA){let Y=oe?go:gt.getTransfer(G);I===i.FLOAT&&(z=i.RGBA32F),I===i.HALF_FLOAT&&(z=i.RGBA16F),I===i.UNSIGNED_BYTE&&(z=Y===Lt?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT&&ce&&(z=ce.RGBA16_EXT),I===i.SHORT&&ce&&(z=ce.RGBA16_SNORM_EXT),I===i.UNSIGNED_SHORT_4_4_4_4&&(z=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(z=i.RGB5_A1)}return(z===i.R16F||z===i.R32F||z===i.RG16F||z===i.RG32F||z===i.RGBA16F||z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function v(T,S){let I;return T?S===null||S===Ri||S===Ir?I=i.DEPTH24_STENCIL8:S===Ln?I=i.DEPTH32F_STENCIL8:S===Ua&&(I=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ri||S===Ir?I=i.DEPTH_COMPONENT24:S===Ln?I=i.DEPTH_COMPONENT32F:S===Ua&&(I=i.DEPTH_COMPONENT16),I}function w(T,S){return y(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ut&&T.minFilter!==an?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function C(T){let S=new WeakRef(T);n.get(T).__ref=S,m.add(S),x.register(T,S,S)}function R(T){let S=n.get(T).__ref;S!==void 0&&(m.delete(S),x.unregister(S))}function N(T){F(T.target)}function B(T){W(T.target)}function F(T){T.removeEventListener("dispose",N),R(T),re(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function W(T){T.removeEventListener("dispose",B),R(T),le(T)}function q(){for(let T of m){let S=T.deref();S!==void 0&&(S.isRenderTarget===!0?W(S):F(S))}m.clear(),u.clear()}function re(T){let S=n.get(T);if(S.__webglInit===void 0)return;let I=T.source,X=f.get(I);if(X){let G=X[S.__cacheKey];G.usedTimes--,G.usedTimes===0&&U(T),Object.keys(X).length===0&&f.delete(I)}n.remove(T)}function U(T){let S=n.get(T);i.deleteTexture(S.__webglTexture);let I=T.source,X=f.get(I);delete X[S.__cacheKey],a.memory.textures--}function le(T){let S=n.get(T);S.__depthDisposeCallback&&S.__depthDisposeCallback();let I=T.depthTexture;if(I&&I.renderTarget===T&&F(I),T.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(S.__webglFramebuffer[G]))for(let oe=0;oe<S.__webglFramebuffer[G].length;oe++)i.deleteFramebuffer(S.__webglFramebuffer[G][oe]);else i.deleteFramebuffer(S.__webglFramebuffer[G]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[G])}else{if(Array.isArray(S.__webglFramebuffer))for(let G=0;G<S.__webglFramebuffer.length;G++)i.deleteFramebuffer(S.__webglFramebuffer[G]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let G=0;G<S.__webglColorRenderbuffer.length;G++)S.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[G]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let X=T.textures;for(let G=0,oe=X.length;G<oe;G++){let ce=n.get(X[G]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(X[G])}n.remove(T)}let Q=0;function he(){Q=0}function Me(){return Q}function Te(T){Q=T}function Qe(){let T=Q;return T>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,T}function ae(T){let S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.mipmapsAutoUpdate),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function Ee(T,S){let I=n.get(T);if(T.isVideoTexture&&te(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&I.__version!==T.version){let X=T.image;if(X===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{H(I,T,S);return}}else T.isExternalTexture&&(I.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+S)}function Fe(T,S){let I=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&I.__version!==T.version){H(I,T,S);return}else T.isExternalTexture&&(I.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+S)}function Be(T,S){let I=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&I.__version!==T.version){H(I,T,S);return}t.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+S)}function Se(T,S){let I=n.get(T);if(T.version>0&&I.__version!==T.version){Z(I,T,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+S)}let Ve={[wn]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[ga]:i.MIRRORED_REPEAT},vt={[Ut]:i.NEAREST,[Fa]:i.NEAREST_MIPMAP_NEAREST,[Ko]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[Vl]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},je={[ug]:i.NEVER,[kd]:i.ALWAYS,[dg]:i.LESS,[Ud]:i.LEQUAL,[fg]:i.EQUAL,[Od]:i.GEQUAL,[pg]:i.GREATER,[mg]:i.NOTEQUAL};function tt(T,S){let I=S.magFilter,X=S.minFilter;if(S.type===Ln&&S.format!==Vi&&S.format!==Ji&&e.has("OES_texture_float_linear")===!1&&((I!==Ut||X!==Ut&&X!==Fa)&&pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),I=Ut,X=X!==Ut&&X!==an&&S.mipmaps.length>0?Fa:Ut),i.texParameteri(T,i.TEXTURE_WRAP_S,Ve[S.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Ve[S.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Ve[S.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,vt[I]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,vt[X]),S.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,je[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ut||S.minFilter!==Ko&&S.minFilter!==bi||S.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ht(T,S){let I=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",N),C(S));let X=S.source,G=f.get(X);G===void 0&&(G={},f.set(X,G));let oe=ae(S);if(oe!==T.__cacheKey){G[oe]===void 0&&(G[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,I=!0),G[oe].usedTimes++;let ce=G[T.__cacheKey];ce!==void 0&&(G[T.__cacheKey].usedTimes--,ce.usedTimes===0&&U(S)),T.__cacheKey=oe,T.__webglTexture=G[oe].texture}return I}function de(T,S,I){return Math.floor(Math.floor(T/I)/S)}function Ae(T,S,I,X){let oe=T.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,I,X,S.data);else{oe.sort((Re,L)=>Re.start-L.start);let ce=0;for(let Re=1;Re<oe.length;Re++){let L=oe[ce],j=oe[Re],pe=L.start+L.count,ne=de(j.start,S.width,4),ge=de(L.start,S.width,4);j.start<=pe+1&&ne===ge&&de(j.start+j.count-1,S.width,4)===ne?L.count=Math.max(L.count,j.start+j.count-L.start):(++ce,oe[ce]=j)}oe.length=ce+1;let z=t.getParameter(i.UNPACK_ROW_LENGTH),Y=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Re=0,L=oe.length;Re<L;Re++){let j=oe[Re],pe=Math.floor(j.start/4),ne=Math.ceil(j.count/4),ge=pe%S.width,ve=Math.floor(pe/S.width),He=ne,be=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(i.TEXTURE_2D,0,ge,ve,He,be,I,X,S.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function H(T,S,I){let X=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(X=i.TEXTURE_3D);let G=ht(T,S),oe=S.source;t.bindTexture(X,T.__webglTexture,i.TEXTURE0+I);let ce=n.get(oe);if(oe.version!==ce.__version||G===!0){if(t.activeTexture(i.TEXTURE0+I),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let be=gt.getPrimaries(gt.workingColorSpace),Ye=S.colorSpace===Ci?null:gt.getPrimaries(S.colorSpace),Ce=S.colorSpace===Ci||be===Ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Y=b(S.image,!1,s.maxTextureSize);Y=se(S,Y);let me=r.convert(S.format,S.colorSpace),Re=r.convert(S.type),L=M(S.internalFormat,me,Re,S.normalized,S.colorSpace,S.isVideoTexture);tt(X,S);let j,pe=S.mipmaps,ne=S.isVideoTexture!==!0,ge=ce.__version===void 0||G===!0,ve=oe.dataReady,He=w(S,Y);if(S.isDepthTexture)L=v(S.format===Ji,S.type),ge&&(ne?t.texStorage2D(i.TEXTURE_2D,1,L,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,L,Y.width,Y.height,0,me,Re,null));else if(S.isDataTexture)if(pe.length>0){ne&&ge&&t.texStorage2D(i.TEXTURE_2D,He,L,pe[0].width,pe[0].height);for(let be=0,Ye=pe.length;be<Ye;be++)j=pe[be],ne?ve&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,j.width,j.height,me,Re,j.data):t.texImage2D(i.TEXTURE_2D,be,L,j.width,j.height,0,me,Re,j.data);S.generateMipmaps=!1}else ne?(ge&&t.texStorage2D(i.TEXTURE_2D,He,L,Y.width,Y.height),ve&&Ae(S,Y,me,Re)):t.texImage2D(i.TEXTURE_2D,0,L,Y.width,Y.height,0,me,Re,Y.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ne&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,L,pe[0].width,pe[0].height,Y.depth);for(let be=0,Ye=pe.length;be<Ye;be++)if(j=pe[be],S.format!==Gn)if(me!==null)if(ne){if(ve)if(S.layerUpdates.size>0){let Ce=Kd(j.width,j.height,S.format,S.type);for(let we of S.layerUpdates){let at=j.data.subarray(we*Ce/j.data.BYTES_PER_ELEMENT,(we+1)*Ce/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,we,j.width,j.height,1,me,at)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,j.width,j.height,Y.depth,me,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,L,j.width,j.height,Y.depth,0,j.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,j.width,j.height,Y.depth,me,Re,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,L,j.width,j.height,Y.depth,0,me,Re,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ne&&ge&&t.texStorage2D(i.TEXTURE_2D,He,L,pe[0].width,pe[0].height);for(let be=0,Ye=pe.length;be<Ye;be++)j=pe[be],S.format!==Gn?me!==null?ne?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,j.width,j.height,me,j.data):t.compressedTexImage2D(i.TEXTURE_2D,be,L,j.width,j.height,0,j.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?ve&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,j.width,j.height,me,Re,j.data):t.texImage2D(i.TEXTURE_2D,be,L,j.width,j.height,0,me,Re,j.data)}else if(S.isDataArrayTexture)if(ne){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,L,Y.width,Y.height,Y.depth),ve)if(S.layerUpdates.size>0){let be=Kd(Y.width,Y.height,S.format,S.type);for(let Ye of S.layerUpdates){let Ce=Y.data.subarray(Ye*be/Y.data.BYTES_PER_ELEMENT,(Ye+1)*be/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ye,Y.width,Y.height,1,me,Re,Ce)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,me,Re,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,Y.width,Y.height,Y.depth,0,me,Re,Y.data);else if(S.isData3DTexture)ne?(ge&&t.texStorage3D(i.TEXTURE_3D,He,L,Y.width,Y.height,Y.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,me,Re,Y.data)):t.texImage3D(i.TEXTURE_3D,0,L,Y.width,Y.height,Y.depth,0,me,Re,Y.data);else if(S.isFramebufferTexture){if(ge)if(ne)t.texStorage2D(i.TEXTURE_2D,He,L,Y.width,Y.height);else{let be=Y.width,Ye=Y.height;for(let Ce=0;Ce<He;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,L,be,Ye,0,me,Re,null),be>>=1,Ye>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let be=i.canvas;if(be.getAttribute("content")!=="drawable"&&be.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==be){be.appendChild(Y),u.add(S),be.onpaint=at=>{let Wt=at.changedElements;for(let yi of u)Wt.includes(yi.image)&&(yi.needsUpdate=!0)},be.requestPaint();return}let Ye;try{Ye=be.getElementImageDefaultSize(Y)}catch(at){if(at.name!=="InvalidStateError")throw at;be.requestPaint();return}let Ce=Math.ceil(Ye.width),we=Math.ceil(Ye.height);if(Ce===0||we===0)return;(ge||T.__width!==Ce||T.__height!==we)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ce,we,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Ce,T.__height=we),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:Ce,height:we}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pe.length>0){if(ne&&ge){let be=ee(pe[0]);t.texStorage2D(i.TEXTURE_2D,He,L,be.width,be.height)}for(let be=0,Ye=pe.length;be<Ye;be++)j=pe[be],ne?ve&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,me,Re,j):t.texImage2D(i.TEXTURE_2D,be,L,me,Re,j);S.generateMipmaps=!1}else if(ne){if(ge){let be=ee(Y);t.texStorage2D(i.TEXTURE_2D,He,L,be.width,be.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Re,Y)}else t.texImage2D(i.TEXTURE_2D,0,L,me,Re,Y);y(S)&&S.mipmapsAutoUpdate===!0&&_(X),ce.__version=oe.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function Z(T,S,I){if(S.image.length!==6)return;let X=ht(T,S),G=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+I);let oe=n.get(G);if(G.version!==oe.__version||X===!0){t.activeTexture(i.TEXTURE0+I);let ce=gt.getPrimaries(gt.workingColorSpace),z=S.colorSpace===Ci?null:gt.getPrimaries(S.colorSpace),Y=S.colorSpace===Ci||ce===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let me=S.isCompressedTexture||S.image[0].isCompressedTexture,Re=S.image[0]&&S.image[0].isDataTexture,L=[];for(let we=0;we<6;we++)!me&&!Re?L[we]=b(S.image[we],!0,s.maxCubemapSize):L[we]=Re?S.image[we].image:S.image[we],L[we]=se(S,L[we]);let j=L[0],pe=r.convert(S.format,S.colorSpace),ne=r.convert(S.type),ge=M(S.internalFormat,pe,ne,S.normalized,S.colorSpace),ve=S.isVideoTexture!==!0,He=oe.__version===void 0||X===!0,be=G.dataReady,Ye=w(S,j);tt(i.TEXTURE_CUBE_MAP,S);let Ce;if(S.isDepthTexture){if(ge=v(S.format===Ji,S.type),He)if(ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,j.width,j.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ge,j.width,j.height,0,pe,ne,null)}else if(me){ve&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,ge,j.width,j.height);for(let we=0;we<6;we++){Ce=L[we].mipmaps;for(let at=0;at<Ce.length;at++){let Wt=Ce[at];S.format!==Gn?pe!==null?ve?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,at,0,0,Wt.width,Wt.height,pe,Wt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,at,ge,Wt.width,Wt.height,0,Wt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,at,0,0,Wt.width,Wt.height,pe,ne,Wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,at,ge,Wt.width,Wt.height,0,pe,ne,Wt.data)}}}else{if(Ce=S.mipmaps,ve&&He){Ce.length>0&&Ye++;let we=ee(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,ge,we.width,we.height)}for(let we=0;we<6;we++)if(Re){ve?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,L[we].width,L[we].height,pe,ne,L[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ge,L[we].width,L[we].height,0,pe,ne,L[we].data);for(let at=0;at<Ce.length;at++){let yi=Ce[at].image[we].image;ve?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,at+1,0,0,yi.width,yi.height,pe,ne,yi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,at+1,ge,yi.width,yi.height,0,pe,ne,yi.data)}}else{ve?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,pe,ne,L[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ge,pe,ne,L[we]);for(let at=0;at<Ce.length;at++){let Wt=Ce[at];ve?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,at+1,0,0,pe,ne,Wt.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,at+1,ge,pe,ne,Wt.image[we])}}}y(S)&&S.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),oe.__version=G.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function $(T,S,I,X,G,oe){let ce=r.convert(I.format,I.colorSpace),z=r.convert(I.type),Y=M(I.internalFormat,ce,z,I.normalized,I.colorSpace),me=n.get(S),Re=n.get(I);if(Re.__renderTarget=S,!me.__hasExternalTextures){let L=Math.max(1,S.width>>oe),j=Math.max(1,S.height>>oe);G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?t.texImage3D(G,oe,Y,L,j,S.depth,0,ce,z,null):t.texImage2D(G,oe,Y,L,j,0,ce,z,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),O(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,G,Re.__webglTexture,0,rt(S)):(G===i.TEXTURE_2D||G>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,G,Re.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(T,S,I){if(i.bindRenderbuffer(i.RENDERBUFFER,T),S.depthBuffer){let X=S.depthTexture,G=X&&X.isDepthTexture?X.type:null,oe=v(S.stencilBuffer,G),ce=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;O(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(S),oe,S.width,S.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(S),oe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,oe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,T)}else{let X=S.textures;for(let G=0;G<X.length;G++){let oe=X[G],ce=r.convert(oe.format,oe.colorSpace),z=r.convert(oe.type),Y=M(oe.internalFormat,ce,z,oe.normalized,oe.colorSpace);O(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(S),Y,S.width,S.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(S),Y,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Y,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(T,S,I){let X=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let G=n.get(S.depthTexture);G.__renderTarget=S;let oe=X?S.depthTexture.image[0]:S.depthTexture.image;(!G.__webglTexture||oe.width!==S.width||oe.height!==S.height)&&(oe.width=S.width,oe.height=S.height,S.depthTexture.needsUpdate=!0),X?Se(S.depthTexture,0):Ee(S.depthTexture,0);let ce=G.__webglTexture,z=rt(S),Y=X?i.TEXTURE_CUBE_MAP_POSITIVE_X+I:i.TEXTURE_2D,me=S.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Vi)O(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Y,ce,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,me,Y,ce,0);else if(S.depthTexture.format===Ji)O(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Y,ce,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,me,Y,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(T){let S=n.get(T),I=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){let X=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),X){let G=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,X.removeEventListener("dispose",G)};X.addEventListener("dispose",G),S.__depthDisposeCallback=G}S.__boundDepthTexture=X}if(T.depthTexture&&!S.__autoAllocateDepthBuffer)if(I)for(let X=0;X<6;X++)fe(S.__webglFramebuffer[X],T,X);else T.texture.mipmaps.length>0?fe(S.__webglFramebuffer[0],T,0):fe(S.__webglFramebuffer,T,0);else if(I){S.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[X]),S.__webglDepthbuffer[X]===void 0)S.__webglDepthbuffer[X]=i.createRenderbuffer(),xe(S.__webglDepthbuffer[X],T,!1);else{let G=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,oe)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),xe(S.__webglDepthbuffer,T,!1);else{let G=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(T,S,I){let X=n.get(T);S!==void 0&&$(X.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&ye(T)}function Ge(T){let S=T.texture,I=n.get(T),X=n.get(S);T.addEventListener("dispose",B),C(T);let G=T.textures,oe=T.isWebGLCubeRenderTarget===!0,ce=G.length>1;if(ce||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=S.version,a.memory.textures++),oe){I.__webglFramebuffer=[];for(let z=0;z<6;z++)if(S.mipmaps.length>0){I.__webglFramebuffer[z]=[];for(let Y=0;Y<S.mipmaps.length;Y++)I.__webglFramebuffer[z][Y]=i.createFramebuffer()}else I.__webglFramebuffer[z]=i.createFramebuffer()}else{if(S.mipmaps.length>0){I.__webglFramebuffer=[];for(let z=0;z<S.mipmaps.length;z++)I.__webglFramebuffer[z]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(ce)for(let z=0,Y=G.length;z<Y;z++){let me=n.get(G[z]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&O(T)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let z=0;z<G.length;z++){let Y=G[z];I.__webglColorRenderbuffer[z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[z]);let me=r.convert(Y.format,Y.colorSpace),Re=r.convert(Y.type),L=M(Y.internalFormat,me,Re,Y.normalized,Y.colorSpace,T.isXRRenderTarget===!0),j=rt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,L,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,I.__webglColorRenderbuffer[z])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(I.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),tt(i.TEXTURE_CUBE_MAP,S);for(let z=0;z<6;z++)if(S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)$(I.__webglFramebuffer[z][Y],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,Y);else $(I.__webglFramebuffer[z],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);y(S)?_(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let z=0,Y=G.length;z<Y;z++){let me=G[z],Re=n.get(me),L=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(L=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Re.__webglTexture),tt(L,me),$(I.__webglFramebuffer,T,me,i.COLOR_ATTACHMENT0+z,L,0),y(me)&&_(L)}t.unbindTexture()}else{let z=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(z=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,X.__webglTexture),tt(z,S),S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)$(I.__webglFramebuffer[Y],T,S,i.COLOR_ATTACHMENT0,z,Y);else $(I.__webglFramebuffer,T,S,i.COLOR_ATTACHMENT0,z,0);y(S)?_(z):S.mipmaps.length>0&&i.texParameteri(z,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&ye(T)}function D(T){let S=T.textures;for(let I=0,X=S.length;I<X;I++){let G=S[I];if(y(G)&&G.mipmapsAutoUpdate===!0){let oe=E(T),ce=n.get(G).__webglTexture;t.bindTexture(oe,ce),_(oe),t.unbindTexture()}}}let Ze=[];function ze(T){if(T.samples>0){if(O(T)===!1){let S=T.textures,I=T.width,X=T.height,G=i.COLOR_BUFFER_BIT,oe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(T),z=S.length>1;if(z)for(let me=0;me<S.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let me=0;me<S.length;me++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(G|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(G|=i.STENCIL_BUFFER_BIT)),z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[me]);let Re=n.get(S[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,I,X,0,0,I,X,G,i.NEAREST),c===!0&&(Ze.length=0,Ze.push(i.COLOR_ATTACHMENT0+me),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Ze.push(oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ze))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),z)for(let me=0;me<S.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ce.__webglColorRenderbuffer[me]);let Re=n.get(S[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function rt(T){return Math.min(s.maxSamples,T.samples)}function O(T){let S=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function te(T){let S=a.render.frame;h.get(T)!==S&&(h.set(T,S),T.update())}function se(T,S){let I=T.colorSpace,X=T.format,G=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||I!==Mn&&I!==Ci&&(gt.getTransfer(I)===Lt?(X!==Gn||G!==Jn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",I)),S}function ee(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=Qe,this.resetTextureUnits=he,this.getTextureUnits=Me,this.setTextureUnits=Te,this.setTexture2D=Ee,this.setTexture2DArray=Fe,this.setTexture3D=Be,this.setTextureCube=Se,this.rebindTextures=_e,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=$,this.useMultisampledRTT=O,this.dispose=q}function YM(i,e){function t(n,s=Ci){let r,a=gt.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Id)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ld)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cd)return i.BYTE;if(n===Pd)return i.SHORT;if(n===Ua)return i.UNSIGNED_SHORT;if(n===Wl)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===Dd)return i.ALPHA;if(n===Nd)return i.RGB;if(n===Gn)return i.RGBA;if(n===Vi)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===jl)return i.RED;if(n===Kl)return i.RED_INTEGER;if(n===Gs)return i.RG;if(n===Yl)return i.RG_INTEGER;if(n===Jl)return i.RGBA_INTEGER;if(n===Yo||n===Jo||n===Zo||n===$o)if(a===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zl||n===$l||n===Ql||n===eh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===th||n===nh||n===ih||n===sh||n===rh||n===Qo||n===ah)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===th||n===nh)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ih)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sh)return r.COMPRESSED_R11_EAC;if(n===rh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qo)return r.COMPRESSED_RG11_EAC;if(n===ah)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oh||n===ch||n===lh||n===hh||n===uh||n===dh||n===fh||n===ph||n===mh||n===gh||n===bh||n===xh||n===vh||n===_h)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ch)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ph)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_h)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yh||n===Mh||n===Sh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yh)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wh||n===Eh||n===ec||n===Th)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var JM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZM=`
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

}`,rf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ro(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xt({vertexShader:JM,fragmentShader:ZM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},af=class extends Wi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new rf,p={},b=t.getContextAttributes(),y=null,_=null,E=[],M=[],v=new ue,w=null,C=null,R=new sn;R.viewport=new bt;let N=new sn;N.viewport=new bt;let B=[R,N],F=new Hl,W=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let Ee=E[ae];return Ee===void 0&&(Ee=new _a,E[ae]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(ae){let Ee=E[ae];return Ee===void 0&&(Ee=new _a,E[ae]=Ee),Ee.getGripSpace()},this.getHand=function(ae){let Ee=E[ae];return Ee===void 0&&(Ee=new _a,E[ae]=Ee),Ee.getHandSpace()};function re(ae){let Ee=M.indexOf(ae.inputSource);if(Ee===-1)return;let Fe=E[Ee];Fe!==void 0&&(Fe.update(ae.inputSource,ae.frame,l||a),Fe.dispatchEvent({type:ae.type,data:ae.inputSource}))}function U(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",le);for(let ae=0;ae<E.length;ae++){let Ee=M[ae];Ee!==null&&(M[ae]=null,E[ae].disconnect(Ee))}W=null,q=null,g.reset();for(let ae in p)delete p[ae];if(e.setRenderTarget(y),f=null,d=null,u=null,s=null,_=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),C!==null){let ae=C.camera;ae.fov=C.fov,ae.zoom=C.zoom,ae.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ae){l=ae},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",U),s.addEventListener("inputsourceschange",le),b.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,Be=null,Se=null;b.depth&&(Se=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Fe=b.stencil?Ji:Vi,Be=b.stencil?Ir:Ri);let Ve={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Gt(d.textureWidth,d.textureHeight,{format:Gn,type:Jn,depthTexture:new fs(d.textureWidth,d.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Fe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Gt(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function le(ae){for(let Ee=0;Ee<ae.removed.length;Ee++){let Fe=ae.removed[Ee],Be=M.indexOf(Fe);Be>=0&&(M[Be]=null,E[Be].disconnect(Fe))}for(let Ee=0;Ee<ae.added.length;Ee++){let Fe=ae.added[Ee],Be=M.indexOf(Fe);if(Be===-1){for(let Ve=0;Ve<E.length;Ve++)if(Ve>=M.length){M.push(Fe),Be=Ve;break}else if(M[Ve]===null){M[Ve]=Fe,Be=Ve;break}if(Be===-1)break}let Se=E[Be];Se&&Se.connect(Fe)}}function Q(ae,Ee){Ee===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(Ee.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let Ee=ae.near,Fe=ae.far;g.texture!==null&&(g.depthNear>0&&(Ee=g.depthNear),g.depthFar>0&&(Fe=g.depthFar)),F.near=N.near=R.near=Ee,F.far=N.far=R.far=Fe,(W!==F.near||q!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),W=F.near,q=F.far),F.layers.mask=ae.layers.mask|6,R.layers.mask=F.layers.mask&-5,N.layers.mask=F.layers.mask&-3;let Be=ae.parent,Se=F.cameras;Q(F,Be);for(let Ve=0;Ve<Se.length;Ve++)Q(Se[Ve],Be);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&ae.isPerspectiveCamera&&(C={camera:ae,fov:ae.fov,zoom:ae.zoom}),he(ae,F,Be)};function he(ae,Ee,Fe){Fe===null?ae.matrix.copy(Ee.matrixWorld):(ae.matrix.copy(Fe.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(Ee.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(Ee.projectionMatrix),ae.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=fr*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(ae){c=ae,d!==null&&(d.fixedFoveation=ae),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ae)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(ae){return p[ae]};let Me=null;function Te(ae,Ee){if(h=Ee.getViewerPose(l||a),m=Ee,h!==null){let Fe=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Be=!1;Fe.length!==F.cameras.length&&(F.cameras.length=0,Be=!0);for(let je=0;je<Fe.length;je++){let tt=Fe[je],ht=null;if(f!==null)ht=f.getViewport(tt);else{let Ae=u.getViewSubImage(d,tt);ht=Ae.viewport,je===0&&(e.setRenderTargetTextures(_,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(_))}let de=B[je];de===void 0&&(de=new sn,de.layers.enable(je),de.viewport=new bt,B[je]=de),de.matrix.fromArray(tt.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(tt.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(ht.x,ht.y,ht.width,ht.height),je===0&&(F.matrix.copy(de.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Be===!0&&F.cameras.push(de)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let je=u.getDepthInformation(Fe[0]);je&&je.isValid&&je.texture&&g.init(je,s.renderState)}if(Se&&Se.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let je=0;je<Fe.length;je++){let tt=Fe[je].camera;if(tt){let ht=p[tt];ht||(ht=new Ro,p[tt]=ht);let de=u.getCameraImage(tt);ht.sourceTexture=de}}}}for(let Fe=0;Fe<E.length;Fe++){let Be=M[Fe],Se=E[Fe];Be!==null&&Se!==void 0&&Se.update(Be,Ee,l||a)}Me&&Me(ae,Ee),Ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ee}),m=null}let Qe=new Jg;Qe.setAnimationLoop(Te),this.setAnimationLoop=function(ae){Me=ae},this.dispose=function(){}}},$M=new Oe,a0=new ct;a0.set(-1,0,0,0,1,0,0,0,1);function QM(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,qd(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,y,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,b,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===En&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===En&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),y=b.envMap,_=b.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4($M.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(a0),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===En&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function eS(i,e,t,n){let s={},r={};function a(b,y){let _=y.program;n.uniformBlockBinding(b,_,s[b.id])}function o(b,y){let _=s[b.id];_===void 0&&(m(b),_=c(b),s[b.id]=_,b.addEventListener("dispose",g));let E=y.program;n.updateUBOMapping(b,E);let M=e.render.frame;r[b.id]!==M&&(l(b),r[b.id]=M)}function c(b){let y=i.createBuffer(),_=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(b){let y=s[b.id],_=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,v=_.length;M<v;M++){let w=_[M];if(Array.isArray(w))for(let C=0,R=w.length;C<R;C++)h(w[C],M,C,E);else h(w,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,y,_,E){if(d(b,y,_,E)===!0){let M=b.__offset,v=b.value;if(Array.isArray(v)){let w=0;for(let C=0;C<v.length;C++){let R=v[C],N=x(R,!0);u(R,b.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,b.__data)}}function u(b,y,_){typeof b=="number"||typeof b=="boolean"?y[_]=b:b.isMatrix3?(y[_]=b.elements[0],y[_+1]=b.elements[1],y[_+2]=b.elements[2],y[_+3]=0,y[_+4]=b.elements[3],y[_+5]=b.elements[4],y[_+6]=b.elements[5],y[_+7]=0,y[_+8]=b.elements[6],y[_+9]=b.elements[7],y[_+10]=b.elements[8],y[_+11]=0):ArrayBuffer.isView(b)?y.set(b.subarray(0,y.length-_),_):b.toArray(y,_)}function d(b,y,_,E){let M=b.value,v=y+"_"+_;if(Array.isArray(M)){E[v]===void 0&&(E[v]=[]);let w=E[v],C=!1;for(let R=0;R<M.length;R++)f(M[R],w,R)===!0&&(C=!0);return C}return f(M,E,v)}function f(b,y,_){if(y[_]===void 0)return typeof b=="number"||typeof b=="boolean"?y[_]=b:ArrayBuffer.isView(b)?y[_]=b.slice():y[_]=b.clone(),!0;{let E=y[_];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return y[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function m(b){let y=b.uniforms,_=0,E=16;for(let v=0,w=y.length;v<w;v++){let C=Array.isArray(y[v])?y[v]:[y[v]];for(let R=0,N=C.length;R<N;R++){let B=C[R],F=Array.isArray(B.value)?B.value:[B.value],W=Array.isArray(y[v])||Array.isArray(B.value),q=_;for(let U=0,le=F.length;U<le;U++){let Q=F[U],he=x(Q,W),Me=_%E,Te=Me%he.boundary,Qe=Me+Te;_+=Te,Qe!==0&&E-Qe<he.storage&&(_+=E-Qe),U===0&&(q=_),_+=he.storage}let re=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new re((_-q)/Float32Array.BYTES_PER_ELEMENT),B.__offset=q}}let M=_%E;return M>0&&(_+=E-M),b.__size=_,b.__cache={},this}function x(b,y){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",b),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(b){let y=b.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:p}}var tS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function nS(){return $i===null&&($i=new us(tS,16,16,Gs,xn),$i.name="DFG_LUT",$i.minFilter=an,$i.magFilter=an,$i.wrapS=Wn,$i.wrapT=Wn,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var Lh=class{constructor(e={}){let{canvas:t=gg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Jn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=f,g=new Set([Jl,Yl,Kl]),p=new Set([Jn,Ri,Ua,Ir,ql,Xl]),b=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,v=[],w=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,B=null,F=null,W=null,q=null;this._outputColorSpace=Bt;let re=0,U=0,le=null,Q=-1,he=null,Me=new bt,Te=new bt,Qe=null,ae=new Le(0),Ee=0,Fe=t.width,Be=t.height,Se=1,Ve=null,vt=null,je=new bt(0,0,Fe,Be),tt=new bt(0,0,Fe,Be),ht=!1,de=new Us,Ae=new Ml,H=!1,Z=!1,$=new Oe,xe=new P,fe=new bt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Ge(){return le===null?Se:1}let D=n;function Ze(A,k){return t.getContext(A,k)}let ze,rt,O,te,se,ee,T,S,I,X,G,oe,ce,z,Y,me,Re,L,j,pe,ne,ge,ve;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",we,!1),D===null){let k="webgl2";if(D=Ze(k,A),D===null)throw Ze(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(A){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",we,!1),nt("WebGLRenderer: "+A.message),A}function He(){ze=new f1(D),ze.init(),ne=new YM(D,ze),rt=new n1(D,ze,e,ne),O=new jM(D,ze),rt.reversedDepthBuffer&&d&&O.buffers.depth.setReversed(!0),F=D.createFramebuffer(),W=D.createFramebuffer(),q=D.createFramebuffer(),te=new g1(D),se=new DM,ee=new KM(D,ze,O,se,rt,ne,te),T=new d1(R),S=new mv(D),ge=new e1(D,S),I=new p1(D,S,te,ge),X=new x1(D,I,S,ge,te),L=new b1(D,rt,ee),Y=new i1(se),G=new LM(R,T,ze,rt,ge,Y),oe=new QM(R,se),ce=new FM,z=new HM(ze),Re=new Qy(R,T,O,X,m,c),me=new XM(R,X,rt),ve=new eS(D,te,rt,O),j=new t1(D,ze,te),pe=new m1(D,ze,te),te.programs=G.programs,R.capabilities=rt,R.extensions=ze,R.properties=se,R.renderLists=ce,R.shadowMap=me,R.state=O,R.info=te}x!==Jn&&(C=new _1(x,t.width,t.height,o,s,r));let be=new af(R,D);this.xr=be,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=ze.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ze.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(A){A===void 0||A===Se||(Se=A,this.setSize(Fe,Be,!1))},this.getSize=function(A){return A.set(Fe,Be)},this.setSize=function(A,k,ie=!0){if(be.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=A,Be=k,t.width=Math.floor(A*Se),t.height=Math.floor(k*Se),ie===!0&&(t.style.width=A+"px",t.style.height=k+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(Fe*Se,Be*Se).floor()},this.setDrawingBufferSize=function(A,k,ie){Fe=A,Be=k,Se=ie,t.width=Math.floor(A*ie),t.height=Math.floor(k*ie),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(x===Jn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Me)},this.getViewport=function(A){return A.copy(je)},this.setViewport=function(A,k,ie,K){A.isVector4?je.set(A.x,A.y,A.z,A.w):je.set(A,k,ie,K),O.viewport(Me.copy(je).multiplyScalar(Ge()).round())},this.getScissor=function(A){return A.copy(tt)},this.setScissor=function(A,k,ie,K){A.isVector4?tt.set(A.x,A.y,A.z,A.w):tt.set(A,k,ie,K),O.scissor(Te.copy(tt).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(A){O.setScissorTest(ht=A)},this.setOpaqueSort=function(A){Ve=A},this.setTransparentSort=function(A){vt=A},this.getClearColor=function(A){return A.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,ie=!0){let K=0;if(A){let J=!1;if(le!==null){let Pe=le.texture.format;J=g.has(Pe)}if(J){let Pe=le.texture.type,We=p.has(Pe),Ie=Re.getClearColor(),Ue=Re.getClearAlpha(),$e=Ie.r,st=Ie.g,Mt=Ie.b;We?(b[0]=$e,b[1]=st,b[2]=Mt,b[3]=Ue,D.clearBufferuiv(D.COLOR,0,b)):(y[0]=$e,y[1]=st,y[2]=Mt,y[3]=Ue,D.clearBufferiv(D.COLOR,0,y))}else K|=D.COLOR_BUFFER_BIT}k&&(K|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",we,!1),C!==null&&C.dispose(),Re.dispose(),ce.dispose(),z.dispose(),ee.dispose(),se.dispose(),T.dispose(),X.dispose(),I.dispose(),ge.dispose(),ve.dispose(),G.dispose(),be.dispose(),be.removeEventListener("sessionstart",Pp),be.removeEventListener("sessionend",Ip),ir.stop()};function Ye(A){A.preventDefault(),bo("WebGLRenderer: Context Lost."),N=!0}function Ce(){bo("WebGLRenderer: Context Restored."),N=!1;let A=te.autoReset,k=me.enabled,ie=me.autoUpdate,K=me.needsUpdate,J=me.type;He(),te.autoReset=A,me.enabled=k,me.autoUpdate=ie,me.needsUpdate=K,me.type=J}function we(A){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function at(A){let k=A.target;k.removeEventListener("dispose",at),Wt(k)}function Wt(A){yi(A),se.remove(A)}function yi(A){let k=se.get(A).programs;k!==void 0&&(k.forEach(function(ie){G.releaseProgram(ie)}),(A.isShaderMaterial||A.isNodeMaterial)&&G.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,ie,K,J,Pe){k===null&&(k=ye);let We=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ie=Pb(A,k,ie,K,J);O.setMaterial(K,We);let Ue=ie.index,$e=1;if(K.wireframe===!0){if(Ue=I.getWireframeAttribute(ie),Ue===void 0)return;$e=2}let st=ie.drawRange,Mt=ie.attributes.position,Xe=st.start*$e,_t=(st.start+st.count)*$e;Pe!==null&&(Xe=Math.max(Xe,Pe.start*$e),_t=Math.min(_t,(Pe.start+Pe.count)*$e)),Ue!==null?(Xe=Math.max(Xe,0),_t=Math.min(_t,Ue.count)):Mt!=null&&(Xe=Math.max(Xe,0),_t=Math.min(_t,Mt.count));let nn=_t-Xe;if(nn<0||nn===1/0)return;ge.setup(J,K,Ie,ie,Ue);let Ht,Ot=j;if(Ue!==null&&(Ht=S.get(Ue),Ot=pe,Ot.setIndex(Ht)),J.isMesh)K.wireframe===!0?(O.setLineWidth(K.wireframeLinewidth*Ge()),Ot.setMode(D.LINES)):Ot.setMode(D.TRIANGLES);else if(J.isLine){let Tn=K.linewidth;Tn===void 0&&(Tn=1),O.setLineWidth(Tn*Ge()),J.isLineSegments?Ot.setMode(D.LINES):J.isLineLoop?Ot.setMode(D.LINE_LOOP):Ot.setMode(D.LINE_STRIP)}else J.isPoints?Ot.setMode(D.POINTS):J.isSprite&&Ot.setMode(D.TRIANGLES);if(J.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))Ot.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Tn=J._multiDrawStarts,qe=J._multiDrawCounts,zn=J._multiDrawCount,It=Ue?S.get(Ue).bytesPerElement:1,sr=se.get(K).currentProgram.getUniforms();for(let An=0;An<zn;An++)sr.setValue(D,"_gl_DrawID",An),Ot.render(Tn[An]/It,qe[An])}else if(J.isInstancedMesh)Ot.renderInstances(Xe,nn,J.count);else if(ie.isInstancedBufferGeometry){let Tn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,qe=Math.min(ie.instanceCount,Tn);Ot.renderInstances(Xe,nn,qe)}else Ot.render(Xe,nn)};function Cp(A,k,ie,K){B!==null&&A.isNodeMaterial&&B.setObject(K,A),H===!0&&Y.setState(A,ie,!1),A.transparent===!0&&A.side===on&&A.forceSinglePass===!1?(A.side=En,A.needsUpdate=!0,Ja(A,k,K),A.side=Yi,A.needsUpdate=!0,Ja(A,k,K),A.side=on):Ja(A,k,K)}this.compile=function(A,k,ie=null){ie===null&&(ie=A),B!==null&&B.renderStart(A,k,ie),M=z.get(ie),M.init(k),w.push(M),ie.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),A!==ie&&A.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights(),B!==null&&B.updateLights(M.state.lightsArray),Z=this.localClippingEnabled,H=Y.init(this.clippingPlanes,Z),H===!0&&Y.setGlobalState(this.clippingPlanes,k),B!==null&&me.render(M.state.shadowsArray,ie,k);let K=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Pe=J.material;if(Pe)if(Array.isArray(Pe))for(let We=0;We<Pe.length;We++){let Ie=Pe[We];Cp(Ie,ie,k,J),K.add(Ie)}else Cp(Pe,ie,k,J),K.add(Pe)}),M=w.pop(),B!==null&&B.renderEnd(),K},this.compileAsync=function(A,k,ie=null){let K=this.compile(A,k,ie);return new Promise(J=>{function Pe(){if(K.forEach(function(We){let Ue=se.get(We).currentProgram;(Ue===void 0||Ue.isReady())&&K.delete(We)}),K.size===0){J(A);return}setTimeout(Pe,10)}ze.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Su=null;function Rb(A){Su&&Su(A)}function Pp(){ir.stop()}function Ip(){ir.start()}let ir=new Jg;ir.setAnimationLoop(Rb),typeof self<"u"&&ir.setContext(self),this.setAnimationLoop=function(A){Su=A,be.setAnimationLoop(A),A===null?ir.stop():ir.start()},be.addEventListener("sessionstart",Pp),be.addEventListener("sessionend",Ip),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(A,k);let ie=be.enabled===!0&&be.isPresenting===!0,K=C!==null&&(le===null||ie)&&C.begin(R,le);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(k),k=be.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,k,le),M=z.get(A,w.length),M.init(k),M.state.textureUnits=ee.getTextureUnits(),w.push(M),$.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Ae.setFromArrayCamera(k):de.setFromProjectionMatrix($,fi,k.reversedDepth),Z=this.localClippingEnabled,H=Y.init(this.clippingPlanes,Z),E=ce.get(A,v.length),E.init(),v.push(E),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){let We=R.xr.getDepthSensingMesh();We!==null&&wu(We,k,-1/0,R.sortObjects)}wu(A,k,0,R.sortObjects),E.finish(),B!==null&&B.updateLights(M.state.lightsArray),R.sortObjects===!0&&E.sort(Ve,vt),_e=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,_e&&Re.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),H===!0&&Y.beginShadows();let J=M.state.shadowsArray;if(me.render(J,A,k),H===!0&&Y.endShadows(),(K&&C.hasRenderPass())===!1){let We=E.opaque,Ie=E.transmissive;if(M.setupLights(),k.isArrayCamera){let Ue=k.cameras;if(Ie.length>0)for(let $e=0,st=Ue.length;$e<st;$e++){let Mt=Ue[$e];Dp(We,Ie,A,Mt)}_e&&Re.render(A);for(let $e=0,st=Ue.length;$e<st;$e++){let Mt=Ue[$e];Lp(E,A,Mt,Mt.viewport)}}else Ie.length>0&&Dp(We,Ie,A,k),_e&&Re.render(A),Lp(E,A,k)}le!==null&&U===0&&(ee.updateMultisampleRenderTarget(le),ee.updateRenderTargetMipmap(le)),K&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,k),ge.resetDefaultState(),Q=-1,he=null,w.pop(),w.length>0?(M=w[w.length-1],ee.setTextureUnits(M.state.textureUnits),H===!0&&Y.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,B!==null&&B.renderEnd()};function wu(A,k,ie,K){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)ie=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let We=k.isArrayCamera?Ae:de;if(!A.frustumCulled||A.intersectsFrustum(We)){K&&fe.setFromMatrixPosition(A.matrixWorld).applyMatrix4($);let Ie=X.update(A),Ue=A.material;Ue.visible&&E.push(A,Ie,Ue,ie,fe.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let We=k.isArrayCamera?Ae:de;if(!A.frustumCulled||A.intersectsFrustum(We)){let Ie=X.update(A),Ue=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),fe.copy(A.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),fe.copy(Ie.boundingSphere.center)),fe.applyMatrix4(A.matrixWorld).applyMatrix4($)),Array.isArray(Ue)){let $e=Ie.groups;for(let st=0,Mt=$e.length;st<Mt;st++){let Xe=$e[st],_t=Ue[Xe.materialIndex];_t&&_t.visible&&E.push(A,Ie,_t,ie,fe.z,Xe,k)}}else Ue.visible&&E.push(A,Ie,Ue,ie,fe.z,null,k)}}}let Pe=A.children;for(let We=0,Ie=Pe.length;We<Ie;We++)wu(Pe[We],k,ie,K)}function Lp(A,k,ie,K){let{opaque:J,transmissive:Pe,transparent:We}=A;M.setupLightsView(ie),H===!0&&Y.setGlobalState(R.clippingPlanes,ie),K&&O.viewport(Me.copy(K)),J.length>0&&Ac(J,k,ie),Pe.length>0&&Ac(Pe,k,ie),We.length>0&&Ac(We,k,ie),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function Dp(A,k,ie,K){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[K.id]===void 0){let Xe=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[K.id]=new Gt(1,1,{generateMipmaps:!0,type:Xe?xn:Jn,minFilter:bi,samples:Math.max(4,rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let Pe=M.state.transmissionRenderTarget[K.id],We=K.viewport||Me;Pe.setSize(We.z*R.transmissionResolutionScale,We.w*R.transmissionResolutionScale);let Ie=R.getRenderTarget(),Ue=R.getActiveCubeFace(),$e=R.getActiveMipmapLevel();R.setRenderTarget(Pe),R.getClearColor(ae),Ee=R.getClearAlpha(),Ee<1&&R.setClearColor(16777215,.5),R.clear(),_e&&Re.render(ie);let st=R.toneMapping;R.toneMapping=oi;let Mt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),M.setupLightsView(K),H===!0&&Y.setGlobalState(R.clippingPlanes,K),Ac(A,ie,K),ee.updateMultisampleRenderTarget(Pe),ee.updateRenderTargetMipmap(Pe),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let _t=0,nn=k.length;_t<nn;_t++){let Ht=k[_t],{object:Ot,geometry:Tn,material:qe,group:zn}=Ht;if(qe.side===on&&Ot.layers.test(K.layers)){let It=qe.side;qe.side=En,qe.needsUpdate=!0,Np(Ot,ie,K,Tn,qe,zn),qe.side=It,qe.needsUpdate=!0,Xe=!0}}Xe===!0&&(ee.updateMultisampleRenderTarget(Pe),ee.updateRenderTargetMipmap(Pe))}R.setRenderTarget(Ie,Ue,$e),R.setClearColor(ae,Ee),Mt!==void 0&&(K.viewport=Mt),R.toneMapping=st}function Ac(A,k,ie){let K=k.isScene===!0?k.overrideMaterial:null;for(let J=0,Pe=A.length;J<Pe;J++){let We=A[J],{object:Ie,geometry:Ue,group:$e}=We,st=We.material;st.allowOverride===!0&&K!==null&&(st=K),Ie.layers.test(ie.layers)&&Np(Ie,k,ie,Ue,st,$e)}}function Np(A,k,ie,K,J,Pe){B!==null&&J.isNodeMaterial&&B.setObject(A,J),A.onBeforeRender(R,k,ie,K,J,Pe),A.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(R,k,ie,K,A,Pe),J.transparent===!0&&J.side===on&&J.forceSinglePass===!1?(J.side=En,J.needsUpdate=!0,R.renderBufferDirect(ie,k,K,J,A,Pe),J.side=Yi,J.needsUpdate=!0,R.renderBufferDirect(ie,k,K,J,A,Pe),J.side=on):R.renderBufferDirect(ie,k,K,J,A,Pe),A.onAfterRender(R,k,ie,K,J,Pe)}function Fp(A){let k=0;for(let ie of A)ie.texture!==null&&k++;return k}function Ja(A,k,ie){k.isScene!==!0&&(k=ye);let K=se.get(A),J=M.state.lights,Pe=M.state.shadowsArray,We=J.state.version,Ie=G.getParameters(A,J.state,Pe,k,ie,M.state.lightProbeGridArray),Ue=G.getProgramCacheKey(Ie),$e=K.programs;K.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,K.fog=k.fog;let st=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;K.envMap=T.get(A.envMap||K.environment,st),K.envMapRotation=K.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,$e===void 0&&(A.addEventListener("dispose",at),$e=new Map,K.programs=$e,K.programVariants=new Map);let Mt=$e.get(Ue);if(Mt!==void 0){if(K.currentProgram===Mt&&K.lightsStateVersion===We)return Op(A,Ie),Mt}else Ie.uniforms=G.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,ie,Ie),A.onBeforeCompile(Ie,R),Mt=G.acquireProgram(Ie,Ue),$e.set(Ue,Mt),K.uniforms=Ie.uniforms;let Xe=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xe.clippingPlanes=Y.uniform),Op(A,Ie),K.needsLights=Lb(A),K.lightsStateVersion=We,K.needsLights&&(Xe.ambientLightColor.value=J.state.ambient,Xe.sunLights.value=J.state.sun,Xe.sunLightShadows.value=J.state.sunShadow,Xe.directionalLights.value=J.state.directional,Xe.directionalLightShadows.value=J.state.directionalShadow,Xe.spotLights.value=J.state.spot,Xe.spotLightShadows.value=J.state.spotShadow,Xe.rectAreaLights.value=J.state.rectArea,Xe.ltc_1.value=J.state.rectAreaLTC1,Xe.ltc_2.value=J.state.rectAreaLTC2,Xe.pointLights.value=J.state.point,Xe.pointLightShadows.value=J.state.pointShadow,Xe.hemisphereLights.value=J.state.hemi,Xe.sunShadowMatrix.value=J.state.sunShadowMatrix,Xe.sunShadowCascade.value=J.state.sunShadowCascade,Xe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Xe.spotLightMatrix.value=J.state.spotLightMatrix,Xe.spotLightMap.value=J.state.spotLightMap,Xe.pointShadowMatrix.value=J.state.pointShadowMatrix),K.numLightProbeGrids=Fp(M.state.lightProbeGridArray),K.currentProgram=Mt,K.uniformsList=null,Mt}function Cb(A,k,ie,K,J){let Pe=se.get(A),We=Pe.currentProgram.id+","+K+","+J,Ie=Pe.programVariants.get(We);return Ie===void 0?(Ie=Ja(A,k,ie),Pe.programVariants.set(We,Ie)):(Pe.currentProgram=Ie,Pe.uniformsList=null,Pe.outputColorSpace=K,Pe.toneMapping=J),Ie}function Up(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=ka.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function Op(A,k){let ie=se.get(A);ie.outputColorSpace=k.outputColorSpace,ie.batching=k.batching,ie.batchingColor=k.batchingColor,ie.instancing=k.instancing,ie.instancingColor=k.instancingColor,ie.instancingMorph=k.instancingMorph,ie.skinning=k.skinning,ie.morphTargets=k.morphTargets,ie.morphNormals=k.morphNormals,ie.morphColors=k.morphColors,ie.morphTargetsCount=k.morphTargetsCount,ie.numClippingPlanes=k.numClippingPlanes,ie.numIntersection=k.numClipIntersection,ie.vertexAlphas=k.vertexAlphas,ie.vertexTangents=k.vertexTangents,ie.toneMapping=k.toneMapping}function Pb(A,k,ie,K,J){k.isScene!==!0&&(k=ye),ee.resetTextureUnits();let Pe=k.fog,We=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?k.environment:null,Ie=le===null?R.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:gt.workingColorSpace,Ue=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,$e=T.get(K.envMap||We,Ue),st=K.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Mt=!!ie.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Xe=!!ie.morphAttributes.position,_t=!!ie.morphAttributes.normal,nn=!!ie.morphAttributes.color,Ht=oi;K.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Ht=R.toneMapping);let Ot=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Tn=Ot!==void 0?Ot.length:0,qe=se.get(K),zn=M.state.lights;if(H===!0&&(Z===!0||A!==he)){let qt=A===he&&K.id===Q;Y.setState(K,A,qt)}let It=!1,sr=!1;K.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==zn.state.version||J.isBatchedMesh&&qe.batching===!1||!J.isBatchedMesh&&qe.batching===!0||J.isBatchedMesh&&qe.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&qe.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&qe.instancing===!1||!J.isInstancedMesh&&qe.instancing===!0||J.isSkinnedMesh&&qe.skinning===!1||!J.isSkinnedMesh&&qe.skinning===!0||J.isInstancedMesh&&qe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&qe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&qe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&qe.instancingMorph===!1&&J.morphTexture!==null||qe.envMap!==$e||K.fog===!0&&qe.fog!==Pe||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Y.numPlanes||qe.numIntersection!==Y.numIntersection)||qe.vertexAlphas!==st||qe.vertexTangents!==Mt||qe.morphTargets!==Xe||qe.morphNormals!==_t||qe.morphColors!==nn||qe.morphTargetsCount!==Tn||qe.numLightProbeGrids!==Fp(M.state.lightProbeGridArray)?It=!0:(qe.outputColorSpace!==Ie||qe.toneMapping!==Ht)&&(sr=!0):(It=!0,qe.__version=K.version);let An=qe.currentProgram;(It===!0||sr===!0)&&(An=sr===!0?Cb(K,k,J,Ie,Ht):Ja(K,k,J),B&&K.isNodeMaterial&&B.onUpdateProgram(K,An,qe));let Rc=!1,Cs=!1,rr=!1,Rt=An.getUniforms(),yn=qe.uniforms;if(O.useProgram(An.program)&&(Rc=!0,Cs=!0,rr=!0),K.id!==Q&&(Q=K.id,Cs=!0),Rc||he!==A){O.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Rt.setValue(D,"projectionMatrix",A.projectionMatrix),Rt.setValue(D,"viewMatrix",A.matrixWorldInverse);let pn=Rt.map.cameraPosition;pn!==void 0&&pn.setValue(D,xe.setFromMatrixPosition(A.matrixWorld)),rt.logarithmicDepthBuffer&&Rt.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Rt.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),he!==A&&(he=A,Cs=!0,rr=!0)}if(qe.needsLights&&(zn.state.sunShadowMap.length>0&&Rt.setValue(D,"sunShadowMap",zn.state.sunShadowMap,ee),zn.state.directionalShadowMap.length>0&&Rt.setValue(D,"directionalShadowMap",zn.state.directionalShadowMap,ee),zn.state.spotShadowMap.length>0&&Rt.setValue(D,"spotShadowMap",zn.state.spotShadowMap,ee),zn.state.pointShadowMap.length>0&&Rt.setValue(D,"pointShadowMap",zn.state.pointShadowMap,ee)),J.isSkinnedMesh){Rt.setOptional(D,J,"bindMatrix"),Rt.setOptional(D,J,"bindMatrixInverse");let qt=J.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Rt.setValue(D,"boneTexture",qt.boneTexture,ee))}J.isBatchedMesh&&(Rt.setOptional(D,J,"batchingTexture"),Rt.setValue(D,"batchingTexture",J._matricesTexture,ee),Rt.setOptional(D,J,"batchingIdTexture"),Rt.setValue(D,"batchingIdTexture",J._indirectTexture,ee),Rt.setOptional(D,J,"batchingColorTexture"),J._colorsTexture!==null&&Rt.setValue(D,"batchingColorTexture",J._colorsTexture,ee));let Mi=ie.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&L.update(J,ie,An),(Cs||qe.receiveShadow!==J.receiveShadow)&&(qe.receiveShadow=J.receiveShadow,Rt.setValue(D,"receiveShadow",J.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&k.environment!==null&&(yn.envMapIntensity.value=k.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=nS()),Cs){if(Rt.setValue(D,"toneMappingExposure",R.toneMappingExposure),qe.needsLights&&Ib(yn,rr),Pe&&K.fog===!0&&oe.refreshFogUniforms(yn,Pe),oe.refreshMaterialUniforms(yn,K,Se,Be,M.state.transmissionRenderTarget[A.id]),qe.needsLights&&qe.numLightProbeGrids>0){let qt=_,pn=0;for(let ki of M.state.lightProbeGridArray)ki.texture!==null&&(qt.textures[pn]=ki.texture,qt.min[pn]=ki.boundingBox.min,qt.max[pn]=ki.boundingBox.max,qt.resolution[pn]=ki.resolution,qt.intensity[pn]=ki.intensity,pn++);for(let ki in qt)qt[ki].length=pn;yn.probesSH.value=qt.textures,yn.probesMin.value=qt.min,yn.probesMax.value=qt.max,yn.probesResolution.value=qt.resolution,yn.probesIntensity.value=qt.intensity}ka.upload(D,Up(qe),yn,ee)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ka.upload(D,Up(qe),yn,ee),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Rt.setValue(D,"center",J.center),Rt.setValue(D,"modelViewMatrix",J.modelViewMatrix),Rt.setValue(D,"normalMatrix",J.normalMatrix),Rt.setValue(D,"modelMatrix",J.matrixWorld),K.uniformsGroups!==void 0){let qt=K.uniformsGroups;for(let pn=0,ki=qt.length;pn<ki;pn++){let Bp=qt[pn];ve.update(Bp,An),ve.bind(Bp,An)}}return An}function Ib(A,k){A.ambientLightColor.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Lb(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(A,k,ie){let K=se.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),se.get(A.texture).__webglTexture=k,se.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ie,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let ie=se.get(A);ie.__webglFramebuffer=k,ie.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,ie=0){le=A,re=k,U=ie;let K=null,J=!1,Pe=!1;if(A){let Ie=se.get(A);if(Ie.__useDefaultFramebuffer!==void 0){O.bindFramebuffer(D.FRAMEBUFFER,Ie.__webglFramebuffer),Me.copy(A.viewport),Te.copy(A.scissor),Qe=A.scissorTest,O.viewport(Me),O.scissor(Te),O.setScissorTest(Qe),Q=-1;return}else if(Ie.__webglFramebuffer===void 0)ee.setupRenderTarget(A);else if(Ie.__hasExternalTextures)ee.rebindTextures(A,se.get(A.texture).__webglTexture,se.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let st=A.depthTexture;if(Ie.__boundDepthTexture!==st){if(st!==null&&se.has(st)&&(A.width!==st.image.width||A.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(A)}}let Ue=A.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Pe=!0);let $e=se.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($e[k])?K=$e[k][ie]:K=$e[k],J=!0):A.samples>0&&ee.useMultisampledRTT(A)===!1?K=se.get(A).__webglMultisampledFramebuffer:Array.isArray($e)?K=$e[ie]:K=$e,Me.copy(A.viewport),Te.copy(A.scissor),Qe=A.scissorTest}else Me.copy(je).multiplyScalar(Se).round(),Te.copy(tt).multiplyScalar(Se).round(),Qe=ht;if(ie!==0&&(K=F),O.bindFramebuffer(D.FRAMEBUFFER,K)&&O.drawBuffers(A,K),O.viewport(Me),O.scissor(Te),O.setScissorTest(Qe),J){let Ie=se.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ie.__webglTexture,ie)}else if(Pe){let Ie=k;for(let Ue=0;Ue<A.textures.length;Ue++){let $e=se.get(A.textures[Ue]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ue,$e.__webglTexture,ie,Ie)}}else if(A!==null&&ie!==0){let Ie=se.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ie.__webglTexture,ie)}Q=-1};function kp(A){let k=se.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=rt.textureFormatReadable(A.format),k.__typeReadable=rt.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,ie,K,J,Pe,We,Ie=0){if(!(A&&A.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(Ue=Ue[We]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let $e=O.getBoundFramebuffer(D.READ_FRAMEBUFFER);O.bindFramebuffer(D.READ_FRAMEBUFFER,Ue);try{let st=A.textures[Ie],Mt=st.format,Xe=st.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ie);let _t=kp(st);if(_t.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-K&&ie>=0&&ie<=A.height-J&&D.readPixels(k,ie,K,J,ne.convert(Mt),ne.convert(Xe),Pe)}finally{O.bindFramebuffer(D.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(A,k,ie,K,J,Pe,We,Ie=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(Ue=Ue[We]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(k>=0&&k<=A.width-K&&ie>=0&&ie<=A.height-J){let $e=O.getBoundFramebuffer(D.READ_FRAMEBUFFER);O.bindFramebuffer(D.READ_FRAMEBUFFER,Ue);let st=A.textures[Ie],Mt=st.format,Xe=st.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ie);let _t=kp(st);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nn=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,nn),D.bufferData(D.PIXEL_PACK_BUFFER,Pe.byteLength,D.STREAM_READ),D.readPixels(k,ie,K,J,ne.convert(Mt),ne.convert(Xe),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),O.bindFramebuffer(D.READ_FRAMEBUFFER,$e);let Ht=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await xg(D,Ht,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,nn),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Pe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(nn),D.deleteSync(Ht),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,ie=0){let K=Math.pow(2,-ie),J=Math.floor(A.image.width*K),Pe=Math.floor(A.image.height*K),We=k!==null?k.x:0,Ie=k!==null?k.y:0;ee.setTexture2D(A,0),O.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,ie,0,0,We,Ie,J,Pe),O.unbindTexture()},this.copyTextureToTexture=function(A,k,ie=null,K=null,J=0,Pe=0){let We,Ie,Ue,$e,st,Mt,Xe,_t,nn,Ht=A.isCompressedTexture?A.mipmaps[Pe]:A.image;if(ie!==null)We=ie.max.x-ie.min.x,Ie=ie.max.y-ie.min.y,Ue=ie.isBox3?ie.max.z-ie.min.z:1,$e=ie.min.x,st=ie.min.y,Mt=ie.isBox3?ie.min.z:0;else{let Rt=Math.pow(2,-J);We=Math.floor(A.width*Rt),Ie=Math.floor(A.height*Rt),A.isDataArrayTexture?Ue=Ht.depth:A.isData3DTexture?Ue=Math.floor(Ht.depth*Rt):Ue=1,$e=0,st=0,Mt=0}K!==null?(Xe=K.x,_t=K.y,nn=K.z):(Xe=0,_t=0,nn=0);let Ot=ne.convert(k.format),Tn=ne.convert(k.type),qe;k.isData3DTexture?(ee.setTexture3D(k,0),qe=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ee.setTexture2DArray(k,0),qe=D.TEXTURE_2D_ARRAY):(ee.setTexture2D(k,0),qe=D.TEXTURE_2D),O.activeTexture(D.TEXTURE0),O.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),O.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),O.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);let zn=O.getParameter(D.UNPACK_ROW_LENGTH),It=O.getParameter(D.UNPACK_IMAGE_HEIGHT),sr=O.getParameter(D.UNPACK_SKIP_PIXELS),An=O.getParameter(D.UNPACK_SKIP_ROWS),Rc=O.getParameter(D.UNPACK_SKIP_IMAGES);O.pixelStorei(D.UNPACK_ROW_LENGTH,Ht.width),O.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ht.height),O.pixelStorei(D.UNPACK_SKIP_PIXELS,$e),O.pixelStorei(D.UNPACK_SKIP_ROWS,st),O.pixelStorei(D.UNPACK_SKIP_IMAGES,Mt);let Cs=A.isDataArrayTexture||A.isData3DTexture,rr=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let Rt=se.get(A),yn=se.get(k),Mi=se.get(Rt.__renderTarget),qt=se.get(yn.__renderTarget);O.bindFramebuffer(D.READ_FRAMEBUFFER,Mi.__webglFramebuffer),O.bindFramebuffer(D.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let pn=0;pn<Ue;pn++)Cs&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,se.get(A).__webglTexture,J,Mt+pn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,se.get(k).__webglTexture,Pe,nn+pn)),D.blitFramebuffer($e,st,$e+We,st+Ie,Xe,_t,Xe+We,_t+Ie,D.DEPTH_BUFFER_BIT,D.NEAREST);O.bindFramebuffer(D.READ_FRAMEBUFFER,null),O.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||se.has(A)){let Rt=se.get(A),yn=se.get(k);O.bindFramebuffer(D.READ_FRAMEBUFFER,W),O.bindFramebuffer(D.DRAW_FRAMEBUFFER,q);for(let Mi=0;Mi<Ue;Mi++)Cs?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.__webglTexture,J,Mt+Mi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Rt.__webglTexture,J),rr?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yn.__webglTexture,Pe,nn+Mi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,yn.__webglTexture,Pe),J!==0?D.blitFramebuffer($e,st,$e+We,st+Ie,Xe,_t,Xe+We,_t+Ie,D.COLOR_BUFFER_BIT,D.NEAREST):rr?D.copyTexSubImage3D(qe,Pe,Xe,_t,nn+Mi,$e,st,We,Ie):D.copyTexSubImage2D(qe,Pe,Xe,_t,$e,st,We,Ie);O.bindFramebuffer(D.READ_FRAMEBUFFER,null),O.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else rr?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(qe,Pe,Xe,_t,nn,We,Ie,Ue,Ot,Tn,Ht.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(qe,Pe,Xe,_t,nn,Ht.width,Ht.height,Ue,Ot,Ht.data):D.texSubImage3D(qe,Pe,Xe,_t,nn,We,Ie,Ue,Ot,Tn,Ht):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Pe,Xe,_t,We,Ie,Ot,Tn,Ht.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Pe,Xe,_t,Ht.width,Ht.height,Ot,Ht.data):D.texSubImage2D(D.TEXTURE_2D,Pe,Xe,_t,We,Ie,Ot,Tn,Ht);O.pixelStorei(D.UNPACK_ROW_LENGTH,zn),O.pixelStorei(D.UNPACK_IMAGE_HEIGHT,It),O.pixelStorei(D.UNPACK_SKIP_PIXELS,sr),O.pixelStorei(D.UNPACK_SKIP_ROWS,An),O.pixelStorei(D.UNPACK_SKIP_IMAGES,Rc),Pe===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&D.generateMipmap(qe),O.unbindTexture()},this.initRenderTarget=function(A){se.get(A).__webglFramebuffer===void 0&&ee.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ee.setTextureCube(A,0):A.isData3DTexture?ee.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ee.setTexture2DArray(A,0):ee.setTexture2D(A,0),O.unbindTexture()},this.resetState=function(){re=0,U=0,le=null,O.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};function oc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new lt;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=o0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let m=o0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function o0(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Ln:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new rn(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);o.setComponent(d+u,m,x)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var h0=new Float64Array(1),c0=new Int32Array(h0.buffer);function u0(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let M of n)s+=M.itemSize;let r=n.length>0?n[0].count:0,a=t?t.count:r,o=e*.5,c=Math.pow(10,Math.log10(1/e)),l=o*c,h=new Float64Array(r*s),u=0;for(let M of n){let v=M.itemSize;for(let w=0;w<r;w++)for(let C=0;C<v;C++){let R=Math.trunc(M.getComponent(w,C)*c+l)+0;h[w*s+u+C]=R===R?R:.5}u+=v}let d=1;for(;d<r*2;)d<<=1;let f=d-1,m=new Uint32Array(d).fill(4294967295),x=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),p=new Uint32Array(a),b=0;for(let M=0;M<a;M++){let v=t?t.getX(M):M,w=x[v];if(w===4294967295){let C=v*s,R=-2128831035;for(let B=0;B<s;B++)h0[0]=h[C+B],R^=c0[0]^c0[1],R=Math.imul(R,2654435761),R^=R>>>16;R=Math.imul(R,2246822507),R^=R>>>13,R=Math.imul(R,3266489909),R^=R>>>16;let N=R&f;for(;;){let B=m[N];if(B===4294967295){g[b]=v,w=b++,m[N]=v;break}let F=B*s,W=!0;for(let q=0;q<s;q++)if(h[F+q]!==h[C+q]){W=!1;break}if(W){w=x[B];break}N=N+1&f}x[v]=w}p[M]=w}let y=g.subarray(0,b),_=new Map,E=i.clone();for(let M in i.attributes)E.setAttribute(M,l0(i.attributes[M],y,_));for(let M in i.morphAttributes)E.morphAttributes[M]=i.morphAttributes[M].map(v=>l0(v,y,_));return E.setIndex(b>65535?new gr(p.buffer,1):new mr(p,1)),E}function of(i,e){if(e===Fd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Oa||e===tc){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Oa)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function l0(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?t.get(s):void 0;if(a===void 0){let c=new s.array.constructor(e.length*r);for(let l=0;l<e.length;l++)for(let h=0;h<r;h++)c[l*r+h]=s.array[e[l]*r+h];a=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&t.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}function d0(i){let e=new Map,t=new Map,n=i.clone();return f0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function f0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)f0(i.children[n],e.children[n],t)}var Fh=class extends Ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new pf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new Uh(t,xt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Uh(t,xt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Rf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=vs.extractUrlBase(e);a=vs.resolveURL(l,this.path)}else a=vs.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ca(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===x0){try{a[xt.KHR_BINARY_GLTF]=new Cf(e)}catch(u){s&&s(u);return}r=JSON.parse(a[xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Uf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case xt.KHR_MATERIALS_UNLIT:a[u]=new df;break;case xt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Pf(r,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:a[u]=new If;break;case xt.KHR_MESH_QUANTIZATION:a[u]=new Lf;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function iS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Qt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},uf=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Le(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Mn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new gi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new qo(h),l.distance=u;break;case"spot":l=new Wo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),es(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},df=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return Xn}extendParams(e,t,n){let s=[];e.color=new Le(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Mn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Bt))}return Promise.all(s)}},ff=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},pf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ue(r,r)}return Promise.all(s)}},mf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},gf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},bf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},xf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Mn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Bt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},vf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},_f=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(r[0],r[1],r[2],Mn),Promise.all(s)}},yf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Mf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(r[0],r[1],r[2],Mn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Bt)),Promise.all(s)}},Sf=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},wf=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Ef=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Tf=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Af=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Uh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Rf=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==xi.TRIANGLES&&l.mode!==xi.TRIANGLE_STRIP&&l.mode!==xi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let x=new Oe,g=new P,p=new mt,b=new P(1,1,1),y=new si(m.geometry,m.material,d);for(let E=0;E<d;E++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,E),c.SCALE&&b.fromBufferAttribute(c.SCALE,E),y.setMatrixAt(E,x.compose(g,p,b));let _=null;for(let E in c)if(E==="_COLOR_0"){let M=c[E];y.instanceColor=new mn(M.array,M.itemSize,M.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(_===null){let v=y.geometry;_=new lt,_.name=v.name;for(let w in v.attributes)_.setAttribute(w,v.attributes[w]);for(let w in v.morphAttributes)_.morphAttributes[w]=v.morphAttributes[w];v.index!==null&&_.setIndex(v.index),_.morphTargetsRelative=v.morphTargetsRelative;for(let w of v.groups)_.addGroup(w.start,w.count,w.materialIndex);v.boundingBox!==null&&(_.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(_.boundingSphere=v.boundingSphere.clone()),_.drawRange.start=v.drawRange.start,_.drawRange.count=v.drawRange.count,_.userData=Object.assign({},v.userData),y.geometry=_}let M=c[E];_.setAttribute(E,new mn(M.array,M.itemSize,M.normalized))}$t.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},x0="glTF",cc=12,p0={JSON:1313821514,BIN:5130562},Cf=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,cc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==x0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-cc,r=new DataView(e,cc),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===p0.JSON){let l=new Uint8Array(e,cc+a,o);this.content=n.decode(l)}else if(c===p0.BIN){let l=cc+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Pf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Nf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Nf[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Ha[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let m in f.attributes){let x=f.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(f)},o,l,Mn,d)})})}},If=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Lf=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},Oh=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,x=m-l,g=-2*f+3*d,p=f-d,b=1-g,y=p-d+u;for(let _=0;_!==o;_++){let E=a[x+_+o],M=a[x+_+c]*h,v=a[m+_+o],w=a[m+_]*h;r[_]=b*E+y*M+g*v+p*w}return r}},sS=new mt,Df=class extends Oh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return sS.fromArray(r).normalize().toArray(r),r}},xi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ha={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},m0={9728:Ut,9729:an,9984:Fa,9985:Vl,9986:Ko,9987:bi},g0={33071:Wn,33648:ga,10497:wn},cf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Nf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rS={CUBICSPLINE:void 0,LINEAR:dr,STEP:ur},lf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function aS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Dt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yi})),i.DefaultMaterial}function Dr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function es(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function oS(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function cS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lS(i){let e,t=i.extensions&&i.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hf(t.attributes):e=i.indices+":"+hf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+hf(i.targets[n]);return e}function hf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ff(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var uS=new Oe,Uf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new iS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new wr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Xo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ca(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Dr(r,o,s),es(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(vs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=cf[s.type],o=Ha[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new rn(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=cf[s.type],l=Ha[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(f&&f!==u){let p=Math.floor(d/f),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(b);y||(x=new l(o,p*f,s.count*f/h),y=new br(x,f/h),t.cache.add(b,y)),g=new Fs(y,c,d%f/h,m)}else o===null?x=new l(s.count*c):x=new l(o,d,s.count*c),g=new rn(x,c,m);if(s.sparse!==void 0){let p=cf.SCALAR,b=Ha[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,E=new b(a[1],y,s.sparse.count*p),M=new l(a[2],_,s.sparse.count*c);o!==null&&(g=new rn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let v=0,w=E.length;v<w;v++){let C=E[v];if(g.setX(C,M[v*c]),c>=2&&g.setY(C,M[v*c+1]),c>=3&&g.setZ(C,M[v*c+2]),c>=4&&g.setW(C,M[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=m0[d.magFilter]||an,h.minFilter=m0[d.minFilter]||bi,h.wrapS=g0[d.wrapS]||wn,h.wrapT=g0[d.wrapT]||wn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ut&&h.minFilter!==an,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(f,m){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let p=new fn(g);p.needsUpdate=!0,f(p)}),t.load(vs.resolveURL(d,r.path),x,void 0,m)})})}let u=h.then(function(d){return l===!0&&o.revokeObjectURL(c),es(d,a),d.userData.mimeType=a.mimeType||hS(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[xt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ta,Pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ea,Pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Dt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[xt.KHR_MATERIALS_UNLIT]){let u=s[xt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Le(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Mn),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Bt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=on);let h=r.alphaMode||lf.OPAQUE;if(h===lf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===lf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Xn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ue(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Xn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Xn){let u=r.emissiveFactor;o.emissive=new Le().setRGB(u[0],u[1],u[2],Mn)}return r.emissiveTexture!==void 0&&a!==Xn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Bt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),es(u,r),t.associations.set(u,{materials:e}),r.extensions&&Dr(s,u,r),u})}createUniqueName(e){let t=kt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return b0(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=lS(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=b0(new lt,l,t),l.mode===xi.TRIANGLE_STRIP?d=d.then(f=>of(f,tc)):l.mode===xi.TRIANGLE_FAN&&(d=d.then(f=>of(f,Oa))),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?aS(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let x=h[f],g=a[f],p,b=l[f];if(g.mode===xi.TRIANGLES||g.mode===xi.TRIANGLE_STRIP||g.mode===xi.TRIANGLE_FAN||g.mode===void 0){let y=r.isSkinnedMesh===!0,_=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");y&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=y&&_?new yo(x,b):new et(x,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===xi.LINES)p=new So(x,b);else if(g.mode===xi.LINE_STRIP)p=new vr(x,b);else if(g.mode===xi.LINE_LOOP)p=new wo(x,b);else if(g.mode===xi.POINTS)p=new _r(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&cS(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),es(p,r),g.extensions&&Dr(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Dr(s,u[0],r),u[0];let d=new yt;r.extensions&&Dr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new sn(Zi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Yn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),es(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new Oe;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Mo(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],m=s.samplers[f.sampler],x=f.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,b=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(m),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let y=0,_=d.length;y<_;y++){let E=d[y],M=f[y],v=m[y],w=x[y],C=g[y];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let R=n._createAnimationTracks(E,M,v,w,C);if(R)for(let N=0;N<R.length;N++)p.push(R[N])}let b=new Go(r,void 0,p);return es(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,uS)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,m=u[0];h.pivot=new P().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new wa:l.length>1?h=new yt:l.length===1?h=l[0]:h=new $t,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),es(h,r),r.extensions&&Dr(n,h,r),r.matrix!==void 0){let u=new Oe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new yt;n.name&&(r.name=s.createUniqueName(n.name)),es(r,n),n.extensions&&Dr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let d=c[h];d.parent!==null?r.add(d0(d)):r.add(d)}let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Pn||d instanceof fn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Ws[r.path]===Ws.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(Ws[r.path]){case Ws.weights:h=gs;break;case Ws.rotation:h=bs;break;case Ws.translation:case Ws.scale:h=Bs;break;default:n.itemSize===1?h=gs:h=Bs;break}let u=s.interpolation!==void 0?rS[s.interpolation]:dr,d=this._getArrayFromAccessor(n);for(let f=0,m=c.length;f<m;f++){let x=new h(c[f]+"."+Ws[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ff(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof bs?Df:Oh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function dS(i,e,t){let n=e.attributes,s=new ii;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),o.normalized){let h=Ff(Ha[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,c=new P;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=Ff(Ha[d.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new qn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function b0(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Nf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return gt.workingColorSpace!==Mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),es(i,e),dS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?oS(i,e.targets,t):i})}var v0=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var b=new Uint8Array(p.length),y=0;y<p.length;++y){var _=p.charCodeAt(y);b[y]=_>96?_-97:_>64?_-39:_+4}for(var E=0,y=0;y<p.length;++y)b[E++]=b[y]<60?n[b[y]]:(b[y]-60)*64+b[++y];return b.buffer.slice(0,E)}function c(p,b,y,_,E,M,v){var w=p.exports.sbrk,C=_+3&-4,R=w(C*E),N=w(M.length),B=new Uint8Array(p.exports.memory.buffer);B.set(M,N);var F=b(R,_,E,N,M.length);if(F==0&&v&&v(R,C,E),y.set(B.subarray(R,R+_*E)),w(R-w(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var b={object:new Worker(p),pending:0,requests:{}};return b.object.onmessage=function(y){var _=y.data;b.pending-=_.count,b.requests[_.id][_.action](_.value),delete b.requests[_.id]},b}function m(p){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),y=new Blob([b],{type:"text/javascript"}),_=URL.createObjectURL(y),E=u.length;E<p;++E)u[E]=f(_);for(var E=p;E<u.length;++E)u[E].object.postMessage({});u.length=p,URL.revokeObjectURL(_)}function x(p,b,y,_,E){for(var M=u[0],v=1;v<u.length;++v)u[v].pending<M.pending&&(M=u[v]);return new Promise(function(w,C){var R=new Uint8Array(y),N=++d;M.pending+=p,M.requests[N]={resolve:w,reject:C},M.object.postMessage({id:N,count:p,size:b,source:R,mode:_,filter:E},[R.buffer])})}function g(p){var b=p.data;self.ready.then(function(y){if(!b.id)return self.close();try{var _=new Uint8Array(b.count*b.size);c(y,y.exports[b.mode],_,b.count,b.size,b.source,y.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:_},[_.buffer])}catch(E){self.postMessage({id:b.id,count:b.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,b,y,_,E){c(r,r.exports.meshopt_decodeVertexBuffer,p,b,y,_,r.exports[l[E]])},decodeIndexBuffer:function(p,b,y,_){c(r,r.exports.meshopt_decodeIndexBuffer,p,b,y,_)},decodeIndexSequence:function(p,b,y,_){c(r,r.exports.meshopt_decodeIndexSequence,p,b,y,_)},decodeGltfBuffer:function(p,b,y,_,E,M){c(r,r.exports[h[E]],p,b,y,_,r.exports[l[M]])},decodeGltfBufferAsync:function(p,b,y,_,E){return u.length>0?x(p,b,y,h[_],l[E]):a.then(function(){var M=new Uint8Array(p*b);return c(r,r.exports[h[_]],M,p,b,y,r.exports[l[E]]),M})}}})();var fS=i=>()=>(i=Math.imul(i^i>>>15,2246822519)+2654435769|0,((i^i>>>13)>>>0)/4294967296);function Bf(i,e,t){let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n}function zf(i,e){let t=new ds(i);return t.wrapS=t.wrapT=wn,t.anisotropy=8,e&&(t.colorSpace=Bt),t}function _0(i,e,t,n){let s=new ImageData(e,t);for(let r=0;r<t;r++)for(let a=0;a<e;a++){let o=(d,f)=>i[(f+t)%t*e+(d+e)%e],c=(o(a-1,r)-o(a+1,r))*n,l=(o(a,r-1)-o(a,r+1))*n,h=Math.hypot(c,l,1),u=(r*e+a)*4;s.data[u]=(c/h*.5+.5)*255,s.data[u+1]=(-l/h*.5+.5)*255,s.data[u+2]=(1/h*.5+.5)*255,s.data[u+3]=255}return zf(Bf(e,t,r=>r.putImageData(s,0,0)))}function pS(){let t=fS(7),n=new Float32Array(256*256),s=new Float32Array(256);for(let a of[[6,.5],[14,.55],[34,.4],[90,.22]])for(let o=0;o<a[0];o++){let c=t()*256,l=256/a[0]*.36,h=(t()*2-1)*a[1];for(let u=0;u<256;u++){let d=Math.abs(u-c);d=Math.min(d,256-d),s[u]+=h*Math.exp(-d*d/(l*l))}}for(let a=0;a<256;a++)for(let o=0;o<256;o++){let c=(a+3*Math.sin(o/256*6.283)+256)%256,l=Math.floor(c),h=c-l;n[a*256+o]=s[l]*(1-h)+s[(l+1)%256]*h}let r=new ImageData(256,256);for(let a=0;a<256*256;a++){let o=Math.max(.45,Math.min(1.35,.92+n[a]*.36));r.data[a*4]=r.data[a*4+1]=r.data[a*4+2]=Math.min(255,o*188),r.data[a*4+3]=255}return{map:zf(Bf(256,256,a=>a.putImageData(r,0,0)),!0),normal:_0(n,256,256,1.5)}}function mS(){let e=new Float32Array(4096);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let s=n/64*Math.PI*16,r=t/64*Math.PI*16;e[t*64+n]=.5*Math.max(Math.sin(s+r*.5),Math.sin(r-s*.5))}return _0(e,64,64,.55)}var Of,kf,gS;function y0(i,{shadows:e=!0}={}){return Of??=pS(),kf??=mS(),i.traverse(t=>{if(!t.isMesh)return;let n=(t.material.name||t.name).replace(/\..*/,""),s={vertexColors:!!t.geometry.attributes.color,name:n},r;n==="hair"?r=new Yt({...s,map:Of.map,normalMap:Of.normal,normalScale:new ue(.55,.55),roughness:.56,sheen:.25,sheenRoughness:.5,sheenColor:new Le("#7a6458")}):n==="skin"?(r=new Yt({...s,roughness:.7,sheen:.16,sheenRoughness:.6,sheenColor:new Le("#ff9a72"),specularIntensity:.45}),bS(r)):n==="cloth"?r=new Yt({...s,side:2,roughness:.82,normalMap:kf,normalScale:new ue(.2,.2),sheen:.6,sheenRoughness:.55,sheenColor:new Le("#7d8490"),specularIntensity:.35}):n==="band"?r=new Yt({...s,roughness:.8,normalMap:kf,normalScale:new ue(.5,.5),sheen:.3,sheenColor:new Le("#ffc2cb")}):n==="eye"?r=new Yt({...s,roughness:.42,specularIntensity:.16}):n==="glint"?r=new Xn({color:"#fffaf2"}):n==="helmet"?r=new Yt({...s,roughness:.48,clearcoat:.25,clearcoatRoughness:.35}):n==="metal"?r=new Dt({...s,metalness:.85,roughness:.32}):n==="frame"?r=new Yt({...s,metalness:.35,roughness:.42,clearcoat:.6,clearcoatRoughness:.25}):n==="chain"?r=new Dt({...s,metalness:.6,roughness:.45,map:gS??=xS()}):n==="shoe"?r=new Yt({...s,roughness:.6,sheen:.3,sheenColor:new Le("#fff")}):r=new Dt({...s,roughness:{rubber:.8,lash:.6,strap:.65,tape:.75,glove:.8,saddle:.55}[n]??.6}),t.material=r,t.castShadow=t.receiveShadow=e&&!["glint","lash","eye","band","strap"].includes(n)}),i}function bS(i){i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
 #undef RE_Direct
 void RE_Skin(const in IncidentLight l,const in vec3 p,const in vec3 n,const in vec3 v,const in vec3 c,const in PhysicalMaterial m,inout ReflectedLight r){RE_Direct_Physical(l,p,n,v,c,m,r);
  float nl=dot(n,l.direction);vec3 w=vec3(.42,.17,.10);vec3 a=clamp((vec3(nl)+w)/((1.+w)*(1.+w)),0.,1.)-clamp(nl,0.,1.);r.directDiffuse+=max(a,vec3(-.05))*l.color*BRDF_Lambert(m.diffuseColor);}
 #define RE_Direct RE_Skin`)}}function xS(){return zf(Bf(64,16,(i,e,t)=>{i.fillStyle="#4a453f",i.fillRect(0,0,e,t);for(let n of[0,32]){i.fillStyle=n?"#e8dcc9":"#b7ab9b",i.beginPath(),i.ellipse(n+9,8,8,7,0,0,7),i.ellipse(n+23,8,8,7,0,0,7),i.rect(n+8,3,16,10),i.fill(),i.fillStyle="#5a534b";for(let s of[9,23])i.beginPath(),i.arc(n+s,8,2.6,0,7),i.fill()}}),!0)}var kh=i=>new P(...i),Bh=new P(1,0,0),vS=Math.PI*2,zh=(i,e,t)=>{let n=i.clone().normalize(),s=e.clone().addScaledVector(n,-e.dot(n)).normalize(),r=new P().crossVectors(n,s);return t.makeBasis(r,n,s)},Ga=class i{constructor(e){this.root=e.scene;let t=this.by={};this.root.traverse(o=>{t[o.name]=o});let n=this.rig=JSON.parse(t.rig.userData.rig);this.bones={},this.root.updateMatrixWorld(!0);let s=this.root.matrixWorld.clone().invert();for(let[o,c]of Object.entries(n.joints)){let l=t[o];this.bones[o]={o:l,parent:l.parent?.isBone?l.parent.name:null,p0:kh(c),m0:new Oe().multiplyMatrices(s,l.matrixWorld),R:new mt,p:kh(c),w:new Oe},l.matrixAutoUpdate=!1}this.rigInv=t.rig.matrixWorld.clone().premultiply(s).invert(),this.root.traverse(o=>{o.isSkinnedMesh&&(o.frustumCulled=!1)});let r=o=>this.bones[o].p0,a=new Oe;this.limb={};for(let o of["L","R"]){let c=o==="L"?1:-1;for(let[l,h,u,d]of[["thigh","shin","foot",[.05*c,.35,1]],["upperarm","forearm","hand",null]]){let f=r(l+"_"+o),m=r(h+"_"+o),x=r(u+"_"+o),g=d?kh(d):m.clone().sub(f.clone().add(x).multiplyScalar(.5)),p=m.clone().sub(f),b=x.clone().sub(m);this.limb[l+o]={pole:g,l1:p.length(),l2:b.length(),i1:zh(p,g,new Oe).clone().transpose(),i2:zh(b,g,new Oe).clone().transpose()}}}this.phase=0,this.wheel=0,this.t=0,this.effort=0,this.report={},this.set(0)}follow(e,t){let n=this.bones[e],s=this.bones[n.parent];s?(n.p.copy(n.p0).sub(s.p0).applyQuaternion(s.R).add(s.p),n.R.copy(s.R)):(n.p.copy(n.p0),n.R.identity()),t&&n.R.premultiply(t)}solve(e,t,n,s,r,a){let o=this.bones[e+"_"+s],c=this.bones[t+"_"+s],l=this.bones[n+"_"+s],h=this.limb[e+s],u=r.clone().sub(o.p),d=h.l1+h.l2,f=Math.min(u.length(),d*.9995);u.normalize();let m=(h.l1*h.l1-h.l2*h.l2+f*f)/(2*f),x=Math.sqrt(Math.max(h.l1*h.l1-m*m,0)),g=h.pole.clone().addScaledVector(u,-h.pole.dot(u)).normalize();c.p.copy(o.p).addScaledVector(u,m).addScaledVector(g,x);let p=new Oe;l.p.copy(o.p).addScaledVector(u,f);let b=l.p.distanceTo(r);return o.R.setFromRotationMatrix(zh(c.p.clone().sub(o.p),h.pole,p).multiply(h.i1)),c.R.setFromRotationMatrix(zh(l.p.clone().sub(c.p),h.pole,p).multiply(h.i2)),a&&l.R.copy(a),{reach:f/d,miss:b,bend:180-Zi.radToDeg(Math.acos(Zi.clamp((h.l1*h.l1+h.l2*h.l2-f*f)/(2*h.l1*h.l2),-1,1)))}}static ankle(e){return Zi.degToRad(9+11*Math.cos(e-3.5))}set(e){this.phase=e;let t=this.rig,n=this.by,s=this.effort,r=new mt,a=new Kt,o=this.t,c=Math.sin(e),l=Math.sin(o*1.9),h=(x,g,p)=>r.setFromEuler(a.set(x,g,p));this.follow("root"),this.follow("hips",h(0,.018*c*s,.012*c*s)),this.follow("spine",h(.004*l,-.01*c*s,-.008*c*s)),this.follow("chest",h(.007*l,-.016*c*s,.012*c*s)),this.follow("neck"),this.follow("head"),this.bones.head.R.slerp(new mt,.85).premultiply(h(.012*Math.sin(o*.9)-.01*s*Math.cos(e*2)*.5,.02*Math.sin(o*.37),.008*c*s));for(let x of["L","R"]){let g=e+(x==="R"?Math.PI:0),p=x==="L"?1:-1,b=i.ankle(g),y=kh(t.bb).add(new P(p*t.pedalX,t.crank*Math.cos(g),t.crank*Math.sin(g))),_=new mt().setFromAxisAngle(Bh,b);n["pedal_"+x].position.copy(y).sub(n.bike.position),n["pedal_"+x].quaternion.copy(_);let E=y.clone().add(new P(0,t.pedalTop+t.soleH,-t.ball).applyQuaternion(_));this.follow("thigh_"+x),this.report["leg"+x]=this.solve("thigh","shin","foot",x,E,_),this.follow("upperarm_"+x),this.report["arm"+x]=this.solve("upperarm","forearm","hand",x,this.bones["hand_"+x].p0,new mt)}n.crank.quaternion.setFromAxisAngle(Bh,e);let d=new Oe,f=new Oe,m=new P(1,1,1);for(let x in this.bones){let g=this.bones[x];f.makeTranslation(-g.p0.x,-g.p0.y,-g.p0.z),g.w.compose(g.p,g.R,m).multiply(f).multiply(g.m0)}for(let x in this.bones){let g=this.bones[x],p=g.parent?d.copy(this.bones[g.parent].w).invert():d.copy(this.rigInv);g.o.matrix.multiplyMatrices(p,g.w),g.o.matrixWorldNeedsUpdate=!0}}roll(e){this.wheel=(this.wheel+e)%vS,this.by.wheel_front.quaternion.setFromAxisAngle(Bh,this.wheel),this.by.wheel_rear.quaternion.setFromAxisAngle(Bh,this.wheel)}helmet(e){let t=this.by;for(let n of["helmet","straps","hair_helmet","band_helmet"])t[n]&&(t[n].visible=e);for(let n of["hair","band"])t[n]&&(t[n].visible=!e)}};var _S=i=>new P(...i),Ms=(i,e,t)=>new P(i,e,t),Hf=Ms(1,0,0),M0=new mt,Gf=Zi.lerp,S0=()=>new Oe;var Hh=class extends Ga{constructor(e){super(e);let t=this.rig,n=o=>this.bones[o].p0,s=this.by;this.body=new yt,this.bikeG=new yt,this.body.rotation.order=this.bikeG.rotation.order="YXZ",this.body.add(s.rig),this.bikeG.add(s.bike);let r=this.limb.thighL;this.legLen=r.l1+r.l2,this.ankleH=t.soleH,this.stand=this.legLen*.985+this.ankleH-(n("thigh_L").y-n("hips").y);let a=n("neck").clone().sub(n("hips"));this.lean0=Math.atan2(a.z,a.y),this.crankRest=2.1}act({ride:e=1,walk:t=0,stride:n=0,tuck:s=0,crouch:r=0,look:a=0,cheer:o=0,sip:c=0}={}){if(e>=1&&!o&&!a&&!c)return;let l=this.rig,h=new mt,u=_=>h.setFromAxisAngle(Hf,_).clone(),d=1-e,f=this.bones.hips,m=Math.abs(Math.sin(t))*.022*n,x=Gf(this.stand-r*.15+m+s*.02,f.p0.y,e),g=.1*n+.55*r+.25*s,p=(-this.lean0+g)*d-o*.3;this.follow("root"),this.follow("hips",u(p*.75)),f.p.y=x,f.p.z=Gf(-g*.18,f.p0.z,e);let b=.008*Math.sin(this.t*2.1);this.follow("spine",u(p*.12+b)),this.follow("chest",u(p*.13+b)),this.follow("neck"),this.follow("head");let y=this.bones.head;y.R.slerp(M0,.9).premultiply(new mt().setFromEuler(new Kt(.1*s-.05*o,a,0,"YXZ")));for(let _ of["L","R"]){let E=_==="L"?1:-1,M=this.phase+(_==="R"?Math.PI:0),v=t+(_==="R"?Math.PI:0),w=Ga.ankle(M),C=this.bones.hips,R=Ms(E*l.pedalX,l.bb[1]+l.crank*Math.cos(M),l.bb[2]+l.crank*Math.sin(M)),N=u(w),B=R.add(Ms(0,l.pedalTop+l.soleH,-l.ball).applyQuaternion(N)),F=Math.max(0,Math.cos(v)),W=Ms(E*(.062+s*.03),this.ankleH+F*.15*n+s*.26,Math.sin(v)*.24*n+s*.1),q=W.lerp(B,e),re=u(Gf(-0+.5*n*Math.max(0,-Math.sin(v))+.35*s,w,e));this.follow("thigh_"+_),this.solve("thigh","shin","foot",_,q,re),this.follow("upperarm_"+_);let U=this.bones["upperarm_"+_].p,le=this.limb["upperarm"+_],Q=le.l1+le.l2,he=Math.sin(v+Math.PI),Me=Ms(U.x+E*(.055+.1*s),U.y-Q*(.955-.1*n-.55*s),U.z+.02+he*.15*n+.1*r*-1+s*.16),Te=Ms(U.x+E*.13,U.y+Q*.94,U.z+.03),Qe=this.bones["hand_"+_].p0,ae=Me.lerp(Qe,e).lerp(Te,o);if(c&&_==="R"){let Be=y.p0;ae.lerp(Ms(-.035,Be.y+.075,Be.z+.2),c)}ae.x+=E*.26*Math.sin(Math.PI*o),ae.z-=.1*Math.sin(Math.PI*o);let Ee=le.pole,Fe=Math.max(d,o,_==="R"?c*.8:0);le.pole=Ee.clone().normalize().lerp(Ms(E*.55,-.1,-1).normalize(),Fe).normalize(),this.solve("upperarm","forearm","hand",_,ae),le.pole=Ee,this.bones["hand_"+_].R.copy(this.bones["forearm_"+_].R).slerp(M0,1-Fe)}this.write()}set(e){this.phase=e;let t=this.rig,n=this.by,s=this.effort,r=new mt,a=new Kt,o=this.t,c=Math.sin(e),l=Math.sin(o*1.9),h=(p,b,y)=>r.setFromEuler(a.set(p,b,y)),u=this.aero||0,d=this.up||0;this.follow("root"),this.follow("hips",h(.13*u+.16*d,.018*c*s,.012*c*s+.05*d*c));{let p=this.bones.hips.p;p.y+=d*(.055+.012*Math.cos(e*2)),p.z+=d*.075,p.x+=d*.018*c}this.follow("spine",h(.004*l+.1*u+.03*d,-.01*c*s,-.008*c*s-.03*d*c)),this.follow("chest",h(.007*l+.1*u,-.016*c*s,.012*c*s)),this.follow("neck"),this.follow("head"),this.bones.head.R.slerp(new mt,.85).premultiply(h(.012*Math.sin(o*.9)-.01*s*Math.cos(e*2)*.5,.02*Math.sin(o*.37),.008*c*s));for(let p of["L","R"]){let b=e+(p==="R"?Math.PI:0),y=p==="L"?1:-1,_=Ga.ankle(b),E=_S(t.bb).add(new P(y*t.pedalX,t.crank*Math.cos(b),t.crank*Math.sin(b))),M=new mt().setFromAxisAngle(Hf,_);n["pedal_"+p].position.copy(E).sub(n.bike.position),n["pedal_"+p].quaternion.copy(M);let v=E.clone().add(new P(0,t.pedalTop+t.soleH,-t.ball).applyQuaternion(M));this.follow("thigh_"+p),this.report["leg"+p]=this.solve("thigh","shin","foot",p,v,M),this.follow("upperarm_"+p),this.report["arm"+p]=this.solve("upperarm","forearm","hand",p,this.bones["hand_"+p].p0,new mt)}n.crank.quaternion.setFromAxisAngle(Hf,e);let m=new Oe,x=new Oe,g=new P(1,1,1);for(let p in this.bones){let b=this.bones[p];x.makeTranslation(-b.p0.x,-b.p0.y,-b.p0.z),b.w.compose(b.p,b.R,g).multiply(x).multiply(b.m0)}for(let p in this.bones){let b=this.bones[p],y=b.parent?m.copy(this.bones[b.parent].w).invert():m.copy(this.rigInv);b.o.matrix.multiplyMatrices(y,b.w),b.o.matrixWorldNeedsUpdate=!0}}write(){let e=S0(),t=S0(),n=Ms(1,1,1);for(let s in this.bones){let r=this.bones[s];t.makeTranslation(-r.p0.x,-r.p0.y,-r.p0.z),r.w.compose(r.p,r.R,n).multiply(t).multiply(r.m0)}for(let s in this.bones){let r=this.bones[s],a=r.parent?e.copy(this.bones[r.parent].w).invert():e.copy(this.rigInv);r.o.matrix.multiplyMatrices(a,r.w),r.o.matrixWorldNeedsUpdate=!0}}};var w0=7,Wh=()=>(w0=w0*16807%2147483647)/2147483647,Nr=(i,e)=>i+Wh()*(e-i),Xs=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),cn=(i,e,t)=>i+(e-i)*t,Zn=(i,e,t)=>{let n=Xs((t-i)/(e-i));return n*n*(3-2*n)},Gh=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function lc(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return cn(cn(Gh(t,n),Gh(t+1,n),a),cn(Gh(t,n+1),Gh(t+1,n+1),a),o)}var R0=(i,e,t=4)=>{let n=0,s=.5;for(let r=0;r<t;r++)n+=s*lc(i,e),i*=2.03,e*=2.03,s*=.5;return n},yS=(i,e,t=4)=>{let n=0,s=.55;for(let r=0;r<t;r++)n+=s*(1-Math.abs(2*lc(i,e)-1)),i*=2.1,e*=2.1,s*=.48;return n},Vh=i=>new Le(i),Nn=class{constructor(){this.p=[],this.n=[],this.c=[]}add(e,t,n={}){let s=e.index?e.toNonIndexed():e.clone(),r=new Oe().compose(new P(...n.at||[0,0,0]),new mt().setFromEuler(new Kt(...n.rot||[0,0,0],n.order||"XYZ")),typeof n.s=="number"?new P(n.s,n.s,n.s):new P(...n.s||[1,1,1]));s.applyMatrix4(r),n.flat&&s.computeVertexNormals();let a=Vh(t),o=Vh(n.top??t),c=s.attributes.position,l=new Le;s.computeBoundingBox();let h=s.boundingBox.min.y,u=Math.max(.001,s.boundingBox.max.y-h);for(let d=0;d<c.count;d++){let f=c.getX(d),m=c.getY(d),x=c.getZ(d);this.p.push(f,m,x),this.n.push(s.attributes.normal.getX(d),s.attributes.normal.getY(d),s.attributes.normal.getZ(d)),l.copy(a).lerp(o,(m-h)/u);let g=1+(n.dirt?(lc(f*n.dirt,m*n.dirt+x*n.dirt)-.5)*.5:0);this.c.push(l.r*g,l.g*g,l.b*g)}return this}geo(){let e=new lt;return e.setAttribute("position",new ke(this.p,3)),e.setAttribute("normal",new ke(this.n,3)),e.setAttribute("color",new ke(this.c,3)),e}mesh(e=Wf){let t=new et(this.geo(),e);return t.castShadow=t.receiveShadow=!0,t}},Wf=new Dt({vertexColors:!0,roughness:.85}),it=(i,e,t,n=14,s=!1)=>new jn(i,e,t,n,1,s),ut=(i,e,t)=>new mi(i,e,t),Et=(i,e=2)=>new Mr(i,e),Vf=(i,e,t=20)=>new ai(new In(i.map(n=>new P(...n))),t,e,8);var Nt=2.9,E0=195.15,uc=200,MS=[[0,212],[0,196],[0,180],[0,150],[4,122],[26,98],[62,86],[98,52],[108,14],[160,-10],[226,-50],[222,-106],[162,-148],[104,-122],[62,-118],[18,-104],[-30,-118],[-84,-108],[-112,-66],[-100,-20],[-118,24],[-104,74],[-74,104],[-78,150],[-66,196],[-46,226],[-18,234],[-3,226]],qf=new In(MS.map(([i,e])=>new P(i,0,e)),!0,"centripetal");qf.arcLengthDivisions=1500;var wt=qf.getLength(),St=1200,ln=qf.getSpacedPoints(St).slice(0,St),C0=(i,e)=>Zn(70,105,e)*(1-Zn(45,80,Math.abs(i))),P0=(i,e)=>(R0(i*.012+5,e*.012+3,3)-.42)*32*(1-C0(i,e)),qs=ln.map(i=>P0(i.x,i.z));for(let i=0;i<330;i++)qs=qs.map((e,t)=>(qs[(t+St-3)%St]+qs[(t+St-1)%St]+qs[t]+qs[(t+1)%St]+qs[(t+3)%St])/5);ln.forEach((i,e)=>i.y=qs[e]);var Ss=new P;function Tt(i,e=0,t={}){let n=(i/wt%1+1)%1*St,s=Math.floor(n)%St,r=n-Math.floor(n),a=ln[s],o=ln[(s+1)%St],c=ln[(s+St-1)%St],l=ln[(s+2)%St];Ss.set(cn(o.x-c.x,l.x-a.x,r),cn(o.y-c.y,l.y-a.y,r),cn(o.z-c.z,l.z-a.z,r)).normalize();let h=Math.hypot(Ss.x,Ss.z);return t.dir=(t.dir||new P).copy(Ss),t.yaw=Math.atan2(-Ss.x,-Ss.z),t.pitch=Math.atan2(Ss.y,h),t.pos=(t.pos||new P).set(cn(a.x,o.x,r)-Ss.z/h*e,cn(a.y,o.y,r),cn(a.z,o.z,r)+Ss.x/h*e),t}var Xf=0,T0=1e9;for(let i=0;i<St;i++)Math.abs(ln[i].x)<6&&ln[i].z>150&&Math.abs(ln[i].z-E0)<T0&&(T0=Math.abs(ln[i].z-E0),Xf=i*wt/St);var js=Xf,Vt=Xf+27;function jf(i,e){let t=1e9,n=0;for(let s=0;s<St;s+=4){let r=(ln[s].x-i)**2+(ln[s].z-e)**2;r<t&&(t=r,n=s)}for(let s=n-4;s<=n+4;s++){let r=(s+St)%St,a=(ln[r].x-i)**2+(ln[r].z-e)**2;a<t&&(t=a,n=r)}return[Math.sqrt(t),n]}var dc=[["bulb",40,-6.6],["radio",44,6.7],["fan",48.5,-6.8],["tv",53,6.5],["dryer",57.5,-6.9],["toaster",62,6.6]],SS=dc.map(([,i,e])=>{let t=Tt(Vt+i,e).pos;return[t.x,t.z]});function I0(i,e,t){let[n,s]=jf(i,e),r=s*wt/St-Vt;return r>13&&r<70&&n<9.4+t||r>4&&r<=13&&n<5+t}function L0(i,e,t){if(t>14)return t;let n=jf(i,e)[1]*wt/St-Vt;if(n<10||n>76)return t;let s=t;n>17&&n<37&&(s=Math.min(s,Nt-.4+Math.max(0,t-5)*.9));for(let[r,a]of SS)s=Math.min(s,Nt-.5+Math.max(0,Math.hypot(i-r,e-a)-1.3)*.62);return s}var hc=i=>262+26*(lc(Math.cos(i)*3+8,Math.sin(i)*3+8)-.5)+12*(lc(Math.cos(i)*11+40,Math.sin(i)*11+40)-.5),Kf=Math.atan2(26,-118),Fr=Math.cos(Kf),Ur=Math.sin(Kf),ws=(i,e)=>{let t=i*Fr+e*Ur,n=Math.abs(-i*Ur+e*Fr+4*Math.sin(t*.06));return t<84?0:(1-Zn(4.5,11,n))*Zn(84,96,t)},ts=[-162,-24];function Or(i,e){let[t,n]=jf(i,e),s=ws(i,e),r=Math.hypot(i,e),a=P0(i,e)+(R0(i*.05,e*.05,3)-.45)*3.4*(1-.8*C0(i,e)),o=Math.hypot(i-ts[0],e-ts[1]);return a=cn(a,13,1-Zn(10,46,o)),a=cn(ln[n].y-.18,a,Zn(Nt+2,Nt+34,t)),a=cn(a,ln[n].y-2.2,Zn(214,232,r)*Zn(120,170,i)*Zn(Nt+1,Nt+9,t)),a=cn(a,2,1-Zn(60,92,r)),[a-s*9.5,t,n,s]}var fc=(i,e)=>Zn(20,-45,e+14*Math.sin(i*.03))*Zn(-150,-105,i+10);function D0(i,e){let t={spin:[],smoke:[],clouds:[]},n=420,s=0,r=[],a=new Le;for(let h=0;h<n;h++){let u=h/n*Math.PI*2,d=hc(u)+.35,f=Math.cos(u)*d,m=Math.sin(u)*d;r.push(f,Or(f,m)[0]-1.6,m)}{let h=[],u=[],d=[],m=Vh("#6f5238"),x=Vh("#241d1d");for(let b=0;b<=16;b++)for(let y=0;y<n;y+=2){let _=(s*n+y)*3,E=b/16,M=y/n*Math.PI*2,v=yS(Math.cos(M)*4+E*3,Math.sin(M)*4+E*5,4),w=b?(1-Math.pow(E,1.5))*(1+(v-.6)*.32)+.01:1;h.push(r[_]*w,b?r[_+1]*(1-E)-215*Math.pow(E,.82)-v*9:r[_+1],r[_+2]*w),a.copy(m).lerp(x,Xs(E*1.4+(.6-v))),u.push(a.r,a.g,a.b);let C=n/2,R=b*C+y/2,N=b*C+(y/2+1)%C;b<16&&d.push(R,N,R+C,N,N+C,R+C)}let g=new lt;g.setAttribute("position",new ke(h,3)),g.setAttribute("color",new ke(u,3)),g.setIndex(d);let p=g.toNonIndexed();p.computeVertexNormals(),i.add(new et(p,new Dt({vertexColors:!0,roughness:1,side:on})))}let o=h=>ws(ln[h].x,ln[h].z)>.03||ws(ln[(h+6)%St].x,ln[(h+6)%St].z)>.03||ws(ln[(h+St-6)%St].x,ln[(h+St-6)%St].z)>.03;{let h=[],u=[],d=[],f={},m=[-1.24,-1.08,-.9,-.45,0,.45,.9,1.08,1.24],x=m.length;for(let E=0;E<=St;E++){let M=E*wt/St,v=o(E%St);if(m.forEach((w,C)=>{Tt(M,w*Nt,f),u.push(f.pos.x,f.pos.y+[-.46,-.085,-.03,-.006,.006,-.006,-.03,-.085,-.46][C]-(v?.3:0),f.pos.z),h.push(w*Nt,M)}),E<St&&!v)for(let w=0;w<x-1;w++){let C=E*x+w;d.push(C,C+1,C+x,C+1,C+x+1,C+x)}}let g=new lt;g.setAttribute("position",new ke(u,3)),g.setAttribute("uv",new ke(h,2)),g.setIndex(d);let p=[];for(let E=0;E<=St;E++){Tt(E*wt/St,0,f);for(let M=0;M<x;M++)p.push(-f.dir.x*f.dir.y,1-f.dir.y*f.dir.y,-f.dir.z*f.dir.y)}g.setAttribute("normal",new ke(p,3)),g.normalizeNormals();let b=new et(g,e);b.receiveShadow=!0,i.add(b);let y=new Nn,_=!1;for(let E=0,M=0;E<wt;E+=.62,M++){let v=Math.floor(E/wt*St);if(!o(v)){_=!1;continue}if(Tt(E,0,f),y.add(ut(Nt*2.25,.14,.54),M%3?"#8a6440":"#75522f",{at:[f.pos.x,f.pos.y-.06,f.pos.z],rot:[f.pitch,f.yaw,Nr(-.01,.01)],order:"YXZ"}),M%5===0||!_){for(let w of[-1,1])if(Tt(E,w*(Nt+.25),f),y.add(it(.16,.19,1.5,7),"#6b4a2c",{at:[f.pos.x,f.pos.y+.5,f.pos.z]}),y.add(it(.2,.26,11,7),"#4d3520",{at:[f.pos.x,f.pos.y-5.6,f.pos.z]}),Tt(E+1.5,w*(Nt+.25),f),o(Math.floor((E+1.5)/wt*St)%St))for(let C of[.62,1.08])y.add(ut(.1,.13,3.2),"#7c5936",{at:[f.pos.x,f.pos.y+C,f.pos.z],rot:[f.pitch,f.yaw,0],order:"YXZ"})}_=!0}i.add(y.mesh())}{let h=A0(64,256,(_,E,M)=>{_.fillStyle="#6fc4d8",_.fillRect(0,0,E,M);for(let v=0;v<90;v++)_.fillStyle=`rgba(255,255,255,${Nr(.15,.7)})`,_.fillRect(Nr(0,E),Nr(0,M),Nr(1,5),Nr(14,70))});h.wrapS=h.wrapT=wn,t.water=h;let u=[],d=[],f=[],m=26,x=0,g=(_,E,M,v)=>{let w=Fr*_+Ur*4*Math.sin(_*.06),C=Ur*_-Fr*4*Math.sin(_*.06);for(let R of[-1,1])u.push(w-Ur*M*R,E,C+Fr*M*R),d.push(R>0?2:0,v);x&&f.push(x-2,x-1,x,x-1,x+1,x),x+=2},p=hc(Kf);for(let _=88;_<p+1;_+=6){let[E]=Or(Fr*_+Ur*4*Math.sin(_*.06),Ur*_-Fr*4*Math.sin(_*.06));g(_,E+1.5,6,_/m)}let b=u[u.length-2];for(let _=1;_<=12;_++)g(p+1+Math.sqrt(_)*1.6,b-_*_*.9-_*2,6+_*.3,p/m+_*.4);let y=new lt;y.setAttribute("position",new ke(u,3)),y.setAttribute("uv",new ke(d,2)),y.setIndex(f),y.computeVertexNormals(),i.add(new et(y,new Dt({map:h,roughness:.25,side:on,transparent:!0,opacity:.92})))}t.cut={value:0},t.mills=[];let c=(h,u,d=1)=>t.mills.push([h,u,d]);c(-17.7,uc-118),c(-62,66,.95),c(48,38,.9),c(150,26),c(84,-62,.95),c(20,-160,1.05),c(-58,-150),c(-150,-100,.9),c(-140,118),c(44,176,.8),c(-24,-84,.8),c(166,-78,.95);{let h=new Nn,u=new yt,d="#dcd7cc",f="#b5342a",m="#4b4540";h.add(it(4,4.7,13,26),"#c4bdb0",{at:[0,6.5,0],top:"#eeeae0",dirt:.6});for(let g of[4.2,10.6])h.add(it(4.5,4.6,1.1,26),"#c97f55",{at:[0,g,0]});h.add(new Os(5.9,6,26),"#8f241d",{at:[0,16,0],top:"#d2503d"});for(let g=0;g<6;g++)h.add(new bn(5.6-g*.82,.2,5,26),f,{at:[0,13.4+g*.86,0],rot:[1.57,0,0]});h.add(it(2.4,2.7,4.4,18),d,{at:[4,8.6,1.4],dirt:.8}).add(it(2.8,1.4,1.6,18),"#c97f55",{at:[4,6,1.4]}).add(new Os(3.6,4,18),"#8f241d",{at:[4,12.6,1.4],top:"#d2503d"}),h.add(Et(3,2),d,{at:[2.6,1.6,3],s:[1,1.2,.9]}).add(ut(1.9,3,.4),"#5d5146",{at:[2.6,1.6,5.7]}),h.add(it(1.5,2,1,16),m,{at:[0,19,0]}).add(Vf([[3,14,-1],[4,18,-1],[4,23,-1],[2.8,25.4,-.6]],.22),m).add(Vf([[-2.6,15,0],[-3.4,18,0],[-1.6,21,0]],.18),m),h.add(Vf([[-4,6,0],[-6.4,6,0],[-6.6,7,0],[-6.6,10,0]],.5),m),u.add(h.mesh());let x=new Dt({color:"#cfe06a",roughness:.1,metalness:.2,transparent:!0,opacity:.75,emissive:"#7f8a1a",emissiveIntensity:.35});for(let[g,p]of[[25.4,3.3],[21,1.8]]){let b=new yt;b.add(new et(new ps(p,24,10),x)),b.children[0].scale.y=.14,b.add(new Nn().add(new bn(p,.22,8,30),m,{rot:[1.57,0,0]}).mesh()),b.position.set(0,g,0),b.rotation.set(.22,0,.12),u.add(b)}u.position.set(ts[0],12.6,ts[1]),u.rotation.y=1.4,i.add(u)}{let h=new Nn,u="#5a3d28",d=new yt;h.add(ut(6,3.4,5),"#8f7f6c",{at:[0,1.7,0],dirt:.8});for(let x of[-3,-1,1,3])for(let g of[-2.55,2.55])h.add(ut(.3,3.5,.2),u,{at:[x,1.7,g],rot:[0,0,x*.02]});for(let x of[-2.56,2.56])h.add(ut(6.3,.28,.2),u,{at:[0,3.3,x]}).add(ut(3,.22,.2),u,{at:[-1.6,1.8,x],rot:[0,0,.75]});for(let x of[-1,1])for(let g=0;g<6;g++)h.add(ut(7.4,.16,.95),g%2?"#a8622c":"#8d4d22",{at:[0,6.5-g*.58,x*(.35+g*.56)],rot:[x*.8,0,Nr(-.03,.03)]});h.add(new jn(0,2.6,3.2,3),"#8f7f6c",{at:[2.96,4.5,0],rot:[0,0,0],s:[.05,1,1.05]}).add(ut(1.3,2.3,.3),"#4b2f1c",{at:[1.6,1.2,2.6]}).add(ut(1.1,1,.3),"#ffcf6b",{at:[-1.4,2,2.6]}),h.add(ut(.13,3,.13),u,{at:[3,7.6,0]}).add(ut(1.4,.7,.05),"#c22f2f",{at:[2.3,8.7,0],rot:[0,.2,.06]}).add(it(.5,.6,3,10),"#7d6b5c",{at:[-2,6.4,-1]}),h.add(it(.55,.6,1,12),"#7a5634",{at:[4.4,.5,2]}).add(it(.55,.6,1,12),"#7a5634",{at:[5.4,.5,1.2]}),d.add(h.mesh());let f=21,m=122;d.position.set(f,Or(f,m)[0],m),d.rotation.y=-.7,i.add(d),t.smoke.push(new P(f-1,9,m))}{let h=new Nn,u=t.gate=new yt,d=Tt(Vt);for(let f of[-1,1])h.add(it(.2,.28,5.4,10),"#6b4a2c",{at:[f*4.5,2.7,0],dirt:2}).add(it(.33,.33,.3,10),"#5f9a94",{at:[f*4.5,5.4,0]}).add(Et(.7,1),"#8d8a86",{at:[f*4.5,0,0],s:[1,.6,1],flat:1});h.add(ut(9.6,.3,.3),"#6b4a2c",{at:[0,5,0]});for(let f=0;f<17;f++)h.add(new jn(.27,0,.62,3),["#d98b98","#f0e6cf","#4fb3e8","#e8a53c"][f%4],{at:[-4.2+f*.525,4.55-Math.sin(f/16*3.14)*.35,0],s:[1,1,.12]});for(let f=0;f<12;f++)for(let m=0;m<2;m++)h.add(ut(.56,.02,.5),(f+m)%2?"#f5efe0":"#3a2c24",{at:[-3.1+f*.56,.05,m*.5]});u.add(h.mesh()),u.position.copy(d.pos),u.rotation.y=d.yaw,i.add(u)}let l=A0(64,64,h=>{let u=h.createRadialGradient(32,32,0,32,32,31);u.addColorStop(0,"rgba(255,255,255,.9)"),u.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=u,h.fillRect(0,0,64,64)});return t.dot=l,t.puffs=t.smoke.flatMap((h,u)=>[0,1,2,3].map(d=>{let f=new _o(new Sa({map:l,color:"#2c2c33",transparent:!0,depthWrite:!1}));return i.add(f),{m:f,p:h,k:d/4+u*.13}})),t.update=(h,u)=>{t.water.offset.y=-h*.55%1;for(let d of t.puffs){let f=(h*.22+d.k)%1;d.m.position.set(d.p.x+f*2.2,d.p.y+f*5,d.p.z),d.m.scale.setScalar(.8+f*3),d.m.material.opacity=.62*(1-f)}for(let d of t.clouds){let f=d.position.x,m=d.position.z,x=.0016*u;d.position.x=f-m*x,d.position.z=m+f*x}},t}function A0(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new ds(n);return s.colorSpace=Bt,s}var Fn=(i,e,t)=>new P(i,e,t),N0=(i,e=.75)=>new Dt({color:i,roughness:e}),F0=Fn(0,1,0),wS={girl:{skin:"#e9b48f",hair:"#231a1c",top:"#efe3cf",trim:"#c08088",leg:"#6d7a55",boot:"#d9c7a6",scale:.9,bike:"#d98b98"},boy:{skin:"#edb797",hair:"#1d1617",top:"#f0e8da",trim:"#b97f80",leg:"#5f7061",boot:"#6e4330",scale:1,bike:"#4fb3e8"},smith:{skin:"#b57a55",hair:"#1f1815",top:"#dfe6ee",trim:"#8a5534",leg:"#3f86cf",boot:"#5b3a2a",scale:1.22,wide:1.45,bike:"#e8a53c"},pilot:{skin:"#a86f4d",hair:"#4a4f9c",top:"#4c55a6",trim:"#7f5b3c",leg:"#3c4384",boot:"#4a3527",scale:1.02,bike:"#7d6bc9"}};function ES(i,e){let t=new Nn,n=e.skin,s=new yt;t.add(Et(.2,3),n,{s:[1,.98,.95]}).add(Et(.03,2),n,{at:[0,-.03,-.2],s:[1,.9,1]});for(let r of[-1,1])t.add(Et(.062,2),n,{at:[r*.205,-.02,.02],s:[.45,1.15,.8]}),i!=="pilot"&&(t.add(Et(.056,2),"#ffffff",{at:[r*.078,.03,-.163],s:[.95,1.1,.5]}).add(Et(.036,2),"#1c1413",{at:[r*.074,.027,-.183],s:[1,1.1,.5]}).add(Et(.01,1),"#ffffff",{at:[r*.074+.012,.042,-.203]}),t.add(ut(.085,.022,.03),e.hair,{at:[r*.08,.112,-.178],rot:[0,r*-.3,r*-.14]}));if(i!=="smith"&&t.add(new bn(.03,.007,5,8,3.1),"#8c4038",{at:[0,-.09,-.183],rot:[0,0,3.14]}),i==="boy"){t.add(Et(.212,3),e.hair,{at:[0,.035,.05],s:[.98,1.02,.95]}).add(Et(.09,2),e.hair,{at:[0,-.13,.13],s:[1.3,.9,.7]});for(let[r,a,o,c]of[[-.1,.17,-.07,.1],[.01,.2,-.1,.115],[.11,.18,-.07,.1],[-.05,.215,.02,.125],[.07,.22,.03,.125],[0,.19,.11,.12],[-.12,.11,.08,.1],[.12,.11,.08,.1]])t.add(Et(c,2),e.hair,{at:[r,a,o],s:[1,.85,1.05],top:"#3a2e30"})}if(i==="girl"){t.add(Et(.208,3),e.hair,{at:[0,.045,.05],s:[1.03,.95,.95]}),t.add(new bn(.205,.02,8,28,3.5),"#d9919b",{at:[0,.03,0],rot:[-.28,0,-.18]});for(let r=0;r<46;r++){let a=1-(r+.5)/46*1.75,o=Math.sqrt(Math.max(0,1-a*a)),c=r*2.4;t.add(Et(.062+Wh()*.018,1),e.hair,{at:[Math.cos(c)*o*.2,.17+a*.19,.1+Math.sin(c)*o*.185],top:"#413437"})}}if(i==="smith"){t.add(Et(.2,2),e.hair,{at:[0,0,.05],s:[1.02,.8,.92]}).add(Et(.17,2),e.hair,{at:[0,-.17,-.09],s:[1,1.15,.75]}).add(Et(.11,2),e.hair,{at:[0,-.3,-.1],s:[1,1.1,.7]});for(let r of[-1,1])t.add(Et(.06,1),"#14100e",{at:[r*.06,-.085,-.2],s:[1.3,.55,.6]})}if(i==="pilot"){t.add(Et(.222,3),e.hair,{at:[0,.04,.035],s:[1,1,.95]}).add(Et(.05,1),"#5b3524",{at:[-.05,.13,-.17],s:[1.8,.7,.6]});for(let r=0;r<12;r++)t.add(Et(.075,1),"#f1f0ee",{at:[Math.cos(r*.524)*.17,-.2,.02+Math.sin(r*.524)*.15]})}if(i==="pilot"||i==="smith"){let r=i==="smith"?.165:.035,a=i==="smith"?-.13:-.19;t.add(new bn(.21,.016,6,26),"#6b4a2c",{at:[0,r,.02],rot:[1.57,0,0]});for(let o of[-1,1])t.add(new bn(.066,.02,8,18),"#8b8f96",{at:[o*.08,r,a],rot:[0,o*-.25,0]}).add(Et(.06,2),"#4fb3e8",{at:[o*.08,r,a],s:[1,1,.3],rot:[0,o*-.25,0],top:"#c8ecff"})}return s.add(t.mesh()),s}function TS(i){let e=new yt,t=new Nn,n="#c9963f",s="#7a5230",r=(u,d,f,m)=>{let x=Fn(...d).sub(Fn(...u)),g=new Kt().setFromQuaternion(new mt().setFromUnitVectors(F0,x.clone().normalize()));t.add(it(f,f,x.length(),8),m,{at:Fn(...u).addScaledVector(x,.5).toArray(),rot:[g.x,g.y,g.z]})};r([0,.27,.02],[0,.56,.14],.022,i),r([0,.27,.02],[0,.55,-.27],.024,i),r([0,.5,.12],[0,.59,-.28],.022,i),r([0,.68,-.25],[0,.54,-.29],.02,n);for(let u of[-1,1])r([u*.035,.27,.02],[u*.035,.24,.42],.013,i),r([u*.03,.52,.13],[u*.035,.24,.42],.012,i),r([u*.03,.54,-.29],[u*.035,.24,-.42],.015,n),r([0,.68,-.25],[u*.19,.73,-.24],.014,n),r([u*.19,.73,-.24],[u*.21,.72,-.16],.02,s);t.add(ut(.13,.045,.23),"#5a3322",{at:[0,.575,.15],rot:[-.06,0,0]}).add(Et(.045,2),"#fff2b0",{at:[0,.66,-.34]}).add(it(.055,.035,.07,12),n,{at:[0,.66,-.31],rot:[1.57,0,0]}),t.add(it(.062,.062,.012,18),n,{at:[.03,.27,.02],rot:[0,0,1.57]}),t.add(ut(.2,.1,.17),s,{at:[0,.5,.42]}),r([0,.52,.5],[0,.86,.5],.008,"#2e2f33"),e.add(t.mesh());let a=[-.42,.42].map(u=>{let d=new Nn;d.add(new bn(.225,.026,8,30),"#33261f",{rot:[0,1.57,0]}).add(new bn(.198,.011,6,30),n,{rot:[0,1.57,0]}).add(it(.028,.028,.08,10),n,{rot:[0,0,1.57]});for(let m=0;m<5;m++)d.add(it(.0055,.0055,.4,5),"#d8c69a",{rot:[m*.628,0,0]});let f=d.mesh();return f.position.set(0,.24,u),e.add(f),f}),o=new Nn;for(let u of[-1,1])o.add(ut(.014,.1,.02),n,{at:[u*.06,u*.045,0]}).add(ut(.09,.018,.06),s,{at:[u*.1,u*.09,0]});let c=o.mesh();c.position.set(0,.27,.02),e.add(c);let l=new Nn;for(let u=0;u<4;u++)l.add(ut(.15,.008,.045),"#efe3c2",{at:[Math.cos(u*1.57)*.09,0,-Math.sin(u*1.57)*.09],rot:[.3,u*1.57,0],order:"YXZ"});let h=l.mesh();return h.position.set(0,.87,.5),e.add(h),{G:e,roll(u,d){a.forEach(f=>f.rotation.x-=u/.25),c.rotation.x=-d,h.rotation.y+=u*.7}}}var qh=class{constructor(e){let t=this.c=wS[e];this.kind=e,this.root=new yt,this.root.rotation.order="YXZ",this.root.scale.setScalar(t.scale),this.bikeRoot=new yt,this.bikeRoot.rotation.order="YXZ",this.bikeRoot.scale.setScalar(t.scale),this.bike=TS(t.bike),this.bikeRoot.add(this.bike.G),this.head=ES(e,t),this.root.add(this.head);let n=this.w=t.wide||1,s=new Nn,r=e==="girl";if(s.add(it(.085*n,.125*n,.3,18),t.top,{at:[0,.15,0]}).add(Et(.09*n,2),t.top,{at:[0,.29,0],s:[1.15,.55,.95]}),s.add(it(.125*n,(r?.185:.155)*n,r?.15:.1,18),t.top,{at:[0,r?-.06:-.04,0]}),s.add(it(.122*n,.126*n,.045,18),t.trim,{at:[0,.03,0]}).add(it(.05,.055,.07,12),t.skin,{at:[0,.33,0]}),e==="boy"&&s.add(ut(.02,.13,.01),t.trim,{at:[0,.24,-.098],rot:[.12,0,0]}).add(it(.062,.068,.03,14),t.trim,{at:[0,.315,0]}),r){s.add(ut(.17,.19,.1),"#e9dcc2",{at:[0,.19,.13]}).add(ut(.13,.07,.04),"#6f8747",{at:[0,.15,.19]}).add(it(.09,.1,.03,14),"#6f8747",{at:[0,.27,0]});for(let l of[-1,1])s.add(Et(.05,2),t.trim,{at:[l*.1,.28,0]})}if(e==="smith"){s.add(ut(.2,.18,.03),t.leg,{at:[0,.17,-.135]}).add(it(.187,.21,.12,18),t.leg,{at:[0,-.03,0]}).add(ut(.09,.06,.02),"#bfe6ff",{at:[0,.03,-.185]}).add(Et(.1,2),"#8a4f30",{at:[-.17,.28,0],s:[1.1,.7,1.1]});for(let l of[-1,1])s.add(ut(.035,.3,.02),"#8a4f30",{at:[l*.08,.17,.125],rot:[-.1,0,0]})}e==="pilot"&&s.add(ut(.05,.05,.02),"#9fd4ff",{at:[0,.03,-.13]}).add(ut(.1,.11,.06),"#8a5534",{at:[.13,-.02,.02]}),this.body=s.mesh(),this.root.add(this.body);let a=(l,h,u)=>{let d=it(l,h,1,12),f=new et(d,N0(u));return f.castShadow=!0,this.root.add(f),f},o=(l,h,u)=>{let d=new et(Et(l,2),N0(h));return u&&d.scale.set(...u),d.castShadow=!0,this.root.add(d),d},c=e==="smith"?1.5:1;this.arms=[-1,1].map(l=>({e:l,a:a(.036*c,.042*c,t.top),b:a(.034*c,.037*c,t.top),j:o(.037*c,t.top),k:a(.041*c,.041*c,t.trim),h:o(.041*c,e==="smith"?"#6b3f2a":t.skin)})),this.legs=[-1,1].map(l=>({e:l,a:a(.05*Math.sqrt(n),.06*n,t.leg),b:a(.045,.052,t.leg),j:o(.054,t.leg),k:a(.05,.055,t.boot),h:o(.058,t.boot,[.9,.7,1.5])})),this.crank=Wh()*6,this.look=0}bone(e,t,n){let s=n.clone().sub(t),r=s.length();e.position.copy(t).addScaledVector(s,.5),e.quaternion.setFromUnitVectors(F0,s.normalize().negate()),e.scale.set(1,r,1)}limb(e,t,n,s,r,a){let o=n.clone().sub(t),c=o.length();c>(s+r)*.999&&(o.multiplyScalar((s+r)*.999/c),n=t.clone().add(o),c=o.length()),o.normalize();let l=(s*s-r*r+c*c)/(2*c),h=Math.sqrt(Math.max(0,s*s-l*l)),u=a.clone().addScaledVector(o,-a.dot(o)).normalize(),d=t.clone().addScaledVector(o,l).addScaledVector(u,h);this.bone(e.a,t,d),this.bone(e.b,d,n),e.j.position.copy(d);let f=n.clone().lerp(d,.16);this.bone(e.k,n.clone().lerp(d,.34),n.clone().lerp(d,.02)),e.h.position.copy(n)}pose({ride:e=0,walk:t=0,stride:n=0,tuck:s=0,crouch:r=0,lean:a=0,cheer:o=0}){let c=Math.abs(Math.sin(t))*.02*n,l=Math.sin(this.crank)*.012*e,h=Fn(l,cn(.47-r*.13+c,.635+Math.abs(l),e),cn(0,.13,e)),u=cn(-r*.5-n*.12,-.42-a*.3,e)*(1-o*.9)-s*.3;this.body.position.copy(h),this.body.rotation.set(u,0,l*3);let d=Fn(0,Math.cos(u),Math.sin(u)),f=h.clone().addScaledVector(d,.27),m=h.clone().addScaledVector(d,.33);this.head.position.copy(m).add(Fn(0,.165,cn(0,-.035,e))),this.head.rotation.set(u*.25+s*.15,this.look,-l*4);for(let x of this.legs){let g=this.crank+(x.e>0?0:Math.PI),p=t+(x.e>0?0:Math.PI),b=Fn(x.e*.07*this.w,.045+Math.max(0,Math.cos(p))*.11*n+s*.2,Math.sin(p)*-.17*n-s*.1+0),y=Fn(x.e*.1,.27+Math.cos(g)*.09+.045,.02-Math.sin(g)*.09-.015),_=b.lerp(y,e);this.limb(x,h.clone().add(Fn(x.e*.062*this.w,-.02,0)),_,.255,.255,Fn(x.e*.25,.25,-1)),x.h.position.z-=.025}for(let x of this.arms){let g=t+(x.e>0?Math.PI:0),p=Fn(x.e*(.17*this.w+s*.12),.385-r*.06+s*.45,Math.sin(g)*-.14*n-r*-.12-.02),b=Fn(x.e*.2,.745,-.17),y=Fn(x.e*.3,1.24,-.02),_=p.lerp(b,e).lerp(y,o);this.limb(x,f.clone().add(Fn(x.e*.1*this.w,-.005,0)),_,.19,.19,Fn(x.e,-.5,.5))}}};var AS="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",pc=(i,e)=>new Xt({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:AS,fragmentShader:`#define pow(a,b) pow(max(a,0.),b)
varying vec2 u;`+i}),Xh=class{constructor(e){this.R=e,this.cam=new Yn(-1,1,1,-1,0,1),this.m=new et(new gn(2,2)),this.m.frustumCulled=!1,this.sc=new ni,this.sc.add(this.m);let t=n=>({value:n});this.down=pc("uniform sampler2D t;uniform vec2 px;uniform float first;void main(){vec3 a=texture2D(t,u).rgb*4.;a+=texture2D(t,u+px*vec2(1.,1.)).rgb+texture2D(t,u+px*vec2(-1.,1.)).rgb+texture2D(t,u+px*vec2(1.,-1.)).rgb+texture2D(t,u-px).rgb;a/=8.;if(first>.5){if(any(isnan(a)))a=vec3(0.);a=clamp(a,0.,14.);float l=max(a.r,max(a.g,a.b));a*=smoothstep(.85,2.4,l);}gl_FragColor=vec4(a,1.);}",{t:t(null),px:t(new ue),first:t(0)}),this.up=pc("uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 a=vec3(0.);a+=texture2D(t,u+px*vec2(-2.,0.)).rgb+texture2D(t,u+px*vec2(2.,0.)).rgb+texture2D(t,u+px*vec2(0.,2.)).rgb+texture2D(t,u+px*vec2(0.,-2.)).rgb;a+=2.*(texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+px*vec2(1.,-1.)).rgb+texture2D(t,u+px*vec2(-1.,1.)).rgb);gl_FragColor=vec4(texture2D(b,u).rgb+a/12.*k,1.);}",{t:t(null),b:t(null),px:t(new ue),k:t(1)}),this.ray=pc("uniform sampler2D t;uniform vec2 s;uniform float k;void main(){vec2 d=(s-u)/40.;vec2 p=u;vec3 a=vec3(0.);float w=1.;float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5);p+=d*j*.8;for(int i=0;i<40;i++){{vec2 e=p-s;e.x*=1.6;a+=min(texture2D(t,clamp(p,0.,1.)).rgb,vec3(5.))*w*(1.-smoothstep(.04,.34,length(e)));}w*=.97;p+=d;}gl_FragColor=vec4(a/25.*k,1.);}",{t:t(null),s:t(new ue),k:t(0)}),this.out=pc(`uniform sampler2D t,b,r;uniform float speed,fade,time,asp,flash,sat;uniform vec3 fc;uniform vec2 ctr;
vec3 aces(vec3 x){x*=.62;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 d=u-ctr;float rr=length(d*vec2(asp,1.));vec3 c;float k=speed*smoothstep(.22,1.,rr);if(k>.004){c=vec3(0.);float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5);for(int i=0;i<8;i++){float f=1.-k*.085*(float(i)+j)/8.;vec2 q=ctr+d*f;c+=vec3(texture2D(t,ctr+d*(f+.004*k)).r,texture2D(t,q).g,texture2D(t,ctr+d*(f-.004*k)).b);}c/=8.;}else c=texture2D(t,u).rgb;
 if(any(isnan(c)))c=vec3(0.);c=max(c,0.)+texture2D(b,u).rgb*.16+texture2D(r,u).rgb;c=aces(c);
 float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,1.10*sat),0.);c=mix(c,c*c*(3.-2.*c),.40);c=mix(c*vec3(.955,1.01,1.03),c*vec3(1.03,1.,.955),smoothstep(.1,.6,l));
 c*=1.-.20*smoothstep(.35,1.15,length(u-.5)*1.42);c=pow(clamp(c,0.,1.),vec3(1./2.2));
 c=mix(c,vec3(1.,.96,.88),flash);c=mix(c,fc,fade);gl_FragColor=vec4(c,1.);}`,{t:t(null),b:t(null),r:t(null),speed:t(0),fade:t(0),time:t(0),asp:t(1.7),flash:t(0),sat:t(1),fc:t(new Le(.01,.022,.06)),ctr:t(new ue(.5,.5))}),this.aa=pc(`uniform sampler2D t;uniform vec2 px;uniform float time;float L(vec3 c){return dot(c,vec3(.3,.59,.11));}
void main(){vec3 m=texture2D(t,u).rgb;float a=L(texture2D(t,u+px*vec2(-1.,-1.)).rgb),b=L(texture2D(t,u+px*vec2(1.,-1.)).rgb),c=L(texture2D(t,u+px*vec2(-1.,1.)).rgb),d=L(texture2D(t,u+px).rgb),M=L(m);float lo=min(M,min(min(a,b),min(c,d))),hi=max(M,max(max(a,b),max(c,d)));vec3 o=m;if(hi-lo>max(.035,hi*.10)){vec2 q=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=1./(min(abs(q.x),abs(q.y))+max((a+b+c+d)*.03125,.0078));q=clamp(q*r,-8.,8.)*px;vec3 A=.5*(texture2D(t,u+q*(-1./6.)).rgb+texture2D(t,u+q*(1./6.)).rgb),B=A*.5+.25*(texture2D(t,u-q*.5).rgb+texture2D(t,u+q*.5).rgb);float l=L(B);o=(l<lo||l>hi)?A:B;}
 o+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.014;gl_FragColor=vec4(o,1.);}`,{t:t(null),px:t(new ue),time:t(0)}),this.levels=5,this.o=this.out.uniforms}size(e,t,n){this.rt&&[this.rt,this.ld,...this.dn,...this.upT,this.rr].forEach(o=>o.dispose());let s={type:xn,depthBuffer:!1};this.rt=new Gt(e,t,{type:xn,samples:n}),this.dn=[],this.upT=[];let r=e,a=t;for(let o=0;o<this.levels;o++)r=Math.max(2,r>>1),a=Math.max(2,a>>1),this.dn.push(new Gt(r,a,s)),this.upT.push(new Gt(r,a,s));this.rr=new Gt(Math.max(2,e>>2),Math.max(2,t>>2),s),this.o.asp.value=e/t,this.ld=new Gt(e,t,{depthBuffer:!1}),this.aa.uniforms.px.value.set(1/e,1/t)}pass(e,t){this.m.material=e,this.R.setRenderTarget(t),this.R.render(this.sc,this.cam)}render(e,t,n,s){let r=this.R;r.setRenderTarget(this.rt),r.clear(),r.render(e,t);let a=this.down.uniforms,o=this.rt;this.dn.forEach((d,f)=>{a.t.value=o.texture,a.px.value.set(1/o.width,1/o.height),a.first.value=f?0:1,this.pass(this.down,d),o=d});let c=this.dn[this.levels-1],l=this.up.uniforms;for(let d=this.levels-2;d>=0;d--)l.t.value=c.texture,l.b.value=this.dn[d].texture,l.px.value.set(1/c.width,1/c.height),l.k.value=1.05,this.pass(this.up,this.upT[d]),c=this.upT[d];let h=this.ray.uniforms;h.t.value=this.dn[1].texture,h.s.value.copy(n),h.k.value=s,this.pass(this.ray,this.rr),this.o.t.value=this.rt.texture,this.o.b.value=c.texture,this.o.r.value=this.rr.texture,this.pass(this.out,this.ld);let u=this.aa.uniforms;u.t.value=this.ld.texture,u.time.value=this.o.time.value,this.pass(this.aa,null)}};var U0=(i,e)=>{let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let[n,s]=i[t],[r,a]=i[t+1],o=Math.min(1,Math.max(0,(e-n)/(r-n)));return s+(a-s)*o*o*(3-2*o)},RS=[[-200,0],[180,0],[400,-28],[620,14],[800,-6],[960,38],[1090,-4],[1220,-34],[1330,4],[1450,48],[1590,4],[1730,42],[1850,16],[2300,16]],CS=[[-200,0],[250,.004],[720,0],[850,.045],[960,.065],[1100,.08],[1215,.062],[1300,0],[1345,0],[1440,-.055],[1600,-.068],[1720,-.052],[1830,0],[2300,0]];var Li=Math.round(2280/2)+1,Br=new Float64Array(Li),kr=new Float64Array(Li),zr=new Float64Array(Li),Ks=new Float64Array(Li);for(let i=0;i<Li;i++)Ks[i]=U0(RS,-120+i*2)*Math.PI/180;var O0=Math.round(120/2);for(let i=O0+1;i<Li;i++){let e=(Ks[i]+Ks[i-1])/2,t=U0(CS,-120+(i-.5)*2);Br[i]=Br[i-1]+Math.sin(e)*2,zr[i]=zr[i-1]+Math.cos(e)*2,kr[i]=kr[i-1]+t*2}for(let i=O0-1;i>=0;i--)Br[i]=Br[i+1]-Math.sin(Ks[i])*2,zr[i]=zr[i+1]-Math.cos(Ks[i])*2,kr[i]=kr[i+1];function k0(i,e={}){let t=Math.min(Li-1.001,Math.max(0,(i- -120)/2)),n=t|0,s=t-n,r=a=>a[n]+(a[n+1]-a[n])*s;return e.x=r(Br),e.y=r(kr),e.z=r(zr),e.h=r(Ks),e.g=(kr[n+1]-kr[n])/2,e.c=(Ks[Math.min(Li-1,n+4)]-Ks[Math.max(0,n-4)])/16,e}var B0=(i,e,t={})=>(k0(i,t),t.x-=Math.cos(t.h)*e,t.z+=Math.sin(t.h)*e,t),jh=(i,e)=>{let t=Math.imul(i,374761393)+Math.imul(e,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};function Zf(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(jh(t,n)*(1-a)+jh(t+1,n)*a)*(1-o)+(jh(t,n+1)*(1-a)+jh(t+1,n+1)*a)*o}var mc=(i,e,t=4)=>{let n=0,s=.5,r=0;for(let a=0;a<t;a++)n+=s*Zf(i,e),r+=s,s*=.5,i=i*2.03+17.1,e=e*2.03-9.7;return n/r},ot=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Ys=i=>()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},z0=B0(1010,-34),eA=[{...z0,r:46,a:5}],PS=[];for(let i=0;i<Li;i+=5)PS.push(i);var Yf=1e9,Jf=-1e9;for(let i=0;i<Li;i++)Yf=Math.min(Yf,Br[i]),Jf=Math.max(Jf,Br[i]);var IS={x0:Yf-90,x1:Jf+90,z0:zr[0]-90,z1:zr[Li-1]+110};var $f=i=>new Le(i),Hr=(i,e,t)=>new P(i,e,t),H0=Math.PI*2,G0=(i,e,t,n=!0)=>{let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d",{willReadFrequently:!0}),i,e);let r=new ds(s);return r.wrapS=r.wrapT=wn,n&&(r.colorSpace=Bt),r.anisotropy=8,r},LS=(i,e)=>{let t=i.attributes.position,n=i.attributes.normal,s=new Float32Array(t.count*3),r=new Le;for(let a=0;a<t.count;a++)e(r,t.getX(a),t.getY(a),t.getZ(a),n?n.getY(a):0,a),r.toArray(s,a*3);return i.setAttribute("color",new rn(s,3)),i},lA=Hr(.62,.7,-.36).normalize(),Gr=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}`;var V0=()=>G0(512,512,(i,e,t)=>{i.fillStyle="#a58f6c",i.fillRect(0,0,e,t);let n=Ys(21),s=12,r=t/s;for(let a=0;a<s;a++){let o=-n()*40;for(;o<e;){let c=40+n()*62,l=$f("#dcc79f").lerp($f(n()<.3?"#b89a6b":"#c9b48c"),n());i.fillStyle="#"+l.getHexString();let h=3;i.beginPath(),i.roundRect(o+h,a*r+h,c-h*2,r-h*2,8),i.fill(),o+c>e&&(i.beginPath(),i.roundRect(o+h-e,a*r+h,c-h*2,r-h*2,8),i.fill()),o+=c}}for(let a=0;a<9e3;a++){let o=n();i.fillStyle=o<.5?"rgba(90,70,40,.14)":"rgba(255,240,205,.14)",i.fillRect(n()*e,n()*t,1+n()*3,1+n()*3)}});function W0(i){let e=new Mr(1,3);e.deleteAttribute("uv"),e.deleteAttribute("normal");let t=u0(e),n=t.attributes.position,s=Ys(i),r=[];for(let o=0;o<11;o++)r.push([Hr(s()*2-1,s()*1.5-.4,s()*2-1).normalize(),.62+s()*.28]);let a=Hr(0,0,0);for(let o=0;o<n.count;o++){a.fromBufferAttribute(n,o);for(let[c,l]of r){let h=a.dot(c)-l;h>0&&a.addScaledVector(c,-h*.92)}a.multiplyScalar(.93+.15*mc(a.x*3+i,a.y*3+a.z*2.3,3)),n.setXYZ(o,a.x*1.25,a.y*.85,a.z)}return t.computeVertexNormals(),LS(t,(o,c,l,h,u)=>{o.set("#a7a294").multiplyScalar(.62+.55*mc(c*4+i,h*4+l*5,3)),o.lerp($f("#6f8f35"),ot(.55,.95,u+.35*(Zf(c*5,h*5)-.5))*.75)})}function q0(){let i=G0(64,256,(t,n,s)=>{let r=t.createImageData(n,s);for(let a=0;a<s;a++)for(let o=0;o<n;o++){let c=(o/n-.5)*2,l=(a/s-.5)*1.5,h=d=>Math.exp(-Math.pow((l-d)/.1,2)),u=Math.max(h(-.275),h(.366))*Math.exp(-c*c*26)+.26*Math.exp(-c*c*6-Math.pow((l-.045)/.45,4));r.data[(a*n+o)*4+3]=255*Math.min(1,u)*.72*ot(1,.7,Math.abs(c))}t.putImageData(r,0,0)}),e=new et(new gn(.62,1.5).rotateX(-Math.PI/2),new Xn({map:i,color:"#000",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));return e.position.y=.004,e}function X0(i,e=!0){let t=new yt,n=(m,x={})=>new Dt({color:m,roughness:.75,...x}),s=n("#4f9d92",{metalness:.25,roughness:.5}),r=n("#4c4f4e",{metalness:.5,roughness:.55}),a=n("#27313a",{roughness:.25}),o=(m,x,g=0,p=0,b=0)=>{let y=new et(m,x);return y.position.set(g,p,b),y.castShadow=e,y.receiveShadow=e,t.add(y),y},c=m=>6.2-2.5*ot(0,24,m)*1+.7*Math.pow(1-Math.min(1,m/5),2),l=(m,x=40)=>new Sr(m.map(g=>new ue(...g)),x),h=[];for(let m=0;m<=16;m++){let x=m/16*23;h.push([c(x),x])}let u=l(h,e?48:16);u.attributes.uv.array.forEach((m,x,g)=>{g[x]=x%2?m*5:m*6}),o(u,new Dt({map:i,roughness:.95,bumpMap:i,bumpScale:2}));for(let[m,x,g]of[[0,1,.45],[9.6,.95,.32],[22.4,.9,.55]])o(l([[c(m),0],[c(m)+g,0],[c(m)+g,x],[c(m+x),x]]),m>20||m<1?n("#b7a27c",{map:i}):r,0,m,0);let d=[];for(let m=0;m<=12;m++){let x=m/12*Math.PI/2;d.push([4.05*Math.cos(x)+.02,3.9*Math.sin(x)])}if(o(l(d),s,0,23.2,0),e)for(let m=0;m<12;m++){let x=m/12*H0,g=[];for(let p=0;p<=8;p++){let b=p/8*1.45;g.push(Hr(Math.cos(x)*4.08*Math.cos(b),23.2+3.95*Math.sin(b),Math.sin(x)*4.08*Math.cos(b)))}o(new ai(new In(g),10,.09,5),r)}o(new jn(.42,.62,4.6,12),r,0,28.8,0),o(new ps(.95,18,12),s,0,31.2,0);let f=new yt;f.position.set(0,31.4,0);for(let m of[1,-1]){let x=new qi;x.moveTo(1,-.5),x.lineTo(15.2,-1.25),x.lineTo(15.8,-.8),x.lineTo(15.8,.9),x.lineTo(1,.6);let g=new ks(x,{depth:.18,bevelEnabled:!1}),p=new et(g,n("#b59f70"));if(p.rotation.set(-Math.PI/2+.16*m,0,m>0?0:Math.PI),p.castShadow=e,f.add(p),e)for(let y=0;y<7;y++){let _=new et(new mi(.14,.34,2.1),r);_.position.set(m*(2.4+y*2.1),.06,0),_.rotation.x=.16*m,f.add(_)}let b=new et(new jn(.13,.13,9,8).rotateZ(Math.PI/2),r);b.position.set(m*4.6,.35,0),f.add(b)}if(t.add(f),e){for(let x of[0,1]){let g=[];for(let y=0;y<=26;y++){let _=y/26,E=11.8+_*7.2+x*1,M=x*.25+_*5.6;g.push(Hr(Math.cos(M)*(c(E)+.42),E,Math.sin(M)*(c(E)+.42)))}let p=x*.25+5.6,b=c(20)+.75;g.push(Hr(Math.cos(p)*b,20.6+x,Math.sin(p)*b),Hr(Math.cos(p)*b,25.4+x,Math.sin(p)*b)),o(new ai(new In(g),90,.4,10),s),o(l([[.3,0],[.75,.2],[.75,.7],[.48,.9],[.48,2.1],[.7,2.2]],14),r,Math.cos(p)*b,25.4+x,Math.sin(p)*b)}for(let[x,g,p]of[[4.6,5,.3],[13,5,.9],[18.4,4,0]])for(let b=0;b<g;b++){let y=p+b/g*H0,_=c(x),E=new yt;E.add(new et(new bn(.72,.17,8,24),s),new et(new Po(.66,20),a)),E.position.set(Math.cos(y)*(_+.06),x,Math.sin(y)*(_+.06)),E.rotation.y=Math.PI/2-y,t.add(E)}let m=new et(new Co(1,1.5,4,18),n("#c47a2b"));m.position.set(0,1,-6.75),m.scale.z=.18,t.add(m)}return{G:t,rot:f}}var Di=new P(.78*.956,.292,-.6258*.956).normalize(),Kh=i=>i.toFixed(5),Yh=`vec3(${Kh(Di.x)},${Kh(Di.y)},${Kh(Di.z)})`,K0=`
vec3 airAt(vec3 d){float y=max(d.y,0.),mu=max(dot(d,${Yh}),0.);vec2 h=normalize(d.xz+1e-5);float az=.5+.5*dot(h,normalize(${Yh}.xz));az*=az;
 vec3 hor=mix(vec3(.52,.62,.80),vec3(1.08,.70,.38),az),mid=mix(vec3(.26,.48,.86),vec3(.74,.68,.62),az*.8),zen=vec3(.060,.215,.60);
 float a=1.-exp(-y*5.2);vec3 c=mix(mix(hor,mid,a),mix(mid,zen,a),a);
 c+=vec3(1.,.60,.26)*(pow(mu,6.)*.13+pow(mu,30.)*.36+pow(mu,220.)*.9);return c;}`,DS=.0014;function Y0(){let i=pt;i.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vAir;
#endif`,i.fog_vertex=`#ifdef USE_FOG
vAir=transpose(mat3(viewMatrix))*mvPosition.xyz;
#endif`,i.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogNear,fogFar;varying vec3 vAir;${K0}
#endif`,i.fog_fragment=`#ifdef USE_FOG
{float D=length(vAir);vec3 r=vAir/max(D,1e-4);float hy=cameraPosition.y+vAir.y;float k=1.-exp(-pow(D*${Kh(DS)},1.25)*(.40+.60*exp(-max(hy-6.,0.)*.016)));gl_FragColor.rgb=mix(gl_FragColor.rgb,airAt(normalize(vec3(r.x,max(r.y,.015),r.z)))*fogColor*.92,k);}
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
#endif`),i.lights_fragment_begin.includes("gSun")||console.error("sun patch missed")}var j0=`${K0}
uniform sampler2D cl;uniform float dusk,flatA;
vec3 skyAt(vec3 d){float e=asin(clamp(d.y,-1.,1.)),mu=max(dot(d,${Yh}),0.);vec2 u=vec2(atan(d.z,d.x)/6.2831853+.5,.5+.5*sign(e)*pow(abs(e)/1.5707963,.625));
 vec3 c=airAt(vec3(d.x,max(d.y,0.),d.z));vec4 q=textureGrad(cl,u,vec2(fwidth(d.x)*.16+1e-5,0.),vec2(0.,fwidth(d.y)*.4+1e-5));float L=q.r*q.r,A=q.g,al=q.b;al=smoothstep(.07,.98,al);
 vec3 warm=mix(vec3(1.35,.98,.72),vec3(2.2,1.42,.78),pow(mu,2.)),cool=mix(vec3(.36,.47,.60),vec3(.62,.57,.54),mu);
 vec3 k=warm*L*(d.y<0.?.80:1.)+cool*(.30+.80*A);k+=warm*pow(mu,10.)*.55*(1.-al)*smoothstep(.0,.3,al);
 c=mix(c,k,al*(d.y<0.?1.:.94));
 // the sun itself
 float r=acos(clamp(dot(d,${Yh}),-1.,1.));c+=vec3(1.,.82,.52)*(1.-smoothstep(.020,.024,r))*14.*(1.-al*.9);
 vec3 n=vec3(.012,.030,.075)*(1.+1.6*exp(-max(d.y,0.)*5.))+al*vec3(.030,.048,.085)*(.4+A);return mix(c,n,dusk);}`;function J0(i,e){let t={cl:{value:e},dusk:{value:0}};e.wrapS=wn,e.generateMipmaps=!0,e.minFilter=bi,e.colorSpace=Ci;let n=new et(new ps(1,64,40),new Xt({side:En,depthWrite:!1,fog:!1,uniforms:t,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD;${j0}void main(){gl_FragColor=vec4(skyAt(normalize(vD)),1.);}`}));n.frustumCulled=!1,n.renderOrder=-10;let s=new Gt(512,256,{type:xn,colorSpace:Mn});s.texture.mapping=Hs;let r=new et(new gn(2,2),new Xt({uniforms:t,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;${j0}void main(){float a=(u.x-.5)*6.2831853,e=(u.y-.5)*3.1415927;vec3 d=vec3(cos(e)*cos(a),sin(e),cos(e)*sin(a));vec3 c=min(skyAt(d),vec3(1.8));if(d.y<0.)c=mix(c,vec3(.13,.15,.075),smoothstep(0.,-.10,d.y));gl_FragColor=vec4(c,1.);}`}));r.frustumCulled=!1;let a=new ni;a.add(r);let o=new Yn(-1,1,1,-1,0,1);i.setRenderTarget(s),i.render(a,o),i.setRenderTarget(null);let c=new Vs(i),l=c.fromEquirectangular(s.texture).texture;return s.dispose(),{dome:n,env:l,U:t}}async function Z0(i){let e=new wr,t={};return await Promise.all(i.map(n=>new Promise((s,r)=>e.load("art/"+n+".webp",a=>{a.wrapS=a.wrapT=wn,a.anisotropy=8,t[n]=a,s()},void 0,r)))),t}var en=(i,e,t)=>new P(i,e,t),Jh=i=>new Le(i),Un=Math.PI*2,Ni=(i,e=2)=>i.toFixed(e),Zh=`vec3(${Ni(Di.x,4)},${Ni(Di.y,4)},${Ni(Di.z,4)})`,Vr=(i,e,t,n)=>(i.onBeforeCompile=s=>{Object.assign(s.uniforms,e);for(let[r,a]of t)s.vertexShader=s.vertexShader.replace(r,a);for(let[r,a]of n)s.fragmentShader=s.fragmentShader.replace(r,a)},i),Qf=[["#include <common>",`#include <common>
varying vec3 wp;`],["#include <begin_vertex>",`#include <begin_vertex>
wp=(modelMatrix*vec4(position,1.)).xyz;`]];function $0(i){i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),t=new Map;return i.traverse(n=>{if(!n.isMesh)return;let s=n.material,r=s.color.getHexString()+(s.map?"t":"")+s.metalness,a=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();for(let o in a.attributes)["position","normal","uv"].includes(o)||a.deleteAttribute(o);a.applyMatrix4(new Oe().multiplyMatrices(e,n.matrixWorld)),t.has(r)||t.set(r,[s,[]]),t.get(r)[1].push(a)}),[...t.values()].map(([n,s])=>[oc(s),n])}function ep(i,e,t,n){let s=Ys(i),r=[[en(0,6.6,0),2]],a=7+(s()*3|0);for(let p=0;p<a;p++){let b=p/a*Un+s()*.8,y=1.9+s()*1.5;r.push([en(Math.cos(b)*y,4.3+s()*2.5,Math.sin(b)*y),1.15+s()*.75])}for(let p=0;p<4;p++){let b=s()*Un,y=.7+s()*.9;r.push([en(Math.cos(b)*y,6.9+s()*1.4,Math.sin(b)*y),1.1+s()*.5])}let o=[],c=[],l=[],h=[],u=[];for(let p=0;p<e;p++){let b=r[p%r.length],y=en(s()*2-1,s()*1.9-.72,s()*2-1).normalize(),_=b[0].clone().addScaledVector(y,b[1]*(.7+.36*s())),E=!1;for(let he of r)he!==b&&_.distanceTo(he[0])<he[1]*.55&&(E=!0);if(E)continue;let M=_.clone().sub(en(0,5,0)).normalize().multiplyScalar(.45).add(y).normalize(),v=y.clone().add(en(s()-.5,s()-.5,s()-.5).multiplyScalar(1.5)).normalize(),w=en(0,1,0).cross(v).normalize(),C=v.clone().cross(w),R=t*(.75+.6*s()),N=s()*Un,B=Math.cos(N)*R,F=Math.sin(N)*R,W=o.length/3,q=s()*4|0,re=q%2*.5,U=(q>>1)*.5,le=(.34+.66*ot(-.7,.75,y.y))*(.62+.38*ot(3.2,7.8,_.y)),Q=s();for(let[he,Me]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let Te=_.clone().addScaledVector(w,he*B-Me*F).addScaledVector(C,he*F+Me*B);o.push(Te.x,Te.y,Te.z),c.push(M.x,M.y,M.z),l.push(re+(he+1)*.25,U+(Me+1)*.25),h.push(le*(.92+.22*Q),le,le*(.8+.1*Q))}u.push(W,W+1,W+2,W,W+2,W+3)}let d=new lt;for(let[p,b,y]of[["position",o,3],["normal",c,3],["uv",l,2],["color",h,3]])d.setAttribute(p,new ke(b,y));d.setIndex(u);let f=(p,b,y,_,E=8)=>{let M=new In(p),v=new ai(M,_,b,E),w=v.attributes.position,C=v.attributes.uv,R=M.getLength();for(let N=0;N<=_;N++){let B=N/_,F=M.getPointAt(B),W=(b+(y-b)*Math.pow(B,.7)+(p[0].y<.1?b*1.25*Math.pow(1-B,8):0))/b;for(let q=0;q<=E;q++){let re=N*(E+1)+q,U=W*(1+.16*Math.sin(q%E/E*Un*3+B*4+i)+.1*Math.sin(q%E/E*Un*5+i*2));w.setXYZ(re,F.x+(w.getX(re)-F.x)*U,F.y+(w.getY(re)-F.y)*U,F.z+(w.getZ(re)-F.z)*U),C.setXY(re,q/E*2,B*R*.42)}}return v.computeVertexNormals(),v},m=(s()-.5)*.7,x=(s()-.5)*.7,g=[f([en(0,-.4,0),en(m*.5,1.4,x*.4),en(m,2.9,x),en(m*.5,5.8,x*.3)],.36,.13,n?12:4,n?11:5)];if(n)for(let p=1;p<=a;p++){let b=r[p][0];g.push(f([en(m*.8,2+.16*p,x*.8),en(b.x*.42,3+.12*p,b.z*.42),en(b.x*.75,b.y*.8,b.z*.75),b.clone().multiplyScalar(.97)],.15,.04,6,6))}return{leaf:d,wood:oc(g)}}async function eb(i,e,{dense:t=1,phone:n=!1}={}){Y0();let s=await Z0(["sky","road","meadow","rock","bark","leaf","peak_c","peak_n"]);s.leaf.colorSpace=s.peak_c.colorSpace=Bt,s.leaf.wrapS=s.leaf.wrapT=Wn;let r=new Uint16Array(await(await fetch("art/peak.bin")).arrayBuffer()),a=J0(e,s.sky);i.add(a.dome),i.environment=a.env,i.environmentIntensity=.62;let o=new Tr("#b9d3e2","#837350",.95);i.add(o),i.fog=new ya("#ffffff",1,2);let c=new gi("#ffb978",5.6);c.castShadow=!0,c.shadow.mapSize.set(2048,2048),c.shadow.radius=2,c.shadow.bias=-2e-4,c.shadow.normalBias=.03;let l=c.shadow.camera;l.left=l.bottom=-24,l.right=l.top=24,l.near=1,l.far=230,i.add(c,c.target);let h=new gi("#000",1e-4);h.castShadow=!0,h.shadow.mapSize.set(4096,2048),h.shadow.radius=1.4,h.shadow.bias=-.0012,h.shadow.normalBias=.35;let u=h.shadow.camera;u.left=-290,u.right=290,u.bottom=-110,u.top=130,u.near=1,u.far=760,h.target.position.set(0,10,0),h.position.copy(h.target.position).addScaledVector(Di,380),i.add(h,h.target);let d=Vr(new Dt({roughness:.8,envMapIntensity:.8}),{rt:{value:s.road},rk:{value:s.rock}},[...Qf,["#include <uv_vertex>",`#include <uv_vertex>
vU=uv;`],["#include <common>",`#include <common>
varying vec2 vU;`]],[["#include <common>",`#include <common>
varying vec3 wp;varying vec2 vU;uniform sampler2D rt,rk;float rGrit;vec3 rN;`+Gr],["#include <map_fragment>",`vec2 u=vec2(vU.x,vU.y);float ax=abs(u.x);vec3 t1=texture2D(rt,u/1.45).rgb,t2=texture2D(rt,u.yx/3.9+.37).rgb;float sh=mix(mix(t1.r,t2.r,.4),.45,smoothstep(3.,22.,length(vViewPosition))*.6);
   float big=fb(u*vec2(.55,.16)+3.),mid=fb(u*1.7+9.);vec3 c=mix(vec3(.100,.098,.092),vec3(.185,.175,.155),big)*(.45+1.25*sh);
   float lane=exp(-pow((ax-1.15)/.42,2.));c*=1.+.16*lane;                                         // polished where wheels run
   float crk=texture2D(rk,u/6.5+vec2(.0,.2)).r;c*=mix(1.,.55,smoothstep(.27,.13,crk)*smoothstep(.46,.62,fb(u*vec2(.35,.11)+20.)));         // cracks
   float wear=t1.r*.55+mid*.75,pt=smoothstep(.095,.075,abs(ax-${Ni(Nt-.36)}))*smoothstep(.93,.70,wear);c=mix(c,vec3(.80,.77,.70)*(.72+.5*sh),pt);
   float ed=ax-${Ni(Nt)}+(vn(u*vec2(3.,1.3))-.5)*.34+(vn(u*8.)-.5)*.16;rGrit=smoothstep(-.42,.05,ed+(mid-.5)*.7);vec3 gr=mix(vec3(.24,.16,.085),vec3(.40,.28,.155),mid)*(.5+1.05*t1.r);c=mix(c,gr,rGrit);
   if(ax>${Ni(Nt)}+.02+(vn(u*vec2(2.1,1.))-.5)*.30+(vn(u*9.)-.5)*.12)discard;diffuseColor.rgb=c;rN=vec3(mix(t1.gb,t2.gb,.3)-.5,pt);`],["#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.80,.66,vn(vU*vec2(.7,.12))),.95,rGrit);"],["#include <normal_fragment_maps>","{float fd=1.-smoothstep(4.,26.,length(vViewPosition));vec2 q=rN.xy*1.0*(fd*.9+.05);normal=normalize(normal+mat3(viewMatrix)*vec3(q.x,0.,q.y));}"]]);Vr(Wf,{},[["#include <common>",`#include <common>
varying vec3 op;`],["#include <begin_vertex>",`#include <begin_vertex>
op=position;`]],[["#include <common>",`#include <common>
varying vec3 op;`+Gr],["#include <color_fragment>",`#include <color_fragment>
float fz=1.-smoothstep(6.,30.,length(vViewPosition)),g1=vn(vec2(op.x*26.+op.z*31.,op.y*9.))*.6+vn(vec2(op.x*71.-op.z*64.,op.y*38.))*.4;diffuseColor.rgb*=mix(1.,.72+.56*g1,.35+.65*fz)*(.86+.28*vn(op.xz*1.7+op.y));`],["#include <normal_fragment_maps>","{vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);float hx=dFdx(g1),hy=dFdy(g1);vec3 r1=cross(py,normal),r2=cross(normal,px);float dt=dot(px,r1);normal=normalize(abs(dt)*normal-sign(dt)*(hx*r1+hy*r2)*.006*fz);}"]]);let f=D0(i,d),m=3,x=204,g=-x*m/2,p=x+1,b=new Float32Array(p*p),y=new Float32Array(p*p),_=new Uint16Array(p*p*4),E=La.toHalfFloat;for(let O=0;O<p;O++)for(let te=0;te<p;te++){let se=g+te*m,ee=g+O*m,T=Math.hypot(se,ee),S=O*p+te;if(T>320){b[S]=-20,y[S]=200,_.set([E(-20),E(200),E(-30),0],S*4);continue}let I=hc(Math.atan2(ee,se)),[X,G]=Or(se,ee);b[S]=X-ot(I-9,I,T)*1.6,y[S]=G,_.set([E(b[S]),E(Math.min(200,L0(se,ee,G))),E(I-T),E(Math.max(0,Math.min(1,fc(se,ee))))],S*4)}let M=new us(_,p,p,Gn,xn);M.minFilter=M.magFilter=an,M.needsUpdate=!0;let v={ht:{value:M},hb:{value:new bt(g-m/2,g-m/2,1/(p*m),1/(p*m))}},w=(O,te)=>{let se=(O-g)/m,ee=(te-g)/m,T=Math.max(0,Math.min(p-2,se|0)),S=Math.max(0,Math.min(p-2,ee|0)),I=se-T,X=ee-S,G=S*p+T;return I+X<1?b[G]+(b[G+1]-b[G])*I+(b[G+p]-b[G])*X:b[G+p+1]+(b[G+p]-b[G+p+1])*(1-I)+(b[G+1]-b[G+p+1])*(1-X)},C="vec3 turf(vec2 w,float he,float d){float n=vn(w*.030)*.6+vn(w*.11)*.4,m=vn(w*.017+31.),y=smoothstep(.45,.80,vn(w*.052+7.)*.65+vn(w*.21)*.35);vec3 g=mix(vec3(.066,.112,.020),vec3(.190,.225,.036),n);g=mix(g,vec3(.30,.255,.055),y*.62*m*1.5);vec3 h=mix(vec3(.26,.165,.045),vec3(.47,.30,.085),n);g=mix(g,h,smoothstep(.25,.75,he+(vn(w*.09)-.5)*.6));return mix(g,g*vec3(1.35,1.12,.85),smoothstep(3.2,.4,d)*.55);}",R=Vr(new Xi,{...v,mt:{value:s.meadow},rk:{value:s.rock},rt:{value:s.road}},Qf,[["#include <common>",`#include <common>
varying vec3 wp;uniform sampler2D ht,mt,rk,rt;uniform vec4 hb;vec3 gN;float gG;`+Gr+C],["#include <map_fragment>",`vec4 hv=texture2D(ht,(wp.xz-hb.xy)*hb.zw);if(hv.b<0.)discard;float dist=length(wp-cameraPosition),far=smoothstep(14.,110.,dist);vec3 a=texture2D(mt,wp.xz/2.7).rgb,b=texture2D(mt,wp.zx/11.3+.31).rgb,t=mix(a,b,.30+.55*far);
   vec3 g=turf(wp.xz,hv.a,hv.g-${Ni(Nt)})*mix(.35+1.55*t.r,1.02,smoothstep(50.,300.,dist));gN=vec3(t.gb-.5,1.);
   float e=hv.g+(vn(wp.xz*1.6)-.5)*1.1+(vn(wp.xz*6.)-.5)*.5;float so=smoothstep(${Ni(Nt+1.25)},${Ni(Nt+.35)},e);vec3 q=texture2D(rt,wp.xz/1.9).rgb;g=mix(g,mix(vec3(.24,.16,.085),vec3(.40,.28,.155),vn(wp.xz*.8))*(.5+1.05*q.r),so);gN.xy=mix(gN.xy,q.gb-.5,so);
   float rr=smoothstep(8.,2.,hv.b+vn(wp.xz*.5)*4.);vec3 k=texture2D(rk,wp.xz/6.).rgb;g=mix(g,vec3(.30,.235,.175)*(.3+1.2*k.r),rr);gN.xy=mix(gN.xy,k.gb-.5,rr);gG=(1.-so)*(1.-rr);diffuseColor.rgb=g;`],["#include <normal_fragment_maps>","{float fd=1.-smoothstep(10.,130.,length(vViewPosition))*.75;normal=normalize(normal+mat3(viewMatrix)*vec3(gN.x,0.,gN.y)*1.9*fd);}"],["#include <opaque_fragment>",`{vec3 vd=normalize(wp-cameraPosition);float bk=pow(max(dot(vd,${Zh}),0.),3.);outgoingLight+=diffuseColor.rgb*vec3(1.9,1.45,.55)*bk*gSun*gG*1.1;}
#include <opaque_fragment>`]]),N=34;for(let O=0;O<x;O+=N)for(let te=0;te<x;te+=N){let se=[],ee=[],T=[],S=!1;for(let G=0;G<=N;G++)for(let oe=0;oe<=N;oe++){let ce=g+(te+oe)*m,z=g+(O+G)*m,Y=(O+G)*p+te+oe,me=w(ce-3,z)-w(ce+3,z),Re=w(ce,z-3)-w(ce,z+3),L=Math.hypot(me,6,Re);if(se.push(ce,b[Y],z),ee.push(me/L,6/L,Re/L),G<N&&oe<N&&Math.hypot(ce,z)<300){S=!0;let j=G*(N+1)+oe,pe=N+1;T.push(j,j+pe,j+1,j+1,j+pe,j+pe+1)}}if(!S)continue;let I=new lt;I.setAttribute("position",new ke(se,3)),I.setAttribute("normal",new ke(ee,3)),I.setIndex(T);let X=new et(I,R);X.receiveShadow=X.castShadow=!0,i.add(X)}{let te=I=>{let X=256/I+1,G=[],oe=[],ce=[];for(let Y=0;Y<X;Y++)for(let me=0;me<X;me++)G.push(me/(X-1)-.5,r[Y*I*257+me*I]/65535*130-4,Y/(X-1)-.5),oe.push(me/(X-1),1-Y/(X-1));for(let Y=0;Y<X-1;Y++)for(let me=0;me<X-1;me++){let Re=me/(X-1)*2-1,L=Y/(X-1)*2-1;if(Re*Re+L*L>1.02)continue;let j=Y*X+me;ce.push(j,j+X,j+1,j+1,j+X,j+X+1)}let z=new lt;return z.setAttribute("position",new ke(G,3)),z.setAttribute("uv",new ke(oe,2)),z.setIndex(ce),z.computeVertexNormals(),z},se=I=>Vr(new Xi({map:s.peak_c,transparent:I}),{pn:{value:s.peak_n},rk:{value:s.rock},yaw:{value:0}},[...Qf,["varying vec3 wp;","varying vec3 wp;varying mat3 oN;"],["wp=(modelMatrix*vec4(position,1.)).xyz;","wp=(modelMatrix*vec4(position,1.)).xyz;oN=normalMatrix;"]],[["#include <common>",`#include <common>
varying vec3 wp;varying mat3 oN;uniform sampler2D pn,rk;`+Gr],["#include <map_fragment>",`#include <map_fragment>
${I?"diffuseColor.a*=smoothstep(-150.,-20.,wp.y+90.*(vn(wp.xz*.009)-.5)+40.*(vn(wp.xz*.03)-.5));":"vec3 on=abs(normalize(cross(dFdx(wp),dFdy(wp))));vec2 wq=on.x>on.z?wp.zy:wp.xy;vec2 g1=dFdx(wp.xy+wp.zz),g2=dFdy(wp.xy+wp.zz);vec3 kk=mix(textureGrad(rk,wq/vec2(17.,21.),g1/17.,g2/17.).rgb,textureGrad(rk,wq.yx/vec2(5.1,4.6),g1/5.,g2/5.).rgb,.42);float snw=smoothstep(.55,.85,diffuseColor.b);float bnd=vn(vec2(wp.y*.55+vn(wp.xz*.06)*9.,3.));diffuseColor.rgb*=mix((.10+1.95*kk.r)*(.78+.42*bnd),1.,snw);"}`],["#include <normal_fragment_maps>",`{vec2 q=texture2D(pn,vMapUv).rg*2.-1.;${I?"":"q+=(kk.gb-.5)*2.3*(1.-snw*.8);"}vec3 o=vec3(q.x,sqrt(max(1.-dot(q,q),.03)),q.y);normal=normalize(oN*o);}`]]),ee=new et(te(1),se(!1));ee.scale.set(176,.94,176),ee.position.y=1.2,ee.castShadow=ee.receiveShadow=!0,i.add(ee);let T=te(4),S=se(!0);for(let[I,X,G,oe,ce]of[[-.95,1250,1050,3.6,-190],[-.3,1900,1700,5.2,-260],[.55,1500,1150,3.4,-210],[1.45,1750,1500,4.6,-250],[2.35,1300,1e3,3.3,-200],[3.15,2e3,1700,4.8,-260],[4.1,1500,1200,4,-230],[4.75,2300,1900,5.4,-280]]){let z=new et(T,S);z.position.set(Math.cos(I)*X,ce,Math.sin(I)*X),z.rotation.y=I*3.1,z.scale.set(G,oe,G),z.renderOrder=-5,i.add(z)}}let B=V0(),F=[],W=new Oe,q=new mt,re=new Kt;{let O=X0(B),te=O.rot;O.G.remove(te);let se=te.position.y;te.position.set(0,0,0);let ee=te.clone();ee.rotation.y=Math.PI/2;let T=new yt;T.add(te,ee);let S=.6,I=f.mills.map(([G,oe,ce],z)=>({x:G,z:oe,s:ce*S,y:w(G,oe)-.5,a:z*1.7+2.2})),X=(G,oe,ce)=>{let z=new si(G,oe,I.length);return z.castShadow=z.receiveShadow=ce,z.frustumCulled=!1,i.add(z),z};for(let[G,oe]of $0(O.G)){let ce=X(G,oe,!0);I.forEach((z,Y)=>ce.setMatrixAt(Y,W.compose(en(z.x,z.y,z.z),q.setFromEuler(re.set(0,z.a,0)),en(z.s,z.s,z.s))))}for(let[G,oe]of $0(T))F.push(X(G,oe,!0));f.towers=I,f.turn=G=>{for(let oe of F)I.forEach((ce,z)=>oe.setMatrixAt(z,W.compose(en(ce.x,ce.y+se*ce.s,ce.z),q.setFromEuler(re.set(0,G*(.55+.12*(z%4))+z,0)),en(ce.s,ce.s,ce.s)))),oe.instanceMatrix.needsUpdate=!0};for(let G of I)for(let oe of[0,1]){let ce=oe*.25+5.6-G.a,z=5.05*G.s;f.smoke.push(en(G.x+Math.cos(ce)*z,G.y+(27.8+oe)*G.s,G.z+Math.sin(ce)*z))}}let U=Ys(41),le={value:0},Q={value:0},he=[],Me=Vr(new Xi({map:s.leaf,alphaTest:.38,side:on,vertexColors:!0}),{wt:le},[["#include <common>",`#include <common>
uniform float wt;varying vec3 wp;`],["#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
float wq=wt*1.3+instanceMatrix[3].x+position.y*.6;transformed.xz+=vec2(sin(wq),cos(wq*.8))*.05*smoothstep(3.,8.,position.y);wp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
#endif`]],[["#include <common>",`#include <common>
varying vec3 wp;`],["#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;"],["#include <opaque_fragment>",`{vec3 vd=normalize(wp-cameraPosition);float bk=max(dot(vd,${Zh}),0.);outgoingLight+=diffuseColor.rgb*vec3(1.40,1.16,.36)*(.26+1.4*pow(bk,4.))*gSun*(1.-dkk);}
#include <opaque_fragment>`],["varying vec3 wp;","varying vec3 wp;uniform float dkk;"]]);{let O=Me.onBeforeCompile;Me.onBeforeCompile=te=>{O(te),te.uniforms.dkk=Q}}let Te=new Dt({map:s.bark,color:"#ffffff",roughness:.95});Vr(Te,{},[],[["#include <map_fragment>","vec3 bk=texture2D(map,vMapUv).rgb;diffuseColor.rgb*=mix(vec3(.060,.040,.028),vec3(.30,.215,.150),bk.r);"],["#include <normal_fragment_maps>","{vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition);vec2 q=(bk.gb-.5);normal=normalize(normal-normalize(cross(normal,vec3(0.,1.,0.)))*q.x*1.5);}"]]);let Qe=Vr(new Dt({vertexColors:!0,roughness:.92}),{rk:{value:s.rock}},[["#include <common>",`#include <common>
varying vec3 wp;varying vec3 wn;`],["#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;wn=mat3(instanceMatrix)*normal;
#endif`]],[["#include <common>",`#include <common>
varying vec3 wp;varying vec3 wn;uniform sampler2D rk;`+Gr],["#include <map_fragment>","vec3 an=pow(abs(normalize(wn)),vec3(3.));an/=an.x+an.y+an.z;vec3 kx=texture2D(rk,wp.zy/2.6).rgb,ky=texture2D(rk,wp.xz/2.6).rgb,kz=texture2D(rk,wp.xy/2.6).rgb;vec3 kk=kx*an.x+ky*an.y+kz*an.z;vec3 dN=vec3(0.,kx.b-.5,kx.g-.5)*an.x+vec3(ky.g-.5,0.,ky.b-.5)*an.y+vec3(kz.g-.5,kz.b-.5,0.)*an.z;float ms=smoothstep(.45,.85,normalize(wn).y+(vn(wp.xz*3.)-.5)*.7);diffuseColor.rgb=mix(mix(vec3(.20,.17,.145),vec3(.46,.40,.34),kk.r)*(.5+.8*kk.r),vec3(.115,.150,.030)*(.6+.9*vn(wp.xz*9.)),ms*.8);"],["#include <color_fragment>",""],["#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*dN*2.4);"]]),ae=[1,2,3].map(O=>ep(O*31,560*t,.62,!0)),Ee=[1,2,3].map(O=>ep(O*31,120,1.22,!1)),Fe=[],Be=[4,5].map(O=>ep(O*31,130,1.15,!1)),Se=[1,2,3].map(W0),Ve=new Map,vt=[],je=[],tt={},ht=(O,te,se,ee,T,S,I=T,X=0)=>{let G=O+"_"+Math.floor((Math.atan2(ee,te)+Math.PI)/.45),oe=W.compose(en(te,se,ee),q.setFromEuler(re.set(X*(U()-.5),U()*Un,X*(U()-.5))),en(T,I,T)).clone(),ce=O[0]==="r"?1.2*T:O[0]==="b"?3.4*T:2.2*T;I0(te,ee,ce)||(he.push([te,ee,ce]),Ve.has(G)||Ve.set(G,[]),Ve.get(G).push([oe,S]))},de=()=>{let O=U();return(O<.1?new Le(1.75,.98,.42):O<.28?new Le(1.45,1.16,.62):new Le(.8,.92,.66)).multiplyScalar(.8+.35*U())},Ae=(O,te,se,ee)=>{let T=Math.hypot(O,te);if(T<92||T>hc(Math.atan2(te,O))-7)return 0;let S=Or(O,te)[1];if(S<Nt+ee||ws(O,te)>.02||Math.hypot(O-ts[0],te-ts[1])<13||Math.hypot(O-21,te-122)<9)return 0;for(let[I,X]of f.mills)if(Math.hypot(O-I,te-X)<7+se)return 0;for(let I of vt)if(Math.abs(O-I[0])<se+I[2]&&Math.hypot(O-I[0],te-I[1])<se+I[2])return 0;return S},H=(O,te)=>{for(let se of[197,186,175,163]){let ee=O*.78+(te-se)*-.6258,T=Math.abs(O*.6258+(te-se)*.78);if(ee>3&&ee<62&&T<6.5)return!0}return!1},Z=(O,te)=>H(O,te)||te>70&&te<212&&Math.abs(O+1)<5.5+(uc-te)*.16,$=(O,te,se,ee)=>{if(H(O,te))return;let T=Ae(O,te,ee?1.5:2.6*se,2.4);T&&(vt.push([O,te,2.4*se]),ht(T<30?"n"+(U()*3|0):"m"+(U()*2|0),O,w(O,te)-.12,te,se,de(),se*(.92+.2*U())))};for(let[O,te,se]of[[-11,176,.78],[9.6,171,.86],[16.5,178,1.05],[23,183,1.1],[-20,171,1],[-28,178,1.1],[-30,160,1.05],[27,165,1.1],[34,173,1.15],[12,148,.8],[-15,140,.85],[-38,168,1.15],[40,186,1.2]])$(O,te,se,!0);for(let O=0;O<2600&&vt.length<430;O++){let te=U()*Un,se=Math.sqrt(.13+.87*U())*262,ee=Math.cos(te)*se,T=Math.sin(te)*se;Z(ee,T)||U()<fc(ee,T)*1||mc(ee*.02+9,T*.02,2)<.4||$(ee,T,.68+U()*.55)}for(let O=0;O<wt;O+=15+U()*14)for(let te of[-1,1]){Tt(O,te*(Nt+3.6+Math.pow(U(),1.6)*12),tt);let{x:se,z:ee}=tt.pos;Z(se,ee)||U()<.3||U()<fc(se,ee)*.9||$(se,ee,.75+U()*.5)}for(let[O,te,se]of[[4.9,189.5,.62],[-4.8,185,.55],[-6,192.5,.42],[6.4,178,.75]])ht("r"+(U()*3|0),O,w(O,te)-.12,te,se,Jh("#fff"),se);for(let O=0;O<620;O++){Tt(U()*wt,(U()<.5?-1:1)*(Nt+1.5+U()*U()*30),tt);let{x:te,z:se}=tt.pos,ee=fc(te,se);if(!(Z(te,se)&&U()<.75)){if(U()<.4+ee*.35){let S=(.18+U()*.55)*(U()<.14?2.6:1);Ae(te,se,.3,.6+S*1.3)&&ht("r"+(U()*3|0),te,w(te,se)-S*.18,se,S,Jh("#fff"),S,.5)}else if(U()>ee*.6&&Ae(te,se,.3,1.6)){let S=.12+U()*.13;ht("b"+(U()*2|0),te,w(te,se)-3.3*S,se,S*1.2,de().multiplyScalar(.9),S)}}}for(let O=0;O<460;O++){let te=U()*Un,se=79+U()*16+(U()<.2?5:0),ee=Math.cos(te)*se,T=Math.sin(te)*se,S=Or(ee,T)[1];if(S<Nt+2.2||ws(ee,T)>.02)continue;let I=(.5+U()*U()*3.4)*(S<9?.5:1);if(ht("r"+(U()*3|0),ee,Math.max(w(ee,T),1)-I*.25,T,I,Jh("#fff"),I*(.8+.5*U()),.7),U()<.35&&S>5){let X=.13+U()*.15;ht("b"+(U()*2|0),ee+I*1.4,w(ee+I*1.4,T)-3.3*X,T+1,X*1.2,de().multiplyScalar(.85),X)}}for(let[O,te]of Ve){let se=O[0],ee=+O[1],T=(S,I)=>S.map(([X,G])=>{let oe=new si(X,G,te.length);return te.forEach(([ce,z],Y)=>{oe.setMatrixAt(Y,ce),oe.setColorAt(Y,G===Te?Jh("#fff"):z)}),oe.castShadow=I,oe.receiveShadow=!0,oe.computeBoundingSphere(),i.add(oe),I&&je.push(oe),oe});if(se==="n"){let S=T([[ae[ee].leaf,Me],[ae[ee].wood,Te]],!0),I=T([[Ee[ee].leaf,Me],[Ee[ee].wood,Te]],!1);Fe.push([S,I,S[0].boundingSphere]);for(let X of I)X.visible=!1}else T(se==="r"?[[Se[ee],Qe]]:se==="b"?[[Be[ee].leaf,Me]]:[[Be[ee].leaf,Me],[Be[ee].wood,Te]],!0)}let xe=[],fe=(O,te,se,ee,T,S)=>{let I=new _s;I.index=O.index;for(let z in O.attributes)I.setAttribute(z,O.attributes[z]);let X=new Float32Array(te*4);for(let z=0;z<te;z++)X.set([U()*se,U()*se,U()*Un,U()],z*4);I.setAttribute("ofs",new mn(X,4)),I.instanceCount=te;let G={...v,wt:le,ctr:{value:new ue},S:{value:se},dkk:Q},oe=new Xi({side:on});oe.onBeforeCompile=z=>{Object.assign(z.uniforms,G),z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ofs;${O.attributes.rim?"attribute float rim;":""}uniform sampler2D ht;uniform vec4 hb;uniform float wt,S;uniform vec2 ctr;varying vec3 gc;varying vec4 gw;`+Gr+C).replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(vec3(sin(ofs.z*3.)*.5,1.,cos(ofs.z*5.)*.5));").replace("#include <begin_vertex>",`vec2 w=ctr+mod(ofs.xy-ctr,S)-S*.5;vec4 hv=texture2D(ht,(w-hb.xy)*hb.zw);float ed=length(w-ctr)/(S*.5),cs=cos(ofs.z),sn=sin(ofs.z),land=step(2.,hv.b);vec3 transformed=position;float up=position.y,tl=0.;${S}
   transformed.xz=mat2(cs,-sn,sn,cs)*transformed.xz;float gst=vn(w*.09-vec2(wt*.9,wt*.35));transformed.xz+=(vec2(sin(wt*1.7+w.x*.35+w.y*.2),cos(wt*1.3+w.y*.4))*.5+vec2(-.9,.6)*gst)*up*up*${ee};transformed+=vec3(w.x,hv.r-.04,w.y);gw=vec4(transformed,tl);`),z.fragmentShader=z.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 gc;varying vec4 gw;uniform float dkk;`).replace("#include <map_fragment>","diffuseColor.rgb=gc;").replace("#include <opaque_fragment>",`{float bk=max(dot(normalize(gw.xyz-cameraPosition),${Zh}),0.);outgoingLight+=diffuseColor.rgb*vec3(2.3,1.85,.60)*(.16+2.0*pow(bk,3.))*gSun*gw.w*(1.-dkk);}
#include <opaque_fragment>`)};let ce=new et(I,oe);ce.frustumCulled=!1,ce.receiveShadow=!0,ce.userData={u:G,ahead:T},i.add(ce),xe.push(ce)},ye=(O,te,se,ee,T)=>{let S=[],I=[],X=Ys(te);for(let oe=0;oe<O;oe++){let ce=X()*Un,z=Math.sqrt(X())*ee,Y=Math.cos(ce)*z,me=Math.sin(ce)*z,Re=.55+X()*.45,L=X()*Un,j=(.25+X()*.55)*Re,pe=Math.cos(L)*se,ne=Math.sin(L)*se,ge=Math.cos(L+1.4),ve=Math.sin(L+1.4),He=S.length/3;for(let Ye=0;Ye<=T;Ye++){let Ce=Ye/T,we=j*Ce*Ce,at=Re*(Ce-.18*Ce*Ce*j/Re),Wt=1-Ce*Ce*.9;Ye<T?S.push(Y-pe*Wt+ge*we,at,me-ne*Wt+ve*we,Y+pe*Wt+ge*we,at,me+ne*Wt+ve*we):S.push(Y+ge*we,at,me+ve*we)}for(let Ye=0;Ye<T-1;Ye++){let Ce=He+Ye*2;I.push(Ce,Ce+1,Ce+2,Ce+2,Ce+1,Ce+3)}let be=He+(T-1)*2;I.push(be,be+1,be+2)}let G=new lt;return G.setAttribute("position",new ke(S,3)),G.setIndex(I),G},_e=`float de=hv.g-${Ni(Nt)}+(ofs.w-.5)*.7;float tall=mix(.16,.34,smoothstep(.3,2.6,de))+.30*smoothstep(1.,4.,de)*smoothstep(.48,.75,vn(w*.16+3.));tall=mix(tall,.62,smoothstep(.4,.8,hv.a)*smoothstep(.6,2.,de));float sz=(.65+.6*fract(ofs.w*7.3))*smoothstep(.20,.75,de)*land;`,Ge="vec3 g0=turf(w,hv.a,de);gc=g0*mix(.34,1.55,smoothstep(0.,.75,position.y))*(.8+.4*ofs.w);gc=mix(gc,gc*vec3(1.5,1.22,.8),smoothstep(.55,1.,position.y)*step(.55,fract(ofs.w*3.7)));tl=smoothstep(.1,.9,position.y);";fe(ye(7,12,.01,.2,3),15e3*t|0,30,".55",.36,_e+"sz*=1.-smoothstep(.78,1.,ed);transformed*=vec3(1.15,tall,1.15)*vec3(1.,1.,1.)*sz;transformed.xz*=1.;up=transformed.y;"+Ge),fe(ye(6,19,.026,.42,2),13e3*t|0,104,".5",.4,_e+"sz*=smoothstep(.20,.30,ed)*(1.-smoothstep(.82,1.,ed));transformed*=vec3(1.3,tall*1.12,1.3)*sz;up=transformed.y;"+Ge);{let O=[],te=Ys(4),se=6;for(let ee=0;ee<5;ee++){let T=[],S=[],I=[];for(let L=0;L<se;L++){let j=L/se*Un,pe=T.length/3,ne=(ge,ve,He)=>T.push(Math.cos(ge)*ve,He,Math.sin(ge)*ve);ne(j,.007,.004),ne(j-.42,.03,.012),ne(j,.043,.01),ne(j+.42,.03,.012),S.push(1,1,1,1),I.push(pe,pe+2,pe+1,pe,pe+3,pe+2)}{let L=T.length/3;T.push(0,.014,0),S.push(0);for(let j=0;j<4;j++)T.push(Math.cos(j/4*Un)*.014,.009,Math.sin(j/4*Un)*.014),S.push(0);for(let j=0;j<4;j++)I.push(L,L+1+(j+1)%4,L+1+j)}let X=new lt;X.setAttribute("position",new ke(T,3)),X.setAttribute("rim",new ke(S,1)),X.setIndex(I);let G=.85+te()*.45;X.scale(G,1,G),X.rotateX((te()-.5)*1.5),X.rotateZ((te()-.5)*1.5);let oe=te()*Un,ce=.06+te()*.26,z=.24+te()*.16,Y=Math.cos(oe)*ce,me=Math.sin(oe)*ce;X.translate(Y,z,me),O.push(X);let Re=new lt;Re.setAttribute("position",new ke([Y-.004,0,me,Y+.004,0,me,Y,z,me],3)),Re.setAttribute("rim",new ke([2,2,2],1)),Re.setIndex([0,1,2]),O.push(Re)}fe(oc(O),6e3*t|0,64,".5",.38,`float de=hv.g-${Ni(Nt)};float p1=vn(w*.085+40.),p2=vn(w*.07+9.);float on=max(smoothstep(.46,.62,p1),smoothstep(.56,.68,p2));float or=step(p1,p2+.04);float sz=(.95+.7*ofs.w)*step(ofs.w,on+.02)*smoothstep(.55,1.1,de)*(1.-smoothstep(.80,1.,ed))*land*step(hv.a,.5);transformed*=sz*(1.+ed*.8);tl=rim>1.5?.3:.55;vec3 pc=mix(vec3(.80,.78,.70),mix(vec3(.80,.27,.015),vec3(.90,.44,.03),fract(ofs.w*9.)),or);gc=rim>1.5?vec3(.10,.18,.03):mix(vec3(.80,.38,.02),pc,rim);`)}let D=(()=>{let te=new Float32Array(780);for(let I=0;I<260;I++)te.set([U()*26,U()*7,U()*26],I*3);let se=new lt;se.setAttribute("position",new rn(te,3));let ee={c:{value:en(0,0,0)},t:le,h:{value:1},dk:Q},T=new Xt({uniforms:ee,transparent:!0,depthWrite:!1,blending:Cr,vertexShader:`uniform vec3 c;uniform float t,h;varying float a;void main(){vec3 p=position;p.x-=t*.35;p.z+=t*.22;p.y+=sin(t*.5+position.x*3.)*.25;p.xz=c.xz+mod(p.xz-c.xz,26.)-13.;p.y+=c.y-1.4;vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(h*(.010+.012*fract(position.x*7.))/max(-q.z,.3),h*.010);vec3 d=normalize(p-cameraPosition);a=(.05+1.*pow(max(dot(d,${Zh}),0.),3.))*smoothstep(.6,2.5,-q.z)*(1.-smoothstep(9.,13.,-q.z));}`,fragmentShader:"uniform float dk;varying float a;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.6,1.05,.5)*a*pow(max(1.-r,0.),2.)*(1.-dk),1.);}"}),S=new _r(se,T);return S.frustumCulled=!1,i.add(S),{p:S,u:ee}})(),Ze=(()=>{let te=new _s,se=new gn(.075,.045);te.index=se.index;for(let I in se.attributes)te.setAttribute(I,se.attributes[I]);let ee=new Float32Array(280);for(let I=0;I<70;I++)ee.set([U()*34,U()*34,U()*Un,U()],I*4);te.setAttribute("ofs",new mn(ee,4)),te.instanceCount=70;let T=new Xi({side:on});T.onBeforeCompile=I=>{Object.assign(I.uniforms,v,{wt:le,c:D.u.c}),I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ofs;uniform sampler2D ht;uniform vec4 hb;uniform float wt;uniform vec3 c;varying vec3 gc;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>","vec2 w=ofs.xy+vec2(-1.9,1.2)*wt*(.7+.6*ofs.w);w=c.xz+mod(w-c.xz,34.)-17.;float a=ofs.z+wt*(3.+4.*ofs.w),e=ofs.z*3.+wt*2.3;vec3 transformed=position;transformed.yz=mat2(cos(a),-sin(a),sin(a),cos(a))*transformed.yz;transformed.xz=mat2(cos(e),-sin(e),sin(e),cos(e))*transformed.xz;float y=pow(ofs.w,2.2)*2.6+.05+abs(sin(wt*1.3+ofs.z*5.))*.35;transformed+=vec3(w.x,texture2D(ht,(w-hb.xy)*hb.zw).r+.2+y,w.y);gc=mix(vec3(.62,.24,.03),vec3(.55,.42,.06),fract(ofs.w*7.));"),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 gc;`).replace("#include <map_fragment>","diffuseColor.rgb=gc;")};let S=new et(te,T);return S.frustumCulled=!1,i.add(S),S})();for(let O of F)O.castShadow=!1;h.shadow.autoUpdate=!1,h.shadow.needsUpdate=!0,c.shadow.autoUpdate=!1;{let O=new Gt(8,8),te=new sn(50,1,.1,10);te.position.set(0,400,0),te.updateMatrixWorld(),e.setRenderTarget(O),e.render(i,te),e.setRenderTarget(null),O.dispose()}c.shadow.autoUpdate=!0;for(let O of F)O.castShadow=!0;if(n)for(let O of je)O.castShadow=!1;let ze=en(0,0,0),rt={W:f,sun:c,height:w,dusk:Q,things:he,sky:a,motes:D,update(O,te,se,ee,T,S=!0){le.value=O,f.update(O,te),f.turn(O);let I=T?7:22;l.right!==I&&(l.left=l.bottom=-I,l.right=l.top=I,l.updateProjectionMatrix()),se.getWorldDirection(ze),ze.y=0,ze.normalize();for(let ce of xe){ce.visible=S;let{u:z,ahead:Y}=ce.userData,me=z.S.value;z.ctr.value.set(se.position.x+ze.x*me*Y,se.position.z+ze.z*me*Y)}for(let[ce,z,Y]of Fe){let me=Y.center.distanceTo(se.position)-Y.radius>(n?26:48);for(let Re of ce)Re.visible=!me;for(let Re of z)Re.visible=me}D.p.visible=Ze.visible=S,D.u.c.value.copy(se.position).addScaledVector(ze,9),e.getDrawingBufferSize(Q0),D.u.h.value=Q0.y,o.intensity=.95*(1-.9*Q.value);let X=ee.x+(T?0:ze.x*10),G=ee.z+(T?0:ze.z*10),oe=I/256;c.target.position.set(Math.round(X/oe)*oe,Math.round(ee.y/oe)*oe,Math.round(G/oe)*oe),c.position.copy(c.target.position).addScaledVector(Di,120)}};return f.world=rt,rt}var Q0=new ue;var gc=new P;function vi(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;gc.copy(e),gc[n]=0,gc.normalize();let l=.5*a/(a+o),h=1-gc.angleTo(i)/c;return Math.sign(gc[t])===1?h*l:o/(a+o)+l+l*(1-h)}var $h=class i extends mi{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new P,l=new P,h=new P(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,x=new P,g=.5/a;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[b+0]=vi(x,l,"z","y",r,n),f[b+1]=1-vi(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),f[b+0]=1-vi(x,l,"z","y",r,n),f[b+1]=1-vi(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),f[b+0]=1-vi(x,l,"x","z",r,e),f[b+1]=vi(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[b+0]=1-vi(x,l,"x","z",r,e),f[b+1]=1-vi(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[b+0]=1-vi(x,l,"x","y",r,e),f[b+1]=1-vi(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),f[b+0]=vi(x,l,"x","y",r,e),f[b+1]=1-vi(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Ct=(i,e,t)=>new P(i,e,t),Vn=i=>new Le(i),tp=Math.PI*2,Qh=Ct(0,1,0),tb=Vt+20,eu=Vt+34,NS=dc.map(i=>i[0]),_i=12,iu=13,nb=14,su="#c9753a",bc="#33363b",Es="#c99a45",FS="#7a5433",Js="#efe2c6",US="#0b1526",Jt=[.38,.75],tn=[.32,.05],ru=[.85,0],Zs=[.7,0],xc=class extends Nn{constructor(){super(),this.fx=[],this.ax=[],this.m=null,this.ch=-1}put(e,t,n={}){let s=this.p.length;this.add(e,t,n);let r=this.p.length,a=Ct(0,0,0),o=Ct(...n.push||[0,0,0]),[c,l]=n.mat||ru,h=this.m&&new mt().setFromRotationMatrix(this.m);h&&o.applyQuaternion(h);for(let u=s;u<r;u+=3)h&&(a.fromArray(this.p,u).applyMatrix4(this.m).toArray(this.p,u),a.fromArray(this.n,u).applyQuaternion(h).toArray(this.n,u)),this.fx.push(c,l,this.ch,n.glow||0),n.along?this.ax.push(n.along(this.p[u],this.p[u+1],this.p[u+2]),0,0):this.ax.push(o.x,o.y,o.z);return this}geo(){let e=super.geo();return e.setAttribute("fx",new ke(this.fx,4)),e.setAttribute("ax",new ke(this.ax,3)),e}},On=(i,e,t,n=.15,s=2)=>new $h(i,e,t,s,n),Wr=(i,e=24)=>new Sr(i.map(t=>new ue(...t)),e),qr=(i,e,t=28,n=6)=>new bn(i,e,n,t),np=(i,e,t=8,n=5)=>new ai(new In(i.map(s=>s.isVector3?s:Ct(...s))),t,e,n),Je=.3;function OS(i){i.put(it(1.42,1.5,.5,26),"#6b4729",{at:[0,.05,0],top:"#9b6d42"}),i.put(qr(1.44,.05,30,5),bc,{at:[0,.2,0],rot:[Math.PI/2,0,0],mat:Jt})}var kS={bulb(i){i.put(Wr([[0,0],[.74,0],[.78,.08],[.7,.16],[.36,.24],[.27,.42],[.36,.58],[.42,.62],[.42,.7],[0,.7]]),"#c8632c",{at:[0,Je,0],mat:tn}),i.put(it(.37,.33,.5,20),Es,{at:[0,Je+.9,0],mat:Jt});for(let e=0;e<4;e++)i.put(qr(.375,.045,22),"#e0b560",{at:[0,Je+.74+e*.115,0],rot:[Math.PI/2+.06,0,0],mat:Jt});i.put(Wr([[.34,1.12],[.38,1.22],[.45,1.36],[.62,1.56],[.78,1.78],[.86,2.02],[.84,2.26],[.72,2.48],[.52,2.64],[.27,2.73],[0,2.755]],28),"#f4ecd6",{at:[0,Je,0],mat:[.12,0],glow:1.75})},radio(i){for(let e of[-.85,.85])i.put(On(.34,.22,.7,.06,1),"#4b2f1c",{at:[e,Je+.1,0]});i.put(On(2.5,1.62,.96,.26,3),"#a35a26",{at:[0,Je+1,0],mat:[.45,0],top:"#b96a30"}),i.put(On(2.22,1.34,.12,.06,2),Js,{at:[0,Je+1,.46],mat:tn}),i.put(it(.56,.56,.1,30).rotateX(Math.PI/2),US,{at:[-.46,Je+1,.5]}),i.put(qr(.56,.055,32),Es,{at:[-.46,Je+1,.55],mat:Jt}),i.put(Wr([[.2,.02],[.34,.06],[.47,.1]],26).rotateX(Math.PI/2),"#4a3a30",{at:[-.46,Je+1,.5],mat:Zs,push:[0,0,1]}),i.put(Et(.2,2),"#e07a2c",{at:[-.46,Je+1,.52],s:[1,1,.45],mat:tn,push:[0,0,1.4],glow:.7}),i.put(it(.4,.4,.08,26,!1).rotateX(Math.PI/2),"#e9c98c",{at:[.62,Je+1.18,.5],mat:[.2,0],glow:3.4}),i.put(qr(.4,.045,26),Es,{at:[.62,Je+1.18,.54],mat:Jt});for(let e=0;e<9;e++){let t=-.5+e/8*(Math.PI+1);i.put(ut(.03,e%2?.07:.12,.02),"#4b2f1c",{at:[.62-Math.cos(t)*.3,Je+1.18+Math.sin(t)*.3,.55],rot:[0,0,Math.PI/2-t]})}i.put(ut(.045,.34,.03),"#c22f2f",{at:[.7,Je+1.29,.56],rot:[0,0,-.6]});for(let e of[.36,.88])i.put(it(.13,.15,.16,16).rotateX(Math.PI/2),Es,{at:[e,Je+.56,.57],mat:Jt});i.put(np([[-.8,1.8,0],[-.7,2.12,0],[0,2.2,0],[.7,2.12,0],[.8,1.8,0]],.065,14,6),"#5a3520",{at:[0,Je-.02,0]}),i.put(it(.025,.035,1.25,6),"#d8d4c8",{at:[1.13,Je+2.3,-.25],rot:[0,0,-.32],mat:Jt}).put(Et(.07,1),"#e4552a",{at:[1.33,Je+2.9,-.25],mat:tn})},fan(i){let e=Je+1.72;i.put(Wr([[0,0],[.78,0],[.82,.08],[.72,.2],[.3,.32],[.17,.44],[.13,.7],[.13,1.3],[0,1.3]]),"#0f86c8",{at:[0,Je,-.25],mat:tn}),i.put(it(.1,.1,.07,12),Js,{at:[.36,Je+.27,.13],rot:[.5,0,0],mat:tn}).put(it(.1,.1,.07,12),"#f7a83a",{at:[0,Je+.25,.25],rot:[.6,0,0],mat:tn,glow:2.5}),i.put(Wr([[0,-.5],[.2,-.46],[.31,-.3],[.34,0],[.3,.2],[0,.2]],20).rotateX(Math.PI/2),"#0f86c8",{at:[0,e,-.28],mat:tn});for(let[t,n,s]of[[1.06,.1,.05],[.98,.3,.026],[.98,-.1,.026],[.62,.36,.02]])i.put(qr(t,s,38,5),s>.04?Js:"#e6dcc6",{at:[0,e,n],mat:Jt});for(let t=0;t<18;t++){let n=t/18*tp,s=Math.cos(n),r=Math.sin(n);i.put(ut(.86,.022,.022),"#e6dcc6",{at:[s*.57,e+r*.57,.345],rot:[0,.16,n],order:"ZYX",mat:Jt}),t%2&&i.put(ut(.86,.022,.022),"#e6dcc6",{at:[s*.6,e+r*.6,-.13],rot:[0,0,n],mat:Jt})}i.put(it(.17,.17,.05,20).rotateX(Math.PI/2),"#f7682a",{at:[0,e,.385],mat:tn})},tv(i){for(let e of[-1,1])for(let t of[-1,1])i.put(it(.075,.05,.56,8),"#5a3a22",{at:[e*.86,Je+.24,t*.3],rot:[t*.2,0,-e*.24]});i.put(On(2.56,1.72,1.02,.24,3),"#e05a22",{at:[0,Je+1.3,0],mat:tn,top:"#f07434"}),i.put(On(.9,.9,.5,.2,1),"#8a3a18",{at:[0,Je+1.3,-.55],mat:tn}),i.put(On(2.3,1.46,.12,.06,2),Js,{at:[0,Je+1.3,.49],mat:tn}),i.put(On(1.72,1.28,.1,.05,1),"#20242b",{at:[-.22,Je+1.3,.53],mat:Zs});for(let[e,t,n]of[[1.72,.15,Es],[1.32,.15,Es]])i.put(it(t*.9,t,.14,18).rotateX(Math.PI/2),n,{at:[.9,Je+e,.6],mat:Jt}).put(ut(.03,t*1.5,.04),"#4b2f1c",{at:[.9,Je+e,.68],rot:[0,0,e]});for(let e=0;e<4;e++)i.put(ut(.3,.035,.03),"#6b5238",{at:[.9,Je+.98-e*.085,.56]});i.put(Et(.05,1),"#ff7a30",{at:[.9,Je+1.1,.57],glow:5}),i.put(Et(.17,2),"#3a3d42",{at:[0,Je+2.18,-.1],s:[1.3,.7,1.3]});for(let e of[-1,1])i.put(it(.018,.028,.95,6),"#d8d4c8",{at:[e*.3,Je+2.6,-.1],rot:[0,0,-e*.6],mat:Jt}).put(Et(.055,1),"#d8d4c8",{at:[e*.57,Je+2.99,-.1],mat:Jt})},dryer(i){let e=Je+1.86;i.put(Wr([[0,0],[.7,0],[.74,.08],[.62,.17],[.16,.28],[.1,.5],[.1,1.02],[0,1.02]],20),"#7a5433",{at:[-.3,Je,0]}),i.put(qr(.25,.06,18),Es,{at:[-.3,Je+1.02,0],rot:[Math.PI/2,0,0],mat:Jt});let t=n=>Wr(n,26).rotateZ(-Math.PI/2);i.put(t([[0,-.92],[.34,-.9],[.54,-.74],[.6,-.45],[.58,-.05],[.46,.38],[.38,.62]]),"#0c8fd2",{at:[-.12,e,0],mat:tn}),i.put(t([[.38,.58],[.43,.6],[.43,.72],[.37,.74]]),Js,{at:[-.12,e,0],mat:tn}),i.put(t([[.37,.72],[.34,1],[.36,1.22],[.41,1.25],[.36,1.27],[.3,1.2]]),su,{at:[-.12,e,0],mat:Jt}),i.put(t([[.31,1.17],[.14,1.19],[0,1.19]]),"#b8532a",{at:[-.12,e,0],glow:7});for(let n of[.12,.22])i.put(qr(n,.018,20,4),bc,{at:[-.12+1.23,e,0],rot:[0,Math.PI/2,0],mat:Jt});for(let n=0;n<6;n++)i.put(ut(.03,.8-Math.abs(n-2.5)*.09,.04),"#075f92",{at:[-.5+n*.13,e,.575-Math.abs(n-1.5)*.012],mat:Zs});i.put(On(.4,1.02,.34,.13,2),"#0c8fd2",{at:[-.34,e-.84,0],rot:[0,0,-.16],mat:tn}),i.put(On(.12,.34,.1,.04,1),"#f7a83a",{at:[-.12,e-.78,0],rot:[0,0,-.16],mat:tn,glow:1.6}),i.put(it(.42,.5,.1,22).rotateZ(Math.PI/2),Js,{at:[-1.06,e,0],mat:tn})},toaster(i){for(let e of[-.8,.8])i.put(On(.3,.2,.86,.06,1),"#2b2a2c",{at:[e,Je+.08,0],mat:Zs});i.put(On(2.46,1.56,1.3,.36,4),"#f0a834",{at:[0,Je+.94,0],mat:tn,top:"#f8c057"}),i.put(On(2.5,.16,1.34,.07,1),"#d9d4c8",{at:[0,Je+.3,0],mat:Jt}),i.put(On(1.66,.74,.1,.05,2),"#d9d4c8",{at:[-.1,Je+.98,.63],mat:Jt}),i.put(ut(1.46,.56,.04),"#1c1210",{at:[-.1,Je+.98,.67],mat:Zs});for(let e=0;e<3;e++){let t=[];for(let n=0;n<=12;n++)t.push([-.66+n*.11,n%2?.055:-.055,0]);i.put(np(t,.03,24,4),"#7d3f22",{at:[-.1,Je+.81+e*.17,.71],glow:9})}i.put(ut(.09,.8,.05),"#2b2a2c",{at:[.95,Je+.98,.63],mat:Zs}).put(On(.3,.14,.22,.05,1),"#e05a22",{at:[.95,Je+.72,.74],mat:tn,push:[0,.8,0]});for(let e of[-.27,.27]){i.put(On(1.78,.05,.34,.02,1),"#2a1a14",{at:[-.05,Je+1.72,e]});let t=new qi;t.moveTo(-.6,-.5),t.lineTo(.6,-.5),t.lineTo(.6,.25),t.bezierCurveTo(.86,.3,.82,.66,.45,.66),t.lineTo(-.45,.66),t.bezierCurveTo(-.82,.66,-.86,.3,-.6,.25),i.put(new ks(t,{depth:.16,bevelEnabled:!1,curveSegments:5}),"#a8602a",{at:[-.05,Je+1.2,e-.08],push:[0,1,0]}),i.put(new zo(t,5),"#e9b566",{at:[-.05,Je+1.24,e+.083],s:[.88,.88,1],push:[0,1,0]})}}},au=`uniform float lv[${nb}],tm;`,ib="float ripple(float k,float p){return smoothstep(0.,1.,k*2.2-p*1.2);}";function BS(i,e={}){let t=new Dt({vertexColors:!0,...e});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,i),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 fx;attribute vec3 ax;attribute float ph;varying vec4 vF;varying float vD;uniform float amp[6];${au}${ib}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 {int c=int(fx.z+.5);float st=1.;vD=0.;if(fx.z>-.5){st=lv[c];if(c==${_i})st=ripple(st,ph);else if(c==${iu})st*=pow(.5+.5*sin(ax.x*1.15-tm*9.),7.);else if(c>5){vD=1.;transformed+=ax*amp[c-6];}}vF=vec4(fx.xy,st,fx.w);}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vF;varying float vD;`).replace("#include <color_fragment>",`#include <color_fragment>
 if(vD>.5){float on=clamp(vF.z,0.,1.);vec3 q=dot(diffuseColor.rgb,vec3(.3,.59,.11))*vec3(1.16,1.,.70);diffuseColor.rgb=mix(mix(q,diffuseColor.rgb,.50)*.64,diffuseColor.rgb,on);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vF.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vF.y;").replace("#include <emissivemap_fragment>","if(vF.w>0.)totalEmissiveRadiance+=vF.z*vF.w*(vD>.5?diffuseColor.rgb*mix(vec3(.60,.27,.05),vec3(1.05,.74,.34),pow(max(0.,dot(normal,normalize(vViewPosition))),1.6)):vec3(.72,.33,.055));")},t}var zS=i=>{let e=new Dt({vertexColors:!0,roughness:.36,metalness:.7});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,i),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float t,id;varying vec2 vG;${au}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vG=vec2(t,lv[int(id+.5)]);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vG;uniform float tm;`).replace("#include <emissivemap_fragment>","if(vG.y>.003){float w=.72+.28*sin(vG.x*34.-tm*16.);totalEmissiveRadiance+=diffuseColor.rgb*vG.y*w*mix(vec3(2.6,1.15,.40),vec3(4.9,2.35,.80),vG.y*vG.y);}")},e},tu=(i,e,t,n={})=>new Xt({uniforms:i,transparent:!0,depthWrite:!1,blending:Cr,side:on,vertexShader:au+ib+e,fragmentShader:t,...n}),nu=(i,e)=>{for(let[t,[n,s]]of Object.entries(e))i.setAttribute(t,new ke(n,s));return i};function sb(i,e,t,n={}){let s=e.height?e:e.world,r=s.W,a=s.height,o={},c=new yt;i.add(c);let l=new Array(nb).fill(0),h=new Array(6).fill(0),u={lv:{value:l},amp:{value:h},tm:{value:0}},d=(H,Z,$)=>{let xe=new et(H,Z);return xe.castShadow=xe.receiveShadow=!!$,c.add(xe),xe},f=BS(u),m=new xc,x=[],g=(H,Z,$,xe,fe,ye,_e=1)=>x.push([H.x,H.y,H.z,Z,$,xe,fe,ye,_e]),p={position:[],uv:[],ch:[],col:[],idx:[]};function b(H,Z,$,xe,fe,ye){let _e=p.position.length/3;for(let Ge=0;Ge<=Z;Ge++)for(let D=0;D<=Z;D++){let Ze=D/Z*2-1,ze=Ge/Z*2-1,rt=H(Ze,ze);if(p.position.push(rt.x,rt.y,rt.z),p.uv.push(Ze,ze),p.ch.push($,xe,ye),p.col.push(fe.r,fe.g,fe.b),D<Z&&Ge<Z){let O=_e+Ge*(Z+1)+D;p.idx.push(O,O+1,O+Z+1,O+1,O+Z+2,O+Z+1)}}}let y=(H,Z)=>{let $=a(H,Z);return Ct(H,$+.1,Z)},_=(H,Z,$,xe,fe,ye,_e)=>b((Ge,D)=>{Tt(H+D*$,Z+Ge*$,o);let Ze=y(o.pos.x,o.pos.z);return Math.abs(Z+Ge*$)<Nt+.8&&(Ze.y=Math.max(Ze.y,o.pos.y+.06)),Ze},5,xe,fe,Vn(ye).multiplyScalar(_e),0),E=4.42,M=4.2,v=6,w=Array.from({length:v},(H,Z)=>cn(tb+.5,eu-.5,Z/(v-1)));{let H=[];for(let ne=0;ne<=60;ne++){let ge=Math.PI*ne/60,ve=Math.cos(ge),He=Math.sin(ge);H.push(Ct(E*Math.sign(ve)*Math.pow(Math.abs(ve),.62),M*Math.pow(Math.max(0,He),.62),0))}H.unshift(Ct(E,-.5,0)),H.push(Ct(-E,-.5,0));let Z=new In(H,!1,"centripetal"),$=32,xe=Z.getSpacedPoints($),fe=.078,ye=[],_e=5*fe,Ge=2*fe;for(let ne=0;ne<5;ne++){let ge=-_e+fe+ne*2*fe;ye.push([ge-fe,Ge-fe*.8,0],[ge,Ge,1])}ye.push([_e-fe*.5,Ge-fe*.5,0]),ye.push([_e,fe,1],[_e-fe*.6,0,0],[_e,-fe,1]);for(let ne=4;ne>=0;ne--){let ge=-_e+fe+ne*2*fe;ye.push([ge+fe,-Ge+fe*.8,0],[ge,-Ge,1])}ye.push([-_e,-fe,1],[-_e+fe*.6,0,0],[-_e,fe,1]);let D=ye.length,Ze=[],ze=[],rt=[],O=[],te=Vn("#e2894a"),se=Vn("#5e2a12"),ee=new Le,T=Ct(0,0,0);for(let ne=0;ne<=$;ne++){T.copy(xe[Math.min($,ne+1)]).sub(xe[Math.max(0,ne-1)]).normalize();for(let[ge,ve,He]of ye)Ze.push(xe[ne].x+T.y*ve,xe[ne].y-T.x*ve,ge),ee.copy(se).lerp(te,He),ze.push(ee.r,ee.g,ee.b),rt.push(ne/$)}for(let ne=0;ne<$;ne++)for(let ge=0;ge<D;ge++){let ve=ne*D+ge,He=ne*D+(ge+1)%D;O.push(ve,He,ve+D,He,He+D,ve+D)}let S=nu(new lt,{position:[Ze,3],color:[ze,3],t:[rt,1]});S.setIndex(O),S.computeVertexNormals();let I=S.attributes.normal,X=S.attributes.position;if(I.getY($/2*D+5)*(X.getY($/2*D+5)-2)<0){for(let ne=0;ne<O.length;ne+=3)[O[ne],O[ne+1]]=[O[ne+1],O[ne]];S.setIndex(O),S.computeVertexNormals()}S.setAttribute("id",new mn(new Float32Array([0,1,2,3,4,5]),1));let G=new si(S,zS(u),v);G.castShadow=G.receiveShadow=!0,c.add(G);let oe=[],ce=[],z=[];for(let ne=0;ne<=$;ne++){T.copy(xe[Math.min($,ne+1)]).sub(xe[Math.max(0,ne-1)]).normalize();for(let ge of[-1.1,0,1.1])oe.push(xe[ne].x+T.y*ge,xe[ne].y-T.x*ge,0),ce.push(ge);if(ne<$)for(let ge of[0,1]){let ve=ne*3+ge;z.push(ve,ve+1,ve+3,ve+1,ve+4,ve+3)}}let Y={...u,dk:s.dusk},me=nu(new lt,{position:[oe,3],u:[ce,1]});me.setIndex(z),me.setAttribute("id",S.attributes.id);let Re=new si(me,tu(Y,"attribute float u,id;varying vec2 q;void main(){q=vec2(u/1.1,lv[int(id+.5)]);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}","varying vec2 q;uniform float dk;void main(){float a=pow(max(0.,1.-abs(q.x)),2.2)*q.y;gl_FragColor=vec4(vec3(1.,.50,.09)*a*(.4+.6*dk),1.);}"),v);Re.visible=!1,c.add(Re),c.halo=Re;let L=new Oe,j=new mt,pe=new Kt(0,0,0,"YXZ");w.forEach((ne,ge)=>{Tt(ne,0,o),L.compose(o.pos,j.setFromEuler(pe.set(o.pitch,o.yaw,0)),Ct(1,1,1)),G.setMatrixAt(ge,L),Re.setMatrixAt(ge,L),m.m=L.clone(),m.ch=-1;for(let ve of[-1,1]){m.put(On(1,.62,1.36,.07,1),"#5f4128",{at:[ve*(E+.16),.1,0],top:"#8d6540"}),m.put(ut(.62,.5,1.02),bc,{at:[ve*(E+.02),.62,0],mat:[.5,.6],top:"#5a5e65"});for(let He of[-.36,.36])m.put(it(.055,.055,.72,6).rotateZ(Math.PI/2),Es,{at:[ve*(E+.02),.66,He],mat:Jt});for(let He of[.2,.335,.47]){let be=Math.round(He*$),Ye=xe[be],Ce=xe[be+1],we=Math.atan2(Ce.y-Ye.y,Ce.x-Ye.x);m.put(ut(.13,.44,.92),bc,{at:[ve*Ye.x,Ye.y,0],rot:[0,0,ve>0?we:-we],mat:[.42,.7],top:"#6b7078"})}}m.put(it(.1,.13,.3,10),Js,{at:[0,M+.28,0],mat:tn}).put(Et(.13,1),su,{at:[0,M+.48,0],mat:Jt}),_(ne,0,4.4,ge,0,"#ff7a22",.62)}),m.m=null;for(let ne=0;ne<v-1;ne++)for(let[ge,ve,He,be,Ye]of[[-E-.16,.42,.11,"#6f4b2d",ru],[E+.16,.42,.11,"#6f4b2d",ru],[0,M+.46,.05,su,Jt]]){let Ce=Tt(w[ne],ge).pos,we=Tt(w[ne+1],ge).pos;Ce.y+=ve,we.y+=ve;let at=Ce.distanceTo(we);m.put(Ye===ru?ut(He*2,He*2,at):ut(He*1.8,He*1.8,at),be,{at:Ce.clone().lerp(we,.5).toArray(),rot:[0,Math.atan2(we.x-Ce.x,we.z-Ce.z),0],mat:Ye})}}let C={devices:[],tunnel:{s0:tb,s1:eu}},R=[],N={};dc.forEach(([H,Z,$],xe)=>{let fe=Tt(Vt+Z,$).pos,ye=Tt(Vt+Z-15,0).pos,_e=new Oe;fe.y=a(fe.x,fe.z),_e.compose(fe,new mt().setFromAxisAngle(Qh,Math.atan2(ye.x-fe.x,ye.z-fe.z)),Ct(1.06,1.06,1.06)),R.push(_e),m.m=_e,m.ch=-1,OS(m),m.ch=6+xe,kS[H](m),C.devices.push({id:H,pos:Ct(0,1.5,0).applyMatrix4(_e)}),N[H]=fe,_(Vt+Z,$*.8,4.2,6+xe,0,["#ffb04a","#ffa040","#ffb868","#8fc4d8","#ff8a3c","#ff7a2a"][xe],[.5,.35,.28,.22,.4,.45][xe])}),m.m=null;for(let H of[-1,1]){let Z=[],$=dc.filter(te=>te[2]*H>0),xe=Vt+$.at(-1)[1]-1.1,fe=0,ye=null,_e=4.75;m.ch=-1;for(let te=eu+.1,se=0;;te+=2.3,se++){te=Math.min(te,xe);let ee=Tt(te,H*_e).pos;if(ee.y=a(ee.x,ee.z),m.put(it(.05,.07,.8,6),FS,{at:[ee.x,ee.y+.3,ee.z]}).put(it(.09,.11,.12,8),Js,{at:[ee.x,ee.y+.72,ee.z],mat:tn}),se){let T=ee.clone().lerp(ye,.5);T.y=(ee.y+ye.y)/2+.56,Z.push(T)}else Z.push(Tt(eu-.5,H*(E+.5)).pos.add(Ct(0,.75,0)));if(Z.push(ee.clone().add(Ct(0,.82,0))),ye=ee.clone(),te>=xe)break}let Ge=new In(Z),D=Ge.getLength(),Ze=new ai(Ge,Math.round(D/.34),.055,5),ze=6;m.ch=iu;let rt=0,O=Ze.index.array;m.put(Ze,"#15213a",{mat:Zs,glow:5,along:()=>Math.floor(O[rt++]/ze)*D/Math.round(D/.34)});for(let[te,se,ee]of $){let T=Tt(Vt+se-1.1,H*_e).pos,S=N[te];T.y=a(T.x,T.z)+.7;let I=Tt(Vt+se-.5,ee-H*1.45).pos;I.y=S.y+.22;let X=T.clone().lerp(I,.55);X.y=a(X.x,X.z)+.16;let G=se-34;m.put(np([T,X,I],.05,6),"#15213a",{mat:Zs,glow:4,along:()=>G}),m.ch=-1,m.put(it(.16,.16,.16,10),Es,{at:[I.x,I.y,I.z],mat:Jt}),m.ch=iu}}let B=d(m.geo(),f,!0);B.name="station";let F=(()=>{let H=new xc;H.ch=8;for(let $=0;$<4;$++){let xe=new qi;xe.moveTo(.1,-.08),xe.bezierCurveTo(.3,-.42,.84,-.5,.9,-.16),xe.bezierCurveTo(.94,.12,.5,.2,.1,.1);let fe=new ks(xe,{depth:.035,bevelEnabled:!1,curveSegments:7});fe.rotateX(.34).rotateZ($*Math.PI/2),H.put(fe,$%2?"#f7682a":"#f7a83a",{mat:tn})}H.put(it(.15,.19,.26,14).rotateX(Math.PI/2),"#f7682a",{at:[0,0,.06],mat:tn});let Z=d(H.geo(),f,!0);return Z.matrixAutoUpdate=!1,Z})(),W=R[2].clone().multiply(new Oe().makeTranslation(0,Je+1.72,.1)),q=new Oe,re=(()=>{let H=new gn(1.56,1.14,10,8),Z=H.attributes.position;for(let $=0;$<Z.count;$++)Z.setZ($,.07*(1-(Z.getX($)/.78)**2)*(1-(Z.getY($)/.57)**2));return H.translate(-.22,Je+1.3,.59),H.applyMatrix4(R[3]),d(H,new Xt({uniforms:{...u,day:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform float day;${au}
 float disc(vec2 p,float r){return 1.-smoothstep(r-.012,r+.012,length(p));}
 void main(){float k=lv[9];vec2 c=u-.5,p=c*vec2(1.37,1.),q=abs(c)-vec2(.5-.09);float edge=1.-smoothstep(.075,.09,length(max(q,0.)));
  vec3 off=(vec3(.020,.028,.040)+vec3(.10,.13,.17)*smoothstep(.16,.0,abs(p.x+p.y*.8-.28))*.5*smoothstep(-.3,.4,p.y))*day;
  float open=clamp(k*1.25,0.,1.);float band=step(abs(p.y),.5*pow(open,1.5)+.012);
  vec3 a=vec3(.04,.36,.78);float t=tm*1.6,j=abs(sin(t));vec2 s=p-vec2(-.24+.12*sin(t*.5),-.02+.26*j);s.y*=1.+.25*(1.-smoothstep(0.,.25,j));a=mix(a,vec3(1.6,.62,.06),disc(s,.13));
  vec2 m=p-vec2(.36,.10);a=mix(a,vec3(.95,.90,.78),step(abs(m.x),.022+max(0.,-m.y)*.07)*step(m.y,0.));float an=atan(m.y,m.x)+tm*2.2,r=length(m);a=mix(a,vec3(1.4,1.3,1.1),step(r,.24)*smoothstep(.10,.06,abs(sin(an*2.))*r*1.6+.0));
  a=mix(a,vec3(.10,.42,.12),smoothstep(.01,-.01,p.y+.20-.07*sin(p.x*5.+tm*.7)));a=mix(a,vec3(.05,.26,.10),smoothstep(.01,-.01,p.y+.31-.05*sin(p.x*7.-tm*1.1+1.)));
  a*=(.90+.10*sin(u.y*260.))*(1.-.45*dot(c,c)*2.);a=mix(vec3(2.),a,smoothstep(.55,1.,k));gl_FragColor=vec4(mix(off,a*1.5*band,step(.02,k))*edge,1.);}`}))})(),U=(()=>{let H=[],Z=[],$=[];for(let ye=0;ye<22;ye++){let _e=ye*2.4,Ge=.06+.2*Math.sqrt(ye*.377%1),D=H.length/3;for(let Ze=0;Ze<=4;Ze++)for(let ze of[-1,1])H.push(Ze/4,Math.cos(_e)*Ge,Math.sin(_e)*Ge),Z.push(ze,ye*.618%1,.7+ye*.531%1*.6);for(let Ze=0;Ze<4;Ze++){let ze=D+Ze*2;$.push(ze,ze+1,ze+2,ze+1,ze+3,ze+2)}}let xe=nu(new lt,{position:[H,3],q:[Z,3]});xe.setIndex($);let fe=d(xe,tu(u,"attribute vec3 q;varying vec3 f;void main(){float t=fract(tm*.85+q.y),x=t*2.7+position.x*.62;vec3 p=vec3(1.02+x,position.yz*(1.+x*.75));p.y+=sin(x*3.2-tm*5.+q.y*6.)*.05*x+q.x*(.028+.012*x);f=vec3(position.x,q.x,(1.-smoothstep(1.2,3.2,x))*smoothstep(0.,.03,t)*lv[10]);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}","varying vec3 f;void main(){gl_FragColor=vec4(vec3(1.35,.60,.10)*f.z*sin(f.x*3.1416)*(1.-f.y*f.y),1.);}"));return fe.frustumCulled=!1,fe.matrixAutoUpdate=!1,fe.matrix.copy(R[4]).multiply(new Oe().makeTranslation(-.12,Je+1.86,0)),fe.visible=!1,fe})(),le=n.lamps||40,Q=[];for(let H=0;H<le;H++){let Z=(H+.5)/le*wt,$=-1e9,xe=null;for(let fe of[H%2?1:-1,H%2?-1:1])for(let ye=-10;ye<=10;ye+=2.5){let _e=Z+ye;if(_e<5||_e>wt-6||_e>14&&_e<70)continue;let Ge=fe*(Nt+1.45),D=Tt(Vt+_e,Ge).pos;if(ws(D.x,D.z)>.01)continue;let Ze=3;for(let[ze,rt,O]of s.things)Math.abs(ze-D.x)<7&&(Ze=Math.min(Ze,Math.hypot(ze-D.x,rt-D.z)-O));Ze-=Math.abs(ye)*.06+(fe===(H%2?1:-1)?0:1),Ze>$&&($=Ze,xe={d:_e,l:Ge,p:D})}xe&&Q.push(xe)}{let H=new xc;H.put(it(.055,.1,2.5,6,!0),"#6b4a2c",{at:[0,1.05,0],top:"#8d6540"}).put(Et(.2,0),"#8d8a86",{s:[1.1,.7,1.1]}),H.put(ut(.62,.07,.07),"#5a3a22",{at:[.2,2.24,0]}).put(ut(.05,.42,.05),"#5a3a22",{at:[.16,2.06,0],rot:[0,0,-.8]}),H.put(new Os(.21,.15,6),su,{at:[.42,2.12,0],mat:Jt}).put(it(.13,.13,.04,6),bc,{at:[.42,1.74,0],mat:Jt}),H.ch=_i,H.put(it(.13,.1,.3,6,!0),"#e8c88a",{at:[.42,1.9,0],mat:[.3,0],glow:6});let Z=H.geo();Z.setAttribute("ph",new mn(new Float32Array(Q.map(ye=>ye.d/wt)),1));let $=new si(Z,f,Q.length);$.castShadow=$.receiveShadow=!0,$.frustumCulled=!1,c.add($);let xe=new Oe,fe=new mt;Q.forEach((ye,_e)=>{Tt(Vt+ye.d,ye.l,o);let Ge=a(ye.p.x,ye.p.z);xe.compose(Ct(ye.p.x,Ge,ye.p.z),fe.setFromAxisAngle(Qh,o.yaw+(ye.l>0?Math.PI:0)),Ct(1.1,1.1,1.1)),$.setMatrixAt(_e,xe),g(Ct(.42,1.9,0).applyMatrix4(xe),1.05,.02,_i,ye.d/wt,Vn("#ffa03c")),_(Vt+ye.d,ye.l*.8,3.6,_i,ye.d/wt,"#ff9a3a",.34)})}{let H=new Oe,Z=ye=>6.2-2.5*Zn(0,24,ye)+.7*Math.pow(1-Math.min(1,ye/5),2),$=Vn("#ffb04c").multiplyScalar(1.5);r.towers.forEach((ye,_e)=>{H.compose(Ct(ye.x,ye.y,ye.z),new mt().setFromAxisAngle(Qh,ye.a),Ct(ye.s,ye.s,ye.s));let Ge=_e*.37%1;for(let[D,Ze,ze]of[[4.6,5,.3],[13,5,.9],[18.4,4,0]])for(let rt=0;rt<Ze;rt++){let O=ze+rt/Ze*tp,te=Z(D)+.11,se=Ct(Math.cos(O)*te,D,Math.sin(O)*te),ee=Ct(-Math.sin(O),0,Math.cos(O));b((T,S)=>se.clone().addScaledVector(ee,T*.68).add(Ct(0,S*.68,0)).applyMatrix4(H),1,_i,Ge,$,1),D<18&&g(Ct(Math.cos(O)*(te+.3),D,Math.sin(O)*(te+.3)).applyMatrix4(H),1.5,.0085,_i,Ge,Vn("#ffab4a"),.55)}});let xe=new Oe().compose(Ct(21,0,122),new mt().setFromAxisAngle(Qh,-.7),Ct(1,1,1)),fe=a(21,122);xe.setPosition(21,fe,122),b((ye,_e)=>Ct(-1.4+ye*.5,2+_e*.45,2.78).applyMatrix4(xe),1,_i,.05,$,2),g(Ct(-1.4,2,3).applyMatrix4(xe),1.7,.006,_i,.05,Vn("#ffab4a"),.7),g(Ct(ts[0],38,ts[1]),5,.012,_i,.5,Vn("#ffd06a"),.8)}g(C.devices[0].pos.clone().add(Ct(0,.75,0)),2.9,.024,6,0,Vn("#ffbc50"),.38),g(Ct(1.2,Je+1.86,0).applyMatrix4(R[4]),1.1,.009,10,0,Vn("#ff7a2c"),.6),g(Ct(-.1,Je+.98,1).applyMatrix4(R[5]),1.5,.011,11,0,Vn("#ff6a22"),.4),g(Ct(.62,Je+1.18,.8).applyMatrix4(R[1]),.9,.009,7,0,Vn("#ffb04a"),.4);let he=(()=>{let H=nu(new lt,{position:[p.position,3],uv:[p.uv,2],ch:[p.ch,3],col:[p.col,3]});H.setIndex(p.idx);let Z=d(H,tu(u,`attribute vec3 ch,col;varying vec3 c;varying vec3 f;void main(){float k=lv[int(ch.x+.5)];if(ch.x>${_i}.-.5)k=ripple(k,ch.y);c=col*k;f=vec3(uv,ch.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,"varying vec3 c;varying vec3 f;void main(){float r=length(f.xy),a;if(f.z<.5){a=max(0.,1.-r);a=a*a*(1.+a);}else{vec2 b=abs(f.xy);a=(f.z<1.5?1.-smoothstep(.9,.97,r):1.)*smoothstep(.05,.09,min(b.x,b.y));}gl_FragColor=vec4(c*a,1.);}",{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return Z.frustumCulled=!1,Z.visible=!1,Z.renderOrder=1,Z})(),Me=(()=>{let H=new _s;H.setAttribute("position",new ke([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),H.setIndex([0,1,2,0,2,3]);let Z=[],$=[],xe=[];for(let[ye,_e,Ge,D,Ze,ze,rt,O,te]of x)Z.push(ye,_e,Ge,D),$.push(Ze,ze,rt,te),xe.push(O.r,O.g,O.b);H.setAttribute("a",new mn(new Float32Array(Z),4)),H.setAttribute("b",new mn(new Float32Array($),4)),H.setAttribute("col",new mn(new Float32Array(xe),3)),H.instanceCount=x.length;let fe=d(H,tu(u,`attribute vec4 a,b;attribute vec3 col;varying vec3 c;varying vec3 f;void main(){float k=lv[int(b.y+.5)];if(b.y>${_i}.-.5)k=ripple(k,b.z);vec4 p=viewMatrix*vec4(a.xyz,1.);float d=max(.1,-p.z),far=smoothstep(120.,420.,d);p.xyz*=1.-min(.5,(a.w*.5+far*16.)/d);d=max(.1,-p.z);float r=max(a.w,b.x*min(1.,projectionMatrix[1][1]/projectionMatrix[0][0]*1.25)*2.*d/projectionMatrix[1][1]);p.xy+=position.xy*r;c=col*k*b.w*mix(1.,b.y<11.5?4.:1.7,far);f=vec3(position.xy,far);gl_Position=k<.004?vec4(2.,2.,2.,1.):projectionMatrix*p;}`,"varying vec3 c;varying vec3 f;void main(){float r=length(f.xy),h=max(0.,1.-r);float a=h*h*h*.75+exp(-r*r*34.)*mix(.9,3.2,f.z);gl_FragColor=vec4(c*a+vec3(.9,.8,.6)*exp(-r*r*60.)*f.z*dot(c,vec3(.4)),1.);}"));return fe.frustumCulled=!1,fe.visible=!1,fe.renderOrder=3,fe})(),Te=d(new gn(2,2),new Xt({transparent:!0,depthWrite:!1,uniforms:{k:{value:0},sd:{value:Ct(-.42,0,-.9)},inv:{value:new Oe}},vertexShader:"uniform mat4 inv;varying vec3 d;void main(){vec4 p=inv*vec4(position.xy,1.,1.);d=p.xyz/p.w-cameraPosition;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec3 d;uniform float k;uniform vec3 sd;float h(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
 void main(){vec3 n=normalize(d);float y=max(n.y,0.),w=dot(normalize(n.xz+1e-5),normalize(sd.xz))*.5+.5;
  vec3 c=mix(vec3(.060,.150,.235),vec3(.020,.070,.145),smoothstep(0.,.26,y));c=mix(c,vec3(.007,.027,.066),smoothstep(.18,.8,y));
  c+=vec3(1.05,.47,.09)*exp(-y*11.)*pow(w,5.)+vec3(.16,.155,.075)*exp(-y*5.)*w*w;
  vec3 g=n*150.,i=floor(g);float s=h(i);if(s>.9945&&y>.02){float r=length(fract(g)-.5);c+=vec3(.75,.85,1.)*smoothstep(.34,.05,r)*(.25+.9*h(i+7.))*smoothstep(.06,.35,y)*smoothstep(.55,1.,k);}
  if(n.y<0.)c=mix(c,vec3(.024,.066,.112)+vec3(.10,.055,.02)*pow(w,4.)*exp(n.y*7.),smoothstep(0.,-.16,n.y));gl_FragColor=vec4(c,k);}`}));Te.frustumCulled=!1,Te.visible=!1,Te.renderOrder=-1e3,Te.onBeforeRender=(H,Z,$)=>Te.material.uniforms.inv.value.multiplyMatrices($.matrixWorld,$.projectionMatrixInverse);let Qe=new Tr("#8fc0e2","#4a4a44",0);i.add(Qe);let ae={sun:t.color.clone(),si:t.intensity,env:i.environmentIntensity,fog:i.fog.color.clone(),clouds:r.clouds.map(H=>H.material.color.clone()),puffs:r.puffs.map(H=>H.m.material.color.clone())},Ee={sun:Vn("#b4d2ea"),si:1.05,env:.36,fog:Vn("#25455c"),cloud:Vn("#51718a")},Fe=0;C.dusk=H=>{if(H=Xs(H),H===Fe)return;Fe=H;let Z=H*H*(3-2*H);t.color.copy(ae.sun).lerp(Ee.sun,Z),t.intensity=cn(ae.si,Ee.si,Z),Qe.intensity=1*Z,i.environmentIntensity=cn(ae.env,Ee.env,Z),i.fog.color.copy(ae.fog).lerp(Ee.fog,Z),r.clouds.forEach(($,xe)=>$.material.color.copy(ae.clouds[xe]).lerp(Ee.cloud,Z)),r.puffs.forEach(($,xe)=>$.m.material.color.copy(ae.puffs[xe]).lerp(Ee.cloud,Z*.5)),s.dusk.value=Z,Te.material.uniforms.k.value=Z,Te.visible=Z>0,re.material.uniforms.day.value=1-.8*Z};let Be=new Array(6).fill(!1),Se=new Array(6).fill(0),Ve=new Array(6).fill(9),vt=new Array(v).fill(0),je=0,tt=0,ht=0,de=0,Ae=H=>1+2.4*(H-1)**3+1.4*(H-1)**2;return C.pulse=(H,Z=1)=>{H>=0&&H<v&&(vt[H]=Math.max(vt[H],Xs(Z)))},C.device=(H,Z)=>{let $=NS.indexOf(H);$<0||Be[$]===!!Z||(Be[$]=!!Z,Ve[$]=0)},C.lamps=H=>{je=Xs(H)},C.update=(H,Z,$)=>{u.tm.value=H%1e3;let xe=0,fe=0;for(let _e=0;_e<v;_e++)vt[_e]*=Math.exp(-Z*2.6),vt[_e]<.004&&(vt[_e]=0),l[_e]=vt[_e],fe=Math.max(fe,vt[_e]);for(let _e=0;_e<6;_e++)Ve[_e]+=Z,Se[_e]=Xs(Se[_e]+(Be[_e]?Z/.4:-Z/.3)),l[6+_e]=Be[_e]?Math.max(0,Ae(Se[_e])):Se[_e]*Se[_e],xe=Math.max(xe,Se[_e]);Se[0]>0&&Se[0]<.5&&Be[0]&&(l[6]*=.35+.65*Math.abs(Math.sin(H*60))),h[1]=Se[1]*(.035+.05*Math.abs(Math.sin(H*7.2))*(.6+.4*Math.sin(H*3.1)));{let _e=Xs((Ve[5]-.3)/.55),Ge=Be[5]?_e<1?.62*_e+1.25*_e*(1-_e)*1.6:.62:.62*Se[5];h[5]=Ge}tt+=((Be[2]?15:0)-tt)*(1-Math.exp(-Z*(Be[2]?5:1.6))),!Be[2]&&tt<.02&&(tt=0),ht=(ht-tt*Z)%tp,F.matrix.copy(W).multiply(q.makeRotationZ(ht)),F.matrixWorldNeedsUpdate=!0,l[_i]=je;let ye=Math.max(fe,xe*.55);de+=(ye-de)*(1-Math.exp(-Z*6)),l[iu]=de<.004?0:de,c.halo.visible=fe>0,U.visible=Se[4]>0,he.visible=Me.visible=fe>0||xe>0||je>0},C.reset=()=>{vt.fill(0),Be.fill(!1),Se.fill(0),Ve.fill(9),l.fill(0),h.fill(0),je=tt=de=0,C.lamps(0),C.dusk(0),C.update(u.tm.value,0)},C.reset(),c.updateMatrixWorld(!0),C}var cp={};Nb(cp,{B:()=>At,SCALE:()=>vc,cp:()=>ou,drink:()=>op,eat:()=>ap,fresh:()=>ip,heavy:()=>_c,levels:()=>cu,limit:()=>sp,live:()=>rp});var vc=18,At={cp:225,wcap:2e4,low:.62,eff:.24,tire:.05,wear:.8,carbShare:i=>.45+.35*Math.min(1,i/225)+Math.max(0,i-225)/175*.9,carb0:130,carbLow:45,absorb:.016666666666666666,banana:27,bananas:4,sip:.2,sips:9,empty:.0003055555555555556,sweat:i=>(.35+.0058*i)/3600,mass:70,dry:.013,wet:-.006,fullL:.45,fullG:46},Fi=(i,e=0,t=1)=>Math.min(t,Math.max(e,i));function ip(){return{w:At.wcap,cap:At.wcap,worn:0,carb:At.carb0,gutG:0,gutL:0,water:0,spent:!1,heat:.15,bananas:At.bananas,sips:At.sips,ate:0,drank:0,work:0,fuel:0,sweat:0}}var _c=i=>Fi(Math.max((i.gutL-At.fullL)/.35,(i.gutG-At.fullG)/30));function ou(i){let e=Fi(i.carb/At.carbLow),t=-i.water/At.mass,n=Fi((t-At.dry)/.022),s=Fi((-t+At.wet)/.012);return At.cp*(1-i.worn)*(.7+.3*e)*(1-.2*n)*(1-.1*s)*(1-.14*_c(i))}var sp=i=>i.spent?ou(i)*At.low:400;function rp(i,e,t){let n=t*18,s=ou(i);e>s?i.w-=(e-s)*n:i.w+=(s-e)*(1-i.w/i.cap)*n,i.w=Fi(i.w,0,i.cap),i.w<=0&&!i.spent?(i.spent=!0,i.worn=Math.min(.25,i.worn+At.tire),i.cap*=At.wear):i.spent&&i.w>i.cap*.35&&(i.spent=!1);let r=Math.min(i.gutG,At.absorb*n),a=Math.min(i.gutL,At.empty*n),o=e*n/At.eff,c=At.sweat(e)*n;i.gutG-=r,i.gutL-=a,i.carb=Math.max(0,i.carb+r-o*At.carbShare(e)/16700),i.water+=a-c,i.sweat+=c,i.work+=e*n,i.fuel+=o+80*n;let l=Fi(.1+(e-90)/420+Fi((-i.water/At.mass-.006)/.026)*.75);i.heat+=(l-i.heat)*(1-Math.exp(-t/5))}function ap(i){return i.bananas?(i.bananas--,i.ate++,i.gutG+=At.banana,!0):!1}function op(i){return i.sips?(i.sips--,i.drank+=At.sip,i.gutL+=At.sip,!0):!1}var cu=i=>({fuel:Fi(i.carb/At.carb0),fuelNext:Fi((i.carb+i.gutG)/At.carb0),water:Fi(1+i.water/At.mass/.034),waterNext:Fi(1+(i.water+i.gutL)/At.mass/.034),legs:i.w/At.wcap,heavy:_c(i),cp:ou(i)});var Ne=i=>document.querySelector(i),Xa=Math.PI*2,wp=new URLSearchParams(location.search),Bn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),hn=(i,e,t)=>i+(e-i)*t,Yr={ar:{title:"\u0639\u062C\u0644\u0629 \u0627\u0644\u0637\u0627\u0642\u0629",pick:"\u0645\u0646 \u0633\u064A\u0642\u0648\u062F \u0627\u0644\u062F\u0631\u0627\u062C\u0629\u061F",hint:"\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u0628\u0646\u062A \u0623\u0648 \u0627\u0644\u0648\u0644\u062F",boy:"\u0627\u0644\u0648\u0644\u062F",girl:"\u0627\u0644\u0628\u0646\u062A",smith:"\u0627\u0644\u062D\u062F\u0627\u062F",pilot:"\u0635\u0627\u062D\u0628\u0629 \u0627\u0644\u0646\u0638\u0627\u0631\u0627\u062A",you:"\u0623\u0646\u062A",load:"\u0646\u062C\u0647\u0632 \u0627\u0644\u062C\u0632\u064A\u0631\u0629",water:"\u0645\u0627\u0621",food:"\u0645\u0648\u0632",lap:i=>`\u0627\u0644\u0644\u0641\u0629 ${i} \u0645\u0646 2`,scale:"\u0643\u0644 \u062B\u0627\u0646\u064A\u0629 \u0647\u0646\u0627 18 \u062B\u0627\u0646\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642",stored:i=>`\u062E\u0632\u0646\u062A ${i} \u0643\u064A\u0644\u0648\u062C\u0648\u0644 \u0641\u064A \u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639`,back:"\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639 \u064A\u0639\u0648\u062F \u0633\u0631\u0639\u0629\u060C \u062E\u0641\u0641 \u0648\u0627\u0631\u062A\u062D",tired:"\u0627\u0644\u0633\u0627\u0642\u0627\u0646 \u0645\u062A\u0639\u0628\u062A\u0627\u0646\u060C \u062E\u0641\u0641 \u0642\u0644\u064A\u0644\u0627",fueled:"\u0627\u0644\u0637\u0639\u0627\u0645 \u0648\u0642\u0648\u062F\u060C \u064A\u0635\u0644 \u0628\u0639\u062F \u0642\u0644\u064A\u0644",cooled:"\u0627\u0644\u0645\u0627\u0621 \u064A\u0628\u0631\u062F \u062C\u0633\u0645\u0643",full:"\u0627\u0644\u0645\u0639\u062F\u0629 \u0645\u0645\u062A\u0644\u0626\u0629",hungry:"\u0627\u0644\u0648\u0642\u0648\u062F \u064A\u0642\u0644",hot:"\u0627\u0644\u062C\u0633\u0645 \u064A\u0633\u062E\u0646",none:"\u0646\u0641\u062F",last:"\u0627\u0644\u0644\u0641\u0629 \u0627\u0644\u0623\u062E\u064A\u0631\u0629",gen:"\u0645\u063A\u0646\u0627\u0637\u064A\u0633 \u0627\u0644\u062F\u0631\u0627\u062C\u0629 \u064A\u062A\u062D\u0631\u0643 \u062F\u0627\u062E\u0644 \u0627\u0644\u0646\u062D\u0627\u0633 \u0641\u064A\u0648\u0644\u062F \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621",enough:(i,e)=>`${i}\u060C ${e} \u0648\u0627\u0637`,need:(i,e)=>`${i} \u064A\u062D\u062A\u0627\u062C ${e} \u0648\u0627\u0637`,bulb:"\u0627\u0644\u0645\u0635\u0628\u0627\u062D",radio:"\u0627\u0644\u0645\u0630\u064A\u0627\u0639",fan:"\u0627\u0644\u0645\u0631\u0648\u062D\u0629",tv:"\u0627\u0644\u062A\u0644\u0641\u0627\u0632",dryer:"\u0645\u062C\u0641\u0641 \u0627\u0644\u0634\u0639\u0631",toaster:"\u0645\u062D\u0645\u0635 \u0627\u0644\u062E\u0628\u0632",approx:"\u0642\u062F\u0631\u0627\u062A \u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u062A\u0642\u0631\u064A\u0628\u064A\u0629",journey:"\u0631\u062D\u0644\u0629 \u0637\u0627\u0642\u062A\u0643",jfood:"\u0645\u0646 \u0627\u0644\u0637\u0639\u0627\u0645",jheat:"\u062D\u0631\u0627\u0631\u0629 \u0645\u0646 \u062C\u0633\u0645\u0643",jair:"\u062F\u0641\u0639 \u0627\u0644\u0647\u0648\u0627\u0621",jroad:"\u0627\u0644\u0637\u0631\u064A\u0642 \u0648\u0627\u0644\u0633\u0644\u0633\u0644\u0629",jup:"\u062E\u0632\u0646\u062A\u0647\u0627 \u0641\u064A \u0627\u0644\u0635\u0639\u0648\u062F \u0648\u0639\u0627\u062F\u062A \u0633\u0631\u0639\u0629",jel:"\u0643\u0647\u0631\u0628\u0627\u0621 \u0641\u064A \u0627\u0644\u0646\u0641\u0642",kj:"\u0643\u064A\u0644\u0648\u062C\u0648\u0644",eq:(i,e)=>`\u0644\u0639\u0628\u062A ${i}\u060C \u0648\u0647\u0630\u0627 \u064A\u0645\u062B\u0644 ${e} \u062F\u0642\u064A\u0642\u0629 \u0639\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642 \u0644\u0631\u064A\u0627\u0636\u064A \u0628\u0627\u0644\u063A`,tips:{spent:"\u062C\u0631\u0628: \u062E\u0641\u0641 \u0642\u0628\u0644 \u0623\u0646 \u062A\u0641\u0631\u063A \u0627\u0644\u0633\u0627\u0642\u0627\u0646",food:"\u062C\u0631\u0628: \u0643\u0644 \u0642\u0628\u0644 \u0623\u0646 \u064A\u0642\u0644 \u0627\u0644\u0648\u0642\u0648\u062F",water:"\u062C\u0631\u0628: \u0627\u0634\u0631\u0628 \u0631\u0634\u0641\u0627\u062A \u0635\u063A\u064A\u0631\u0629 \u0645\u0628\u0643\u0631\u0627",full:"\u062C\u0631\u0628: \u0643\u0645\u064A\u0627\u062A \u0623\u0635\u063A\u0631 \u0639\u0644\u0649 \u0641\u062A\u0631\u0627\u062A",down:"\u062C\u0631\u0628: \u0627\u0631\u062A\u062D \u0641\u064A \u0627\u0644\u0645\u0646\u062D\u062F\u0631 \u0648\u0627\u062F\u0641\u0639 \u0641\u064A \u0627\u0644\u0635\u0639\u0648\u062F",good:"\u0623\u062D\u0633\u0646\u062A \u0625\u062F\u0627\u0631\u0629 \u0637\u0627\u0642\u062A\u0643"},harder:"\u0623\u0642\u0648\u0649",easier:"\u0623\u0647\u062F\u0623",watt:"\u0648\u0627\u0637",kmh:"\u0643\u0645/\u0633",left:"\u0645\u062A\u0628\u0642",m:"\u0645",pause:"\u0627\u0633\u062A\u0631\u0627\u062D\u0629",resume:"\u062A\u0627\u0628\u0639 \u0627\u0644\u0633\u0628\u0627\u0642",again:"\u0623\u0639\u062F \u0627\u0644\u0633\u0628\u0627\u0642",home:"\u0627\u062E\u062A\u0631 \u0627\u0644\u0631\u0627\u0643\u0628",win:"\u0648\u0635\u0644\u062A \u0623\u0648\u0644\u0627",place:i=>`\u0648\u0635\u0644\u062A \u0641\u064A \u0627\u0644\u0645\u0631\u0643\u0632 ${i}`,avg:"\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u0642\u062F\u0631\u0629",top:"\u0623\u0639\u0644\u0649 \u0633\u0631\u0639\u0629",climb:"\u0635\u0639\u0648\u062F",down:"\u0645\u0646\u062D\u062F\u0631",flat:"\u0633\u0647\u0644",finish:"\u0625\u0644\u0649 \u0627\u0644\u0628\u0648\u0627\u0628\u0629",ahead:"\u0628\u0639\u062F \u0642\u0644\u064A\u0644",go:"\u0627\u0646\u0637\u0644\u0642",keys:"\u0623\u0639\u0644\u0649 \u0648\u0623\u0633\u0641\u0644 \u0644\u0644\u062C\u0647\u062F\u060C \u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0644\u0644\u0627\u0633\u062A\u0631\u0627\u062D\u0629",mute:"\u0623\u0648\u0642\u0641 \u0627\u0644\u0635\u0648\u062A",unmute:"\u0634\u063A\u0644 \u0627\u0644\u0635\u0648\u062A",fail:"\u062A\u0639\u0630\u0631 \u0641\u062A\u062D \u0627\u0644\u0639\u0631\u0636 \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632."},en:{title:"Energy Bike",pick:"Who takes the bike?",hint:"Tap the girl or the boy",boy:"The boy",girl:"The girl",smith:"The smith",pilot:"The goggled pilot",you:"You",load:"Building the island",water:"Water",food:"Banana",lap:i=>`Lap ${i} of 2`,scale:"Each second here is 18 seconds on the road",stored:i=>`You stored ${i} kilojoules in height`,back:"Height turns back into speed, ease off",tired:"Tired legs, ease off a little",fueled:"Food is fuel, it arrives in a while",cooled:"Water cools your body",full:"Your stomach is full",hungry:"Fuel is running low",hot:"You are heating up",none:"Gone",last:"Last lap",gen:"The magnet on your bike moves inside copper and makes electricity",enough:(i,e)=>`${i}, ${e} watts`,need:(i,e)=>`${i} needs ${e} watts`,bulb:"Bulb",radio:"Radio",fan:"Fan",tv:"TV",dryer:"Hair dryer",toaster:"Toaster",approx:"Device powers are approximate",journey:"The journey of your energy",jfood:"from food",jheat:"heat from your body",jair:"pushing air",jroad:"road and chain",jup:"stored on climbs, back as speed",jel:"electricity in the tunnel",kj:"kJ",eq:(i,e)=>`You played ${i}. It stands for ${e} minutes on the road for an adult athlete`,tips:{spent:"Try easing off before your legs run empty",food:"Try eating before the fuel runs low",water:"Try small sips, early",full:"Try smaller amounts, spread out",down:"Try resting on the descent and pushing on the climb",good:"You managed your energy well"},harder:"Harder",easier:"Easier",watt:"watts",kmh:"km/h",left:"left",m:"m",pause:"Paused",resume:"Keep riding",again:"Race again",home:"Choose rider",win:"You came first",place:i=>`You came in at number ${i}`,avg:"Average power",top:"Top speed",climb:"Climb",down:"Descent",flat:"Flat",finish:"To the gate",ahead:"soon",go:"Go",keys:"Up and down for effort, space to pause",mute:"Sound off",unmute:"Sound on",fail:"This device could not open the 3D view."}},ui=wp.get("lang")==="en"?"en":"ar",Pt=i=>Yr[ui][i],$n=["girl","boy","smith","pilot"],fu={girl:-.45,boy:.55,smith:-1.75,pilot:1.75},pb={girl:171,boy:171,smith:196,pilot:183},mb={girl:"#ff8fa3",boy:"#5cc8ff",smith:"#f7a83a",pilot:"#7ee0c0"},V={mode:"load",pick:"boy",T:0,t:0,count:0,want:200,work:0,vmax:0,endT:0,hover:null},dt={},jt={m:78,g:9.81,crr:.005,cda:.32,rho:1.2,eff:.97,max:400,step:20},pp=2,As=pp*wt,pu=[["bulb",10,40],["radio",30,44],["fan",60,48.5],["tv",150,53],["dryer",800,57.5],["toaster",1e3,62]],Sn={},jr={},Ya=i=>Math.tan(Tt(i,0,jr).pitch);function HS(i,e){let t=Ya(i.s),n=1/Math.hypot(1,t),s=i.P*jt.eff/Math.max(i.v,1.2)-jt.m*jt.g*(t*n+jt.crr*n)-.5*jt.rho*jt.cda*i.v*i.v;i.v=Math.max(i.P>40?.6:0,i.v+s/jt.m*e);let r=i.v*e;if(i.s+=r,i.d=i.s-Vt,i.book){let a=i.book,o=jt.m*jt.g*t*n*r;a.air+=.5*jt.rho*jt.cda*i.v*i.v*r,a.road+=jt.m*jt.g*jt.crr*n*r+i.P*(1-jt.eff)*e,o>0&&(a.up+=o,a.climb+=o)}}var Wa=(()=>{let i=[];for(let t=0;t<=wt;t+=5){let n=0;for(let s=-4;s<=4;s++)n+=Ya(Vt+t+s*5);i.push(n/9)}let e=[];i.forEach((t,n)=>{let s=t>.025?"climb":t<-.02?"down":"flat",r=e.at(-1);r&&r.k===s?r.b=n*5+5:e.push({k:s,a:n*5,b:n*5+5})});for(let t=0;t<e.length;t++)e[t].b-e[t].a<45&&e.length>1&&(t?(e[t-1].b=e[t].b,e.splice(t,1),e[t]&&e[t].k===e[t-1].k&&(e[t-1].b=e[t].b,e.splice(t,1))):(e[1].a=e[0].a,e.splice(0,1)),t=Math.max(-1,t-2));return e.push({k:"finish",a:wt-90,b:wt}),e.at(-2).b=wt-90,e.filter(t=>t.b>t.a)})(),zt;try{zt=new Lh({canvas:Ne("#c"),antialias:!1,powerPreference:"high-performance"})}catch(i){throw _u(),Ne("#load").textContent=Pt("fail"),i}zt.shadowMap.enabled=!0;zt.shadowMap.type=Ar;zt.toneMapping=oi;zt.info.autoReset=!1;_u();await new Promise(i=>setTimeout(i,40));var GS=performance.now(),nr=new ni,Ft=new sn(50,1,.1,5200),Qs=new Xh(zt),mu=matchMedia("(pointer:coarse)").matches,ja=await eb(nr,zt,{dense:mu?.7:1,phone:mu}),VS=performance.now()-GS,WS=new Le("#ffd2a0");V.sat0=Qs.o.sat.value;var li=new gi("#dfeaff",0);nr.add(li,li.target);var Oi=sb(nr,ja,ja.sun),qS=new Fh().setMeshoptDecoder(v0),XS=wp.get("models")||"../models/",lp={boy:0,girl:0},rb=i=>new Promise((e,t)=>qS.load(XS+i+".glb",e,n=>{n.lengthComputable&&(lp[i]=n.loaded/n.total,Ne("#bar").style.width=50*(lp.boy+lp.girl)+"%")},t));async function jS(){let[i,e]=await Promise.all([rb("boy"),rb("girl")]);for(let[t,n]of[["boy",i],["girl",e]]){y0(n.scene),n.scene.traverse(r=>{r.material&&"envMapIntensity"in r.material&&(r.material.envMapIntensity=.9)});let s=new Hh(n);dt[t]={kind:t,q:s,body:s.body,bike:s.bikeG}}for(let t of["smith","pilot"]){let n=new qh(t);for(let a of[n.root,n.bikeRoot])a.traverse(o=>{o.isMesh&&(o.castShadow=o.receiveShadow=!0)});let s=new yt,r=new yt;s.rotation.order=r.rotation.order="YXZ",n.root.rotation.y=n.bikeRoot.rotation.y=Math.PI,s.add(n.root),r.add(n.bikeRoot),dt[t]={kind:t,q:n,body:s,bike:r,simple:!0}}for(let t of $n){let n=dt[t];n.bike.add(q0()),nr.add(n.body,n.bike)}}function Kr(i,e,t,n=0,s=0,r=!1){Tt(e,t,Sn),i.position.copy(Sn.pos),i.position.y+=n+.012,i.rotation.set(r?0:-Sn.pitch,Sn.yaw+Math.PI,s)}function mp(i,e,t,n=!0){let s=n&&i.P>8?(62+34*ot(2,9,i.v)-10*ot(.02,.07,Ya(i.s))*(1-ot(4,9,i.v)))/60*Xa:0;if(i.cv=(i.cv||0)+(s-(i.cv||0))*(1-Math.exp(-t*4)),i.ph=((i.ph||0)+i.cv*t)%Xa,i.simple){i.q.crank=i.ph,i.q.bike.roll(e,i.ph);return}let r=i.q;r.effort=i.P/260*2.1;{let o=n&&i.P>240&&i.v<8.5?ot(240,310,i.P)*(1-ot(6.5,8.5,i.v)):0,c=1-Math.exp(-t*2.2);r.up=(r.up||0)+(o-(r.up||0))*c,r.aero=(r.aero||0)+(ot(5,11,i.v)*(1-o)-(r.aero||0))*c}r.t=ci+(i.kind==="girl"?2:0),r.set(i.ph),r.roll(e/r.rig.wheelR);let a=r.by.chain_chain?.material.map;a&&(a.offset.x=(a.offset.x+i.cv*t*40/Xa/2)%1)}var gb=new ni,bb=new Yn(-1,1,1,-1,0,1),gu=null,lu=null,qa=!0,vu=-9,xb="void main(){gl_Position=vec4(position.xy,0.,1.);}",vb=i=>{let e=new et(new gn(2,2),i);return e.frustumCulled=!1,e},bu=new Xt({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},res:{value:new ue},k:{value:1}},vertexShader:xb,fragmentShader:"uniform sampler2D t;uniform vec2 res;void main(){gl_FragColor=vec4(texture2D(t,gl_FragCoord.xy/res).rgb,1.);}"}),kn={t:{value:null},res:{value:new ue},wave:{value:0},c:{value:new ue},g:{value:new bt},b:{value:new bt},lg:{value:0},lb:{value:0}};gb.add(vb(new Xt({uniforms:kn,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:xb,fragmentShader:`uniform sampler2D t;uniform vec2 res,c;uniform vec4 g,b;uniform float wave,lg,lb;
 vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5);}
 float el(vec2 p,vec4 q){return 1.-smoothstep(.8,1.35,length((p-q.xy)/q.zw));}
 vec3 pic(vec2 px){vec2 p=px+res*.5;vec3 k=texture2D(t,clamp(p/res,0.,1.)).rgb;float on=max(lg,lb),lit=max(el(p,g)*lg,el(p,b)*lb);return k*mix(1.,mix(.62,1.10,lit),on);}
 void main(){vec2 px=gl_FragCoord.xy-res*.5;if(wave<=0.){gl_FragColor=vec4(pic(px),1.);return;}
  float S=min(res.x,res.y)*.058;vec2 q=px/S,i=floor(q);float best=9.,sec=9.;vec2 bc=vec2(0.),id=vec2(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 n=i+vec2(x,y),o=n+.15+.7*h2(n);float d=length(q-o);if(d<best){sec=best;best=d;bc=o;id=n;}else if(d<sec)sec=d;}
  float far=length(res)*.62,a=(wave*1.5-(length(bc*S-c)/far)-h2(id).x*.16)/.3;if(a<=0.){gl_FragColor=vec4(pic(px),1.);return;}
  vec3 k=mix(pic(px),pic(bc*S),smoothstep(0.,.35,a));float rim=smoothstep(.0,.12,sec-best);k=mix(vec3(.97,.94,.86),k,mix(1.,rim,smoothstep(0.,.3,a)));k+=vec3(.5,.38,.2)*smoothstep(.25,.0,abs(a-.28))*.45;
  float r=(1.-smoothstep(.35,1.,a))*.95;gl_FragColor=vec4(k,step(best,r)*(1.-smoothstep(.85,1.,a)));}`})));var _b=new ni;_b.add(vb(bu));function KS(){zt.copyFramebufferToTexture(gu),bu.uniforms.t.value=gu,zt.setRenderTarget(lu),zt.render(_b,bb),zt.setRenderTarget(null),vu=ci}var un,hu,er,tr=!1;try{tr=localStorage.getItem("eb-mute")==="1"}catch{}function YS(){if(un)return void un.resume?.();try{un=new(window.AudioContext||window.webkitAudioContext),er=un.createGain(),er.gain.value=tr?0:.5;let i=un.createDynamicsCompressor();er.connect(i).connect(un.destination);let e=un.createBuffer(1,un.sampleRate*2,un.sampleRate),t=e.getChannelData(0);for(let a=0;a<t.length;a++)t[a]=Math.random()*2-1;let n=un.createBufferSource();n.buffer=e,n.loop=!0;let s=un.createBiquadFilter();s.type="bandpass",s.frequency.value=500,s.Q.value=.6;let r=un.createGain();r.gain.value=0,n.connect(s).connect(r).connect(er),n.start(),hu={f:s,g:r}}catch{un=null}}function Qn(i,e=.15,t="triangle",n=.3,s=i,r=0){if(!un||tr)return;let a=un.createOscillator(),o=un.createGain(),c=un.currentTime+r;a.type=t,a.frequency.setValueAtTime(i,c),a.frequency.exponentialRampToValueAtTime(s,c+e),o.gain.setValueAtTime(n,c),o.gain.exponentialRampToValueAtTime(.001,c+e),a.connect(o).connect(er),a.start(c),a.stop(c+e)}var gp,JS;function _u(){document.documentElement.lang=ui,document.documentElement.dir=ui==="ar"?"rtl":"ltr",document.title=Pt("title"),document.querySelectorAll("[data-t]").forEach(i=>i.textContent=Pt(i.dataset.t)),Ne("#lang").textContent=ui==="ar"?"English":"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",Ne("#pz").setAttribute("aria-label",Pt("pause")),Ne("#snd").textContent=Pt(tr?"unmute":"mute"),gp=JS="",V.mode==="end"&&yu()}var bp=i=>{let e=Math.floor(i*10+1e-6);return`${Math.floor(e/600)}:${String(Math.floor(e/10)%60).padStart(2,"0")}.${e%10}`},uu=(()=>{let i=[];for(let n=0;n<=120;n++)i.push(Tt(Vt+n/120*wt,0,Sn).pos.y);let e=Math.min(...i),t=Math.max(...i);return i.map(n=>35-(n-e)/(t-e)*29)})(),ab=i=>{let e=Bn(i)*120,t=Math.min(119,e|0);return uu[t]+(uu[t+1]-uu[t])*(e-t)};{let i=uu.map((e,t)=>`${t?"L":"M"}${(t*2.5).toFixed(1)} ${e.toFixed(1)}`).join("");Ne("#pf").setAttribute("d",i+"L300 38L0 38Z"),Ne("#pb").setAttribute("d",i+"L300 38L0 38Z"),Ne("#pl").setAttribute("d",i);for(let e of $n){let t=document.createElementNS("http://www.w3.org/2000/svg","circle");t.setAttribute("r",4),t.setAttribute("fill",mb[e]),t.id="dot-"+e,Ne("#dots").append(t)}}var xp=Xa*52*.75,vp=Xa*41*.75,ob=Xa*31;for(let[i,e]of[["#ra",xp],["#rb",xp],["#rl",vp],["#rk",vp]])Ne(i).style.strokeDasharray=`${e} 999`;var yb=()=>[...$n].sort((i,e)=>(dt[i].end||1e9)-(dt[e].end||1e9)||dt[e].d-dt[i].d),Sc=0,wc=new Set;function ns(i,e,t=3,n=!0){if(n&&wc.has(i))return;n&&wc.add(i);let s=Ne("#say");s.textContent=e,s.classList.add("on"),Sc=t}var cb=(i,e,t)=>{Ne(i+" .lv").style.strokeDasharray=`${ob*e} 999`,Ne(i+" .nx").style.strokeDasharray=`${ob*t} 999`},_p=-1;function ZS(){let i=dt[V.pick],e=V.body,t=cu(e);Ne("#clock").textContent=bp(V.t),Ne("#w").textContent=Math.round(i.P),Ne("#kmh").textContent=Math.round(i.v*3.6),Ne("#rb").style.strokeDasharray=`${xp*i.P/jt.max} 999`,Ne("#rl").style.strokeDasharray=`${vp*t.legs} 999`,Ne("#rl").classList.toggle("low",t.legs<.25||e.spent),Ne("#cp").style.transform=`rotate(${270*t.cp/jt.max}deg)`,Ne("#pos").textContent=yb().indexOf(V.pick)+1;let n=(i.d%wt+wt)%wt,s=Math.min(pp,Math.floor(Math.max(0,i.d)/wt)+1);for(let u of $n){let d=Ne("#dot-"+u),f=Bn((dt[u].d%wt+wt)%wt/wt);d.setAttribute("cx",(f*300).toFixed(1)),d.setAttribute("cy",ab(f).toFixed(1)),d.classList.toggle("me",u===V.pick)}Ne("#tank").setAttribute("y",ab(n/wt).toFixed(2)),cb("#eat",t.fuel,t.fuelNext),cb("#sip",t.water,t.waterNext),Ne("#eat").classList.toggle("need",t.fuelNext<.52&&e.bananas>0),Ne("#sip").classList.toggle("need",t.waterNext<.72&&e.sips>0);for(let[u,d]of[["#eat",e.bananas],["#sip",e.sips]])Ne(u+" b").textContent=d,Ne(u).classList.toggle("out",!d),Ne(u).classList.toggle("full",t.heavy>0);let r=e.spent?3:e.heat>.62?2:e.heat>.36?1:0;r!==_p&&V.faces?.[V.pick]&&(_p=r,Ne("#face").replaceChildren(V.faces[V.pick][r]));let a=Wa.findIndex(u=>n<u.b&&(u.k!=="finish"||1)),o=Wa[a+1],c=o?o.a-n:99,l=u=>u==="finish"&&s<pp?Pt("flat"):Pt(u),h=o&&c<=45&&l(o.k)!==l(Wa[a].k)?`${l(o.k)} ${Pt("ahead")}`:Wa[a]?l(Wa[a].k):"";h!==gp&&(Ne("#zone").textContent=gp=h),Ne("#lapn").textContent=Yr[ui].lap(s)}function $S(i){let e=dt[V.pick],t=V.body,n=cu(t),s=Math.floor(e.d/wt),r=Ya(e.s);s!==V.lap&&(V.lap=s,wc=new Set([...wc].filter(o=>o==="fueled"||o==="cooled"||o==="scale")),s===1&&ns("last",Pt("last"),2.4)),r>.02?V.up+=e.v*i:r<.005&&V.up>35&&(ns("crest"+Math.floor(e.d/80),Yr[ui].stored(Math.round((e.book.climb-V.c0)*18/1e3)),3.2,!1),V.c0=e.book.climb,V.up=0,V.downAt=V.t+3.4),V.downAt&&V.t>V.downAt&&r<-.02&&(V.downAt=0,ns("back",Pt("back"))),Sc<=0&&(t.spent?ns("tired",Pt("tired")):n.heavy>.05?ns("full",Pt("full")):n.fuelNext<.45&&t.bananas?ns("hungry",Pt("hungry")):n.waterNext<.6&&t.sips&&ns("hot",Pt("hot")));let a=V.diag;t.spent&&(a.spent+=i),a.food+=i*Bn(1-t.carb/At.carbLow),a.water+=i*Bn((-t.water/At.mass-At.dry)/.022),a.full+=n.heavy*i,r<-.02&&e.P>n.cp*1.15&&(a.down+=i)}function Ec(i){let e=V.body;if(V.mode!=="ride"||dt[V.pick].end||!(i==="eat"?ap(e):op(e)))return;V.sipT=0,V.sipK=i,_c(e)>.05?ns("full",Pt("full"),2.4):ns(i==="eat"?"fueled":"cooled",Pt(i==="eat"?"fueled":"cooled"),2.6),i==="eat"?(Qn(240,.09,"triangle",.25,160),Qn(210,.09,"triangle",.22,140,.16)):(Qn(300,.12,"sine",.25,520),Qn(340,.12,"sine",.22,600,.17))}function yu(){let i=dt[V.pick],e=yb(),t=V.body,n=V.fin,s=x=>Math.round(x*18/1e3),r=x=>x.toLocaleString("en-US"),a=V.diag;Ne("#head").textContent=i.place===1?Pt("win"):Pt("place")(i.place),Ne("#list").replaceChildren(...e.map((x,g)=>{let p=document.createElement("li"),b=document.createElement("b"),y=document.createElement("i"),_=document.createElement("span"),E=document.createElement("output");return p.className=x===V.pick?"me":"",b.textContent=g+1,y.style.background=mb[x],_.textContent=x===V.pick?Pt("you"):Pt(x),E.textContent=dt[x].end?bp(dt[x].end):"",p.append(b,y,_,E),p}));let o=Math.round(t.fuel/1e3),c=s(n.air),l=s(n.road),h=Math.max(0,o-Math.round(t.work/1e3));Ne("#jf").textContent=r(o);let u=[["heat",h,Pt("jheat")],["air",c,Pt("jair")],["road",l,Pt("jroad")]],d=h+c+l;Ne("#bar3").replaceChildren(...u.map(x=>{let g=document.createElement("i");return g.className=x[0],g.style.flex=x[1]/d,g}));let f=(x,g,p)=>{let b=document.createElement("li"),y=document.createElement("i"),_=document.createElement("output"),E=document.createElement("span");return y.className=x,_.textContent=g,E.textContent=p,b.append(y,_,E),(x==="up"||x==="el")&&(b.className="long"),b};Ne("#legend").replaceChildren(...u.map(x=>f(x[0],r(x[1]),x[2])),f("up",r(s(n.up)),Pt("jup")),f("el",(V.gen.E/1e3).toFixed(1),Pt("jel"))),Ne("#eq").textContent=Yr[ui].eq(bp(i.end).slice(0,-2),Math.round(i.end*18/60));let m=i.place===1?"good":a.spent>6?"spent":a.full>14?"full":a.food>40?"food":a.water>22?"water":a.down>9?"down":"good";V.tip=m,Ne("#tip").textContent=Yr[ui].tips[m]}function Rs(i){V.mode=i,document.body.dataset.mode=i,Ne("#menu").hidden=i!=="menu",Ne("#hud").hidden=!["ride","pause"].includes(i)||!!dt[V.pick]?.end,Ne("#fin").hidden=i!=="ride"||!dt[V.pick]?.end,Ne("#pause").hidden=i!=="pause",Ne("#end").hidden=i!=="end"}var QS={girl:-.62,boy:.62},xu=1;function Mb(){for(let i of $n){let e=dt[i];Object.assign(e,{s:js,l:fu[i],d:-Vt+js,v:0,P:0,end:0,place:0,cv:0,ph:1.9,landed:!1,fov:0}),e.simple?e.body.visible=e.bike.visible=!1:(e.q.helmet(!1),e.bike.visible=!1,e.q.set(1.9))}V.T=0,V.t=0,V.count=0,V.work=V.vmax=V.endT=0,V.want=200,V.yaw=null,V.far=0,V.body=ip(),V.gen={E:0,W:0,v0:0,t:0,i:-1,lit:-1},V.diag={spent:0,food:0,water:0,full:0,down:0},V.lap=0,V.up=0,V.c0=0,V.downAt=0,V.sipT=9,V.fz=0,V.dusk=0,Ne("#fin").classList.remove("done"),wc=new Set,Sc=0,_p=-1,Ne("#say").classList.remove("on");for(let i of $n)dt[i].book=null;dt[V.pick].book={air:0,road:0,up:0,climb:0},Oi.reset(),yp(0)}function Ep(){Mb(),qa=!0,kn.wave.value=0,kn.lg.value=kn.lb.value=0,V.hover=null,vu=-9,xu=1,Rs("menu")}function Tp(i,e){YS(),e&&(V.pick=i,Mb()),V.pick=i;for(let t of $n)dt[t].book=null;if(dt[i].book={air:0,road:0,up:0,climb:0},V.other=i==="girl"?"boy":"girl",V.T=e?1.5:0,qa=!e,!e){kn.lg.value=i==="girl"?1:0,kn.lb.value=i==="boy"?1:0;let t=kn[i==="girl"?"g":"b"].value;kn.c.value.set(t.x-kn.res.value.x/2,t.y-kn.res.value.y/2),Qn(330,.7,"sine",.25,1320),[0,.12,.24,.36].forEach((n,s)=>Qn(880*(1+s*.25),.4,"sine",.1,880*(1+s*.25),n))}xu=e?1:0,Rs("morph")}var ew=3.1,$s=7.2,Sb=5;function yp(i){for(let e of["girl","boy"]){let t=dt[e],n=t.q,s=QS[e],r=fu[e],a=e===V.pick?0:.3,o=1.35+a,c=o+.8,l=c+.62,h=Bn((i-o)/(c-o)),u=Bn((i-c)/(l-c)),d=js+ew;if(n.t=ci+(e==="girl"?2:0),i<l){let f=hn(js,d-.95,h*h*(2-h))+u*.95,m=hn(s,r,ot(0,1,h*.72+u*.28)),x=Math.sin(Math.PI*u)*.5;Kr(t.body,f,m,x,0,!0),t.body.rotation.y+=(r-s)*.35*Math.sin(Math.PI*h)+(e==="girl"?-1:1)*(Math.PI-(e==="girl"?.16:-.16)*-1)*(1-ot(.95,1.5,i-a));let g=V.mode==="menu"?(t.look||0)*.42:0;n.act({ride:ot(.42,1,u),walk:h*10.5,stride:ot(0,.15,h)*(1-ot(.85,1,h)),crouch:ot(.72,1,h)*(1-ot(0,.3,u)),tuck:Math.sin(Math.PI*ot(.05,.9,u)),look:g}),u>.35&&n.helmet(!0);let p=ot(.55,.95,i);t.bike.visible=p>0,Kr(t.bike,d,r),t.bike.scale.setScalar(Math.max(.001,p+Math.sin(p*3.14)*.22)),t.s=d,t.l=r}else{t.landed||(t.landed=!0,n.helmet(!0),t.bike.scale.setScalar(1),t.P=150,Qn(130,.18,"sine",.5,60),Qn(1400,.25,"sine",.1,1500,.05));let f=Bn((i-l)/($s-l)),m=Vt-.6-a*3-d,x=$s-l,g=Sb*x/m,p=d+m*((g-1)*f*f*f+(2-g)*f*f),b=Math.max(0,p-t.s);t.s=p,t.v=x?m/x*(3*(g-1)*f*f+2*(2-g)*f):0,t.l=r,mp(t,b,Sp);let y=Math.abs(Math.sin((i-l)*20))*Math.max(0,1-(i-l)/.4)*.03,_=Math.sin(i*5)*.04*(1-f);Kr(t.bike,p,r,0,_),Kr(t.body,p,r,-y,_)}}for(let e of["smith","pilot"]){let t=dt[e],n=Bn((i-1.5)/($s-1.5)),s=hn(js-9,Vt-1.8,n),r=t.on?Math.max(0,s-t.s):0;t.on=i>1.5,t.s=s,t.v=i>1.5?6:0,t.P=150,t.l=fu[e],r<3&&mp(t,r,Sp),wb(t,Math.sin(i*4+1)*.03),t.body.visible=t.bike.visible=t.on}}function wb(i,e,t=0,n=0){if(Kr(i.bike,i.s,i.l,0,e),Kr(i.body,i.s,i.l,0,e),i.simple)i.q.root.position.set(0,0,0),i.q.pose({ride:1,lean:Bn((i.v-6)/12),cheer:t});else{(t||n)&&i.q.act({ride:1,cheer:t,sip:n});for(let s of["sip","eat"])lb[s].visible=!1;if(n>.25&&i.kind===V.pick){let s=lb[V.sipK];i.body.add(s),s.visible=!0,s.position.copy(i.q.bones.hand_R.p),s.position.z+=.03,s.position.y+=.03}}}var lb=(()=>{let i=new yt,e=(a,o=.5)=>new Dt({color:a,roughness:o}),t=new et(new jn(.033,.033,.13,16),e("#0098df")),n=new et(new jn(.016,.03,.04,14),e("#f4f1ea"));n.position.y=.083,i.add(t,n),i.rotation.x=-2;let s=new yt,r=new et(new bn(.075,.019,10,18,1.9),e("#f2c230",.6));r.rotation.set(0,Math.PI/2,0),r.position.y=-.05,s.add(r);for(let a of[i,s])a.visible=!1,a.traverse(o=>o.castShadow=!0);return{sip:i,eat:s}})();function tw(i){let e=i>=$s?4:i>$s-.9?3:i>$s-1.8?2:i>$s-2.7?1:0;if(e&&e!==V.count){V.count=e;let t=Ne("#cd");t.textContent=e===4?Pt("go"):4-e,t.classList.remove("hit"),t.offsetWidth,t.classList.add("hit"),Qn(e===4?784:392,e===4?.6:.2,"triangle",.4),e===4&&Qn(1175,.6,"triangle",.25)}if(i>=$s){for(let t of $n){let n=dt[t];n.d=n.s-Vt,n.v=Sb,n.P=t===V.pick?V.want:pb[t]}Rs("ride")}}var Ka=.8,hi=3.4,Eb=9;function nw(i,e){let t=i.d-As,n=V.gen,s=Oi.tunnel.s0-Vt,r=s+Eb,a=Oi.tunnel.s1-Vt;if(i.v=Math.max(i.v,t<s?4.6:hi),t>=s&&t<a){let o=Math.floor((t-s)/(a-s)*6);o!==n.i&&(n.i=o,Oi.pulse(o,1),Qn(220+o*70,.35,"sine",.22,330+o*105))}if(t>=s&&t<r){n.v0||(n.v0=i.v,n.dec=Math.max(0,(i.v*i.v-hi*hi)/(2*(r-s))));let o=Math.sqrt(Math.max(hi*hi,n.v0*n.v0-2*n.dec*(t-s))),c=.5*jt.m*Math.max(0,i.v*i.v-o*o)*Ka;i.v=o,n.t+=e,n.E=.5*jt.m*(n.v0*n.v0-o*o)*Ka,n.W=Math.max(n.W,jt.m*n.dec*i.v*Ka),Ne("#fh").textContent="",Ne("#fw").textContent=Math.round(n.W),Ne("#fl").textContent=Pt("gen")}else if(t>=r){i.v=t>66?Math.max(0,i.v-1.6*e):hi;for(let o=n.lit+1;o<pu.length;o++){let[c,l,h]=pu[o];if(t<h-11)break;n.lit=o;let u=n.W>=l;u?(Oi.device(c,!0),Qn(392*Math.pow(1.122,o*2),.5,"triangle",.3)):Qn(130,.22,"sine",.2,95),Ne("#fl").textContent=(u?Yr[ui].enough:Yr[ui].need)(Pt(c),l),Ne("#fl").classList.toggle("no",!u)}t>58&&(V.fz+=e),V.fz>1.3&&Ne("#fin").classList.add("done"),V.fz>3.6&&V.mode==="ride"&&(yu(),Rs("end"))}}var hb=i=>jt.m*(i*i-hi*hi)/(2*Eb)*i*Ka;function Mu(){let i=dt[V.pick];if(V.mode!=="ride"||!i.end||V.t-i.end<.6)return;let e=V.gen;if(e.t){if(e.dec){let t=e.v0;e.E=.5*jt.m*(t*t-hi*hi)*Ka,e.W=hb(t)}}else{let t=Math.max(i.v,hi);e.v0=t,e.E=.5*jt.m*(t*t-hi*hi)*Ka,e.W=hb(t)}pu.forEach(([t,n],s)=>{s>e.lit&&e.W>=n&&Oi.device(t,!0)}),e.lit=9,i.s+=As+62-i.d,i.d=As+62,V.fz=3.7,V.dusk=1,yu(),Rs("end")}var iw=i=>pb[i]*(1+Bn(Ya(dt[i].s)*3.2,-.22,.28)),hp=0;function sw(i){hp+=i;let e=1/120,t=dt[V.pick];for(let n of $n)dt[n].s0=dt[n].s;for(;hp>=e;){hp-=e,V.t+=e;for(let n of $n){let s=dt[n],r=n===V.pick,a=s.end?r?0:110:r?Math.min(V.want,sp(V.body)):iw(n);s.P+=Bn(a-s.P,-520*e,420*e);let o=s.d;HS(s,e),r&&!s.end&&rp(V.body,s.P,e),s.end&&(r?nw(s,e):s.v=Math.max(5,s.v-(s.v>6.5?2.2*e:0))),r&&!s.end&&(V.work+=s.P*e,V.vmax=Math.max(V.vmax,s.v)),!s.end&&s.d>=As&&(s.end=V.t-e+e*(As-o)/(s.d-o),s.place=$n.filter(c=>dt[c].end).length,r?([523,659,784,1047].forEach((c,l)=>Qn(c,.5,"triangle",.3,c,l*.13)),V.fin=s.book,s.book=null,Ne("#cd").classList.remove("hit"),Ne("#hud").hidden=!0,Ne("#fin").hidden=!1,Ne("#fh").textContent=s.place===1?Pt("win"):Pt("place")(s.place),Ne("#fw").textContent="",Ne("#fl").textContent=""):V.mode==="end"&&yu())}}t.end||(V.t>1.5&&ns("scale",Pt("scale"),4),$S(i),Sc>0&&(Sc-=i)<=0&&Ne("#say").classList.remove("on"));for(let n of $n){let s=dt[n],r=fu[n]*(n==="smith"||n==="pilot"?.8:1);for(let f of $n){let m=dt[f],x=m.d-s.d;f!==n&&x>-.8&&x<5&&Math.abs(m.l-r)<.85&&(r=m.l+(m.l>0?-1.05:1.05))}r=Bn(r,-Nt+.6,Nt-.6);let a=Bn((r-s.l)*1.6,-1.3,1.3)*Math.min(1,s.v/4);s.lv=(s.lv||0)+(a-(s.lv||0))*(1-Math.exp(-i*5)),s.l+=s.lv*i,Tt(s.s+3,0,Sn);let o=Sn.yaw;Tt(s.s-3,0,Sn);let c=o-Sn.yaw;c=Math.atan2(Math.sin(c),Math.cos(c))/6;let l=-Math.atan(s.v*s.v*c/9.81)*.85+s.lv*.06;s.lean=(s.lean||0)+(l-(s.lean||0))*(1-Math.exp(-i*3)),mp(s,s.s-s.s0,i,!(s.end&&n===V.pick));let h=s.d-As,u=s.end?n===V.pick?ot(56,59,h)*(1-ot(4.5,5.5,V.fz)):s.place===1?ot(.2,.8,V.t-s.end)*(1-ot(3,4,V.t-s.end)):0:0,d=n===V.pick?ot(0,.28,V.sipT)*(1-ot(.85,1.2,V.sipT)):0;n===V.pick&&(V.sipT+=i),wb(s,s.lean+Math.sin(s.ph)*.03*ot(150,320,s.P)*(s.end?0:1),u,d)}}var yc=new P,up=new P,Ts=new P,Va=new P,Ui=new P,Mp=new ue,rw=new P(0,1,0),Xr=new P,ci=0,Sp=0,dp=0,ub=i=>{Tt(js,0,Sn);let e=Sn.pos.y;return[[Sn.pos.x+.1,e+(i?1.35:1.22),uc+(i?.6:-.35)],[Sn.pos.x+(i?-.05:.1),e+(i?.92:1.02),195.15],i?56:42]};function aw(i,e){let t=V.mode,n=V.T,s=dt[V.pick],r=Ft.aspect<1,a=s?.body.position,o,c=9;if(t==="menu"||t==="load"||t==="morph"&&n<1.45){let[u,d,f]=ub(r);Ts.set(...u),Va.set(...d),o=f,e=!0}else{Tt(s.s,0,Sn);let u=Sn.yaw+Math.PI;V.yaw==null&&(V.yaw=u);let d=u-V.yaw;V.yaw+=Math.atan2(Math.sin(d),Math.cos(d))*Math.min(1,i*4);let f=ot(3,16,s.v);Tt(s.s+16,0,jr);let m=jr.yaw-Sn.yaw;m=Math.atan2(Math.sin(m),Math.cos(m)),V.side=(V.side??.3)+((m>.1?-.32:m<-.1?.32:V.side<0?-.26:.26)-(V.side??.3))*Math.min(1,i*.7);let x=s.end?0:1,g=V.side*x*(r?.34:1),p=hn(r?4.5:3.9,r?3.5:2.75,x)+f*.55,b=hn(1.72,r?1.3:1.12,x)+.1*f,y=hn(.95,.86,x),_=9;if(o=hn(r?56:46,r?64:56,x)+f*9,t==="morph"){let M=V.pick==="girl"?1:-1,v=ot(1.5,3.2,n),w=ot(4.4,6.4,n),C=v*(1-w);g=M*2.5*C+g*w,p=hn(p,r?3.5:3,C),b=hn(b,.95,C),y=hn(y,r?.45:.72,C),_*=1-C,o=hn(o,r?50:42,C),c=5}if(V.fz>0){let M=ot(0,2.8,V.fz);dp+=i*.12*M,g=hn(g,3.75-dp*.6,M),p=hn(p,r?3.5:2.5,M),b=hn(b,1,M),y=hn(y,r?.1:.7,M),_*=1-ot(0,.7,V.fz),o=hn(o,r?46:40,M),c=14}let E=V.yaw+g;if(!s.end&&t==="ride"){let M=ot(5,14,s.v);b+=(Math.sin(ci*9.1)+Math.sin(ci*13.7+1))*.006*M,y+=Math.sin(ci*7.3)*.004*M}if(Ts.set(a.x-Math.sin(E)*p,a.y+b,a.z-Math.cos(E)*p),Tt(s.s-Math.cos(g)*p,0,Sn),Ts.y=Math.max(Ts.y,Sn.pos.y+(t==="ride"||t==="pause"?.85:g?.5:1.45)),Tt(s.s+_,0,jr),Va.set(hn(a.x,jr.pos.x,_/9*(x?.62:.85)),a.y+y+(_?Bn((jr.pos.y-a.y)*.45,-1,1.2):0),hn(a.z,jr.pos.z,_/9*(x?.62:.85))),s.end&&V.gen.t){let M=s.d-As,v=Oi.devices[(R=>R<0?5:R)(pu.findIndex(R=>M<R[2]-5))],w=ot(33,38,M)*(1-ot(52,58,M)),C=w*(r?.25:.28);v&&(Va.lerp(v.pos,C),o=hn(o,r?74:52,w),c=2.6)}if(t==="morph"&&n<2.6){let M=ot(1.45,2.6,n),[v,w,C]=ub(r);Ts.lerp(Xr.set(...v),1-M),Va.lerp(Xr.set(...w),1-M),o=hn(C,o,M),e=!0}}t==="end"&&!document.hidden&&(V.far=Math.min(1,V.far+i/7.5));let l=ot(.42,1,V.far);if(e||xu)yc.copy(Ts),up.copy(Va),Ft.fov=o,xu=0;else{let u=1-Math.exp(-i*c);yc.lerp(Ts,u),up.lerp(Va,u),Ft.fov+=(o-Ft.fov)*u}if(Ft.position.copy(yc),Xr.copy(up),ja.W.cut.value=l>0?(r?1e3:560)*l:0,l>0){let u=r?1180:690,d=Math.atan2(yc.x,yc.z)+dp*.5;if(Ft.position.lerp(Ts.set(Math.sin(d)*u,r?420:205,Math.cos(d)*u),l),Ft.position.y+=Math.sin(Math.PI*l)*120,Xr.lerp(Ts.set(0,r?-330:-60,0),l),!r){let f=(ui==="ar"?1:-1)*150*l;Xr.x+=Math.cos(d)*f,Xr.z-=Math.sin(d)*f}Ft.fov=hn(Ft.fov,r?50:46,l)}for(let u of ja.W.clouds)u.material.opacity=(u.userData.o??=u.material.opacity)*(l>0?ot(260,620,u.position.distanceTo(Ft.position)):1);let h=l>0?-999:ja.height(Ft.position.x,Ft.position.z)+.45;return Ft.position.y<h&&(Ft.position.y=h),Ft.up.copy(rw),Ft.lookAt(Xr),Ft.updateProjectionMatrix(),Ft.updateMatrixWorld(),l}function ow(){let i=innerWidth,e=innerHeight,t=zt.getPixelRatio();for(let[n,s]of[["girl",kn.g.value],["boy",kn.b.value]]){let r=dt[n].body.position,a=n==="girl"?1.12:1.34;Ui.set(r.x,r.y,r.z).project(Ft);let o=(Ui.x+1)/2*i,c=(1-Ui.y)/2*e;Ui.set(r.x,r.y+a,r.z).project(Ft);let l=(1-Ui.y)/2*e,h=c-l;s.set(o*t,(e-(c+l)/2)*t,h*.36*t,h*.62*t);let u=Ne("#pick"+n).style,d=Math.max(96,h*.52);u.left=o-d/2+"px",u.width=d+"px",u.top=l+"px",u.height=h+"px"}}var du=1;function Ap(){let i=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio,mu?1.6:1.75)*du;zt.setPixelRatio(t),zt.setSize(i,e,!1),Ft.aspect=i/e;let n=zt.domElement.width,s=zt.domElement.height;Qs.size(n,s,mu?2:4),gu?.dispose(),lu?.dispose(),gu=new Eo(n,s),lu=new Gt(n,s,{depthBuffer:!1}),kn.t.value=lu.texture,kn.res.value.set(n,s),bu.uniforms.res.value.set(n,s),bu.uniforms.k.value=Math.max(1,Math.min(n,s)/720),vu=-9}function Tc(i,e){ci+=i,Sp=i;let t=V.mode;if(t==="load")return;if(t==="pause"&&(i=0),t==="menu"){for(let l of["girl","boy"]){let h=dt[l],u=V.hover===l,d=l==="girl"?-.55*ot(.75,.95,Math.sin(ci*.55)):.5*ot(.8,.95,Math.sin(ci*.41+2)),f=u?l==="girl"?1.25:-1.25:d;h.look=(h.look||0)+(f-(h.look||0))*(1-Math.exp(-i*6));let m=kn[l==="girl"?"lg":"lb"];m.value+=((u?1:0)-m.value)*Math.min(1,i*9)}yp(0)}t==="morph"&&(V.T+=i,kn.wave.value=Bn(V.T/1.45),V.T>1.5&&(qa=!1),yp(V.T),tw(V.T)),(V.mode==="ride"||V.mode==="end")&&i&&sw(i);let n=aw(i,e),s=dt[V.pick],r=V.mode==="menu"||V.mode==="morph"||V.fz>0&&n===0;if(t==="ride"||t==="end"||t==="pause"){for(let l of $n)if(l!==V.pick){let h=dt[l],u=h.body.position.distanceTo(Ft.position),d=s.end?!h.end||h.end>s.end||Math.abs(h.d-s.d)<12:h.d<s.d-.4&&Math.abs(h.l-s.l)<1.25&&u<6;h.body.visible=h.bike.visible=u>(s.end?2.4:3.6)&&!d}}s.end&&i&&s.d-As>18&&(V.dusk=Math.min(1,V.dusk+i/5)),V.dusk!==V.dk&&(V.dk=V.dusk,Oi.dusk(V.dusk),Qs.o.sat.value=V.sat0*(1-.22*V.dusk),Oi.lamps(ot(.45,1,V.dusk))),li.intensity=(V.mode==="menu"?.9:t==="morph"?hn(1,.95,ot(5,6.5,V.T)):s.end?.95+1.5*V.dusk:.95)*(1-n),li.color.set("#dfeaff").lerp(WS,s.end?V.dusk:0),li.position.copy(Ft.position),li.position.y+=1.4,li.target.position.copy(s.body.position),li.target.updateMatrixWorld();let a=V.mode==="menu"||V.T<1.45?dt.boy.body.position:s.body.position;if(ja.update(ci,i,Ft,a,r,n<.3),Oi.update(ci,i,Ft),V.mode==="ride"&&ZS(),hu){let l=V.mode==="ride"?s.v:0;hu.g.gain.setTargetAtTime(l/23*.2,un.currentTime,.15),hu.f.frequency.setTargetAtTime(280+l*42,un.currentTime,.15)}Ui.copy(Di).multiplyScalar(1e3).add(Ft.position).project(Ft);let o=Ui.z<1&&Math.abs(Ui.x)<1.4&&Math.abs(Ui.y)<1.4?1:0;Mp.set(Ui.x*.5+.5,Ui.y*.5+.5),Qs.o.speed.value=V.mode==="ride"?.55*ot(4,14,s.v):0,Qs.o.time.value=ci%10,zt.info.reset();let c=qa&&V.mode==="menu"&&(ci-vu>.03||e);if((!qa||V.mode!=="menu"||c)&&(Qs.render(nr,Ft,Mp,o*.42),c&&(KS(),ow())),qa){let l=zt.autoClear;zt.autoClear=!1,zt.setRenderTarget(null),zt.render(gb,bb),zt.autoClear=l}}addEventListener("resize",()=>{Ap(),V.mode!=="load"&&Tc(0,!0)});var Mc=i=>{(V.mode==="ride"||V.mode==="morph")&&(V.want=Bn(V.want+i*jt.step,0,jt.max))};Ne("#eat").onclick=()=>Ec("eat");Ne("#sip").onclick=()=>Ec("sip");Ne("#c").addEventListener("click",Mu);Ne("#fin").addEventListener("click",Mu);var Rp=()=>{V.mode==="ride"&&!dt[V.pick].end&&Rs("pause")},Tb=()=>{V.mode==="pause"&&Rs("ride")};Ne("#pz").onclick=Rp;Ne("#re").onclick=Tb;for(let i of document.querySelectorAll(".again"))i.onclick=()=>Tp(V.pick,!0);for(let i of document.querySelectorAll(".home"))i.onclick=Ep;Ne("#lang").onclick=()=>{ui=ui==="ar"?"en":"ar",_u()};Ne("#snd").onclick=()=>{tr=!tr;try{localStorage.setItem("eb-mute",tr?"1":"0")}catch{}er&&(er.gain.value=tr?0:.5),_u()};for(let i of["girl","boy"]){let e=Ne("#pick"+i);for(let t of["pointerenter","focus"])e.addEventListener(t,()=>V.hover=i);for(let t of["pointerleave","blur"])e.addEventListener(t,()=>{V.hover===i&&(V.hover=null)});e.addEventListener("click",()=>V.mode==="menu"&&Tp(i))}document.addEventListener("visibilitychange",()=>{document.hidden&&Rp()});for(let[i,e]of[["#up",1],["#dn",-1]]){let t,n=Ne(i),s=()=>{clearInterval(t),t=0};n.addEventListener("pointerdown",r=>{r.preventDefault(),n.setPointerCapture(r.pointerId),Mc(e),s(),t=setInterval(()=>Mc(e),170)});for(let r of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(r,s);n.addEventListener("click",r=>{r.detail===0&&Mc(e)}),n.addEventListener("contextmenu",r=>r.preventDefault())}addEventListener("keydown",i=>{if(V.mode==="menu"){i.key==="ArrowLeft"&&Ne("#pickgirl").focus(),i.key==="ArrowRight"&&Ne("#pickboy").focus();return}i.key==="ArrowUp"?(Mc(1),i.preventDefault()):i.key==="ArrowDown"?(Mc(-1),i.preventDefault()):i.key==="ArrowLeft"?Ec("sip"):i.key==="ArrowRight"?Ec("eat"):(i.key===" "||i.key==="Enter")&&dt[V.pick]?.end&&V.mode==="ride"?Mu():(i.key===" "||i.key==="Escape")&&["ride","pause"].includes(V.mode)&&(i.preventDefault(),V.mode==="ride"?Rp():Tb())});Rs("load");function cw(){let i=new sn(24,1,.1,20),e=new Map,t=[];V.faces={},nr.traverse(s=>{(s.isMesh||s.isPoints||s.isSprite)&&s.visible&&t.push(s)});let n=nr.fog.far;for(let s of["girl","boy"]){let r=dt[s],a=new Set;r.body.traverse(f=>a.add(f));for(let f of t)f.visible=a.has(f);r.q.helmet(!0),r.q.set(1.9),Kr(r.body,js,0,0,0,!0),r.body.updateMatrixWorld(!0);let o=r.q.bones.head.p,c=r.body.localToWorld(new P(o.x,o.y+.11,o.z)),l=r.body.localToWorld(new P(o.x+.22,o.y+.1,o.z+1.45));i.position.copy(l),i.lookAt(c),i.updateMatrixWorld(),li.intensity=1.5,li.position.copy(l),li.target.position.copy(c),li.updateMatrixWorld(),li.target.updateMatrixWorld();let h=[];r.body.traverse(f=>{f.material?.name==="skin"&&!h.includes(f.material)&&h.push(f.material)});let u=zt.domElement.width,d=zt.domElement.height;i.aspect=u/d,i.fov=u>d?15:2*Math.atan(Math.tan(7.5*Math.PI/180)*d/u)*180/Math.PI,i.updateProjectionMatrix(),V.faces[s]=[0,.3,.7,1].map((f,m)=>{for(let b of h)b.color.setRGB(1,1-.36*f,1-.42*f);Qs.o.speed.value=0,Qs.render(nr,i,Mp.set(2,2),0);let x=document.createElement("canvas"),g=Math.min(u,d);x.width=x.height=132;let p=x.getContext("2d");if(p.drawImage(zt.domElement,(u-g)/2,(d-g)/2,g,g,0,0,132,132),m>1){p.fillStyle="#8fd6ff";for(let[b,y,_]of m>2?[[30,52,7],[104,46,8],[99,78,6]]:[[104,48,7]])p.beginPath(),p.moveTo(b,y-_*1.7),p.quadraticCurveTo(b+_*1.2,y,b,y+_),p.quadraticCurveTo(b-_*1.2,y,b,y-_*1.7),p.fill()}return x});for(let f of h)f.color.setRGB(1,1,1)}for(let s of t)s.visible=!0}var Ab=jS().then(()=>{Ap(),cw(),Ep(),Ne("#load").classList.add("off"),Tc(0,!0)}).catch(i=>{console.error(i),Ne("#load span").textContent=Pt("fail")}),db=0,fp=0,fb=0;wp.has("still")||Ab.then(()=>zt.setAnimationLoop(i=>{let e=i/1e3,t=e-db;db=e,t<.5&&V.mode!=="menu"&&(fp+=t,++fb===60&&(fp/60>1/38&&du>.6&&V.mode==="ride"&&(du=Math.max(.6,du*.85),Ap()),fp=fb=0)),Tc(Math.min(.1,t))}));window.EB={S:V,R3:dt,Y:cp,F:Oi,TOTAL:As,use:Ec,skip:Mu,gradeAt:Ya,step:Tc,mode:Rs,choose:Tp,menu:Ep,ready:Ab,R:zt,cam:Ft,built:VS,zones:Wa,LEN:wt,audioState:()=>un&&{ac:un,master:er},run(i,e=1/30){for(let t=0;t<i/e;t++)Tc(e)}};export{jt as PH};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
