(()=>{var cd=0,Hh=1,hd=2;var qs=1,fd=2,Rr=3,Ts=0,cn=1,Oi=2,Ys=0,Pr=1,Ir=2,Wh=3,Xh=4,ud=5;var Zs=100,dd=101,pd=102,md=103,gd=104,xd=200,_d=201,yd=202,Md=203,qh=204,Yh=205,vd=206,bd=207,Sd=208,Td=209,wd=210,Ad=211,Ed=212,Cd=213,Rd=214,rl=0,al=1,ol=2,xr=3,ll=4,cl=5,hl=6,fl=7,Zh=0,Pd=1,Id=2,ki=0,Jh=1,Kh=2,$h=3,Wa=4,jh=5,Qh=6,ef=7;var tf=300,os=301,ws=302,Xa=303,qa=304,is=1e3,Pi=1001,ul=1002,Wt=1003,Bl=1004;var nf=1005;var Pn=1006,Ld=1007;var Js=1008;var Bn=1009,sf=1010,rf=1011,Lr=1012,zl=1013,xi=1014,Kn=1015,_i=1016,Gl=1017,Vl=1018,Ks=1020,af=35902,of=35899,lf=1021,cf=1022,yi=1023,Di=1026,Bi=1027,Hl=1028,Wl=1029,As=1030,Xl=1031;var ql=1033,Ya=33776,Za=33777,Ja=33778,Ka=33779,Yl=35840,Zl=35841,Jl=35842,Kl=35843,$l=36196,jl=37492,Ql=37496,ec=37488,tc=37489,$a=37490,nc=37491,ic=37808,sc=37809,rc=37810,ac=37811,oc=37812,lc=37813,cc=37814,hc=37815,fc=37816,uc=37817,dc=37818,pc=37819,mc=37820,gc=37821,xc=36492,_c=36494,yc=36495,Mc=36283,vc=36284,ja=36285,bc=36286;var ca=2300,dl=2301,il=2302,Ph=2303,Ih=2400,Lh=2401,Dh=2402;var Dd=3200;var Sc=0,Nd=1,ls="",Rn="srgb",ha="srgb-linear",fa="linear",At="srgb";var sl=7680;var Ud=519,Fd=512,Od=513,kd=514,hf=515,Bd=516,zd=517,ff=518,uf=519,Gd=35044;var df="300 es",ti=2e3,_r=2001;function w0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var A0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(A0.Float16Array=Float16Array);function E0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ua(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vd(){let n=ua("canvas");return n.style.display="block",n}var Eu={},yr=null;function pf(...n){let e="THREE."+n.shift();yr?yr("log",e,...n):console.log(e,...n)}function Hd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function et(...n){n=Hd(n);let e="THREE."+n.shift();if(yr)yr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ke(...n){n=Hd(n);let e="THREE."+n.shift();if(yr)yr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ii(...n){let e=n.join(" ");e in Eu||(Eu[e]=!0,et(...n))}function Wd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Xd={[rl]:rl,[ol]:hl,[ll]:ll,[xr]:cl,[al]:al,[hl]:ol,[fl]:fl,[cl]:xr},Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ih=Math.PI/180,pl=180/Math.PI;function Dr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function ut(n,e,t){return Math.max(e,Math.min(t,n))}function C0(n,e){return(n%e+e)%e}function sh(n,e,t){return(1-t)*n+t*e}function Tc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function mf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function R0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=mf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function P0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=mf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var fe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],f=r[a+0],u=r[a+1],_=r[a+2],y=r[a+3];if(p!==y||l!==f||c!==u||h!==_){let d=l*f+c*u+h*_+p*y;d<0&&(f=-f,u=-u,_=-_,y=-y,d=-d);let x=1-o;if(d<.9995){let M=Math.acos(d),T=Math.sin(M);x=Math.sin(x*M)/T,o=Math.sin(o*M)/T,l=l*x+f*o,c=c*x+u*o,h=h*x+_*o,p=p*x+y*o}else{l=l*x+f*o,c=c*x+u*o,h=h*x+_*o,p=p*x+y*o;let M=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=M,c*=M,h*=M,p*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=r[a],f=r[a+1],u=r[a+2],_=r[a+3];return e[t]=o*_+h*p+l*u-c*f,e[t+1]=l*_+h*f+c*p-o*u,e[t+2]=c*_+h*u+o*f-l*p,e[t+3]=h*_-o*p-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),p=o(r/2),f=l(i/2),u=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*h*p+c*u*_,this._y=c*u*p-f*h*_,this._z=c*h*_+f*u*p,this._w=c*h*p-f*u*_;break;case"YXZ":this._x=f*h*p+c*u*_,this._y=c*u*p-f*h*_,this._z=c*h*_-f*u*p,this._w=c*h*p+f*u*_;break;case"ZXY":this._x=f*h*p-c*u*_,this._y=c*u*p+f*h*_,this._z=c*h*_+f*u*p,this._w=c*h*p-f*u*_;break;case"ZYX":this._x=f*h*p-c*u*_,this._y=c*u*p+f*h*_,this._z=c*h*_-f*u*p,this._w=c*h*p+f*u*_;break;case"YZX":this._x=f*h*p+c*u*_,this._y=c*u*p+f*h*_,this._z=c*h*_-f*u*p,this._w=c*h*p-f*u*_;break;case"XZY":this._x=f*h*p-c*u*_,this._y=c*u*p-f*h*_,this._z=c*h*_+f*u*p,this._w=c*h*p+f*u*_;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],f=i+o+p;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>p){let u=2*Math.sqrt(1+i-o-p);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>p){let u=2*Math.sqrt(1+o-i-p);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*c+a*p-o*h,this.y=i+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return rh.copy(this).projectOnVector(e),this.sub(rh)}reflect(e){return this.sub(rh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rh=new U,Cu=new Xn,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],f=i[2],u=i[5],_=i[8],y=s[0],d=s[3],x=s[6],M=s[1],T=s[4],v=s[7],E=s[2],m=s[5],g=s[8];return r[0]=a*y+o*M+l*E,r[3]=a*d+o*T+l*m,r[6]=a*x+o*v+l*g,r[1]=c*y+h*M+p*E,r[4]=c*d+h*T+p*m,r[7]=c*x+h*v+p*g,r[2]=f*y+u*M+_*E,r[5]=f*d+u*T+_*m,r[8]=f*x+u*v+_*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,f=o*l-h*r,u=c*r-a*l,_=t*p+i*f+s*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=p*y,e[1]=(s*c-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=f*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=u*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ah.makeScale(e,t)),this}rotate(e){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ah.makeRotation(-e)),this}translate(e,t){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ah.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ah=new st,Ru=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pu=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function I0(){let n={enabled:!0,workingColorSpace:ha,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ha]:{primaries:e,whitePoint:i,transfer:fa,toXYZ:Ru,fromXYZ:Pu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:i,transfer:At,toXYZ:Ru,fromXYZ:Pu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}var Mt=I0();function ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var nr,ml=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{nr===void 0&&(nr=ua("canvas")),nr.width=e.width,nr.height=e.height;let s=nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=nr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ua("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ns(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ns(t[i]/255)*255):t[i]=ns(t[i]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},L0=0,Mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oh(s[a].image)):r.push(oh(s[a]))}else r=oh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function oh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ml.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var D0=0,lh=new U,In=class n extends Ni{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Pi,s=Pi,r=Pn,a=Js,o=yi,l=Bn,c=n.DEFAULT_ANISOTROPY,h=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Dr(),this.name="",this.source=new Mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case is:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case ul:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case is:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case ul:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=tf;In.DEFAULT_ANISOTROPY=1;var Ot=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],f=l[1],u=l[5],_=l[9],y=l[2],d=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-y)<.01&&Math.abs(_-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+y)<.1&&Math.abs(_+d)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,v=(u+1)/2,E=(x+1)/2,m=(h+f)/4,g=(p+y)/4,b=(_+d)/4;return T>v&&T>E?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=m/i,r=g/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=m/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=g/r,s=b/r),this.set(i,s,r,t),this}let M=Math.sqrt((d-_)*(d-_)+(p-y)*(p-y)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(d-_)/M,this.y=(p-y)/M,this.z=(f-h)/M,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gl=class extends Ni{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Mr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends gl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},da=class extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xl=class extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,p,f,u,_,y,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,p,f,u,_,y,d)}set(e,t,i,s,r,a,o,l,c,h,p,f,u,_,y,d){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=p,x[14]=f,x[3]=u,x[7]=_,x[11]=y,x[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ir.setFromMatrixColumn(e,0).length(),r=1/ir.setFromMatrixColumn(e,1).length(),a=1/ir.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=a*h,u=a*p,_=o*h,y=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=u+_*c,t[5]=f-y*c,t[9]=-o*l,t[2]=y-f*c,t[6]=_+u*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,u=l*p,_=c*h,y=c*p;t[0]=f+y*o,t[4]=_*o-u,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=u*o-_,t[6]=y+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,u=l*p,_=c*h,y=c*p;t[0]=f-y*o,t[4]=-a*p,t[8]=_+u*o,t[1]=u+_*o,t[5]=a*h,t[9]=y-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,u=a*p,_=o*h,y=o*p;t[0]=l*h,t[4]=_*c-u,t[8]=f*c+y,t[1]=l*p,t[5]=y*c+f,t[9]=u*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,u=a*c,_=o*l,y=o*c;t[0]=l*h,t[4]=y-f*p,t[8]=_*p+u,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*p+_,t[10]=f-y*p}else if(e.order==="XZY"){let f=a*l,u=a*c,_=o*l,y=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=f*p+y,t[5]=a*h,t[9]=u*p-_,t[2]=_*p-u,t[6]=o*h,t[10]=y*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(N0,e,U0)}lookAt(e,t,i){let s=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),gs.crossVectors(i,Hn),gs.lengthSq()===0&&(Math.abs(i.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),gs.crossVectors(i,Hn)),gs.normalize(),Eo.crossVectors(Hn,gs),s[0]=gs.x,s[4]=Eo.x,s[8]=Hn.x,s[1]=gs.y,s[5]=Eo.y,s[9]=Hn.y,s[2]=gs.z,s[6]=Eo.z,s[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],f=i[9],u=i[13],_=i[2],y=i[6],d=i[10],x=i[14],M=i[3],T=i[7],v=i[11],E=i[15],m=s[0],g=s[4],b=s[8],I=s[12],A=s[1],L=s[5],B=s[9],N=s[13],F=s[2],V=s[6],J=s[10],G=s[14],K=s[3],q=s[7],Y=s[11],he=s[15];return r[0]=a*m+o*A+l*F+c*K,r[4]=a*g+o*L+l*V+c*q,r[8]=a*b+o*B+l*J+c*Y,r[12]=a*I+o*N+l*G+c*he,r[1]=h*m+p*A+f*F+u*K,r[5]=h*g+p*L+f*V+u*q,r[9]=h*b+p*B+f*J+u*Y,r[13]=h*I+p*N+f*G+u*he,r[2]=_*m+y*A+d*F+x*K,r[6]=_*g+y*L+d*V+x*q,r[10]=_*b+y*B+d*J+x*Y,r[14]=_*I+y*N+d*G+x*he,r[3]=M*m+T*A+v*F+E*K,r[7]=M*g+T*L+v*V+E*q,r[11]=M*b+T*B+v*J+E*Y,r[15]=M*I+T*N+v*G+E*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],f=e[10],u=e[14],_=e[3],y=e[7],d=e[11],x=e[15],M=l*u-c*f,T=o*u-c*p,v=o*f-l*p,E=a*u-c*h,m=a*f-l*h,g=a*p-o*h;return t*(y*M-d*T+x*v)-i*(_*M-d*E+x*m)+s*(_*T-y*E+x*g)-r*(_*v-y*m+d*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],f=e[10],u=e[11],_=e[12],y=e[13],d=e[14],x=e[15],M=t*o-i*a,T=t*l-s*a,v=t*c-r*a,E=i*l-s*o,m=i*c-r*o,g=s*c-r*l,b=h*y-p*_,I=h*d-f*_,A=h*x-u*_,L=p*d-f*y,B=p*x-u*y,N=f*x-u*d,F=M*N-T*B+v*L+E*A-m*I+g*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/F;return e[0]=(o*N-l*B+c*L)*V,e[1]=(s*B-i*N-r*L)*V,e[2]=(y*g-d*m+x*E)*V,e[3]=(f*m-p*g-u*E)*V,e[4]=(l*A-a*N-c*I)*V,e[5]=(t*N-s*A+r*I)*V,e[6]=(d*v-_*g-x*T)*V,e[7]=(h*g-f*v+u*T)*V,e[8]=(a*B-o*A+c*b)*V,e[9]=(i*A-t*B-r*b)*V,e[10]=(_*m-y*v+x*M)*V,e[11]=(p*v-h*m-u*M)*V,e[12]=(o*I-a*L-l*b)*V,e[13]=(t*L-i*I+s*b)*V,e[14]=(y*T-_*E-d*M)*V,e[15]=(h*E-p*T+f*M)*V,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,p=o+o,f=r*c,u=r*h,_=r*p,y=a*h,d=a*p,x=o*p,M=l*c,T=l*h,v=l*p,E=i.x,m=i.y,g=i.z;return s[0]=(1-(y+x))*E,s[1]=(u+v)*E,s[2]=(_-T)*E,s[3]=0,s[4]=(u-v)*m,s[5]=(1-(f+x))*m,s[6]=(d+M)*m,s[7]=0,s[8]=(_+T)*g,s[9]=(d-M)*g,s[10]=(1-(f+y))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ir.set(s[0],s[1],s[2]).length(),o=ir.set(s[4],s[5],s[6]).length(),l=ir.set(s[8],s[9],s[10]).length();r<0&&(a=-a),li.copy(this);let c=1/a,h=1/o,p=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=p,li.elements[9]*=p,li.elements[10]*=p,t.setFromRotationMatrix(li),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=ti,l=!1){let c=this.elements,h=2*r/(t-e),p=2*r/(i-s),f=(t+e)/(t-e),u=(i+s)/(i-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===ti)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===_r)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ti,l=!1){let c=this.elements,h=2/(t-e),p=2/(i-s),f=-(t+e)/(t-e),u=-(i+s)/(i-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===ti)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===_r)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ir=new U,li=new gt,N0=new U(0,0,0),U0=new U(1,1,1),gs=new U,Eo=new U,Hn=new U,Iu=new gt,Lu=new Xn,pi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Iu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Iu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lu.setFromEuler(this),this.setFromQuaternion(Lu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},F0=0,Du=new U,sr=new Xn,$i=new gt,Co=new U,ea=new U,O0=new U,k0=new Xn,Nu=new U(1,0,0),Uu=new U(0,1,0),Fu=new U(0,0,1),Ou={type:"added"},B0={type:"removed"},rr={type:"childadded",child:null},ch={type:"childremoved",child:null},hh=!0,fh=!0,Ln=class n extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new pi,i=new Xn,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new st}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=hh,this.matrixWorldAutoUpdate=fh,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(Nu,e)}rotateY(e){return this.rotateOnAxis(Uu,e)}rotateZ(e){return this.rotateOnAxis(Fu,e)}translateOnAxis(e,t){return Du.copy(e).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nu,e)}translateY(e){return this.translateOnAxis(Uu,e)}translateZ(e){return this.translateOnAxis(Fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Co.copy(e):Co.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(ea,Co,this.up):$i.lookAt(Co,ea,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),sr.setFromRotationMatrix($i),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ou),rr.child=e,this.dispatchEvent(rr),rr.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(B0),ch.child=e,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ou),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,e,O0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,k0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),f=a(e.skeletons),u=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fh=e}};Ln.DEFAULT_UP=new U(0,1,0);var $=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},z0={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let d=t.getJointPose(y,i),x=this._getHandJoint(c,y);d!==null&&(x.matrix.fromArray(d.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=d.radius),x.visible=d!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),u=.02,_=.005;c.inputState.pinching&&f>u+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(z0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new $;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function uh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Mt.workingColorSpace){if(e=C0(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=uh(a,r,e+1/3),this.g=uh(a,r,e),this.b=uh(a,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Rn){function i(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){let i=qd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return Mt.workingToColorSpace(yn.copy(this),e),Math.round(ut(yn.r*255,0,255))*65536+Math.round(ut(yn.g*255,0,255))*256+Math.round(ut(yn.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(yn.copy(this),t);let i=yn.r,s=yn.g,r=yn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Rn){Mt.workingToColorSpace(yn.copy(this),e);let t=yn.r,i=yn.g,s=yn.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(Bs),ci.s===0&&(ci.h=Bs.h),Bs.s===0&&(Bs.h=ci.h);let i=sh(ci.h,Bs.h,t),s=sh(ci.s,Bs.s,t),r=sh(ci.l,Bs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Je;Je.NAMES=qd;var ma=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ga=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hi=new U,ji=new U,dh=new U,Qi=new U,ar=new U,or=new U,ku=new U,ph=new U,mh=new U,gh=new U,xh=new Ot,_h=new Ot,yh=new Ot,xa=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),hi.subVectors(e,t),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){hi.subVectors(s,t),ji.subVectors(i,t),dh.subVectors(e,t);let a=hi.dot(hi),o=hi.dot(ji),l=hi.dot(dh),c=ji.dot(ji),h=ji.dot(dh),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,u=(c*l-o*h)*f,_=(a*h-o*l)*f;return r.set(1-u-_,_,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(a,Qi.y),l.addScaledVector(o,Qi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return xh.setScalar(0),_h.setScalar(0),yh.setScalar(0),xh.fromBufferAttribute(e,t),_h.fromBufferAttribute(e,i),yh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(xh,r.x),a.addScaledVector(_h,r.y),a.addScaledVector(yh,r.z),a}static isFrontFacing(e,t,i,s){return hi.subVectors(i,t),ji.subVectors(e,t),hi.cross(ji).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),hi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ar.subVectors(s,i),or.subVectors(r,i),ph.subVectors(e,i);let l=ar.dot(ph),c=or.dot(ph);if(l<=0&&c<=0)return t.copy(i);mh.subVectors(e,s);let h=ar.dot(mh),p=or.dot(mh);if(h>=0&&p<=h)return t.copy(s);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(ar,a);gh.subVectors(e,r);let u=ar.dot(gh),_=or.dot(gh);if(_>=0&&u<=_)return t.copy(r);let y=u*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(or,o);let d=h*_-u*p;if(d<=0&&p-h>=0&&u-_>=0)return ku.subVectors(r,s),o=(p-h)/(p-h+(u-_)),t.copy(s).addScaledVector(ku,o);let x=1/(d+y+f);return a=y*x,o=f*x,t.copy(i).addScaledVector(ar,a).addScaledVector(or,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ni=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ro.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ro.copy(i.boundingBox)),Ro.applyMatrix4(e.matrixWorld),this.union(Ro)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ta),Po.subVectors(this.max,ta),lr.subVectors(e.a,ta),cr.subVectors(e.b,ta),hr.subVectors(e.c,ta),!Mh(G0,lr,cr,hr,Po)))return!1;xs.subVectors(cr,lr),_s.subVectors(hr,cr),zs.subVectors(lr,hr);let t=[0,-xs.z,xs.y,0,-_s.z,_s.y,0,-zs.z,zs.y,xs.z,0,-xs.x,_s.z,0,-_s.x,zs.z,0,-zs.x,-xs.y,xs.x,0,-_s.y,_s.x,0,-zs.y,zs.x,0];return Mh(t,lr,cr,hr,Po)?(Io.crossVectors(xs,_s),t=[Io.x,Io.y,Io.z],Mh(t,lr,cr,hr,Po)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new U,new U,new U,new U,new U,new U,new U,new U],fi=new U,Ro=new ni,lr=new U,cr=new U,hr=new U,xs=new U,_s=new U,zs=new U,ta=new U,Po=new U,Io=new U,Gs=new U,G0=[1,0,0,0,1,0,0,0,1];function Mh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Gs.fromArray(n,r);let o=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),l=e.dot(Gs),c=t.dot(Gs),h=i.dot(Gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var jt=new U,Lo=new fe,V0=0,di=class extends Ni{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:V0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gd,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?mf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Lo.fromBufferAttribute(this,t),Lo.applyMatrix3(e),this.setXY(t,Lo.x,Lo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):R0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):P0(e,this.array)}};var _a=class extends di{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ya=class extends di{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ot=class extends di{constructor(e,t,i){super(new Float32Array(e),t,i)}},H0=new ni,na=new U,vh=new U,ss=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):H0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);let t=na.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(na,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(vh)),this.expandByPoint(na.copy(e.center).sub(vh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},W0=0,ei=new gt,bh=new Ln,fr=new U,Wn=new ni,ia=new ni,Ci=new U,Do=new U,No=new U,Yt=class n extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(w0(e)?ya:_a)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,i){return ei.makeTranslation(e,t,i),this.applyMatrix4(ei),this}scale(e,t,i){return ei.makeScale(e,t,i),this.applyMatrix4(ei),this}lookAt(e){return bh.lookAt(e),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Do.addVectors(this.boundingBox.min,Wn.min),No.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(Do),this.boundingBox.expandByPoint(No)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ia.setFromBufferAttribute(o),this.morphTargetsRelative?(Do.addVectors(Wn.min,ia.min),No.addVectors(Wn.max,ia.max),Wn.expandByPoint(Do),Wn.expandByPoint(No)):(Wn.expandByPoint(ia.min),Wn.expandByPoint(ia.max))}Wn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ci.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ci));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ci.fromBufferAttribute(o,c),l&&(fr.fromBufferAttribute(e,c),Ci.add(fr)),s=Math.max(s,i.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new di(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new U,l[I]=new U;let h=new U,p=new U,f=new U,u=new fe,_=new fe,y=new fe,d=new U,x=new U;function M(I,A,L){c[I]=c[A]=c[L]=1,h.fromBufferAttribute(i,I),p.fromBufferAttribute(i,A),f.fromBufferAttribute(i,L),u.fromBufferAttribute(r,I),_.fromBufferAttribute(r,A),y.fromBufferAttribute(r,L),p.sub(h),f.sub(h),_.sub(u),y.sub(u);let B=1/(_.x*y.y-y.x*_.y);isFinite(B)&&(d.copy(p).multiplyScalar(y.y).addScaledVector(f,-_.y).multiplyScalar(B),x.copy(f).multiplyScalar(_.x).addScaledVector(p,-y.x).multiplyScalar(B),o[I].add(d),o[A].add(d),o[L].add(d),l[I].add(x),l[A].add(x),l[L].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,A=T.length;I<A;++I){let L=T[I],B=L.start,N=L.count;for(let F=B,V=Math.min(e.count,B+N);F<V;F+=3)M(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new U,E=new U,m=new U,g=new U;function b(I){m.fromBufferAttribute(s,I),g.copy(m);let A=o[I];v.copy(A),v.sub(m.multiplyScalar(m.dot(A))).normalize(),v.lengthSq()===0&&(Math.abs(g.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(g,v).normalize()),E.crossVectors(g,A);let B=E.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,B)}for(let I=0,A=i.count;I<A;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new di(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,p=new U;if(e)for(let f=0,u=e.count;f<u;f+=3){let _=e.getX(f+0),y=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,d),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,d),o.add(h),l.add(h),c.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ci.fromBufferAttribute(e,t),Ci.normalize(),e.setXYZ(t,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,f=new c.constructor(l.length*h),u=0,_=0;for(let y=0,d=l.length;y<d;y++){o.isInterleavedBufferAttribute?u=l[y]*o.data.stride+o.offset:u=l[y]*h;for(let x=0;x<h;x++)f[_++]=c[u++]}return new di(f,h,p)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let f=c[h],u=e(f,i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let u=c[p];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let f=0,u=p.length;f<u;f++)h.push(p[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sh=new U,X0=new U,q0=new st,ui=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Sh.subVectors(i,t).cross(X0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||q0.getNormalMatrix(e),s=this.coplanarPoint(Sh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Y0=0,rs=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=Pr,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qh,this.blendDst=Yh,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sl,this.stencilZFail=sl,this.stencilZPass=sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ui().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new fe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ts=new U,Th=new U,Uo=new U,Fo=new U,Ma=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Th.copy(e).add(t).multiplyScalar(.5),Uo.copy(t).sub(e).normalize(),Fo.copy(this.origin).sub(Th);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Uo),o=Fo.dot(this.direction),l=-Fo.dot(Uo),c=Fo.lengthSq(),h=Math.abs(1-a*a),p,f,u,_;if(h>0)if(p=a*l-o,f=a*o-l,_=r*h,p>=0)if(f>=-_)if(f<=_){let y=1/h;p*=y,f*=y,u=p*(p+a*f+2*o)+f*(a*p+f+2*l)+c}else f=r,p=Math.max(0,-(a*f+o)),u=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(a*f+o)),u=-p*p+f*(f+2*l)+c;else f<=-_?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c):f<=_?(p=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),u=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Th).addScaledVector(Uo,f),u}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let i=ts.dot(this.direction),s=ts.dot(ts)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(o=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=e.x-a.x,f=e.y-a.y,u=e.z-a.z,_=t.x-a.x,y=t.y-a.y,d=t.z-a.z,x=i.x-a.x,M=i.y-a.y,T=i.z-a.z,v=Math.abs(l),E=Math.abs(c),m=Math.abs(h),g,b,I,A,L,B,N,F,V,J,G,K;if(v>=E&&v>=m?(I=l,B=p,V=_,K=x,l>=0?(g=c,b=h,A=f,L=u,N=y,F=d,J=M,G=T):(g=h,b=c,A=u,L=f,N=d,F=y,J=T,G=M)):E>=m?(I=c,B=f,V=y,K=M,c>=0?(g=h,b=l,A=u,L=p,N=d,F=_,J=T,G=x):(g=l,b=h,A=p,L=u,N=_,F=d,J=x,G=T)):(I=h,B=u,V=d,K=T,h>=0?(g=l,b=c,A=p,L=f,N=_,F=y,J=x,G=M):(g=c,b=l,A=f,L=p,N=y,F=_,J=M,G=x)),I===0)return null;let q=g/I,Y=b/I,he=1/I,ye=A-q*B,Fe=L-Y*B,j=N-q*V,Me=F-Y*V,Ee=J-q*K,Ge=G-Y*K,Te=Ee*Me-Ge*j,Be=ye*Ge-Fe*Ee,It=j*Fe-Me*ye;if(s){if(Te<0||Be<0||It<0)return null}else if((Te<0||Be<0||It<0)&&(Te>0||Be>0||It>0))return null;let Xe=Te+Be+It;if(Xe===0)return null;let lt=he*(Te*B+Be*V+It*K);return(Xe>0?lt<0:lt>0)?null:this.at(lt/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class extends rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bu=new gt,Vs=new Ma,Oo=new ss,zu=new U,ko=new U,Bo=new U,zo=new U,Gu=new U,Vu=new U,Hu=new U,Go=new fe,Vo=new fe,Ho=new fe,wh=new Ot,Wo=new Ot,Wu=new U,Xo=new U,P=class extends Ln{constructor(e=new Yt,t=new tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Wo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let p=l[c];p!==0&&(wh.fromBufferAttribute(a[c],t),o?Wo.addScaledVector(wh,p):Wo.addScaledVector(wh.sub(i),p))}i.add(Wo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(r),Vs.copy(e.ray).recast(e.near),!(Oo.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(Oo,zu)===null||Vs.origin.distanceToSquared(zu)>(e.far-e.near)**2))&&(Bu.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(Bu),!(i.boundingBox!==null&&Vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=f.length;_<y;_++){let d=f[_],x=a[d.materialIndex],M=Math.max(d.start,u.start),T=Math.min(o.count,Math.min(d.start+d.count,u.start+u.count));for(let v=M,E=T;v<E;v+=3){let m=o.getX(v),g=o.getX(v+1),b=o.getX(v+2);s=qo(this,x,e,i,c,h,p,m,g,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let _=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let d=_,x=y;d<x;d+=3){let M=o.getX(d),T=o.getX(d+1),v=o.getX(d+2);s=qo(this,a,e,i,c,h,p,M,T,v),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=f.length;_<y;_++){let d=f[_],x=a[d.materialIndex],M=Math.max(d.start,u.start),T=Math.min(l.count,Math.min(d.start+d.count,u.start+u.count));for(let v=M,E=T;v<E;v+=3){let m=v,g=v+1,b=v+2;s=qo(this,x,e,i,c,h,p,m,g,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let _=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let d=_,x=y;d<x;d+=3){let M=d,T=d+1,v=d+2;s=qo(this,a,e,i,c,h,p,M,T,v),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function Z0(n,e,t,i,s,r,a,o){let l;if(e.side===cn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ts,o),l===null)return null;Xo.copy(o),Xo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Xo);return c<t.near||c>t.far?null:{distance:c,point:Xo.clone(),object:n}}function qo(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,ko),n.getVertexAttribute("position",l,Bo),n.getVertexAttribute("position",c,zo);let h=Z0(n,e,t,i,ko,Bo,zo,Wu);if(h){let p=new U;xa.getBarycoord(Wu,ko,Bo,zo,p),s&&(n.getVertexAttribute("uv",o,Go),n.getVertexAttribute("uv",l,Vo),n.getVertexAttribute("uv",c,Ho),h.uv=new fe().addScaledVector(Go,p.x).addScaledVector(Vo,p.y).addScaledVector(Ho,p.z)),r&&(n.getVertexAttribute("uv1",o,Go),n.getVertexAttribute("uv1",l,Vo),n.getVertexAttribute("uv1",c,Ho),h.uv1=new fe().addScaledVector(Go,p.x).addScaledVector(Vo,p.y).addScaledVector(Ho,p.z)),a&&(n.getVertexAttribute("normal",o,Gu),n.getVertexAttribute("normal",l,Vu),n.getVertexAttribute("normal",c,Hu),h.normal=new U().addScaledVector(Gu,p.x).addScaledVector(Vu,p.y).addScaledVector(Hu,p.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};xa.getNormal(ko,Bo,zo,f.normal),h.face=f,h.barycoord=p}return h}var va=class extends In{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Wt,h=Wt,p,f){super(null,a,o,l,c,h,s,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ba=class extends di{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new gt,Xu=new gt,Yo=[],qu=new ni,J0=new gt,sa=new P,ra=new ss,Qt=class extends P{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ba(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,J0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ur),qu.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(qu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ur),ra.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(ra)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(sa.geometry=this.geometry,sa.material=this.material,sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ra.copy(this.boundingSphere),ra.applyMatrix4(i),e.ray.intersectsSphere(ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),Xu.multiplyMatrices(i,ur),sa.matrixWorld=Xu,sa.raycast(e,Yo);for(let a=0,o=Yo.length;a<o;a++){let l=Yo[a];l.instanceId=r,l.object=this,t.push(l)}Yo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ba(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new va(new Float32Array(s*this.count),s,this.count,Hl,Kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hs=new ss,K0=new fe(.5,.5),Zo=new U,Ms=class{constructor(e=new ui,t=new ui,i=new ui,s=new ui,r=new ui,a=new ui){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ti,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],f=r[6],u=r[7],_=r[8],y=r[9],d=r[10],x=r[11],M=r[12],T=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-a,u-h,x-_,E-M).normalize(),s[1].setComponents(c+a,u+h,x+_,E+M).normalize(),s[2].setComponents(c+o,u+p,x+y,E+T).normalize(),s[3].setComponents(c-o,u-p,x-y,E-T).normalize(),i)s[4].setComponents(l,f,d,v).normalize(),s[5].setComponents(c-l,u-f,x-d,E-v).normalize();else if(s[4].setComponents(c-l,u-f,x-d,E-v).normalize(),t===ti)s[5].setComponents(c+l,u+f,x+d,E+v).normalize();else if(t===_r)s[5].setComponents(l,f,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){Hs.center.set(0,0,0);let t=K0.distanceTo(e.center);return Hs.radius=.7071067811865476+t,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Zo.x=s.normal.x>0?e.max.x:e.min.x,Zo.y=s.normal.y>0?e.max.y:e.min.y,Zo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yu=new gt,_l=class n{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ms),i[s].setFromProjectionMatrix(Yu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ms),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var br=class extends rs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zu=new gt,Nh=new Ma,Jo=new ss,Ko=new U,Sa=class extends Ln{constructor(e=new Yt,t=new br){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;Zu.copy(s).invert(),Nh.copy(e.ray).applyMatrix4(Zu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let _=f,y=u;_<y;_++){let d=c.getX(_);Ko.fromBufferAttribute(p,d),Ju(Ko,d,l,s,e,t,this)}}else{let f=Math.max(0,a.start),u=Math.min(p.count,a.start+a.count);for(let _=f,y=u;_<y;_++)Ko.fromBufferAttribute(p,_),Ju(Ko,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ju(n,e,t,i,s,r,a){let o=Nh.distanceSqToPoint(n);if(o<t){let l=new U;Nh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ta=class extends In{constructor(e=[],t=os,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wa=class extends In{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var as=class extends In{constructor(e,t,i=xi,s,r,a,o=Wt,l=Wt,c,h=Di,p=1){if(h!==Di&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Aa=class extends as{constructor(e,t=xi,i=os,s,r,a=Wt,o=Wt,l,c=Di){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ea=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ln=class n extends Yt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],f=0,u=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(p,2));function _(y,d,x,M,T,v,E,m,g,b,I){let A=v/g,L=E/b,B=v/2,N=E/2,F=m/2,V=g+1,J=b+1,G=0,K=0,q=new U;for(let Y=0;Y<J;Y++){let he=Y*L-N;for(let ye=0;ye<V;ye++){let Fe=ye*A-B;q[y]=Fe*M,q[d]=he*T,q[x]=F,c.push(q.x,q.y,q.z),q[y]=0,q[d]=0,q[x]=m>0?1:-1,h.push(q.x,q.y,q.z),p.push(ye/g),p.push(1-Y/b),G+=1}}for(let Y=0;Y<b;Y++)for(let he=0;he<g;he++){let ye=f+he+V*Y,Fe=f+he+V*(Y+1),j=f+(he+1)+V*(Y+1),Me=f+(he+1)+V*Y;l.push(ye,Fe,Me),l.push(Fe,j,Me),K+=6}o.addGroup(u,K,I),u+=K,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Sr=class n extends Yt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,p=Math.PI/2*e,f=t,u=2*p+f,_=i*2+r,y=s+1,d=new U,x=new U;for(let M=0;M<=_;M++){let T=0,v=0,E=0,m=0;if(M<=i){let I=M/i,A=I*Math.PI/2;v=-h-e*Math.cos(A),E=e*Math.sin(A),m=-e*Math.cos(A),T=I*p}else if(M<=i+r){let I=(M-i)/r;v=-h+I*t,E=e,m=0,T=p+I*f}else{let I=(M-i-r)/i,A=I*Math.PI/2;v=h+e*Math.sin(A),E=e*Math.cos(A),m=e*Math.sin(A),T=p+f+I*p}let g=Math.max(0,Math.min(1,T/u)),b=0;M===0?b=-.5/s:M===_&&(b=.5/s);for(let I=0;I<=s;I++){let A=I/s,L=A*Math.PI*2,B=Math.sin(L),N=Math.cos(L);x.x=-E*N,x.y=v,x.z=E*B,o.push(x.x,x.y,x.z),d.set(-E*N,m,E*B),d.normalize(),l.push(d.x,d.y,d.z),c.push(A+b,g)}if(M>0){let I=(M-1)*y;for(let A=0;A<s;A++){let L=I+A,B=I+A+1,N=M*y+A,F=M*y+A+1;a.push(L,B,N),a.push(B,F,N)}}}this.setIndex(a),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Et=class n extends Yt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,h=new fe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=t;p++,f+=3){let u=i+p/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pe=class n extends Yt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],f=[],u=[],_=0,y=[],d=i/2,x=0;M(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(u,2));function M(){let v=new U,E=new U,m=0,g=(t-e)/i;for(let b=0;b<=r;b++){let I=[],A=b/r,L=A*(t-e)+e;for(let B=0;B<=s;B++){let N=B/s,F=N*l+o,V=Math.sin(F),J=Math.cos(F);E.x=L*V,E.y=-A*i+d,E.z=L*J,p.push(E.x,E.y,E.z),v.set(V,g,J).normalize(),f.push(v.x,v.y,v.z),u.push(N,1-A),I.push(_++)}y.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let A=y[I][b],L=y[I+1][b],B=y[I+1][b+1],N=y[I][b+1];(e>0||I!==0)&&(h.push(A,L,N),m+=3),(t>0||I!==r-1)&&(h.push(L,B,N),m+=3)}c.addGroup(x,m,0),x+=m}function T(v){let E=_,m=new fe,g=new U,b=0,I=v===!0?e:t,A=v===!0?1:-1;for(let B=1;B<=s;B++)p.push(0,d*A,0),f.push(0,A,0),u.push(.5,.5),_++;let L=_;for(let B=0;B<=s;B++){let F=B/s*l+o,V=Math.cos(F),J=Math.sin(F);g.x=I*J,g.y=d*A,g.z=I*V,p.push(g.x,g.y,g.z),f.push(0,A,0),m.x=V*.5+.5,m.y=J*.5*A+.5,u.push(m.x,m.y),_++}for(let B=0;B<s;B++){let N=E+B,F=L+B;v===!0?h.push(F,F+1,N):h.push(F+1,F,N),b+=3}c.addGroup(x,b,v===!0?1:2),x+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pt=class n extends Pe{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ca=class n extends Yt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let T=new U,v=new U,E=new U;for(let m=0;m<t.length;m+=3)u(t[m+0],T),u(t[m+1],v),u(t[m+2],E),l(T,v,E,M)}function l(M,T,v,E){let m=E+1,g=[];for(let b=0;b<=m;b++){g[b]=[];let I=M.clone().lerp(v,b/m),A=T.clone().lerp(v,b/m),L=m-b;for(let B=0;B<=L;B++)B===0&&b===m?g[b][B]=I:g[b][B]=I.clone().lerp(A,B/L)}for(let b=0;b<m;b++)for(let I=0;I<2*(m-b)-1;I++){let A=Math.floor(I/2);I%2===0?(f(g[b][A+1]),f(g[b+1][A]),f(g[b][A])):(f(g[b][A+1]),f(g[b+1][A+1]),f(g[b+1][A]))}}function c(M){let T=new U;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(M),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function h(){let M=new U;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];let v=d(M)/2/Math.PI+.5,E=x(M)/Math.PI+.5;a.push(v,1-E)}_(),p()}function p(){for(let M=0;M<a.length;M+=6){let T=a[M+0],v=a[M+2],E=a[M+4],m=Math.max(T,v,E),g=Math.min(T,v,E);m>.9&&g<.1&&(T<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),E<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function u(M,T){let v=M*3;T.x=e[v+0],T.y=e[v+1],T.z=e[v+2]}function _(){let M=new U,T=new U,v=new U,E=new U,m=new fe,g=new fe,b=new fe;for(let I=0,A=0;I<r.length;I+=9,A+=6){M.set(r[I+0],r[I+1],r[I+2]),T.set(r[I+3],r[I+4],r[I+5]),v.set(r[I+6],r[I+7],r[I+8]),m.set(a[A+0],a[A+1]),g.set(a[A+2],a[A+3]),b.set(a[A+4],a[A+5]),E.copy(M).add(T).add(v).divideScalar(3);let L=d(E);y(m,A+0,M,L),y(g,A+2,T,L),y(b,A+4,v,L)}}function y(M,T,v,E){E<0&&M.x===1&&(a[T]=M.x-1),v.x===0&&v.z===0&&(a[T]=E/2/Math.PI+.5)}function d(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},mi=class n extends Ca{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new fe:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,s=[],r=[],a=[],o=new U,l=new gt;for(let u=0;u<=e;u++){let _=u/e;s[u]=this.getTangentAt(_,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(ut(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,_))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(ut(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],u*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Tr=class extends Yn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new fe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*p+this.aX,c=f*p+u*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yl=class extends Tr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gf(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,p){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+p)+(l-o)/p;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Ku=new U,$u=new U,Ah=new gf,Eh=new gf,Ch=new gf,Ml=class extends Yn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:($u.subVectors(s[0],s[1]).add(s[0]),c=$u);let p=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ku.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ku),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(p),u),y=Math.pow(p.distanceToSquared(f),u),d=Math.pow(f.distanceToSquared(h),u);y<1e-4&&(y=1),_<1e-4&&(_=y),d<1e-4&&(d=y),Ah.initNonuniformCatmullRom(c.x,p.x,f.x,h.x,_,y,d),Eh.initNonuniformCatmullRom(c.y,p.y,f.y,h.y,_,y,d),Ch.initNonuniformCatmullRom(c.z,p.z,f.z,h.z,_,y,d)}else this.curveType==="catmullrom"&&(Ah.initCatmullRom(c.x,p.x,f.x,h.x,this.tension),Eh.initCatmullRom(c.y,p.y,f.y,h.y,this.tension),Ch.initCatmullRom(c.z,p.z,f.z,h.z,this.tension));return i.set(Ah.calc(l),Eh.calc(l),Ch.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ju(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function $0(n,e){let t=1-n;return t*t*e}function j0(n,e){return 2*(1-n)*n*e}function Q0(n,e){return n*n*e}function oa(n,e,t,i){return $0(n,e)+j0(n,t)+Q0(n,i)}function em(n,e){let t=1-n;return t*t*t*e}function tm(n,e){let t=1-n;return 3*t*t*n*e}function nm(n,e){return 3*(1-n)*n*n*e}function im(n,e){return n*n*n*e}function la(n,e,t,i,s){return em(n,e)+tm(n,t)+nm(n,i)+im(n,s)}var Ra=class extends Yn{constructor(e=new fe,t=new fe,i=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(la(e,s.x,r.x,a.x,o.x),la(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vl=class extends Yn{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(la(e,s.x,r.x,a.x,o.x),la(e,s.y,r.y,a.y,o.y),la(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pa=class extends Yn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends Yn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends Yn{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(oa(e,s.x,r.x,a.x),oa(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends Yn{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(oa(e,s.x,r.x,a.x),oa(e,s.y,r.y,a.y),oa(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(ju(o,l.x,c.x,h.x,p.x),ju(o,l.y,c.y,h.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},Uh=Object.freeze({__proto__:null,ArcCurve:yl,CatmullRomCurve3:Ml,CubicBezierCurve:Ra,CubicBezierCurve3:vl,EllipseCurve:Tr,LineCurve:Pa,LineCurve3:bl,QuadraticBezierCurve:Ia,QuadraticBezierCurve3:Sl,SplineCurve:La}),Tl=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Uh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Da=class extends Tl{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Pa(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ia(this.currentPoint.clone(),new fe(e,t),new fe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Ra(this.currentPoint.clone(),new fe(e,t),new fe(i,s),new fe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new La(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Tr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Dn=class extends Da{constructor(e){super(e),this.uuid=Dr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Da().fromJSON(s))}return this}};function sm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Yd(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=cm(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,p=l;for(let f=t;f<s;f+=t){let u=n[f],_=n[f+1];u<o&&(o=u),_<l&&(l=_),u>h&&(h=u),_>p&&(p=_)}c=Math.max(h-o,p-l),c=c!==0?32767/c:0}return Na(r,a,t,o,l,c,0),a}function Yd(n,e,t,i,s){let r;if(s===Mm(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Qu(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Qu(a/i|0,n[a],n[a+1],r);return r&&wr(r,r.next)&&(Fa(r),r=r.next),r}function Ws(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(wr(t,t.next)||Ht(t.prev,t,t.next)===0)){if(Fa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Na(n,e,t,i,s,r,a){if(!n)return;!a&&r&&pm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?am(n,i,s,r):rm(n)){e.push(l.i,n.i,c.i),Fa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=om(Ws(n),e),Na(n,e,t,i,s,r,2)):a===2&&lm(n,e,t,i,s,r):Na(Ws(n),e,t,i,s,r,1);break}}}function rm(n){let e=n.prev,t=n,i=n.next;if(Ht(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),p=Math.min(o,l,c),f=Math.max(s,r,a),u=Math.max(o,l,c),_=i.next;for(;_!==e;){if(_.x>=h&&_.x<=f&&_.y>=p&&_.y<=u&&aa(s,o,r,l,a,c,_.x,_.y)&&Ht(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function am(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Ht(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,p=r.y,f=a.y,u=Math.min(o,l,c),_=Math.min(h,p,f),y=Math.max(o,l,c),d=Math.max(h,p,f),x=Fh(u,_,e,t,i),M=Fh(y,d,e,t,i),T=n.prevZ,v=n.nextZ;for(;T&&T.z>=x&&v&&v.z<=M;){if(T.x>=u&&T.x<=y&&T.y>=_&&T.y<=d&&T!==s&&T!==a&&aa(o,h,l,p,c,f,T.x,T.y)&&Ht(T.prev,T,T.next)>=0||(T=T.prevZ,v.x>=u&&v.x<=y&&v.y>=_&&v.y<=d&&v!==s&&v!==a&&aa(o,h,l,p,c,f,v.x,v.y)&&Ht(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;T&&T.z>=x;){if(T.x>=u&&T.x<=y&&T.y>=_&&T.y<=d&&T!==s&&T!==a&&aa(o,h,l,p,c,f,T.x,T.y)&&Ht(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;v&&v.z<=M;){if(v.x>=u&&v.x<=y&&v.y>=_&&v.y<=d&&v!==s&&v!==a&&aa(o,h,l,p,c,f,v.x,v.y)&&Ht(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function om(n,e){let t=n;do{let i=t.prev,s=t.next.next;!wr(i,s)&&Jd(i,t,t.next,s)&&Ua(i,s)&&Ua(s,i)&&(e.push(i.i,t.i,s.i),Fa(t),Fa(t.next),t=n=s),t=t.next}while(t!==n);return Ws(t)}function lm(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&xm(a,o)){let l=Kd(a,o);a=Ws(a,a.next),l=Ws(l,l.next),Na(a,e,t,i,s,r,0),Na(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function cm(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Yd(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(gm(c))}s.sort(hm);for(let r=0;r<s.length;r++)t=fm(s[r],t);return t}function hm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function fm(n,e){let t=um(n,e);if(!t)return e;let i=Kd(t,n);return Ws(i,i.next),Ws(t,t.next)}function um(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(wr(n,t))return t;do{if(wr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Zd(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let p=Math.abs(s-t.y)/(i-t.x);Ua(t,n)&&(p<h||p===h&&(t.x>a.x||t.x===a.x&&dm(a,t)))&&(a=t,h=p)}t=t.next}while(t!==o);return a}function dm(n,e){return Ht(n.prev,n,e.prev)<0&&Ht(e.next,n,n.next)<0}function pm(n,e,t,i){let s=n;do s.z===0&&(s.z=Fh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,mm(s)}function mm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Fh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function gm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Zd(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function aa(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Zd(n,e,t,i,s,r,a,o)}function xm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!_m(n,e)&&(Ua(n,e)&&Ua(e,n)&&ym(n,e)&&(Ht(n.prev,n,e.prev)||Ht(n,e.prev,e))||wr(n,e)&&Ht(n.prev,n,n.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function wr(n,e){return n.x===e.x&&n.y===e.y}function Jd(n,e,t,i){let s=jo(Ht(n,e,t)),r=jo(Ht(n,e,i)),a=jo(Ht(t,i,n)),o=jo(Ht(t,i,e));return!!(s!==r&&a!==o||s===0&&$o(n,t,e)||r===0&&$o(n,i,e)||a===0&&$o(t,n,i)||o===0&&$o(t,e,i))}function $o(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function jo(n){return n>0?1:n<0?-1:0}function _m(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Jd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ua(n,e){return Ht(n.prev,n,n.next)<0?Ht(n,e,n.next)>=0&&Ht(n,n.prev,e)>=0:Ht(n,e,n.prev)<0||Ht(n,n.next,e)<0}function ym(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Kd(n,e){let t=Oh(n.i,n.x,n.y),i=Oh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Qu(n,e,t,i){let s=Oh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Fa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Oh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mm(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var kh=class{static triangulate(e,t,i=2){return sm(e,t,i)}},Li=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];ed(e),td(i,e);let a=e.length;t.forEach(ed);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,td(i,t[l]);let o=kh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ed(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function td(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ui=class n extends Yt{constructor(e=new Dn([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ot(s,3)),this.setAttribute("uv",new ot(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:u-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:vm,T,v=!1,E,m,g,b;if(x){T=x.getSpacedPoints(h),v=!0,f=!1;let se=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(h,se),m=new U,g=new U,b=new U}f||(d=0,u=0,_=0,y=0);let I=o.extractPoints(c),A=I.shape,L=I.holes;!Li.isClockWise(A)&&(A=A.reverse());for(let se=0,ge=L.length;se<ge;se++){let de=L[se];Li.isClockWise(de)&&(L[se]=de.reverse())}function N(se){let de=10000000000000001e-36,Ne=se[0];for(let we=1;we<=se.length;we++){let at=we%se.length,We=se[at],dt=We.x-Ne.x,_t=We.y-Ne.y,Tt=dt*dt+_t*_t,k=Math.max(Math.abs(We.x),Math.abs(We.y),Math.abs(Ne.x),Math.abs(Ne.y)),Kt=de*k*k;if(Tt<=Kt){se.splice(at,1),we--;continue}Ne=We}}N(A),L.forEach(N);let F=L.length,V=A;for(let se=0;se<F;se++){let ge=L[se];A=A.concat(ge)}function J(se,ge,de){return ge||Ke("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(ge,de)}let G=A.length;function K(se,ge,de){let Ne,we,at,We=se.x-ge.x,dt=se.y-ge.y,_t=de.x-se.x,Tt=de.y-se.y,k=We*We+dt*dt,Kt=We*Tt-dt*_t;if(Math.abs(Kt)>Number.EPSILON){let pt=Math.sqrt(k),Lt=Math.sqrt(_t*_t+Tt*Tt),pe=ge.x-dt/pt,Xt=ge.y+We/pt,Ze=de.x-Tt/Lt,it=de.y+_t/Lt,R=((Ze-pe)*Tt-(it-Xt)*_t)/(We*Tt-dt*_t);Ne=pe+We*R-se.x,we=Xt+dt*R-se.y;let S=Ne*Ne+we*we;if(S<=2)return new fe(Ne,we);at=Math.sqrt(S/2)}else{let pt=!1;We>Number.EPSILON?_t>Number.EPSILON&&(pt=!0):We<-Number.EPSILON?_t<-Number.EPSILON&&(pt=!0):Math.sign(dt)===Math.sign(Tt)&&(pt=!0),pt?(Ne=-dt,we=We,at=Math.sqrt(k)):(Ne=We,we=dt,at=Math.sqrt(k/2))}return new fe(Ne/at,we/at)}let q=[];for(let se=0,ge=V.length,de=ge-1,Ne=se+1;se<ge;se++,de++,Ne++)de===ge&&(de=0),Ne===ge&&(Ne=0),q[se]=K(V[se],V[de],V[Ne]);let Y=[],he,ye=q.concat();for(let se=0,ge=F;se<ge;se++){let de=L[se];he=[];for(let Ne=0,we=de.length,at=we-1,We=Ne+1;Ne<we;Ne++,at++,We++)at===we&&(at=0),We===we&&(We=0),he[Ne]=K(de[Ne],de[at],de[We]);Y.push(he),ye=ye.concat(he)}let Fe;if(d===0)Fe=Li.triangulateShape(V,L);else{let se=[],ge=[];for(let de=0;de<d;de++){let Ne=de/d,we=u*Math.cos(Ne*Math.PI/2),at=_*Math.sin(Ne*Math.PI/2)+y;for(let We=0,dt=V.length;We<dt;We++){let _t=J(V[We],q[We],at);Be(_t.x,_t.y,-we),Ne===0&&se.push(_t)}for(let We=0,dt=F;We<dt;We++){let _t=L[We];he=Y[We];let Tt=[];for(let k=0,Kt=_t.length;k<Kt;k++){let pt=J(_t[k],he[k],at);Be(pt.x,pt.y,-we),Ne===0&&Tt.push(pt)}Ne===0&&ge.push(Tt)}}Fe=Li.triangulateShape(se,ge)}let j=Fe.length,Me=_+y;for(let se=0;se<G;se++){let ge=f?J(A[se],ye[se],Me):A[se];v?(g.copy(E.normals[0]).multiplyScalar(ge.x),m.copy(E.binormals[0]).multiplyScalar(ge.y),b.copy(T[0]).add(g).add(m),Be(b.x,b.y,b.z)):Be(ge.x,ge.y,0)}for(let se=1;se<=h;se++)for(let ge=0;ge<G;ge++){let de=f?J(A[ge],ye[ge],Me):A[ge];v?(g.copy(E.normals[se]).multiplyScalar(de.x),m.copy(E.binormals[se]).multiplyScalar(de.y),b.copy(T[se]).add(g).add(m),Be(b.x,b.y,b.z)):Be(de.x,de.y,p/h*se)}for(let se=d-1;se>=0;se--){let ge=se/d,de=u*Math.cos(ge*Math.PI/2),Ne=_*Math.sin(ge*Math.PI/2)+y;for(let we=0,at=V.length;we<at;we++){let We=J(V[we],q[we],Ne);Be(We.x,We.y,p+de)}for(let we=0,at=L.length;we<at;we++){let We=L[we];he=Y[we];for(let dt=0,_t=We.length;dt<_t;dt++){let Tt=J(We[dt],he[dt],Ne);v?Be(Tt.x,Tt.y+T[h-1].y,T[h-1].x+de):Be(Tt.x,Tt.y,p+de)}}}Ee(),Ge();function Ee(){let se=s.length/3;if(f){let ge=0,de=G*ge;for(let Ne=0;Ne<j;Ne++){let we=Fe[Ne];It(we[2]+de,we[1]+de,we[0]+de)}ge=h+d*2,de=G*ge;for(let Ne=0;Ne<j;Ne++){let we=Fe[Ne];It(we[0]+de,we[1]+de,we[2]+de)}}else{for(let ge=0;ge<j;ge++){let de=Fe[ge];It(de[2],de[1],de[0])}for(let ge=0;ge<j;ge++){let de=Fe[ge];It(de[0]+G*h,de[1]+G*h,de[2]+G*h)}}i.addGroup(se,s.length/3-se,0)}function Ge(){let se=s.length/3,ge=0;Te(V,ge),ge+=V.length;for(let de=0,Ne=L.length;de<Ne;de++){let we=L[de];Te(we,ge),ge+=we.length}i.addGroup(se,s.length/3-se,1)}function Te(se,ge){let de=se.length;for(;--de>=0;){let Ne=de,we=de-1;we<0&&(we=se.length-1);for(let at=0,We=h+d*2;at<We;at++){let dt=G*at,_t=G*(at+1),Tt=ge+Ne+dt,k=ge+we+dt,Kt=ge+we+_t,pt=ge+Ne+_t;Xe(Tt,k,Kt,pt)}}}function Be(se,ge,de){l.push(se),l.push(ge),l.push(de)}function It(se,ge,de){lt(se),lt(ge),lt(de);let Ne=s.length/3,we=M.generateTopUV(i,s,Ne-3,Ne-2,Ne-1);xt(we[0]),xt(we[1]),xt(we[2])}function Xe(se,ge,de,Ne){lt(se),lt(ge),lt(Ne),lt(ge),lt(de),lt(Ne);let we=s.length/3,at=M.generateSideWallUV(i,s,we-6,we-3,we-2,we-1);xt(at[0]),xt(at[1]),xt(at[3]),xt(at[1]),xt(at[2]),xt(at[3])}function lt(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function xt(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return bm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Uh[s.type]().fromJSON(s)),new n(i,e.options)}},vm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new fe(r,a),new fe(o,l),new fe(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],p=e[i*3+2],f=e[s*3],u=e[s*3+1],_=e[s*3+2],y=e[r*3],d=e[r*3+1],x=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new fe(a,1-l),new fe(c,1-p),new fe(f,1-_),new fe(y,1-x)]:[new fe(o,1-l),new fe(h,1-p),new fe(u,1-_),new fe(d,1-x)]}};function bm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Oa=class n extends Yt{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,p=new U,f=new fe,u=new U,_=new U,y=new U,d=0,x=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:d=e[M+1].x-e[M].x,x=e[M+1].y-e[M].y,u.x=x*1,u.y=-d,u.z=x*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:d=e[M+1].x-e[M].x,x=e[M+1].y-e[M].y,u.x=x*1,u.y=-d,u.z=x*0,_.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(_)}for(let M=0;M<=t;M++){let T=i+M*h*s,v=Math.sin(T),E=Math.cos(T);for(let m=0;m<=e.length-1;m++){p.x=e[m].x*v,p.y=e[m].y,p.z=e[m].x*E,a.push(p.x,p.y,p.z),f.x=M/t,f.y=m/(e.length-1),o.push(f.x,f.y);let g=l[3*m+0]*v,b=l[3*m+1],I=l[3*m+0]*E;c.push(g,b,I)}}for(let M=0;M<t;M++)for(let T=0;T<e.length-1;T++){let v=T+M*e.length,E=v,m=v+e.length,g=v+e.length+1,b=v+1;r.push(E,m,b),r.push(g,b,m)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ar=class n extends Ca{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},rt=class n extends Yt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,p=e/o,f=t/l,u=[],_=[],y=[],d=[];for(let x=0;x<h;x++){let M=x*f-a;for(let T=0;T<c;T++){let v=T*p-r;_.push(v,-M,0),y.push(0,0,1),d.push(T/o),d.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<o;M++){let T=M+c*x,v=M+c*(x+1),E=M+1+c*(x+1),m=M+1+c*x;u.push(T,v,m),u.push(v,E,m)}this.setIndex(u),this.setAttribute("position",new ot(_,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Fi=class n extends Yt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],p=e,f=(t-e)/s,u=new U,_=new fe;for(let y=0;y<=s;y++){for(let d=0;d<=i;d++){let x=r+d/i*a;u.x=p*Math.cos(x),u.y=p*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),_.x=(u.x/t+1)/2,_.y=(u.y/t+1)/2,h.push(_.x,_.y)}p+=f}for(let y=0;y<s;y++){let d=y*(i+1);for(let x=0;x<i;x++){let M=x+d,T=M,v=M+i+1,E=M+i+2,m=M+1;o.push(T,v,m),o.push(v,E,m)}}this.setIndex(o),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Xs=class n extends Yt{constructor(e=new Dn([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(r,3)),this.setAttribute("uv",new ot(a,2));function c(h){let p=s.length/3,f=h.extractPoints(t),u=f.shape,_=f.holes;Li.isClockWise(u)===!1&&(u=u.reverse());for(let d=0,x=_.length;d<x;d++){let M=_[d];Li.isClockWise(M)===!0&&(_[d]=M.reverse())}let y=Li.triangulateShape(u,_);for(let d=0,x=_.length;d<x;d++){let M=_[d];u=u.concat(M)}for(let d=0,x=u.length;d<x;d++){let M=u[d];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let d=0,x=y.length;d<x;d++){let M=y[d],T=M[0]+p,v=M[1]+p,E=M[2]+p;i.push(T,v,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Sm(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Sm(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Ye=class n extends Yt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new U,f=new U,u=[],_=[],y=[],d=[];for(let x=0;x<=i;x++){let M=[],T=x/i,v=a+T*o,E=e*Math.cos(v),m=Math.sqrt(e*e-E*E),g=0;x===0&&a===0?g=.5/t:x===i&&l===Math.PI&&(g=-.5/t);for(let b=0;b<=t;b++){let I=b/t,A=s+I*r;p.x=-m*Math.cos(A),p.y=E,p.z=m*Math.sin(A),_.push(p.x,p.y,p.z),f.copy(p).normalize(),y.push(f.x,f.y,f.z),d.push(I+g,1-T),M.push(c++)}h.push(M)}for(let x=0;x<i;x++)for(let M=0;M<t;M++){let T=h[x][M+1],v=h[x][M],E=h[x+1][M],m=h[x+1][M+1];(x!==0||a>0)&&u.push(T,v,m),(x!==i-1||l<Math.PI)&&u.push(v,E,m)}this.setIndex(u),this.setAttribute("position",new ot(_,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ct=class n extends Yt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],p=[],f=new U,u=new U,_=new U;for(let y=0;y<=i;y++){let d=a+y/i*o;for(let x=0;x<=s;x++){let M=x/s*r;u.x=(e+t*Math.cos(d))*Math.cos(M),u.y=(e+t*Math.cos(d))*Math.sin(M),u.z=t*Math.sin(d),c.push(u.x,u.y,u.z),f.x=e*Math.cos(M),f.y=e*Math.sin(M),_.subVectors(u,f).normalize(),h.push(_.x,_.y,_.z),p.push(x/s),p.push(y/i)}}for(let y=1;y<=i;y++)for(let d=1;d<=s;d++){let x=(s+1)*y+d-1,M=(s+1)*(y-1)+d-1,T=(s+1)*(y-1)+d,v=(s+1)*y+d;l.push(x,M,v),l.push(M,T,v)}this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function $s(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(nd(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(nd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function bn(n){let e={};for(let t=0;t<n.length;t++){let i=$s(n[t]);for(let s in i)e[s]=i[s]}return e}function nd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Tm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function xf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var $d={clone:$s,merge:bn},wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends rs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wm,this.fragmentShader=Am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=Tm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Je().setHex(s.value);break;case"v2":this.uniforms[i].value=new fe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[i].value=new st().fromArray(s.value);break;case"m4":this.uniforms[i].value=new gt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wl=class extends Zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vn=class extends rs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sc,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Al=class extends rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},El=class extends rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Qo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var vs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cl=class extends vs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lh:r=e,o=2*t-i;break;case Dh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Lh:a=e,l=2*i-t;break;case Dh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,u=this._weightNext,_=(i-t)/(s-t),y=_*_,d=y*_,x=-f*d+2*f*y-f*_,M=(1+f)*d+(-1.5-2*f)*y+(-.5+f)*_+1,T=(-1-u)*d+(1.5+u)*y+.5*_,v=u*d-u*y;for(let E=0;E!==o;++E)r[E]=x*a[h+E]+M*a[c+E]+T*a[l+E]+v*a[p+E];return r}},Rl=class extends vs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),p=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*p+a[l+f]*h;return r}},Pl=class extends vs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Il=class extends vs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let _=(i-t)/(s-t),y=1-_;for(let d=0;d!==o;++d)r[d]=a[c+d]*y+a[l+d]*_;return r}let f=o*2,u=e-1;for(let _=0;_!==o;++_){let y=a[c+_],d=a[l+_],x=u*f+_*2,M=p[x],T=p[x+1],v=e*f+_*2,E=h[v],m=h[v+1],g=Cm(i,t,M,E,s);r[_]=jd(g,y,T,m,d)}return r}};function jd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Em(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Cm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=jd(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Em(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Jn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dr(t,this.TimeBufferType),this.values=dr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:dr(e.times,Array),values:dr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Qo(e.settings)&&(i.settings={inTangents:dr(e.settings.inTangents,Array),outTangents:dr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Il(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ca:t=this.InterpolantFactoryMethodDiscrete;break;case dl:t=this.InterpolantFactoryMethodLinear;break;case il:t=this.InterpolantFactoryMethodSmooth;break;case Ph:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return et("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ca;case this.InterpolantFactoryMethodLinear:return dl;case this.InterpolantFactoryMethodSmooth:return il;case this.InterpolantFactoryMethodBezier:return Ph}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Qo(this.settings)&&(id(this.settings.inTangents,e),id(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Qo(this.settings)&&(sd(this.settings.inTangents,e),sd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&E0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===il,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,f=p-i,u=p+i;for(let _=0;_!==i;++_){let y=t[p+_];if(y!==t[f+_]||y!==t[u+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,f=a*i;for(let u=0;u!==i;++u)t[f+u]=t[p+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Qo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function id(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function sd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=dl;var bs=class extends Jn{constructor(e,t,i){super(e,t,i)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=ca;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}};Ll.prototype.ValueTypeName="color";var Dl=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}};Dl.prototype.ValueTypeName="number";var Nl=class extends vs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Xn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ka=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}};ka.prototype.ValueTypeName="quaternion";ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends Jn{constructor(e,t,i){super(e,t,i)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=ca;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}};Ul.prototype.ValueTypeName="vector";var Fl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){let u=c[p],_=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qd=new Fl,Ol=class{constructor(e){this.manager=e!==void 0?e:Qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=class extends Ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ba=class extends Er{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Rh=new gt,rd=new U,ad=new U,za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rd.setFromMatrixPosition(e.matrixWorld),t.position.copy(rd),ad.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ad),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Rh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Rh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===_r||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},el=new U,tl=new Xn,Ri=new U,Ga=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(el,tl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,tl,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(el,tl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,tl,Ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ys=new U,od=new fe,ld=new fe,Mn=class extends Ga{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ih*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pl*2*Math.atan(Math.tan(ih*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,od,ld),t.subVectors(ld,od)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ih*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Bh=class extends za{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}},gi=class extends Er{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Bh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Va=class extends Ga{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zh=class extends za{constructor(){super(new Va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ha=class extends Er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new zh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var pr=-90,mr=1,Cr=class extends Ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(pr,mr,e,t);s.layers=this.layers,this.add(s);let r=new Mn(pr,mr,e,t);r.layers=this.layers,this.add(r);let a=new Mn(pr,mr,e,t);a.layers=this.layers,this.add(a);let o=new Mn(pr,mr,e,t);o.layers=this.layers,this.add(o);let l=new Mn(pr,mr,e,t);l.layers=this.layers,this.add(l);let c=new Mn(pr,mr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,f,u),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},kl=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _f="\\[\\]\\.:\\/",Rm=new RegExp("["+_f+"]","g"),yf="[^"+_f+"]",Pm="[^"+_f.replace("\\.","")+"]",Im=/((?:WC+[\/:])*)/.source.replace("WC",yf),Lm=/(WCOD+)?/.source.replace("WCOD",Pm),Dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yf),Nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yf),Um=new RegExp("^"+Im+Lm+Dm+Nm+"$"),Fm=["material","materials","bones","map"],nl=["__proto__","constructor","prototype"],Gh=class{constructor(e,t,i){let s=i||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rm,"")}static parseTrackName(e){let t=Um.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Fm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(nl.includes(i)||nl.includes(t.objectIndex)||nl.includes(s)||nl.includes(r)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Gh;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lv=new Float32Array(1);var Vh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Mf(n,e,t,i){let s=Om(i);switch(t){case lf:return n*e;case Hl:return n*e/s.components*s.byteLength;case Wl:return n*e/s.components*s.byteLength;case As:return n*e*2/s.components*s.byteLength;case Xl:return n*e*2/s.components*s.byteLength;case cf:return n*e*3/s.components*s.byteLength;case yi:return n*e*4/s.components*s.byteLength;case ql:return n*e*4/s.components*s.byteLength;case Ya:case Za:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ja:case Ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zl:case Kl:return Math.max(n,16)*Math.max(e,8)/4;case Yl:case Jl:return Math.max(n,8)*Math.max(e,8)/2;case $l:case jl:case ec:case tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ql:case $a:case nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ac:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case lc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case cc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case dc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case gc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xc:case _c:case yc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Mc:case vc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ja:case bc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Om(n){switch(n){case Bn:case sf:return{byteLength:1,components:1};case Lr:case rf:case _i:return{byteLength:2,components:1};case Gl:case Vl:return{byteLength:2,components:4};case xi:case zl:case Kn:return{byteLength:4,components:1};case af:case of:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Bm(n){let e=new WeakMap;function t(l,c){let h=l.array,p=l.usage,f=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,p),l.onUploadCallback();let _;if(h instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=n.HALF_FLOAT;else if(h instanceof Uint16Array)_=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=n.SHORT;else if(h instanceof Uint32Array)_=n.UNSIGNED_INT;else if(h instanceof Int32Array)_=n.INT;else if(h instanceof Int8Array)_=n.BYTE;else if(h instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let p=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,p);else{f.sort(s);let u=0;for(let _=1;_<f.length;_++){let y=f[u],d=f[_];d.start<=y.start+y.count+1?y.count=Math.max(y.count,d.start+d.count-y.start):(++u,f[u]=d)}f.length=u+1;for(let _=0,y=f.length;_<y;_++){let d=f[_];n.bufferSubData(h,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gm=`#ifdef USE_ALPHAHASH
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
#endif`,Vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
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
#endif`,Ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zm=`#ifdef USE_BATCHING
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
#endif`,Jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qm=`#ifdef USE_IRIDESCENCE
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
#endif`,eg=`#ifdef USE_BUMPMAP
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cg=`#define PI 3.141592653589793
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
} // validated`,hg=`vec3 transformedNormal = objectNormal;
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
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ag=`#ifdef USE_GRADIENTMAP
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
}`,Eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ig=`#ifdef USE_ANISOTROPY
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
#endif`,Lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fg=`PhysicalMaterial material;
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
#endif`,Og=`uniform sampler2D dfgLUT;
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
}`,kg=`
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jg=`#if defined( USE_POINTS_UV )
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
#endif`,Kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qg=`#if defined( USE_MORPHCOLORS )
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
#endif`,ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`#ifdef USE_MORPHTARGETS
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
#endif`,nx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ix=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lx=`#ifdef USE_NORMALMAP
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
#endif`,cx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,px=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_x=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tx=`float getShadowMask() {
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
}`,wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cx=`#ifdef USE_SKINNING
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
#endif`,Rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dx=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zx=`uniform sampler2D t2D;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform float backgroundBlurriness;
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`#include <common>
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
}`,qx=`#if DEPTH_PACKING == 3200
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
}`,Yx=`#define DISTANCE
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
}`,Zx=`#define DISTANCE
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`uniform float scale;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,e1=`uniform vec3 diffuse;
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
}`,t1=`#define LAMBERT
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
}`,n1=`#define LAMBERT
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
}`,i1=`#define MATCAP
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
}`,s1=`#define MATCAP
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
}`,r1=`#define NORMAL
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
}`,a1=`#define NORMAL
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
}`,o1=`#define PHONG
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
}`,l1=`#define PHONG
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
}`,c1=`#define STANDARD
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
}`,h1=`#define STANDARD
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
}`,f1=`#define TOON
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
}`,u1=`#define TOON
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
}`,d1=`uniform float size;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 color;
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
}`,x1=`uniform float rotation;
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
}`,_1=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:zm,alphahash_pars_fragment:Gm,alphamap_fragment:Vm,alphamap_pars_fragment:Hm,alphatest_fragment:Wm,alphatest_pars_fragment:Xm,aomap_fragment:qm,aomap_pars_fragment:Ym,batching_pars_vertex:Zm,batching_vertex:Jm,begin_vertex:Km,beginnormal_vertex:$m,bsdfs:jm,iridescence_fragment:Qm,bumpmap_pars_fragment:eg,clipping_planes_fragment:tg,clipping_planes_pars_fragment:ng,clipping_planes_pars_vertex:ig,clipping_planes_vertex:sg,color_fragment:rg,color_pars_fragment:ag,color_pars_vertex:og,color_vertex:lg,common:cg,defaultnormal_vertex:hg,displacementmap_pars_vertex:fg,displacementmap_vertex:ug,emissivemap_fragment:dg,emissivemap_pars_fragment:pg,colorspace_fragment:mg,colorspace_pars_fragment:gg,envmap_fragment:xg,envmap_common_pars_fragment:_g,envmap_pars_fragment:yg,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:Ig,envmap_vertex:vg,fog_vertex:bg,fog_pars_vertex:Sg,fog_fragment:Tg,fog_pars_fragment:wg,gradientmap_pars_fragment:Ag,lightmap_pars_fragment:Eg,lights_lambert_fragment:Cg,lights_lambert_pars_fragment:Rg,lights_pars_begin:Pg,lights_toon_fragment:Lg,lights_toon_pars_fragment:Dg,lights_phong_fragment:Ng,lights_phong_pars_fragment:Ug,lights_physical_fragment:Fg,lights_physical_pars_fragment:Og,lights_fragment_begin:kg,lights_fragment_maps:Bg,lights_fragment_end:zg,lightprobes_pars_fragment:Gg,logdepthbuf_fragment:Vg,logdepthbuf_pars_fragment:Hg,logdepthbuf_pars_vertex:Wg,logdepthbuf_vertex:Xg,map_fragment:qg,map_pars_fragment:Yg,map_particle_fragment:Zg,map_particle_pars_fragment:Jg,metalnessmap_fragment:Kg,metalnessmap_pars_fragment:$g,morphinstance_vertex:jg,morphcolor_vertex:Qg,morphnormal_vertex:ex,morphtarget_pars_vertex:tx,morphtarget_vertex:nx,normal_fragment_begin:ix,normal_fragment_maps:sx,normal_pars_fragment:rx,normal_pars_vertex:ax,normal_vertex:ox,normalmap_pars_fragment:lx,clearcoat_normal_fragment_begin:cx,clearcoat_normal_fragment_maps:hx,clearcoat_pars_fragment:fx,iridescence_pars_fragment:ux,opaque_fragment:dx,packing:px,premultiplied_alpha_fragment:mx,project_vertex:gx,dithering_fragment:xx,dithering_pars_fragment:_x,roughnessmap_fragment:yx,roughnessmap_pars_fragment:Mx,shadowmap_pars_fragment:vx,shadowmap_pars_vertex:bx,shadowmap_vertex:Sx,shadowmask_pars_fragment:Tx,skinbase_vertex:wx,skinning_pars_vertex:Ax,skinning_vertex:Ex,skinnormal_vertex:Cx,specularmap_fragment:Rx,specularmap_pars_fragment:Px,tonemapping_fragment:Ix,tonemapping_pars_fragment:Lx,transmission_fragment:Dx,transmission_pars_fragment:Nx,uv_pars_fragment:Ux,uv_pars_vertex:Fx,uv_vertex:Ox,worldpos_vertex:kx,background_vert:Bx,background_frag:zx,backgroundCube_vert:Gx,backgroundCube_frag:Vx,cube_vert:Hx,cube_frag:Wx,depth_vert:Xx,depth_frag:qx,distance_vert:Yx,distance_frag:Zx,equirect_vert:Jx,equirect_frag:Kx,linedashed_vert:$x,linedashed_frag:jx,meshbasic_vert:Qx,meshbasic_frag:e1,meshlambert_vert:t1,meshlambert_frag:n1,meshmatcap_vert:i1,meshmatcap_frag:s1,meshnormal_vert:r1,meshnormal_frag:a1,meshphong_vert:o1,meshphong_frag:l1,meshphysical_vert:c1,meshphysical_frag:h1,meshtoon_vert:f1,meshtoon_frag:u1,points_vert:d1,points_frag:p1,shadow_vert:m1,shadow_frag:g1,sprite_vert:x1,sprite_frag:_1},to=class extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ta(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ln(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:Ys});r.uniforms.tEquirect.value=t;let a=new P(s,r),o=t.minFilter;return t.minFilter===Js&&(t.minFilter=Pn),new Cr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Ec=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new P(new ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===os||e.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=tp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ep(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ep(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cc(n,e,t){return new to(n,{minFilter:Js,generateMipmaps:e,type:_i,colorSpace:ha,depthBuffer:t})}function Ur(n,e,t){return new Zn({name:n,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:cn,blending:Ys,depthTest:!1,depthWrite:!1})}function ep(n){return Ur(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tp(n){return Ur(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var y1=256,np=256,M1=512,Sf=class{constructor(e){this._cubeMapGenerator=new Ec(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Tc(6/r),16),y1),o=Math.min(2*a,np),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Cc(a,!1,!1),i.texture.minFilter=Pn);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=v1());let f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(p.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===os||e.mapping===ws?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Tc(s),np),M1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function v1(){return Ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ie={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Gi={basic:{uniforms:bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:bn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:bn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Je(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:bn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:bn([Ie.points,Ie.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:bn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:bn([Ie.common,Ie.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:bn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:bn([Ie.sprite,Ie.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:bn([Ie.common,Ie.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:bn([Ie.lights,Ie.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Gi.physical={uniforms:bn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var wc={r:0,b:0,g:0},b1=new gt,bp=new st;bp.set(-1,0,0,0,1,0,0,0,1);function S1(n,e,t,i,s,r){let a=new Je(0),o=s===!0?0:1,l,c,h=null,p=0,f=null,u=new WeakMap,_=null;function y(E){let m=E.isScene===!0?E.background:null;if(m&&m.isTexture){let g=m.mapping;(g===os||g===ws||g===Xa||g===qa)&&E.backgroundBlurriness>0&&m.isPMREMTexture===!1?m=d(E):m=e.get(m)}return m}function d(E){let m=E.background,g=u.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},u.set(E,g));let b=E.backgroundBlurriness;if(g.texture!==m||g.version!==m.pmremVersion||g.blurriness!==b){let I=m.image;if(!(I&&(m.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;_===null&&(_=new Sf(n)),g.renderTarget=_.fromTexture(m,b,g.renderTarget),g.texture!==m&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),m.addEventListener("dispose",g.onTextureDispose),g.texture=m),g.version=m.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function x(E){let m=!1,g=y(E);g===null?T(a,o):g&&g.isColor&&(T(g,1),m=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||m)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(E,m){let g=y(m);g&&g.isCubeTexture?(c===void 0&&(c=new P(new ln(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:$s(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(b1.makeRotationFromEuler(m.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bp),c.material.toneMapped=Mt.getTransfer(g.colorSpace)!==At,(h!==g||p!==g.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,p=g.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new P(new rt(2,2),new Zn({name:"BackgroundMaterial",uniforms:$s(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(g.colorSpace)!==At,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||p!==g.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,p=g.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,m){E.getRGB(wc,xf(n)),t.buffers.color.setClear(wc.r,wc.g,wc.b,m,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(E,m=1){a.set(E),o=m,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,T(a,o)},render:x,addToRenderList:M,dispose:v}}function T1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(L,B,N,F,V){let J=!1,G=p(L,F,N,B);r!==G&&(r=G,c(r.object)),J=u(L,F,N,V),J&&_(L,F,N,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,v(L,B,N,F),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function p(L,B,N,F){let V=F.wireframe===!0,J=i[B.id];J===void 0&&(J={},i[B.id]=J);let G=L.isInstancedMesh===!0?L.id:0,K=J[G];K===void 0&&(K={},J[G]=K);let q=K[N.id];q===void 0&&(q={},K[N.id]=q);let Y=q[V];return Y===void 0&&(Y=f(l()),q[V]=Y),Y}function f(L){let B=[],N=[],F=[];for(let V=0;V<t;V++)B[V]=0,N[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:N,attributeDivisors:F,object:L,attributes:{},index:null}}function u(L,B,N,F){let V=r.attributes,J=B.attributes,G=0,K=N.getAttributes();for(let q in K)if(K[q].location>=0){let he=V[q],ye=J[q];if(ye===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(ye=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(ye=L.instanceColor)),he===void 0||he.attribute!==ye||ye&&he.data!==ye.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function _(L,B,N,F){let V={},J=B.attributes,G=0,K=N.getAttributes();for(let q in K)if(K[q].location>=0){let he=J[q];he===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(he=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(he=L.instanceColor));let ye={};ye.attribute=he,he&&he.data&&(ye.data=he.data),V[q]=ye,G++}r.attributes=V,r.attributesNum=G,r.index=F}function y(){let L=r.newAttributes;for(let B=0,N=L.length;B<N;B++)L[B]=0}function d(L){x(L,0)}function x(L,B){let N=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;N[L]=1,F[L]===0&&(n.enableVertexAttribArray(L),F[L]=1),V[L]!==B&&(n.vertexAttribDivisor(L,B),V[L]=B)}function M(){let L=r.newAttributes,B=r.enabledAttributes;for(let N=0,F=B.length;N<F;N++)B[N]!==L[N]&&(n.disableVertexAttribArray(N),B[N]=0)}function T(L,B,N,F,V,J,G){G===!0?n.vertexAttribIPointer(L,B,N,V,J):n.vertexAttribPointer(L,B,N,F,V,J)}function v(L,B,N,F){y();let V=F.attributes,J=N.getAttributes(),G=B.defaultAttributeValues;for(let K in J){let q=J[K];if(q.location>=0){let Y=V[K];if(Y===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),Y!==void 0){let he=Y.normalized,ye=Y.itemSize,Fe=e.get(Y);if(Fe===void 0)continue;let j=Fe.buffer,Me=Fe.type,Ee=Fe.bytesPerElement,Ge=Me===n.INT||Me===n.UNSIGNED_INT||Y.gpuType===zl;if(Y.isInterleavedBufferAttribute){let Te=Y.data,Be=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,It=Y.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let Xe=0;Xe<q.locationSize;Xe++)x(q.location+Xe,Te.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Xe=0;Xe<q.locationSize;Xe++)d(q.location+Xe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Xe=0;Xe<q.locationSize;Xe++)T(q.location+Xe,ye/q.locationSize,Me,he,Be*Ee,(It+ye/q.locationSize*Xe)*Ee,Ge)}else{if(Y.isInstancedBufferAttribute){for(let Te=0;Te<q.locationSize;Te++)x(q.location+Te,Y.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Te=0;Te<q.locationSize;Te++)d(q.location+Te);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Te=0;Te<q.locationSize;Te++)T(q.location+Te,ye/q.locationSize,Me,he,ye*Ee,ye/q.locationSize*Te*Ee,Ge)}}else if(G!==void 0){let he=G[K];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(q.location,he);break;case 3:n.vertexAttrib3fv(q.location,he);break;case 4:n.vertexAttrib4fv(q.location,he);break;default:n.vertexAttrib1fv(q.location,he)}}}}M()}function E(){I();for(let L in i){let B=i[L];for(let N in B){let F=B[N];for(let V in F){let J=F[V];for(let G in J)h(J[G].object),delete J[G];delete F[V]}}delete i[L]}}function m(L){if(i[L.id]===void 0)return;let B=i[L.id];for(let N in B){let F=B[N];for(let V in F){let J=F[V];for(let G in J)h(J[G].object),delete J[G];delete F[V]}}delete i[L.id]}function g(L){for(let B in i){let N=i[B];for(let F in N){let V=N[F];if(V[L.id]===void 0)continue;let J=V[L.id];for(let G in J)h(J[G].object),delete J[G];delete V[L.id]}}}function b(L){for(let B in i){let N=i[B],F=L.isInstancedMesh===!0?L.id:0,V=N[F];if(V!==void 0){for(let J in V){let G=V[J];for(let K in G)h(G[K].object),delete G[K];delete V[J]}delete N[F],Object.keys(N).length===0&&delete i[B]}}}function I(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:m,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:d,disableUnusedAttributes:M}}function w1(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function A1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==yi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===_i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Bn&&g!==Kn&&!b&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(et("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),m=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:d,maxAttributes:x,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:v,maxSamples:E,samples:m}}function E1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ui,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let u=p.length!==0||f||i!==0||s;return s=f,i=p.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=h(p,f,0)},this.setState=function(p,f,u){let _=p.clippingPlanes,y=p.clipIntersection,d=p.clipShadows,x=n.get(p);if(!s||_===null||_.length===0||r&&!d)r?h(null):c();else{let M=r?0:i,T=M*4,v=x.clippingState||null;l.value=v,v=h(_,f,T,u);for(let E=0;E!==T;++E)v[E]=t[E];x.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,f,u,_){let y=p!==null?p.length:0,d=null;if(y!==0){if(d=l.value,_!==!0||d===null){let x=u+y*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(d===null||d.length<x)&&(d=new Float32Array(x));for(let T=0,v=u;T!==y;++T,v+=4)a.copy(p[T]).applyMatrix4(M,o),a.normal.toArray(d,v),d[v+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,d}}var ip=256,C1=3,R1=20,Sp=256,Tp=16,P1=3,I1=new U,L1=new Je,Rc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ec(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=I1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,_=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(L1));let d=new Cr(i,s,h);return d.position.copy(o),d.update(l,e),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=_,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ip,Tc(e))}_fromTexture(e,t){e.mapping===os||e.mapping===ws?this._setSize(e.image.length===0?ip:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Cc(e,!1,!1),i=Math.log2(e)-C1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Cc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=D1(),this._integrationMaterial=N1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Tp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-P1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Sp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=U1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function D1(){return Ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sp}u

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
	`)}function N1(){return Ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tp}},`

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
	`)}function U1(){return Ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R1}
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
	`)}function F1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Xa||u===qa)if(e.has(f)){let _=e.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let y=new to(_.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,_=u===Xa||u===qa,y=u===os||u===ws;if(_||y){let d=t.get(f),x=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new Rc(n)),d=_?i.fromEquirectangular(f,d):i.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),d.texture;if(d!==void 0)return d.texture;{let M=f.image;return _&&M&&M.height>0||y&&M&&l(M)?(i===null&&(i=new Rc(n)),d=_?i.fromEquirectangular(f):i.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function o(f,u){return u===Xa?f.mapping=os:u===qa&&(f.mapping=ws),f}function l(f){let u=0,_=6;for(let y=0;y<_;y++)f[y]!==void 0&&u++;return u===_}function c(f){let u=f.target;u.removeEventListener("dispose",c);let _=e.get(u);_!==void 0&&(e.delete(u),_.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let _=t.get(u);_!==void 0&&(t.delete(u),_.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function O1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ii("WebGLRenderer: "+i+" extension not supported."),s}}}function k1(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let d in _.attributes)e.remove(_.attributes[d]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(e.remove(y),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(_){let y=_.attributes;for(let d in y)e.update(y[d],n.ARRAY_BUFFER)}function p(_){let y=_.index,d=_.attributes.position,x=0;if(d===void 0)return;let M=y!==null?y.count:d.count-1,T=d.count>=65535?ya:_a,v=new T(Math.ceil(M/3)*6,1),E=v.array;if(y!==null){let g=y.array;x=y.version;for(let b=0,I=0;b<M;b+=3){let A=g[b+0],L=g[b+1],B=g[b+2];E[I++]=A,E[I++]=L,E[I++]=L,E[I++]=B,E[I++]=B,E[I++]=A}}else{x=d.version;for(let g=0,b=0;g<M;g+=3){let I=g+0,A=g+1,L=g+2;E[b++]=I,E[b++]=A,E[b++]=A,E[b++]=L,E[b++]=L,E[b++]=I}}v.version=x;let m=r.get(_);m&&e.remove(m),r.set(_,v)}function f(_){let y=r.get(_);if(y){let d=_.index;d!==null&&y.version<d.version&&p(_)}else p(_);return r.get(_)}function u(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function B1(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){n.drawElements(i,f,r,p*a),t.update(f,i,1)}function c(p,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,p*a,u),t.update(f,i,u))}function h(p,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,u);let y=0;for(let d=0;d<u;d++)y+=f[d];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function z1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function G1(n,e,t){let i=new WeakMap,s=new Ot;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==p){let I=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;u===!0&&(T=1),_===!0&&(T=2),y===!0&&(T=3);let v=o.attributes.position.count*T,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let m=new Float32Array(v*E*4*p),g=new da(m,v,E,p);g.type=Kn,g.needsUpdate=!0;let b=T*4;for(let A=0;A<p;A++){let L=d[A],B=x[A],N=M[A],F=v*E*4*A;for(let V=0;V<L.count;V++){let J=V*b;u===!0&&(s.fromBufferAttribute(L,V),m[F+J+0]=s.x,m[F+J+1]=s.y,m[F+J+2]=s.z,m[F+J+3]=0),_===!0&&(s.fromBufferAttribute(B,V),m[F+J+4]=s.x,m[F+J+5]=s.y,m[F+J+6]=s.z,m[F+J+7]=0),y===!0&&(s.fromBufferAttribute(N,V),m[F+J+8]=s.x,m[F+J+9]=s.y,m[F+J+10]=s.z,m[F+J+11]=N.itemSize===4?s.w:1)}}f={count:p,texture:g,size:new fe(v,E)},i.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let _=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function V1(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,f=e.get(c,p);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var H1={[Jh]:"LINEAR_TONE_MAPPING",[Kh]:"REINHARD_TONE_MAPPING",[$h]:"CINEON_TONE_MAPPING",[Wa]:"ACES_FILMIC_TONE_MAPPING",[Qh]:"AGX_TONE_MAPPING",[ef]:"NEUTRAL_TONE_MAPPING",[jh]:"CUSTOM_TONE_MAPPING"};function W1(n,e,t,i,s,r){let a=new qn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Yt;h.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ot([0,2,0,0,2,0],2));let p=new wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new P(h,p),u=new Va(-1,1,1,-1,0,1),_=null,y=null,d=!1,x,M=null,T=[],v=!1,E=performance.now();this.setSize=function(m,g){a.setSize(m,g),o!==null&&o.setSize(m,g),l!==null&&l.setSize(m,g);for(let b=0;b<T.length;b++){let I=T[b];I.setSize&&I.setSize(m,g)}},this.setEffects=function(m){T=m,v=T.length>0&&T[0].isRenderPass===!0;let g=a.width,b=a.height;T.length>0&&o===null&&(o=new qn(g,b,{type:_i,depthBuffer:!1,stencilBuffer:!1}),l=new qn(g,b,{type:_i,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&T.some(A=>A.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new as(g,b),r===!0&&(c.format=Bi,c.type=Ks)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let A=0;A<T.length;A++){let L=T[A];L.setSize&&L.setSize(g,b),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(m,g){if(d||m.toneMapping===ki&&T.length===0)return!1;if(M=g,g!==null){let b=g.width,I=g.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return v===!1&&m.setRenderTarget(a),x=m.toneMapping,m.toneMapping=ki,!0},this.hasRenderPass=function(){return v},this.end=function(m){m.toneMapping=x,d=!0;let g=performance.now(),b=(g-E)/1e3;E=g;let I=a,A=o;for(let L=0;L<T.length;L++){let B=T[L];B.enabled!==!1&&(B.render(m,A,I,b),B.needsSwap!==!1&&(I=A,A=A===o?l:o))}if(_!==m.outputColorSpace||y!==m.toneMapping){_=m.outputColorSpace,y=m.toneMapping,p.defines={},Mt.getTransfer(_)===At&&(p.defines.SRGB_TRANSFER="");let L=H1[y];L&&(p.defines[L]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=I.texture,m.setRenderTarget(M),m.render(f,u),M=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var wp=new In,Ap=new as(1,1),Ep=new Aa(1),Cp=new da,Rp=new xl,Pp=new Ta,sp=[],rp=[],ap=new Float32Array(16),op=new Float32Array(9),lp=new Float32Array(4);function Fr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=sp[s];if(r===void 0&&(r=new Float32Array(s),sp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ic(n,e){let t=rp[e];t===void 0&&(t=new Int32Array(e),rp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function X1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function q1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),sn(t,e)}}function Y1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),sn(t,e)}}function Z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),sn(t,e)}}function J1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;lp.set(i),n.uniformMatrix2fv(this.addr,!1,lp),sn(t,i)}}function K1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;op.set(i),n.uniformMatrix3fv(this.addr,!1,op),sn(t,i)}}function $1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;ap.set(i),n.uniformMatrix4fv(this.addr,!1,ap),sn(t,i)}}function j1(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Q1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),sn(t,e)}}function e_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),sn(t,e)}}function t_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),sn(t,e)}}function n_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function i_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),sn(t,e)}}function s_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),sn(t,e)}}function r_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),sn(t,e)}}function Lc(n){return n.version===0&&(n.compareFunction=uf,n.needsUpdate=!0),n}function a_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Lc(Ap):r=wp,t.setTexture2D(e||r,s)}function o_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Rp,s)}function l_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Lc(Ep):r=Pp,t.setTextureCube(e||r,s)}function c_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Cp,s)}function h_(n){switch(n){case 5126:return X1;case 35664:return q1;case 35665:return Y1;case 35666:return Z1;case 35674:return J1;case 35675:return K1;case 35676:return $1;case 5124:case 35670:return j1;case 35667:case 35671:return Q1;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}function f_(n,e){n.uniform1fv(this.addr,e)}function u_(n,e){let t=Fr(e,this.size,2);n.uniform2fv(this.addr,t)}function d_(n,e){let t=Fr(e,this.size,3);n.uniform3fv(this.addr,t)}function p_(n,e){let t=Fr(e,this.size,4);n.uniform4fv(this.addr,t)}function m_(n,e){let t=Fr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function g_(n,e){let t=Fr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function x_(n,e){let t=Fr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function __(n,e){n.uniform1iv(this.addr,e)}function y_(n,e){n.uniform2iv(this.addr,e)}function M_(n,e){n.uniform3iv(this.addr,e)}function v_(n,e){n.uniform4iv(this.addr,e)}function b_(n,e){n.uniform1uiv(this.addr,e)}function S_(n,e){n.uniform2uiv(this.addr,e)}function T_(n,e){n.uniform3uiv(this.addr,e)}function w_(n,e){n.uniform4uiv(this.addr,e)}function A_(n,e,t){let i=this.cache,s=e.length,r=Ic(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Lc(Ap):a=wp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function E_(n,e,t){let i=this.cache,s=e.length,r=Ic(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Rp,r[a])}function C_(n,e,t){let i=this.cache,s=e.length,r=Ic(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Lc(Ep):a=Pp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function R_(n,e,t){let i=this.cache,s=e.length,r=Ic(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Cp,r[a])}function P_(n){switch(n){case 5126:return f_;case 35664:return u_;case 35665:return d_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return x_;case 5124:case 35670:return __;case 35667:case 35671:return y_;case 35668:case 35672:return M_;case 35669:case 35673:return v_;case 5125:return b_;case 36294:return S_;case 36295:return T_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return R_}}var Tf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=h_(t.type)}},wf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P_(t.type)}},Af=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},vf=/(\w+)(\])?(\[|\.)?/g;function cp(n,e){n.seq.push(e),n.map[e.id]=e}function I_(n,e,t){let i=n.name,s=i.length;for(vf.lastIndex=0;;){let r=vf.exec(i),a=vf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){cp(t,c===void 0?new Tf(o,n,e):new wf(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new Af(o),cp(t,p)),t=p}}}var Nr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);I_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function hp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var L_=37297,D_=0;function N_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var fp=new st;function U_(n){Mt._getMatrix(fp,Mt.workingColorSpace,n);let e=`mat3( ${fp.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(n)){case fa:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function up(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+N_(n.getShaderSource(e),o)}else return r}function F_(n,e){let t=U_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var O_={[Jh]:"Linear",[Kh]:"Reinhard",[$h]:"Cineon",[Wa]:"ACESFilmic",[Qh]:"AgX",[ef]:"Neutral",[jh]:"Custom"};function k_(n,e){let t=O_[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ac=new U;function B_(){Mt.getLuminanceCoefficients(Ac);let n=Ac.x.toFixed(4),e=Ac.y.toFixed(4),t=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function G_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function V_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function eo(n){return n!==""}function dp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var H_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ef(n){return n.replace(H_,W_)}function W_(n,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ef(t)}var X_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mp(n){return n.replace(X_,q_)}function q_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Y_={[qs]:"SHADOWMAP_TYPE_PCF",[Rr]:"SHADOWMAP_TYPE_VSM"};function Z_(n){return Y_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var J_={[ws]:"ENVMAP_MODE_REFRACTION"};function K_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":J_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $_={[Zh]:"ENVMAP_BLENDING_MULTIPLY",[Pd]:"ENVMAP_BLENDING_MIX",[Id]:"ENVMAP_BLENDING_ADD"};function j_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":$_[n.combine]||"ENVMAP_BLENDING_NONE"}function Q_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Z_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=K_(t),p=j_(t),f=z_(t),u=G_(r),_=s.createProgram(),y,d,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(eo).join(`
`),y.length>0&&(y+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(eo).join(`
`),d.length>0&&(d+=`
`)):(y=[gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),d=[gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?ft.tonemapping_pars_fragment:"",t.toneMapping!==ki?k_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,F_("linearToOutputTexel",t.outputColorSpace),B_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(eo).join(`
`)),a=Ef(a),a=dp(a,t),a=pp(a,t),o=Ef(o),o=dp(o,t),o=pp(o,t),a=mp(a),o=mp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,d=["#define varying in",t.glslVersion===df?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=x+y+a,T=x+d+o,v=hp(s,s.VERTEX_SHADER,M),E=hp(s,s.FRAGMENT_SHADER,T);s.attachShader(_,v),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function m(A){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(v)||"",N=s.getShaderInfoLog(E)||"",F=L.trim(),V=B.trim(),J=N.trim(),G=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,v,E);else{let q=up(s,v,"vertex"),Y=up(s,E,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+q+`
`+Y)}else F!==""?et("WebGLProgram: Program Info Log:",F):(V===""||J==="")&&(K=!1);K&&(A.diagnostics={runnable:G,programLog:F,vertexShader:{log:V,prefix:y},fragmentShader:{log:J,prefix:d}})}s.deleteShader(v),s.deleteShader(E),g=new Nr(s,_),b=V_(s,_)}let g;this.getUniforms=function(){return g===void 0&&m(this),g};let b;this.getAttributes=function(){return b===void 0&&m(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(_,L_)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=E,this}var ey=0,Cf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Rf(e),t.set(e,i)),i}},Rf=class{constructor(e){this.id=ey++,this.code=e,this.usedTimes=0}};function ty(n){return n===As||n===$a||n===ja}function ny(n,e,t,i,s,r){let a=new pa,o=new Cf,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,b,I,A,L,B){let N=A.fog,F=L.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=e.get(g.envMap||V,J),K=f[g.type],q=i.precision;g.precision!==null&&(q=i.getMaxPrecision(g.precision),q!==g.precision&&et("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead."));let Y=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,he=Y!==void 0?Y.length:0,ye=0;F.morphAttributes.position!==void 0&&(ye=1),F.morphAttributes.normal!==void 0&&(ye=2),F.morphAttributes.color!==void 0&&(ye=3);let Fe,j,Me,Ee;if(K){let Re=Gi[K];Fe=Re.vertexShader,j=Re.fragmentShader}else{Fe=g.vertexShader,j=g.fragmentShader;let Re=o.getVertexShaderStage(g),ht=o.getFragmentShaderStage(g);o.update(g,Re,ht),Me=Re.id,Ee=ht.id}let Ge=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),Be=L.isInstancedMesh===!0,It=L.isBatchedMesh===!0,Xe=!!g.map,lt=!!g.matcap,xt=!!G,se=xt&&G.isPMREMTexture===!0,ge=!!g.aoMap,de=!!g.lightMap,Ne=!!g.bumpMap&&g.wireframe===!1,we=!!g.normalMap,at=!!g.displacementMap,We=!!g.emissiveMap,dt=!!g.metalnessMap,_t=!!g.roughnessMap,Tt=g.anisotropy>0,k=g.clearcoat>0,Kt=g.diffuseRoughness>0,pt=g.dispersion>0,Lt=g.retroreflectivity>0,pe=g.iridescence>0,Xt=g.sheen>0,Ze=g.transmission>0,it=Tt&&!!g.anisotropyMap,R=k&&!!g.clearcoatMap,S=k&&!!g.clearcoatNormalMap,H=k&&!!g.clearcoatRoughnessMap,re=Kt&&!!g.diffuseRoughnessMap,ne=pe&&!!g.iridescenceMap,me=pe&&!!g.iridescenceThicknessMap,ve=Xt&&!!g.sheenColorMap,ee=Xt&&!!g.sheenRoughnessMap,te=!!g.specularMap,xe=!!g.specularColorMap,Ue=!!g.specularIntensityMap,D=Ze&&!!g.transmissionMap,Q=Ze&&!!g.thicknessMap,ae=!!g.gradientMap,ue=!!g.alphaMap,Ae=g.alphaTest>0,Ce=!!g.alphaHash,Qe=!!g.extensions,oe=ki;g.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(oe=n.toneMapping);let ct=se?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ve={shaderID:K,shaderType:g.type,shaderName:g.name,vertexShader:Fe,fragmentShader:j,defines:g.defines,customVertexShaderID:Me,customFragmentShaderID:Ee,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:It,batchingColor:It&&L._colorsTexture!==null,instancing:Be,instancingColor:Be&&L.instanceColor!==null,instancingMorph:Be&&L.morphTexture!==null,outputColorSpace:Ge===null?n.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Xe,matcap:lt,envMap:xt,envMapMode:xt&&G.mapping,envMapPMREM:se,envMapMaxLod:se?ct.length-1:null,envMapSize:se?ct[0].width:null,aoMap:ge,lightMap:de,bumpMap:Ne,normalMap:we,displacementMap:at,emissiveMap:We,normalMapObjectSpace:we&&g.normalMapType===Nd,normalMapTangentSpace:we&&g.normalMapType===Sc,packedNormalMap:we&&g.normalMapType===Sc&&ty(g.normalMap.format),metalnessMap:dt,roughnessMap:_t,anisotropy:Tt,anisotropyMap:it,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:H,diffuseRoughness:Kt,diffuseRoughnessMap:re,dispersion:pt,retroreflection:Lt,iridescence:pe,iridescenceMap:ne,iridescenceThicknessMap:me,sheen:Xt,sheenColorMap:ve,sheenRoughnessMap:ee,specularMap:te,specularColorMap:xe,specularIntensityMap:Ue,transmission:Ze,transmissionMap:D,thicknessMap:Q,gradientMap:ae,opaque:g.transparent===!1&&g.blending===Pr&&g.alphaToCoverage===!1,alphaMap:ue,alphaTest:Ae,alphaHash:Ce,combine:g.combine,mapUv:Xe&&u(g.map.channel),aoMapUv:ge&&u(g.aoMap.channel),lightMapUv:de&&u(g.lightMap.channel),bumpMapUv:Ne&&u(g.bumpMap.channel),normalMapUv:we&&u(g.normalMap.channel),displacementMapUv:at&&u(g.displacementMap.channel),emissiveMapUv:We&&u(g.emissiveMap.channel),metalnessMapUv:dt&&u(g.metalnessMap.channel),roughnessMapUv:_t&&u(g.roughnessMap.channel),anisotropyMapUv:it&&u(g.anisotropyMap.channel),clearcoatMapUv:R&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:me&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:ee&&u(g.sheenRoughnessMap.channel),specularMapUv:te&&u(g.specularMap.channel),specularColorMapUv:xe&&u(g.specularColorMap.channel),specularIntensityMapUv:Ue&&u(g.specularIntensityMap.channel),transmissionMapUv:D&&u(g.transmissionMap.channel),thicknessMapUv:Q&&u(g.thicknessMap.channel),alphaMapUv:ue&&u(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(we||Tt),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(Xe||ue),fog:!!N,useFog:g.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&we===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Te,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ye,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Xe&&g.map.isVideoTexture===!0&&Mt.getTransfer(g.map.colorSpace)===At,decodeVideoTextureEmissive:We&&g.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(g.emissiveMap.colorSpace)===At,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Oi,flipSided:g.side===cn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Qe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&g.extensions.multiDraw===!0||It)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function y(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)b.push(I),b.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(d(b,g),x(b,g)),b.push(g.customProgramCacheKey),b.join()}function d(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function x(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let b=f[g.type],I;if(b){let A=Gi[b];I=$d.clone(A.uniforms)}else I=g.uniforms;return I}function T(g,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new Q_(n,b,g,s),c.push(I),h.set(b,I)),I}function v(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function m(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:M,acquireProgram:T,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:m}}function iy(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function sy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function xp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function _p(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,_,y,d,x){let M=n[e];return M===void 0?(M={id:f.id,object:f,geometry:u,material:_,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:d,group:x},n[e]=M):(M.id=f.id,M.object=f,M.geometry=u,M.material=_,M.materialVariant=a(f),M.groupOrder=y,M.renderOrder=f.renderOrder,M.z=d,M.group=x),e++,M}function l(f,u,_,y,d,x,M){M.reversedDepth===!0&&(d=-d);let T=o(f,u,_,y,d,x);_.transmission>0?i.push(T):_.transparent===!0?s.push(T):t.push(T)}function c(f,u,_,y,d,x){let M=o(f,u,_,y,d,x);_.transmission>0?i.unshift(M):_.transparent===!0?s.unshift(M):t.unshift(M)}function h(f,u){t.length>1&&t.sort(f||sy),i.length>1&&i.sort(u||xp),s.length>1&&s.sort(u||xp)}function p(){for(let f=e,u=n.length;f<u;f++){let _=n[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function ry(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new _p,n.set(i,[a])):s>=r.length?(a=new _p,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ay(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Je};break;case"SpotLight":t={position:new U,direction:new U,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function oy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ly=0;function cy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function hy(n){let e=new ay,t=oy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new gt,a=new gt;function o(c){let h=0,p=0,f=0,u=0,_=0,y=0,d=0,x=0,M=0,T=0,v=0,E=0,m=0,g=0,b=0,I=0;c.sort(cy);for(let L=0,B=c.length;L<B;L++){let N=c[L],F=N.color,V=N.intensity,J=N.distance,G=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===As?G=N.shadow.map.texture:G=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=F.r*V,p+=F.g*V,f+=F.b*V;else if(N.isSunLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,Y=t.get(N);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[_]=Y,i.sunShadowMap[_]=G;let he=q.getViewportCount();for(let ye=0;ye<he;ye++)i.sunShadowMatrix[y+ye]=q.getMatrix(ye),i.sunShadowCascade[y+ye]=q._cascadeData[ye];y+=he,_++}i.sun[u]=K,u++}else if(N.isDirectionalLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,Y=t.get(N);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,i.directionalShadow[d]=Y,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=N.shadow.matrix,E++}i.directional[d]=K,d++}else if(N.isSpotLight){let K=e.get(N);K.position.setFromMatrixPosition(N.matrixWorld),K.color.copy(F).multiplyScalar(V),K.distance=J,K.coneCos=Math.cos(N.angle),K.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),K.decay=N.decay,i.spot[M]=K;let q=N.shadow;if(N.map&&(i.spotLightMap[b]=N.map,b++,q.updateMatrices(N),N.castShadow&&I++),i.spotLightMatrix[M]=q.matrix,N.castShadow){let Y=t.get(N);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,i.spotShadow[M]=Y,i.spotShadowMap[M]=G,g++}M++}else if(N.isRectAreaLight){let K=e.get(N);K.color.copy(F).multiplyScalar(V),K.halfWidth.set(N.width*.5,0,0),K.halfHeight.set(0,N.height*.5,0),i.rectArea[T]=K,T++}else if(N.isPointLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),K.distance=N.distance,K.decay=N.decay,N.castShadow){let q=N.shadow,Y=t.get(N);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,Y.shadowCameraNear=q.camera.near,Y.shadowCameraFar=q.camera.far,i.pointShadow[x]=Y,i.pointShadowMap[x]=G,i.pointShadowMatrix[x]=N.shadow.matrix,m++}i.point[x]=K,x++}else if(N.isHemisphereLight){let K=e.get(N);K.skyColor.copy(N.color).multiplyScalar(V),K.groundColor.copy(N.groundColor).multiplyScalar(V),i.hemi[v]=K,v++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=f;let A=i.hash;(A.sunLength!==u||A.directionalLength!==d||A.pointLength!==x||A.spotLength!==M||A.rectAreaLength!==T||A.hemiLength!==v||A.numSunShadows!==_||A.numDirectionalShadows!==E||A.numPointShadows!==m||A.numSpotShadows!==g||A.numSpotMaps!==b)&&(i.sun.length=u,i.directional.length=d,i.spot.length=M,i.rectArea.length=T,i.point.length=x,i.hemi.length=v,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=m,i.pointShadowMap.length=m,i.pointShadowMatrix.length=m,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-I,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=I,A.sunLength=u,A.directionalLength=d,A.pointLength=x,A.spotLength=M,A.rectAreaLength=T,A.hemiLength=v,A.numSunShadows=_,A.numDirectionalShadows=E,A.numPointShadows=m,A.numSpotShadows=g,A.numSpotMaps=b,i.version=ly++)}function l(c,h){let p=0,f=0,u=0,_=0,y=0,d=0,x=h.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let v=c[M];if(v.isSunLight){let E=i.sun[p];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),p++}else if(v.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),f++}else if(v.isSpotLight){let E=i.spot[_];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),_++}else if(v.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),a.identity(),r.copy(v.matrixWorld),r.premultiply(x),a.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let E=i.point[u];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),u++}else if(v.isHemisphereLight){let E=i.hemi[d];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),d++}}}return{setup:o,setupView:l,state:i}}function yp(n){let e=new hy(n),t=[],i=[],s=[];function r(p){h.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function fy(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new yp(n),e.set(s,[o])):r>=a.length?(o=new yp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dy=`uniform sampler2D shadow_pass;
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
}`,py=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],my=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Mp=new gt,Qa=new U,bf=new U;function gy(n,e,t){let i=new Ms,s=new fe,r=new fe,a=new Ot,o=new Al,l=new El,c={},h=t.maxTextureSize,p={[Ts]:cn,[cn]:Ts,[Oi]:Oi},f=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:uy,fragmentShader:dy}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let _=new Yt;_.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new P(_,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let x=this.type;this.render=function(m,g,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||m.length===0)return;this.type===fd&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qs);let I=n.getRenderTarget(),A=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Ys),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let N=x!==this.type;N&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=m.length;F<V;F++){let J=m[F],G=J.shadow;if(G===void 0){et("WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let K=G.getFrameExtents();s.multiply(K),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,G.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Rr){if(J.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new qn(s.x,s.y,{format:As,type:_i,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),G.map.texture.name=J.name+".shadowMap",G.map.depthTexture=new as(s.x,s.y,Kn),G.map.depthTexture.name=J.name+".shadowMapDepth",G.map.depthTexture.format=Di,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Wt,G.map.depthTexture.magFilter=Wt}else J.isPointLight?(G.map=new to(s.x),G.map.depthTexture=new Aa(s.x,xi)):(G.map=new qn(s.x,s.y),G.map.depthTexture=new as(s.x,s.y,xi)),G.map.depthTexture.name=J.name+".shadowMap",G.map.depthTexture.format=Di,this.type===qs?(G.map.depthTexture.compareFunction=q?ff:hf,G.map.depthTexture.minFilter=Pn,G.map.depthTexture.magFilter=Pn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Wt,G.map.depthTexture.magFilter=Wt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Y=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();J.isPointLight!==!0&&G.updateMatrices(J,b);let he=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let ye=0;ye<Y;ye++){let Fe=G.getCamera(ye);if(J.isPointLight){let j=G.camera,Me=G.matrix,Ee=J.distance||j.far;Ee!==j.far&&(j.far=Ee,j.updateProjectionMatrix()),Qa.setFromMatrixPosition(J.matrixWorld),j.position.copy(Qa),bf.copy(j.position),bf.add(py[ye]),j.up.copy(my[ye]),j.lookAt(bf),j.updateMatrixWorld(),Me.makeTranslation(-Qa.x,-Qa.y,-Qa.z),Mp.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Mp,j.coordinateSystem,j.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,ye),n.clear();else{ye===0&&(n.setRenderTarget(G.map),n.clear());let j=G.getViewport(ye);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),B.viewport(a)}i=G.getFrustum(ye),v(g,b,Fe,J,he,this.type)}G.isPointLightShadow!==!0&&this.type===Rr&&M(G,b),G.needsUpdate=!1}x=this.type,d.needsUpdate=!1,n.setRenderTarget(I,A,L)};function M(m,g){let b=e.update(y);f.defines.VSM_SAMPLES!==m.blurSamples&&(f.defines.VSM_SAMPLES=m.blurSamples,u.defines.VSM_SAMPLES=m.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),m.mapPass===null?m.mapPass=new qn(s.x,s.y,{format:As,type:_i}):(m.mapPass.width!==m.map.width||m.mapPass.height!==m.map.height)&&m.mapPass.setSize(m.map.width,m.map.height),f.uniforms.shadow_pass.value=m.map.depthTexture,f.uniforms.resolution.value.set(m.map.width,m.map.height),f.uniforms.radius.value=m.radius,n.setRenderTarget(m.mapPass),n.clear(),n.renderBufferDirect(g,null,b,f,y,null),u.uniforms.shadow_pass.value=m.mapPass.texture,u.uniforms.resolution.value.set(m.map.width,m.map.height),u.uniforms.radius.value=m.radius,n.setRenderTarget(m.map),n.clear(),n.renderBufferDirect(g,null,b,u,y,null)}function T(m,g,b,I){let A=null,L=b.isPointLight===!0?m.customDistanceMaterial:m.customDepthMaterial;if(L!==void 0)A=L;else if(A=b.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=A.uuid,N=g.uuid,F=c[B];F===void 0&&(F={},c[B]=F);let V=F[N];V===void 0&&(V=A.clone(),F[N]=V,g.addEventListener("dispose",E)),A=V}if(A.visible=g.visible,A.wireframe=g.wireframe,I===Rr?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:p[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=n.properties.get(A);B.light=b}return A}function v(m,g,b,I,A,L){if(m.visible===!1)return;if(m.layers.test(A)&&(m.isMesh||m.isLine||m.isPoints)&&(m.castShadow||m.receiveShadow&&L===Rr)&&(!m.frustumCulled||m.intersectsFrustum(i))){m.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,m.matrixWorld);let F=e.update(m),V=m.material;if(Array.isArray(V)){let J=F.groups;for(let G=0,K=J.length;G<K;G++){let q=J[G],Y=V[q.materialIndex];if(Y&&Y.visible){let he=T(m,Y,I,L);m.onBeforeShadow(n,m,g,b,F,he,q),n.renderBufferDirect(b,null,F,he,m,q),m.onAfterShadow(n,m,g,b,F,he,q)}}}else if(V.visible){let J=T(m,V,I,L);m.onBeforeShadow(n,m,g,b,F,J,null),n.renderBufferDirect(b,null,F,J,m,null),m.onAfterShadow(n,m,g,b,F,J,null)}}let N=m.children;for(let F=0,V=N.length;F<V;F++)v(N[F],g,b,I,A,L)}function E(m){m.target.removeEventListener("dispose",E);for(let b in c){let I=c[b],A=m.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function xy(n,e){function t(){let D=!1,Q=new Ot,ae=null,ue=new Ot(0,0,0,0);return{setMask:function(Ae){ae!==Ae&&!D&&(n.colorMask(Ae,Ae,Ae,Ae),ae=Ae)},setLocked:function(Ae){D=Ae},setClear:function(Ae,Ce,Qe,oe,ct){ct===!0&&(Ae*=oe,Ce*=oe,Qe*=oe),Q.set(Ae,Ce,Qe,oe),ue.equals(Q)===!1&&(n.clearColor(Ae,Ce,Qe,oe),ue.copy(Q))},reset:function(){D=!1,ae=null,ue.set(-1,0,0,0)}}}function i(){let D=!1,Q=!1,ae=null,ue=null,Ae=null;return{setReversed:function(Ce){if(Q!==Ce){let Qe=e.get("EXT_clip_control");Ce?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),Q=Ce;let oe=Ae;Ae=null,this.setClear(oe)}},getReversed:function(){return Q},setTest:function(Ce){Ce?Te(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(Ce){ae!==Ce&&!D&&(n.depthMask(Ce),ae=Ce)},setFunc:function(Ce){if(Q&&(Ce=Xd[Ce]),ue!==Ce){switch(Ce){case rl:n.depthFunc(n.NEVER);break;case al:n.depthFunc(n.ALWAYS);break;case ol:n.depthFunc(n.LESS);break;case xr:n.depthFunc(n.LEQUAL);break;case ll:n.depthFunc(n.EQUAL);break;case cl:n.depthFunc(n.GEQUAL);break;case hl:n.depthFunc(n.GREATER);break;case fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=Ce}},setLocked:function(Ce){D=Ce},setClear:function(Ce){Ae!==Ce&&(Ae=Ce,Q&&(Ce=1-Ce),n.clearDepth(Ce))},reset:function(){D=!1,ae=null,ue=null,Ae=null,Q=!1}}}function s(){let D=!1,Q=null,ae=null,ue=null,Ae=null,Ce=null,Qe=null,oe=null,ct=null;return{setTest:function(Ve){D||(Ve?Te(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(Ve){Q!==Ve&&!D&&(n.stencilMask(Ve),Q=Ve)},setFunc:function(Ve,Re,ht){(ae!==Ve||ue!==Re||Ae!==ht)&&(n.stencilFunc(Ve,Re,ht),ae=Ve,ue=Re,Ae=ht)},setOp:function(Ve,Re,ht){(Ce!==Ve||Qe!==Re||oe!==ht)&&(n.stencilOp(Ve,Re,ht),Ce=Ve,Qe=Re,oe=ht)},setLocked:function(Ve){D=Ve},setClear:function(Ve){ct!==Ve&&(n.clearStencil(Ve),ct=Ve)},reset:function(){D=!1,Q=null,ae=null,ue=null,Ae=null,Ce=null,Qe=null,oe=null,ct=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},p={},f={},u=new WeakMap,_=[],y=null,d=!1,x=null,M=null,T=null,v=null,E=null,m=null,g=null,b=new Je(0,0,0),I=0,A=!1,L=null,B=null,N=null,F=null,V=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=K>=1):q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=K>=2);let Y=null,he={},ye=n.getParameter(n.SCISSOR_BOX),Fe=n.getParameter(n.VIEWPORT),j=new Ot().fromArray(ye),Me=new Ot().fromArray(Fe);function Ee(D,Q,ae,ue){let Ae=new Uint8Array(4),Ce=n.createTexture();n.bindTexture(D,Ce),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qe=0;Qe<ae;Qe++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(Q+Qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return Ce}let Ge={};Ge[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),Ge[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ge[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(n.DEPTH_TEST),a.setFunc(xr),we(!1),at(Hh),Te(n.CULL_FACE),de(Ys);function Te(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Be(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function It(D,Q){return D===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===Q&&f[n.READ_FRAMEBUFFER]===Q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Q),f[n.DRAW_FRAMEBUFFER]=Q,f[n.READ_FRAMEBUFFER]=Q,!0):f[D]===Q?!1:(n.bindFramebuffer(D,Q),f[D]=Q,!0)}function Xe(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),f[D]||null}function lt(D,Q){let ae=_,ue=!1;if(D){ae=u.get(Q),ae===void 0&&(ae=[],u.set(Q,ae));let Ae=D.textures;if(ae.length!==Ae.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Ce=0,Qe=Ae.length;Ce<Qe;Ce++)ae[Ce]=n.COLOR_ATTACHMENT0+Ce;ae.length=Ae.length,ue=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,ue=!0);ue&&n.drawBuffers(ae)}function xt(D){return y!==D?(n.useProgram(D),y=D,!0):!1}let se={[Zs]:n.FUNC_ADD,[dd]:n.FUNC_SUBTRACT,[pd]:n.FUNC_REVERSE_SUBTRACT};se[md]=n.MIN,se[gd]=n.MAX;let ge={[xd]:n.ZERO,[_d]:n.ONE,[yd]:n.SRC_COLOR,[qh]:n.SRC_ALPHA,[wd]:n.SRC_ALPHA_SATURATE,[Sd]:n.DST_COLOR,[vd]:n.DST_ALPHA,[Md]:n.ONE_MINUS_SRC_COLOR,[Yh]:n.ONE_MINUS_SRC_ALPHA,[Td]:n.ONE_MINUS_DST_COLOR,[bd]:n.ONE_MINUS_DST_ALPHA,[Ad]:n.CONSTANT_COLOR,[Ed]:n.ONE_MINUS_CONSTANT_COLOR,[Cd]:n.CONSTANT_ALPHA,[Rd]:n.ONE_MINUS_CONSTANT_ALPHA};function de(D,Q,ae,ue,Ae,Ce,Qe,oe,ct,Ve){if(D===Ys){d===!0&&(Be(n.BLEND),d=!1);return}if(d===!1&&(Te(n.BLEND),d=!0),D!==ud){if(D!==x||Ve!==A){if((M!==Zs||E!==Zs)&&(n.blendEquation(n.FUNC_ADD),M=Zs,E=Zs),Ve)switch(D){case Pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ir:n.blendFunc(n.ONE,n.ONE);break;case Wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ke("WebGLState: Invalid blending: ",D);break}else switch(D){case Pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wh:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xh:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",D);break}T=null,v=null,m=null,g=null,b.set(0,0,0),I=0,x=D,A=Ve}return}Ae=Ae||Q,Ce=Ce||ae,Qe=Qe||ue,(Q!==M||Ae!==E)&&(n.blendEquationSeparate(se[Q],se[Ae]),M=Q,E=Ae),(ae!==T||ue!==v||Ce!==m||Qe!==g)&&(n.blendFuncSeparate(ge[ae],ge[ue],ge[Ce],ge[Qe]),T=ae,v=ue,m=Ce,g=Qe),(oe.equals(b)===!1||ct!==I)&&(n.blendColor(oe.r,oe.g,oe.b,ct),b.copy(oe),I=ct),x=D,A=!1}function Ne(D,Q){D.side===Oi?Be(n.CULL_FACE):Te(n.CULL_FACE);let ae=D.side===cn;Q&&(ae=!ae),we(ae),D.blending===Pr&&D.transparent===!1?de(Ys):de(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ue=D.stencilWrite;o.setTest(ue),ue&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),dt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Te(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function we(D){L!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),L=D)}function at(D){D!==cd?(Te(n.CULL_FACE),D!==B&&(D===Hh?n.cullFace(n.BACK):D===hd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),B=D}function We(D){D!==N&&(G&&n.lineWidth(D),N=D)}function dt(D,Q,ae){D?(Te(n.POLYGON_OFFSET_FILL),(F!==Q||V!==ae)&&(F=Q,V=ae,a.getReversed()&&(Q=-Q,ae=-ae),n.polygonOffset(Q,ae))):Be(n.POLYGON_OFFSET_FILL)}function _t(D){D?Te(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function Tt(D){D===void 0&&(D=n.TEXTURE0+J-1),Y!==D&&(n.activeTexture(D),Y=D)}function k(D,Q,ae){ae===void 0&&(Y===null?ae=n.TEXTURE0+J-1:ae=Y);let ue=he[ae];ue===void 0&&(ue={type:void 0,texture:void 0},he[ae]=ue),(ue.type!==D||ue.texture!==Q)&&(Y!==ae&&(n.activeTexture(ae),Y=ae),n.bindTexture(D,Q||Ge[D]),ue.type=D,ue.texture=Q)}function Kt(){let D=he[Y];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function pt(){try{n.compressedTexImage2D(...arguments)}catch(D){Ke("WebGLState:",D)}}function Lt(){try{n.compressedTexImage3D(...arguments)}catch(D){Ke("WebGLState:",D)}}function pe(){try{n.texSubImage2D(...arguments)}catch(D){Ke("WebGLState:",D)}}function Xt(){try{n.texSubImage3D(...arguments)}catch(D){Ke("WebGLState:",D)}}function Ze(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Ke("WebGLState:",D)}}function it(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Ke("WebGLState:",D)}}function R(){try{n.texStorage2D(...arguments)}catch(D){Ke("WebGLState:",D)}}function S(){try{n.texStorage3D(...arguments)}catch(D){Ke("WebGLState:",D)}}function H(){try{n.texImage2D(...arguments)}catch(D){Ke("WebGLState:",D)}}function re(){try{n.texImage3D(...arguments)}catch(D){Ke("WebGLState:",D)}}function ne(D){return p[D]!==void 0?p[D]:n.getParameter(D)}function me(D,Q){p[D]!==Q&&(n.pixelStorei(D,Q),p[D]=Q)}function ve(D){j.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),j.copy(D))}function ee(D){Me.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Me.copy(D))}function te(D,Q){let ae=c.get(Q);ae===void 0&&(ae=new WeakMap,c.set(Q,ae));let ue=ae.get(D);ue===void 0&&(ue=n.getUniformBlockIndex(Q,D.name),n.uniformBlockBinding(Q,ue,ue),ae.set(D,ue))}function xe(D,Q,ae){let Ae=c.get(Q).get(D);l[Ae]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ae,ae),l[Ae]=ae)}function Ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},Y=null,he={},f={},l={},u=new WeakMap,_=[],y=null,d=!1,x=null,M=null,T=null,v=null,E=null,m=null,g=null,b=new Je(0,0,0),I=0,A=!1,L=null,B=null,N=null,F=null,V=null,j.set(0,0,n.canvas.width,n.canvas.height),Me.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:Be,bindFramebuffer:It,getBoundFramebuffer:Xe,drawBuffers:lt,useProgram:xt,setBlending:de,setMaterial:Ne,setFlipSided:we,setCullFace:at,setLineWidth:We,setPolygonOffset:dt,setScissorTest:_t,activeTexture:Tt,bindTexture:k,unbindTexture:Kt,compressedTexImage2D:pt,compressedTexImage3D:Lt,texImage2D:H,texImage3D:re,pixelStorei:me,getParameter:ne,updateUBOMapping:te,uniformBlockBinding:xe,texStorage2D:R,texStorage3D:S,texSubImage2D:pe,texSubImage3D:Xt,compressedTexSubImage2D:Ze,compressedTexSubImage3D:it,scissor:ve,viewport:ee,reset:Ue}}function _y(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,p=new Set,f,u=new WeakMap,_=new Set,y=new FinalizationRegistry(R=>_.delete(R)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,S){return d?new OffscreenCanvas(R,S):ua("canvas")}function M(R,S,H){let re=1,ne=it(R);if((ne.width>H||ne.height>H)&&(re=H/Math.max(ne.width,ne.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let me=Math.floor(re*ne.width),ve=Math.floor(re*ne.height);f===void 0&&(f=x(me,ve));let ee=S?x(me,ve):f;return ee.width=me,ee.height=ve,ee.getContext("2d").drawImage(R,0,0,me,ve),et("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+me+"x"+ve+")."),ee}else return"data"in R&&et("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function T(R){return R.type===Kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function v(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function m(R,S,H,re,ne,me=!1){if(R!==null){if(n[R]!==void 0)return n[R];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ve;re&&(ve=e.get("EXT_texture_norm16"),ve||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=S;if(S===n.RED&&(H===n.FLOAT&&(ee=n.R32F),H===n.HALF_FLOAT&&(ee=n.R16F),H===n.UNSIGNED_BYTE&&(ee=n.R8),H===n.UNSIGNED_SHORT&&ve&&(ee=ve.R16_EXT),H===n.SHORT&&ve&&(ee=ve.R16_SNORM_EXT)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(ee=n.R8UI),H===n.UNSIGNED_SHORT&&(ee=n.R16UI),H===n.UNSIGNED_INT&&(ee=n.R32UI),H===n.BYTE&&(ee=n.R8I),H===n.SHORT&&(ee=n.R16I),H===n.INT&&(ee=n.R32I)),S===n.RG&&(H===n.FLOAT&&(ee=n.RG32F),H===n.HALF_FLOAT&&(ee=n.RG16F),H===n.UNSIGNED_BYTE&&(ee=n.RG8),H===n.UNSIGNED_SHORT&&ve&&(ee=ve.RG16_EXT),H===n.SHORT&&ve&&(ee=ve.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(ee=n.RG8UI),H===n.UNSIGNED_SHORT&&(ee=n.RG16UI),H===n.UNSIGNED_INT&&(ee=n.RG32UI),H===n.BYTE&&(ee=n.RG8I),H===n.SHORT&&(ee=n.RG16I),H===n.INT&&(ee=n.RG32I)),S===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),H===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),H===n.UNSIGNED_INT&&(ee=n.RGB32UI),H===n.BYTE&&(ee=n.RGB8I),H===n.SHORT&&(ee=n.RGB16I),H===n.INT&&(ee=n.RGB32I)),S===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),H===n.UNSIGNED_INT&&(ee=n.RGBA32UI),H===n.BYTE&&(ee=n.RGBA8I),H===n.SHORT&&(ee=n.RGBA16I),H===n.INT&&(ee=n.RGBA32I)),S===n.RGB&&(H===n.UNSIGNED_SHORT&&ve&&(ee=ve.RGB16_EXT),H===n.SHORT&&ve&&(ee=ve.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),S===n.RGBA){let te=me?fa:Mt.getTransfer(ne);H===n.FLOAT&&(ee=n.RGBA32F),H===n.HALF_FLOAT&&(ee=n.RGBA16F),H===n.UNSIGNED_BYTE&&(ee=te===At?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&ve&&(ee=ve.RGBA16_EXT),H===n.SHORT&&ve&&(ee=ve.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function g(R,S){let H;return R?S===null||S===xi||S===Ks?H=n.DEPTH24_STENCIL8:S===Kn?H=n.DEPTH32F_STENCIL8:S===Lr&&(H=n.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===xi||S===Ks?H=n.DEPTH_COMPONENT24:S===Kn?H=n.DEPTH_COMPONENT32F:S===Lr&&(H=n.DEPTH_COMPONENT16),H}function b(R,S){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Wt&&R.minFilter!==Pn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function I(R){let S=new WeakRef(R);i.get(R).__ref=S,_.add(S),y.register(R,S,S)}function A(R){let S=i.get(R).__ref;S!==void 0&&(_.delete(S),y.unregister(S))}function L(R){N(R.target)}function B(R){F(R.target)}function N(R){R.removeEventListener("dispose",L),A(R),J(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&p.delete(R)}function F(R){R.removeEventListener("dispose",B),A(R),K(R)}function V(){for(let R of _){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?F(S):N(S))}_.clear(),p.clear()}function J(R){let S=i.get(R);if(S.__webglInit===void 0)return;let H=R.source,re=u.get(H);if(re){let ne=re[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&G(R),Object.keys(re).length===0&&u.delete(H)}i.remove(R)}function G(R){let S=i.get(R);n.deleteTexture(S.__webglTexture);let H=R.source,re=u.get(H);delete re[S.__cacheKey],a.memory.textures--}function K(R){let S=i.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&N(H),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(S.__webglFramebuffer[ne]))for(let me=0;me<S.__webglFramebuffer[ne].length;me++)n.deleteFramebuffer(S.__webglFramebuffer[ne][me]);else n.deleteFramebuffer(S.__webglFramebuffer[ne]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ne])}else{if(Array.isArray(S.__webglFramebuffer))for(let ne=0;ne<S.__webglFramebuffer.length;ne++)n.deleteFramebuffer(S.__webglFramebuffer[ne]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ne=0;ne<S.__webglColorRenderbuffer.length;ne++)S.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ne]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let re=R.textures;for(let ne=0,me=re.length;ne<me;ne++){let ve=i.get(re[ne]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),a.memory.textures--),i.remove(re[ne])}i.remove(R)}let q=0;function Y(){q=0}function he(){return q}function ye(R){q=R}function Fe(){let R=q;return R>=s.maxTextures&&et("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function j(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function Me(R,S){let H=i.get(R);if(R.isVideoTexture&&Xt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let re=R.image;if(re===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{de(H,R,S);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function Ee(R,S){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){de(H,R,S);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function Ge(R,S){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){de(H,R,S);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function Te(R,S){let H=i.get(R);if(R.version>0&&H.__version!==R.version){Ne(H,R,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}let Be={[is]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[ul]:n.MIRRORED_REPEAT},It={[Wt]:n.NEAREST,[Bl]:n.NEAREST_MIPMAP_NEAREST,[nf]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[Ld]:n.LINEAR_MIPMAP_NEAREST,[Js]:n.LINEAR_MIPMAP_LINEAR},Xe={[Fd]:n.NEVER,[uf]:n.ALWAYS,[Od]:n.LESS,[hf]:n.LEQUAL,[kd]:n.EQUAL,[ff]:n.GEQUAL,[Bd]:n.GREATER,[zd]:n.NOTEQUAL};function lt(R,S){let H=S.magFilter,re=S.minFilter;if(S.type===Kn&&S.format!==Di&&S.format!==Bi&&e.has("OES_texture_float_linear")===!1&&((H!==Wt||re!==Wt&&re!==Bl)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Wt,re=re!==Wt&&re!==Pn&&S.mipmaps.length>0?Bl:Wt),n.texParameteri(R,n.TEXTURE_WRAP_S,Be[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Be[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Be[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,It[H]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,It[re]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Xe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Wt||S.minFilter!==nf&&S.minFilter!==Js||S.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function xt(R,S){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",L),I(S));let re=S.source,ne=u.get(re);ne===void 0&&(ne={},u.set(re,ne));let me=j(S);if(me!==R.__cacheKey){ne[me]===void 0&&(ne[me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ne[me].usedTimes++;let ve=ne[R.__cacheKey];ve!==void 0&&(ne[R.__cacheKey].usedTimes--,ve.usedTimes===0&&G(S)),R.__cacheKey=me,R.__webglTexture=ne[me].texture}return H}function se(R,S,H){return Math.floor(Math.floor(R/H)/S)}function ge(R,S,H,re){let me=R.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,H,re,S.data);else{me.sort((Ue,D)=>Ue.start-D.start);let ve=0;for(let Ue=1;Ue<me.length;Ue++){let D=me[ve],Q=me[Ue],ae=D.start+D.count,ue=se(Q.start,S.width,4),Ae=se(D.start,S.width,4);Q.start<=ae+1&&ue===Ae&&se(Q.start+Q.count-1,S.width,4)===ue?D.count=Math.max(D.count,Q.start+Q.count-D.start):(++ve,me[ve]=Q)}me.length=ve+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),xe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Ue=0,D=me.length;Ue<D;Ue++){let Q=me[Ue],ae=Math.floor(Q.start/4),ue=Math.ceil(Q.count/4),Ae=ae%S.width,Ce=Math.floor(ae/S.width),Qe=ue,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(n.TEXTURE_2D,0,Ae,Ce,Qe,oe,H,re,S.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe)}}function de(R,S,H){let re=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(re=n.TEXTURE_3D);let ne=xt(R,S),me=S.source;t.bindTexture(re,R.__webglTexture,n.TEXTURE0+H);let ve=i.get(me);if(me.version!==ve.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let oe=Mt.getPrimaries(Mt.workingColorSpace),ct=S.colorSpace===ls?null:Mt.getPrimaries(S.colorSpace),Ve=S.colorSpace===ls||oe===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let te=M(S.image,!1,s.maxTextureSize);te=Ze(S,te);let xe=r.convert(S.format,S.colorSpace),Ue=r.convert(S.type),D=m(S.internalFormat,xe,Ue,S.normalized,S.colorSpace,S.isVideoTexture);lt(re,S);let Q,ae=S.mipmaps,ue=S.isVideoTexture!==!0,Ae=ve.__version===void 0||ne===!0,Ce=me.dataReady,Qe=b(S,te);if(S.isDepthTexture)D=g(S.format===Bi,S.type),Ae&&(ue?t.texStorage2D(n.TEXTURE_2D,1,D,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,D,te.width,te.height,0,xe,Ue,null));else if(S.isDataTexture)if(ae.length>0){ue&&Ae&&t.texStorage2D(n.TEXTURE_2D,Qe,D,ae[0].width,ae[0].height);for(let oe=0,ct=ae.length;oe<ct;oe++)Q=ae[oe],ue?Ce&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,Q.width,Q.height,xe,Ue,Q.data):t.texImage2D(n.TEXTURE_2D,oe,D,Q.width,Q.height,0,xe,Ue,Q.data);S.generateMipmaps=!1}else ue?(Ae&&t.texStorage2D(n.TEXTURE_2D,Qe,D,te.width,te.height),Ce&&ge(S,te,xe,Ue)):t.texImage2D(n.TEXTURE_2D,0,D,te.width,te.height,0,xe,Ue,te.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ue&&Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,D,ae[0].width,ae[0].height,te.depth);for(let oe=0,ct=ae.length;oe<ct;oe++)if(Q=ae[oe],S.format!==yi)if(xe!==null)if(ue){if(Ce)if(S.layerUpdates.size>0){let Ve=Mf(Q.width,Q.height,S.format,S.type);for(let Re of S.layerUpdates){let ht=Q.data.subarray(Re*Ve/Q.data.BYTES_PER_ELEMENT,(Re+1)*Ve/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Re,Q.width,Q.height,1,xe,ht)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,te.depth,xe,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,D,Q.width,Q.height,te.depth,0,Q.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,te.depth,xe,Ue,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,D,Q.width,Q.height,te.depth,0,xe,Ue,Q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ue&&Ae&&t.texStorage2D(n.TEXTURE_2D,Qe,D,ae[0].width,ae[0].height);for(let oe=0,ct=ae.length;oe<ct;oe++)Q=ae[oe],S.format!==yi?xe!==null?ue?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,Q.width,Q.height,xe,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,D,Q.width,Q.height,0,Q.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Ce&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,Q.width,Q.height,xe,Ue,Q.data):t.texImage2D(n.TEXTURE_2D,oe,D,Q.width,Q.height,0,xe,Ue,Q.data)}else if(S.isDataArrayTexture)if(ue){if(Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,D,te.width,te.height,te.depth),Ce)if(S.layerUpdates.size>0){let oe=Mf(te.width,te.height,S.format,S.type);for(let ct of S.layerUpdates){let Ve=te.data.subarray(ct*oe/te.data.BYTES_PER_ELEMENT,(ct+1)*oe/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,te.width,te.height,1,xe,Ue,Ve)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,xe,Ue,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,te.width,te.height,te.depth,0,xe,Ue,te.data);else if(S.isData3DTexture)ue?(Ae&&t.texStorage3D(n.TEXTURE_3D,Qe,D,te.width,te.height,te.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,xe,Ue,te.data)):t.texImage3D(n.TEXTURE_3D,0,D,te.width,te.height,te.depth,0,xe,Ue,te.data);else if(S.isFramebufferTexture){if(Ae)if(ue)t.texStorage2D(n.TEXTURE_2D,Qe,D,te.width,te.height);else{let oe=te.width,ct=te.height;for(let Ve=0;Ve<Qe;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,D,oe,ct,0,xe,Ue,null),oe>>=1,ct>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let oe=n.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==oe){oe.appendChild(te),p.add(S),oe.onpaint=ht=>{let $t=ht.changedElements;for(let ai of p)$t.includes(ai.image)&&(ai.needsUpdate=!0)},oe.requestPaint();return}let ct;try{ct=oe.getElementImageDefaultSize(te)}catch(ht){if(ht.name!=="InvalidStateError")throw ht;oe.requestPaint();return}let Ve=Math.ceil(ct.width),Re=Math.ceil(ct.height);if(Ve===0||Re===0)return;(Ae||R.__width!==Ve||R.__height!==Re)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ve,Re,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Ve,R.__height=Re),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,te,{width:Ve,height:Re}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ue&&Ae){let oe=it(ae[0]);t.texStorage2D(n.TEXTURE_2D,Qe,D,oe.width,oe.height)}for(let oe=0,ct=ae.length;oe<ct;oe++)Q=ae[oe],ue?Ce&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,xe,Ue,Q):t.texImage2D(n.TEXTURE_2D,oe,D,xe,Ue,Q);S.generateMipmaps=!1}else if(ue){if(Ae){let oe=it(te);t.texStorage2D(n.TEXTURE_2D,Qe,D,oe.width,oe.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Ue,te)}else t.texImage2D(n.TEXTURE_2D,0,D,xe,Ue,te);T(S)&&S.mipmapsAutoUpdate===!0&&v(re),ve.__version=me.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Ne(R,S,H){if(S.image.length!==6)return;let re=xt(R,S),ne=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+H);let me=i.get(ne);if(ne.version!==me.__version||re===!0){t.activeTexture(n.TEXTURE0+H);let ve=Mt.getPrimaries(Mt.workingColorSpace),ee=S.colorSpace===ls?null:Mt.getPrimaries(S.colorSpace),te=S.colorSpace===ls||ve===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let xe=S.isCompressedTexture||S.image[0].isCompressedTexture,Ue=S.image[0]&&S.image[0].isDataTexture,D=[];for(let Re=0;Re<6;Re++)!xe&&!Ue?D[Re]=M(S.image[Re],!0,s.maxCubemapSize):D[Re]=Ue?S.image[Re].image:S.image[Re],D[Re]=Ze(S,D[Re]);let Q=D[0],ae=r.convert(S.format,S.colorSpace),ue=r.convert(S.type),Ae=m(S.internalFormat,ae,ue,S.normalized,S.colorSpace),Ce=S.isVideoTexture!==!0,Qe=me.__version===void 0||re===!0,oe=ne.dataReady,ct=b(S,Q);lt(n.TEXTURE_CUBE_MAP,S);let Ve;if(S.isDepthTexture){if(Ae=g(S.format===Bi,S.type),Qe)if(Ce)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ae,Q.width,Q.height);else for(let Re=0;Re<6;Re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ae,Q.width,Q.height,0,ae,ue,null)}else if(xe){Ce&&Qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,Ae,Q.width,Q.height);for(let Re=0;Re<6;Re++){Ve=D[Re].mipmaps;for(let ht=0;ht<Ve.length;ht++){let $t=Ve[ht];S.format!==yi?ae!==null?Ce?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ht,0,0,$t.width,$t.height,ae,$t.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ht,Ae,$t.width,$t.height,0,$t.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ht,0,0,$t.width,$t.height,ae,ue,$t.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ht,Ae,$t.width,$t.height,0,ae,ue,$t.data)}}}else{if(Ve=S.mipmaps,Ce&&Qe){Ve.length>0&&ct++;let Re=it(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,Ae,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Ue){Ce?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,D[Re].width,D[Re].height,ae,ue,D[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ae,D[Re].width,D[Re].height,0,ae,ue,D[Re].data);for(let ht=0;ht<Ve.length;ht++){let ai=Ve[ht].image[Re].image;Ce?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ht+1,0,0,ai.width,ai.height,ae,ue,ai.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ht+1,Ae,ai.width,ai.height,0,ae,ue,ai.data)}}else{Ce?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ae,ue,D[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ae,ae,ue,D[Re]);for(let ht=0;ht<Ve.length;ht++){let $t=Ve[ht];Ce?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ht+1,0,0,ae,ue,$t.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ht+1,Ae,ae,ue,$t.image[Re])}}}T(S)&&S.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),me.__version=ne.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function we(R,S,H,re,ne,me){let ve=r.convert(H.format,H.colorSpace),ee=r.convert(H.type),te=m(H.internalFormat,ve,ee,H.normalized,H.colorSpace),xe=i.get(S),Ue=i.get(H);if(Ue.__renderTarget=S,!xe.__hasExternalTextures){let D=Math.max(1,S.width>>me),Q=Math.max(1,S.height>>me);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,me,te,D,Q,S.depth,0,ve,ee,null):t.texImage2D(ne,me,te,D,Q,0,ve,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),pe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ne,Ue.__webglTexture,0,Lt(S)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ne,Ue.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function at(R,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){let re=S.depthTexture,ne=re&&re.isDepthTexture?re.type:null,me=g(S.stencilBuffer,ne),ve=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(S),me,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(S),me,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,me,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,R)}else{let re=S.textures;for(let ne=0;ne<re.length;ne++){let me=re[ne],ve=r.convert(me.format,me.colorSpace),ee=r.convert(me.type),te=m(me.internalFormat,ve,ee,me.normalized,me.colorSpace);pe(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(S),te,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(S),te,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,te,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function We(R,S,H){let re=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(S.depthTexture);ne.__renderTarget=S;let me=re?S.depthTexture.image[0]:S.depthTexture.image;(!ne.__webglTexture||me.width!==S.width||me.height!==S.height)&&(me.width=S.width,me.height=S.height,S.depthTexture.needsUpdate=!0),re?Te(S.depthTexture,0):Me(S.depthTexture,0);let ve=ne.__webglTexture,ee=Lt(S),te=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,xe=S.depthTexture.format===Bi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Di)pe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,te,ve,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,xe,te,ve,0);else if(S.depthTexture.format===Bi)pe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,te,ve,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,xe,te,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(R){let S=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let re=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),re){let ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,re.removeEventListener("dispose",ne)};re.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=re}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let re=0;re<6;re++)We(S.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?We(S.__webglFramebuffer[0],R,0):We(S.__webglFramebuffer,R,0);else if(H){S.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[re]),S.__webglDepthbuffer[re]===void 0)S.__webglDepthbuffer[re]=n.createRenderbuffer(),at(S.__webglDepthbuffer[re],R,!1);else{let ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=S.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,me)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),at(S.__webglDepthbuffer,R,!1);else{let ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(R,S,H){let re=i.get(R);S!==void 0&&we(re.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&dt(R)}function Tt(R){let S=R.texture,H=i.get(R),re=i.get(S);R.addEventListener("dispose",B),I(R);let ne=R.textures,me=R.isWebGLCubeRenderTarget===!0,ve=ne.length>1;if(ve||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=S.version,a.memory.textures++),me){H.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(S.mipmaps.length>0){H.__webglFramebuffer[ee]=[];for(let te=0;te<S.mipmaps.length;te++)H.__webglFramebuffer[ee][te]=n.createFramebuffer()}else H.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(S.mipmaps.length>0){H.__webglFramebuffer=[];for(let ee=0;ee<S.mipmaps.length;ee++)H.__webglFramebuffer[ee]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ve)for(let ee=0,te=ne.length;ee<te;ee++){let xe=i.get(ne[ee]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&pe(R)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ee=0;ee<ne.length;ee++){let te=ne[ee];H.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ee]);let xe=r.convert(te.format,te.colorSpace),Ue=r.convert(te.type),D=m(te.internalFormat,xe,Ue,te.normalized,te.colorSpace,R.isXRRenderTarget===!0),Q=Lt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,D,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,H.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),at(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),lt(n.TEXTURE_CUBE_MAP,S);for(let ee=0;ee<6;ee++)if(S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)we(H.__webglFramebuffer[ee][te],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else we(H.__webglFramebuffer[ee],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);T(S)?v(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let ee=0,te=ne.length;ee<te;ee++){let xe=ne[ee],Ue=i.get(xe),D=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,Ue.__webglTexture),lt(D,xe),we(H.__webglFramebuffer,R,xe,n.COLOR_ATTACHMENT0+ee,D,0),T(xe)&&v(D)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,re.__webglTexture),lt(ee,S),S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)we(H.__webglFramebuffer[te],R,S,n.COLOR_ATTACHMENT0,ee,te);else we(H.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,ee,0);T(S)?v(ee):S.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&dt(R)}function k(R){let S=R.textures;for(let H=0,re=S.length;H<re;H++){let ne=S[H];if(T(ne)&&ne.mipmapsAutoUpdate===!0){let me=E(R),ve=i.get(ne).__webglTexture;t.bindTexture(me,ve),v(me),t.unbindTexture()}}}let Kt=[];function pt(R){if(R.samples>0){if(pe(R)===!1){let S=R.textures,H=R.width,re=R.height,ne=n.COLOR_BUFFER_BIT,me=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(R),ee=S.length>1;if(ee)for(let xe=0;xe<S.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let xe=0;xe<S.length;xe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);let Ue=i.get(S[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ue,0)}n.blitFramebuffer(0,0,H,re,0,0,H,re,ne,n.NEAREST),l===!0&&(Kt.length=0,Kt.push(n.COLOR_ATTACHMENT0+xe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Kt.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Kt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let xe=0;xe<S.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);let Ue=i.get(S[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,Ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Lt(R){return Math.min(s.maxSamples,R.samples)}function pe(R){let S=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Xt(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Ze(R,S){let H=R.colorSpace,re=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==ha&&H!==ls&&(Mt.getTransfer(H)===At?(re!==yi||ne!==Bn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",H)),S}function it(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=Y,this.getTextureUnits=he,this.setTextureUnits=ye,this.setTexture2D=Me,this.setTexture2DArray=Ee,this.setTexture3D=Ge,this.setTextureCube=Te,this.rebindTextures=_t,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=we,this.useMultisampledRTT=pe,this.dispose=V}function yy(n,e){function t(i,s=ls){let r,a=Mt.getTransfer(s);if(i===Bn)return n.UNSIGNED_BYTE;if(i===Gl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===af)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===of)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sf)return n.BYTE;if(i===rf)return n.SHORT;if(i===Lr)return n.UNSIGNED_SHORT;if(i===zl)return n.INT;if(i===xi)return n.UNSIGNED_INT;if(i===Kn)return n.FLOAT;if(i===_i)return n.HALF_FLOAT;if(i===lf)return n.ALPHA;if(i===cf)return n.RGB;if(i===yi)return n.RGBA;if(i===Di)return n.DEPTH_COMPONENT;if(i===Bi)return n.DEPTH_STENCIL;if(i===Hl)return n.RED;if(i===Wl)return n.RED_INTEGER;if(i===As)return n.RG;if(i===Xl)return n.RG_INTEGER;if(i===ql)return n.RGBA_INTEGER;if(i===Ya||i===Za||i===Ja||i===Ka)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yl||i===Zl||i===Jl||i===Kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$l||i===jl||i===Ql||i===ec||i===tc||i===$a||i===nc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$l||i===jl)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ql)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ec)return r.COMPRESSED_R11_EAC;if(i===tc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$a)return r.COMPRESSED_RG11_EAC;if(i===nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ic||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===fc||i===uc||i===dc||i===pc||i===mc||i===gc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ic)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ac)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===cc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xc||i===_c||i===yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===xc)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mc||i===vc||i===ja||i===bc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var My=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vy=`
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

}`,Pf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Zn({vertexShader:My,fragmentShader:vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new P(new rt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},If=class extends Ni{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,f=null,u=null,_=null,y=typeof XRWebGLBinding<"u",d=new Pf,x={},M=t.getContextAttributes(),T=null,v=null,E=[],m=[],g=new fe,b=null,I=null,A=new Mn;A.viewport=new Ot;let L=new Mn;L.viewport=new Ot;let B=[A,L],N=new kl,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Me=E[j];return Me===void 0&&(Me=new vr,E[j]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(j){let Me=E[j];return Me===void 0&&(Me=new vr,E[j]=Me),Me.getGripSpace()},this.getHand=function(j){let Me=E[j];return Me===void 0&&(Me=new vr,E[j]=Me),Me.getHandSpace()};function J(j){let Me=m.indexOf(j.inputSource);if(Me===-1)return;let Ee=E[Me];Ee!==void 0&&(Ee.update(j.inputSource,j.frame,c||a),Ee.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let j=0;j<E.length;j++){let Me=m[j];Me!==null&&(m[j]=null,E[j].disconnect(Me))}F=null,V=null,d.reset();for(let j in x)delete x[j];if(e.setRenderTarget(T),u=null,f=null,p=null,s=null,v=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(g.width,g.height,!1),I!==null){let j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ge=null,Te=null;M.depth&&(Te=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=M.stencil?Bi:Di,Ge=M.stencil?Ks:xi);let Be={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(Be),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new qn(f.textureWidth,f.textureHeight,{format:yi,type:Bn,depthTexture:new as(f.textureWidth,f.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ee={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new qn(u.framebufferWidth,u.framebufferHeight,{format:yi,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function K(j){for(let Me=0;Me<j.removed.length;Me++){let Ee=j.removed[Me],Ge=m.indexOf(Ee);Ge>=0&&(m[Ge]=null,E[Ge].disconnect(Ee))}for(let Me=0;Me<j.added.length;Me++){let Ee=j.added[Me],Ge=m.indexOf(Ee);if(Ge===-1){for(let Be=0;Be<E.length;Be++)if(Be>=m.length){m.push(Ee),Ge=Be;break}else if(m[Be]===null){m[Be]=Ee,Ge=Be;break}if(Ge===-1)break}let Te=E[Ge];Te&&Te.connect(Ee)}}function q(j,Me){Me===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Me.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Me=j.near,Ee=j.far;d.texture!==null&&(d.depthNear>0&&(Me=d.depthNear),d.depthFar>0&&(Ee=d.depthFar)),N.near=L.near=A.near=Me,N.far=L.far=A.far=Ee,(F!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,V=N.far),N.layers.mask=j.layers.mask|6,A.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let Ge=j.parent,Te=N.cameras;q(N,Ge);for(let Be=0;Be<Te.length;Be++)q(Te[Be],Ge);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),Y(j,N,Ge)};function Y(j,Me,Ee){Ee===null?j.matrix.copy(Me.matrixWorld):(j.matrix.copy(Ee.matrixWorld),j.matrix.invert(),j.matrix.multiply(Me.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Me.projectionMatrix),j.projectionMatrixInverse.copy(Me.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=pl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(N)},this.getCameraTexture=function(j){return x[j]};let he=null;function ye(j,Me){if(h=Me.getViewerPose(c||a),_=Me,h!==null){let Ee=h.views;u!==null&&(e.setRenderTargetFramebuffer(v,u.framebuffer),e.setRenderTarget(v));let Ge=!1;Ee.length!==N.cameras.length&&(N.cameras.length=0,Ge=!0);for(let Xe=0;Xe<Ee.length;Xe++){let lt=Ee[Xe],xt=null;if(u!==null)xt=u.getViewport(lt);else{let ge=p.getViewSubImage(f,lt);xt=ge.viewport,Xe===0&&(e.setRenderTargetTextures(v,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(v))}let se=B[Xe];se===void 0&&(se=new Mn,se.layers.enable(Xe),se.viewport=new Ot,B[Xe]=se),se.matrix.fromArray(lt.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(lt.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(xt.x,xt.y,xt.width,xt.height),Xe===0&&(N.matrix.copy(se.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ge===!0&&N.cameras.push(se)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=i.getBinding();let Xe=p.getDepthInformation(Ee[0]);Xe&&Xe.isValid&&Xe.texture&&d.init(Xe,s.renderState)}if(Te&&Te.includes("camera-access")&&y){e.state.unbindTexture(),p=i.getBinding();for(let Xe=0;Xe<Ee.length;Xe++){let lt=Ee[Xe].camera;if(lt){let xt=x[lt];xt||(xt=new Ea,x[lt]=xt);let se=p.getCameraImage(lt);xt.sourceTexture=se}}}}for(let Ee=0;Ee<E.length;Ee++){let Ge=m[Ee],Te=E[Ee];Ge!==null&&Te!==void 0&&Te.update(Ge,Me,c||a)}he&&he(j,Me),Me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Me}),_=null}let Fe=new vp;Fe.setAnimationLoop(ye),this.setAnimationLoop=function(j){he=j},this.dispose=function(){}}},by=new gt,Ip=new st;Ip.set(-1,0,0,0,1,0,0,0,1);function Sy(n,e){function t(d,x){d.matrixAutoUpdate===!0&&d.updateMatrix(),x.value.copy(d.matrix)}function i(d,x){x.color.getRGB(d.fogColor.value,xf(n)),x.isFog?(d.fogNear.value=x.near,d.fogFar.value=x.far):x.isFogExp2&&(d.fogDensity.value=x.density)}function s(d,x,M,T,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(d,x):x.isMeshLambertMaterial?(r(d,x),x.envMap&&(d.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(d,x),p(d,x)):x.isMeshPhongMaterial?(r(d,x),h(d,x),x.envMap&&(d.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(d,x),f(d,x),x.isMeshPhysicalMaterial&&u(d,x,v)):x.isMeshMatcapMaterial?(r(d,x),_(d,x)):x.isMeshDepthMaterial?r(d,x):x.isMeshDistanceMaterial?(r(d,x),y(d,x)):x.isMeshNormalMaterial?r(d,x):x.isLineBasicMaterial?(a(d,x),x.isLineDashedMaterial&&o(d,x)):x.isPointsMaterial?l(d,x,M,T):x.isSpriteMaterial?c(d,x):x.isShadowMaterial?(d.color.value.copy(x.color),d.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(d,x){d.opacity.value=x.opacity,x.color&&d.diffuse.value.copy(x.color),x.emissive&&d.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(d.map.value=x.map,t(x.map,d.mapTransform)),x.alphaMap&&(d.alphaMap.value=x.alphaMap,t(x.alphaMap,d.alphaMapTransform)),x.bumpMap&&(d.bumpMap.value=x.bumpMap,t(x.bumpMap,d.bumpMapTransform),d.bumpScale.value=x.bumpScale,x.side===cn&&(d.bumpScale.value*=-1)),x.normalMap&&(d.normalMap.value=x.normalMap,t(x.normalMap,d.normalMapTransform),d.normalScale.value.copy(x.normalScale),x.side===cn&&d.normalScale.value.negate()),x.displacementMap&&(d.displacementMap.value=x.displacementMap,t(x.displacementMap,d.displacementMapTransform),d.displacementScale.value=x.displacementScale,d.displacementBias.value=x.displacementBias),x.emissiveMap&&(d.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,d.emissiveMapTransform)),x.specularMap&&(d.specularMap.value=x.specularMap,t(x.specularMap,d.specularMapTransform)),x.alphaTest>0&&(d.alphaTest.value=x.alphaTest);let M=e.get(x),T=M.envMap,v=M.envMapRotation;T&&(d.envMap.value=T,d.envMapRotation.value.setFromMatrix4(by.makeRotationFromEuler(v)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Ip),d.reflectivity.value=x.reflectivity,d.ior.value=x.ior,d.refractionRatio.value=x.refractionRatio),x.lightMap&&(d.lightMap.value=x.lightMap,d.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,d.lightMapTransform)),x.aoMap&&(d.aoMap.value=x.aoMap,d.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,d.aoMapTransform))}function a(d,x){d.diffuse.value.copy(x.color),d.opacity.value=x.opacity,x.map&&(d.map.value=x.map,t(x.map,d.mapTransform))}function o(d,x){d.dashSize.value=x.dashSize,d.totalSize.value=x.dashSize+x.gapSize,d.scale.value=x.scale}function l(d,x,M,T){d.diffuse.value.copy(x.color),d.opacity.value=x.opacity,d.size.value=x.size*M,d.scale.value=T*.5,x.map&&(d.map.value=x.map,t(x.map,d.uvTransform)),x.alphaMap&&(d.alphaMap.value=x.alphaMap,t(x.alphaMap,d.alphaMapTransform)),x.alphaTest>0&&(d.alphaTest.value=x.alphaTest)}function c(d,x){d.diffuse.value.copy(x.color),d.opacity.value=x.opacity,d.rotation.value=x.rotation,x.map&&(d.map.value=x.map,t(x.map,d.mapTransform)),x.alphaMap&&(d.alphaMap.value=x.alphaMap,t(x.alphaMap,d.alphaMapTransform)),x.alphaTest>0&&(d.alphaTest.value=x.alphaTest)}function h(d,x){d.specular.value.copy(x.specular),d.shininess.value=Math.max(x.shininess,1e-4)}function p(d,x){x.gradientMap&&(d.gradientMap.value=x.gradientMap)}function f(d,x){d.metalness.value=x.metalness,x.metalnessMap&&(d.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,d.metalnessMapTransform)),d.roughness.value=x.roughness,x.roughnessMap&&(d.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,d.roughnessMapTransform)),x.envMap&&(d.envMapIntensity.value=x.envMapIntensity)}function u(d,x,M){d.ior.value=x.ior,x.diffuseRoughness>0&&(d.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),x.sheen>0&&(d.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),d.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(d.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,d.sheenColorMapTransform)),x.sheenRoughnessMap&&(d.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,d.sheenRoughnessMapTransform))),x.clearcoat>0&&(d.clearcoat.value=x.clearcoat,d.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(d.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,d.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(d.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===cn&&d.clearcoatNormalScale.value.negate())),x.dispersion>0&&(d.dispersion.value=x.dispersion),x.retroreflectivity>0&&(d.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(d.iridescence.value=x.iridescence,d.iridescenceIOR.value=x.iridescenceIOR,d.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(d.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,d.iridescenceMapTransform)),x.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),x.transmission>0&&(d.transmission.value=x.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(d.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,d.transmissionMapTransform)),d.thickness.value=x.thickness,x.thicknessMap&&(d.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=x.attenuationDistance,d.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(d.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(d.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=x.specularIntensity,d.specularColor.value.copy(x.specularColor),x.specularColorMap&&(d.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,d.specularColorMapTransform)),x.specularIntensityMap&&(d.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,x){x.matcap&&(d.matcap.value=x.matcap)}function y(d,x){let M=e.get(x).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ty(n,e,t,i){let s={},r={};function a(M,T){let v=T.program;i.uniformBlockBinding(M,v,s[M.id])}function o(M,T){let v=s[M.id];v===void 0&&(_(M),v=l(M),s[M.id]=v,M.addEventListener("dispose",d));let E=T.program;i.updateUBOMapping(M,E);let m=e.render.frame;r[M.id]!==m&&(c(M),r[M.id]=m)}function l(M){let T=n.createBuffer(),v=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,v,E),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],v=M.uniforms,E=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let m=0,g=v.length;m<g;m++){let b=v[m];if(Array.isArray(b))for(let I=0,A=b.length;I<A;I++)h(b[I],m,I,E);else h(b,m,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,T,v,E){if(f(M,T,v,E)===!0){let m=M.__offset,g=M.value;if(Array.isArray(g)){let b=0;for(let I=0;I<g.length;I++){let A=g[I],L=y(A,!0);p(A,M.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,m,M.__data)}}function p(M,T,v){typeof M=="number"||typeof M=="boolean"?T[v]=M:M.isMatrix3?(T[v]=M.elements[0],T[v+1]=M.elements[1],T[v+2]=M.elements[2],T[v+3]=0,T[v+4]=M.elements[3],T[v+5]=M.elements[4],T[v+6]=M.elements[5],T[v+7]=0,T[v+8]=M.elements[6],T[v+9]=M.elements[7],T[v+10]=M.elements[8],T[v+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-v),v):M.toArray(T,v)}function f(M,T,v,E){let m=M.value,g=T+"_"+v;if(Array.isArray(m)){E[g]===void 0&&(E[g]=[]);let b=E[g],I=!1;for(let A=0;A<m.length;A++)u(m[A],b,A)===!0&&(I=!0);return I}return u(m,E,g)}function u(M,T,v){if(T[v]===void 0)return typeof M=="number"||typeof M=="boolean"?T[v]=M:ArrayBuffer.isView(M)?T[v]=M.slice():T[v]=M.clone(),!0;{let E=T[v];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return T[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function _(M){let T=M.uniforms,v=0,E=16;for(let g=0,b=T.length;g<b;g++){let I=Array.isArray(T[g])?T[g]:[T[g]];for(let A=0,L=I.length;A<L;A++){let B=I[A],N=Array.isArray(B.value)?B.value:[B.value],F=Array.isArray(T[g])||Array.isArray(B.value),V=v;for(let G=0,K=N.length;G<K;G++){let q=N[G],Y=y(q,F),he=v%E,ye=he%Y.boundary,Fe=he+ye;v+=ye,Fe!==0&&E-Fe<Y.storage&&(v+=E-Fe),G===0&&(V=v),v+=Y.storage}let J=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new J((v-V)/Float32Array.BYTES_PER_ELEMENT),B.__offset=V}}let m=v%E;return m>0&&(v+=E-m),M.__size=v,M.__cache={},this}function y(M,T){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):et("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function d(M){let T=M.target;T.removeEventListener("dispose",d),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function x(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:x}}var wy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function Ay(){return zi===null&&(zi=new va(wy,16,16,As,_i),zi.name="DFG_LUT",zi.minFilter=Pn,zi.magFilter=Pn,zi.wrapS=Pi,zi.wrapT=Pi,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var Pc=class{constructor(e={}){let{canvas:t=Vd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Bn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let y=u,d=new Set([ql,Xl,Wl]),x=new Set([Bn,xi,Lr,Ks,Gl,Vl]),M=new Uint32Array(4),T=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,m=null,g=[],b=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,B=null,N=null,F=null,V=null;this._outputColorSpace=Rn;let J=0,G=0,K=null,q=-1,Y=null,he=new Ot,ye=new Ot,Fe=null,j=new Je(0),Me=0,Ee=t.width,Ge=t.height,Te=1,Be=null,It=null,Xe=new Ot(0,0,Ee,Ge),lt=new Ot(0,0,Ee,Ge),xt=!1,se=new Ms,ge=new _l,de=!1,Ne=!1,we=new gt,at=new U,We=new Ot,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function Tt(){return K===null?Te:1}let k=i;function Kt(w,O){return t.getContext(w,O)}let pt,Lt,pe,Xt,Ze,it,R,S,H,re,ne,me,ve,ee,te,xe,Ue,D,Q,ae,ue,Ae,Ce;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Re,!1),k===null){let O="webgl2";if(k=Kt(O,w),k===null)throw Kt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(w){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Ke("WebGLRenderer: "+w.message),w}function Qe(){pt=new O1(k),pt.init(),ue=new yy(k,pt),Lt=new A1(k,pt,e,ue),pe=new xy(k,pt),Lt.reversedDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),N=k.createFramebuffer(),F=k.createFramebuffer(),V=k.createFramebuffer(),Xt=new z1(k),Ze=new iy,it=new _y(k,pt,pe,Ze,Lt,ue,Xt),R=new F1(A),S=new Bm(k),Ae=new T1(k,S),H=new k1(k,S,Xt,Ae),re=new V1(k,H,S,Ae,Xt),D=new G1(k,Lt,it),te=new E1(Ze),ne=new ny(A,R,pt,Lt,Ae,te),me=new Sy(A,Ze),ve=new ry,ee=new fy(pt),Ue=new S1(A,R,pe,re,_,l),xe=new gy(A,re,Lt),Ce=new Ty(k,Xt,Lt,pe),Q=new w1(k,pt,Xt),ae=new B1(k,pt,Xt),Xt.programs=ne.programs,A.capabilities=Lt,A.extensions=pt,A.properties=Ze,A.renderLists=ve,A.shadowMap=xe,A.state=pe,A.info=Xt}y!==Bn&&(I=new W1(y,t.width,t.height,o,s,r));let oe=new If(A,k);this.xr=oe,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let w=pt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=pt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(w){w===void 0||w===Te||(Te=w,this.setSize(Ee,Ge,!1))},this.getSize=function(w){return w.set(Ee,Ge)},this.setSize=function(w,O,Z=!0){if(oe.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=w,Ge=O,t.width=Math.floor(w*Te),t.height=Math.floor(O*Te),Z===!0&&(t.style.width=w+"px",t.style.height=O+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(Ee*Te,Ge*Te).floor()},this.setDrawingBufferSize=function(w,O,Z){Ee=w,Ge=O,Te=Z,t.width=Math.floor(w*Z),t.height=Math.floor(O*Z),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(y===Bn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(he)},this.getViewport=function(w){return w.copy(Xe)},this.setViewport=function(w,O,Z,W){w.isVector4?Xe.set(w.x,w.y,w.z,w.w):Xe.set(w,O,Z,W),pe.viewport(he.copy(Xe).multiplyScalar(Tt()).round())},this.getScissor=function(w){return w.copy(lt)},this.setScissor=function(w,O,Z,W){w.isVector4?lt.set(w.x,w.y,w.z,w.w):lt.set(w,O,Z,W),pe.scissor(ye.copy(lt).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(w){pe.setScissorTest(xt=w)},this.setOpaqueSort=function(w){Be=w},this.setTransparentSort=function(w){It=w},this.getClearColor=function(w){return w.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,Z=!0){let W=0;if(w){let X=!1;if(K!==null){let be=K.texture.format;X=d.has(be)}if(X){let be=K.texture.type,Oe=x.has(be),Se=Ue.getClearColor(),De=Ue.getClearAlpha(),qe=Se.r,nt=Se.g,yt=Se.b;Oe?(M[0]=qe,M[1]=nt,M[2]=yt,M[3]=De,k.clearBufferuiv(k.COLOR,0,M)):(T[0]=qe,T[1]=nt,T[2]=yt,T[3]=De,k.clearBufferiv(k.COLOR,0,T))}else W|=k.COLOR_BUFFER_BIT}O&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),B=w},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),I!==null&&I.dispose(),Ue.dispose(),ve.dispose(),ee.dispose(),it.dispose(),Ze.dispose(),R.dispose(),re.dispose(),H.dispose(),Ae.dispose(),Ce.dispose(),ne.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",xu),oe.removeEventListener("sessionend",_u),Fs.stop()};function ct(w){w.preventDefault(),pf("WebGLRenderer: Context Lost."),L=!0}function Ve(){pf("WebGLRenderer: Context Restored."),L=!1;let w=Xt.autoReset,O=xe.enabled,Z=xe.autoUpdate,W=xe.needsUpdate,X=xe.type;Qe(),Xt.autoReset=w,xe.enabled=O,xe.autoUpdate=Z,xe.needsUpdate=W,xe.type=X}function Re(w){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ht(w){let O=w.target;O.removeEventListener("dispose",ht),$t(O)}function $t(w){ai(w),Ze.remove(w)}function ai(w){let O=Ze.get(w).programs;O!==void 0&&(O.forEach(function(Z){ne.releaseProgram(Z)}),(w.isShaderMaterial||w.isNodeMaterial)&&ne.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,Z,W,X,be){O===null&&(O=dt);let Oe=X.isMesh&&X.matrixWorld.determinantAffine()<0,Se=b0(w,O,Z,W,X);pe.setMaterial(W,Oe);let De=Z.index,qe=1;if(W.wireframe===!0){if(De=H.getWireframeAttribute(Z),De===void 0)return;qe=2}let nt=Z.drawRange,yt=Z.attributes.position,ze=nt.start*qe,mt=(nt.start+nt.count)*qe;be!==null&&(ze=Math.max(ze,be.start*qe),mt=Math.min(mt,(be.start+be.count)*qe)),De!==null?(ze=Math.max(ze,0),mt=Math.min(mt,De.count)):yt!=null&&(ze=Math.max(ze,0),mt=Math.min(mt,yt.count));let qt=mt-ze;if(qt<0||qt===1/0)return;Ae.setup(X,W,Se,Z,De);let Ft,Dt=Q;if(De!==null&&(Ft=S.get(De),Dt=ae,Dt.setIndex(Ft)),X.isMesh)W.wireframe===!0?(pe.setLineWidth(W.wireframeLinewidth*Tt()),Dt.setMode(k.LINES)):Dt.setMode(k.TRIANGLES);else if(X.isLine){let gn=W.linewidth;gn===void 0&&(gn=1),pe.setLineWidth(gn*Tt()),X.isLineSegments?Dt.setMode(k.LINES):X.isLineLoop?Dt.setMode(k.LINE_LOOP):Dt.setMode(k.LINE_STRIP)}else X.isPoints?Dt.setMode(k.POINTS):X.isSprite&&Dt.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))Dt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let gn=X._multiDrawStarts,ke=X._multiDrawCounts,Cn=X._multiDrawCount,wt=De?S.get(De).bytesPerElement:1,Os=Ze.get(W).currentProgram.getUniforms();for(let xn=0;xn<Cn;xn++)Os.setValue(k,"_gl_DrawID",xn),Dt.render(gn[xn]/wt,ke[xn])}else if(X.isInstancedMesh)Dt.renderInstances(ze,qt,X.count);else if(Z.isInstancedBufferGeometry){let gn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ke=Math.min(Z.instanceCount,gn);Dt.renderInstances(ze,qt,ke)}else Dt.render(ze,qt)};function gu(w,O,Z,W){B!==null&&w.isNodeMaterial&&B.setObject(W,w),de===!0&&te.setState(w,Z,!1),w.transparent===!0&&w.side===Oi&&w.forceSinglePass===!1?(w.side=cn,w.needsUpdate=!0,Qr(w,O,W),w.side=Ts,w.needsUpdate=!0,Qr(w,O,W),w.side=Oi):Qr(w,O,W)}this.compile=function(w,O,Z=null){Z===null&&(Z=w),B!==null&&B.renderStart(w,O,Z),m=ee.get(Z),m.init(O),b.push(m),Z.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),w!==Z&&w.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights(),B!==null&&B.updateLights(m.state.lightsArray),Ne=this.localClippingEnabled,de=te.init(this.clippingPlanes,Ne),de===!0&&te.setGlobalState(this.clippingPlanes,O),B!==null&&xe.render(m.state.shadowsArray,Z,O);let W=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let be=X.material;if(be)if(Array.isArray(be))for(let Oe=0;Oe<be.length;Oe++){let Se=be[Oe];gu(Se,Z,O,X),W.add(Se)}else gu(be,Z,O,X),W.add(be)}),m=b.pop(),B!==null&&B.renderEnd(),W},this.compileAsync=function(w,O,Z=null){let W=this.compile(w,O,Z);return new Promise(X=>{function be(){if(W.forEach(function(Oe){let De=Ze.get(Oe).currentProgram;(De===void 0||De.isReady())&&W.delete(Oe)}),W.size===0){X(w);return}setTimeout(be,10)}pt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let th=null;function M0(w){th&&th(w)}function xu(){Fs.stop()}function _u(){Fs.start()}let Fs=new vp;Fs.setAnimationLoop(M0),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(w){th=w,oe.setAnimationLoop(w),w===null?Fs.stop():Fs.start()},oe.addEventListener("sessionstart",xu),oe.addEventListener("sessionend",_u),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;B!==null&&B.renderStart(w,O);let Z=oe.enabled===!0&&oe.isPresenting===!0,W=I!==null&&(K===null||Z)&&I.begin(A,K);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(O),O=oe.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,O,K),m=ee.get(w,b.length),m.init(O),m.state.textureUnits=it.getTextureUnits(),b.push(m),we.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ge.setFromArrayCamera(O):se.setFromProjectionMatrix(we,ti,O.reversedDepth),Ne=this.localClippingEnabled,de=te.init(this.clippingPlanes,Ne),E=ve.get(w,g.length),E.init(),g.push(E),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Oe=A.xr.getDepthSensingMesh();Oe!==null&&nh(Oe,O,-1/0,A.sortObjects)}nh(w,O,0,A.sortObjects),E.finish(),B!==null&&B.updateLights(m.state.lightsArray),A.sortObjects===!0&&E.sort(Be,It),_t=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,_t&&Ue.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),de===!0&&te.beginShadows();let X=m.state.shadowsArray;if(xe.render(X,w,O),de===!0&&te.endShadows(),(W&&I.hasRenderPass())===!1){let Oe=E.opaque,Se=E.transmissive;if(m.setupLights(),O.isArrayCamera){let De=O.cameras;if(Se.length>0)for(let qe=0,nt=De.length;qe<nt;qe++){let yt=De[qe];Mu(Oe,Se,w,yt)}_t&&Ue.render(w);for(let qe=0,nt=De.length;qe<nt;qe++){let yt=De[qe];yu(E,w,yt,yt.viewport)}}else Se.length>0&&Mu(Oe,Se,w,O),_t&&Ue.render(w),yu(E,w,O)}K!==null&&G===0&&(it.updateMultisampleRenderTarget(K),it.updateRenderTargetMipmap(K)),W&&I.end(A),w.isScene===!0&&w.onAfterRender(A,w,O),Ae.resetDefaultState(),q=-1,Y=null,b.pop(),b.length>0?(m=b[b.length-1],it.setTextureUnits(m.state.textureUnits),de===!0&&te.setGlobalState(A.clippingPlanes,m.state.camera)):m=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,B!==null&&B.renderEnd()};function nh(w,O,Z,W){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){let Oe=O.isArrayCamera?ge:se;if(!w.frustumCulled||w.intersectsFrustum(Oe)){W&&We.setFromMatrixPosition(w.matrixWorld).applyMatrix4(we);let Se=re.update(w),De=w.material;De.visible&&E.push(w,Se,De,Z,We.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Oe=O.isArrayCamera?ge:se;if(!w.frustumCulled||w.intersectsFrustum(Oe)){let Se=re.update(w),De=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),We.copy(w.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),We.copy(Se.boundingSphere.center)),We.applyMatrix4(w.matrixWorld).applyMatrix4(we)),Array.isArray(De)){let qe=Se.groups;for(let nt=0,yt=qe.length;nt<yt;nt++){let ze=qe[nt],mt=De[ze.materialIndex];mt&&mt.visible&&E.push(w,Se,mt,Z,We.z,ze,O)}}else De.visible&&E.push(w,Se,De,Z,We.z,null,O)}}}let be=w.children;for(let Oe=0,Se=be.length;Oe<Se;Oe++)nh(be[Oe],O,Z,W)}function yu(w,O,Z,W){let{opaque:X,transmissive:be,transparent:Oe}=w;m.setupLightsView(Z),de===!0&&te.setGlobalState(A.clippingPlanes,Z),W&&pe.viewport(he.copy(W)),X.length>0&&wo(X,O,Z),be.length>0&&wo(be,O,Z),Oe.length>0&&wo(Oe,O,Z),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Mu(w,O,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(m.state.transmissionRenderTarget[W.id]===void 0){let ze=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");m.state.transmissionRenderTarget[W.id]=new qn(1,1,{generateMipmaps:!0,type:ze?_i:Bn,minFilter:Js,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let be=m.state.transmissionRenderTarget[W.id],Oe=W.viewport||he;be.setSize(Oe.z*A.transmissionResolutionScale,Oe.w*A.transmissionResolutionScale);let Se=A.getRenderTarget(),De=A.getActiveCubeFace(),qe=A.getActiveMipmapLevel();A.setRenderTarget(be),A.getClearColor(j),Me=A.getClearAlpha(),Me<1&&A.setClearColor(16777215,.5),A.clear(),_t&&Ue.render(Z);let nt=A.toneMapping;A.toneMapping=ki;let yt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),de===!0&&te.setGlobalState(A.clippingPlanes,W),wo(w,Z,W),it.updateMultisampleRenderTarget(be),it.updateRenderTargetMipmap(be),pt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let mt=0,qt=O.length;mt<qt;mt++){let Ft=O[mt],{object:Dt,geometry:gn,material:ke,group:Cn}=Ft;if(ke.side===Oi&&Dt.layers.test(W.layers)){let wt=ke.side;ke.side=cn,ke.needsUpdate=!0,vu(Dt,Z,W,gn,ke,Cn),ke.side=wt,ke.needsUpdate=!0,ze=!0}}ze===!0&&(it.updateMultisampleRenderTarget(be),it.updateRenderTargetMipmap(be))}A.setRenderTarget(Se,De,qe),A.setClearColor(j,Me),yt!==void 0&&(W.viewport=yt),A.toneMapping=nt}function wo(w,O,Z){let W=O.isScene===!0?O.overrideMaterial:null;for(let X=0,be=w.length;X<be;X++){let Oe=w[X],{object:Se,geometry:De,group:qe}=Oe,nt=Oe.material;nt.allowOverride===!0&&W!==null&&(nt=W),Se.layers.test(Z.layers)&&vu(Se,O,Z,De,nt,qe)}}function vu(w,O,Z,W,X,be){B!==null&&X.isNodeMaterial&&B.setObject(w,X),w.onBeforeRender(A,O,Z,W,X,be),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(A,O,Z,W,w,be),X.transparent===!0&&X.side===Oi&&X.forceSinglePass===!1?(X.side=cn,X.needsUpdate=!0,A.renderBufferDirect(Z,O,W,X,w,be),X.side=Ts,X.needsUpdate=!0,A.renderBufferDirect(Z,O,W,X,w,be),X.side=Oi):A.renderBufferDirect(Z,O,W,X,w,be),w.onAfterRender(A,O,Z,W,X,be)}function bu(w){let O=0;for(let Z of w)Z.texture!==null&&O++;return O}function Qr(w,O,Z){O.isScene!==!0&&(O=dt);let W=Ze.get(w),X=m.state.lights,be=m.state.shadowsArray,Oe=X.state.version,Se=ne.getParameters(w,X.state,be,O,Z,m.state.lightProbeGridArray),De=ne.getProgramCacheKey(Se),qe=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let nt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=R.get(w.envMap||W.environment,nt),W.envMapRotation=W.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,qe===void 0&&(w.addEventListener("dispose",ht),qe=new Map,W.programs=qe,W.programVariants=new Map);let yt=qe.get(De);if(yt!==void 0){if(W.currentProgram===yt&&W.lightsStateVersion===Oe)return Tu(w,Se),yt}else Se.uniforms=ne.getUniforms(w),B!==null&&w.isNodeMaterial&&B.build(w,Z,Se),w.onBeforeCompile(Se,A),yt=ne.acquireProgram(Se,De),qe.set(De,yt),W.uniforms=Se.uniforms;let ze=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ze.clippingPlanes=te.uniform),Tu(w,Se),W.needsLights=T0(w),W.lightsStateVersion=Oe,W.needsLights&&(ze.ambientLightColor.value=X.state.ambient,ze.sunLights.value=X.state.sun,ze.sunLightShadows.value=X.state.sunShadow,ze.directionalLights.value=X.state.directional,ze.directionalLightShadows.value=X.state.directionalShadow,ze.spotLights.value=X.state.spot,ze.spotLightShadows.value=X.state.spotShadow,ze.rectAreaLights.value=X.state.rectArea,ze.ltc_1.value=X.state.rectAreaLTC1,ze.ltc_2.value=X.state.rectAreaLTC2,ze.pointLights.value=X.state.point,ze.pointLightShadows.value=X.state.pointShadow,ze.hemisphereLights.value=X.state.hemi,ze.sunShadowMatrix.value=X.state.sunShadowMatrix,ze.sunShadowCascade.value=X.state.sunShadowCascade,ze.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ze.spotLightMatrix.value=X.state.spotLightMatrix,ze.spotLightMap.value=X.state.spotLightMap,ze.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=bu(m.state.lightProbeGridArray),W.currentProgram=yt,W.uniformsList=null,yt}function v0(w,O,Z,W,X){let be=Ze.get(w),Oe=be.currentProgram.id+","+W+","+X,Se=be.programVariants.get(Oe);return Se===void 0?(Se=Qr(w,O,Z),be.programVariants.set(Oe,Se)):(be.currentProgram=Se,be.uniformsList=null,be.outputColorSpace=W,be.toneMapping=X),Se}function Su(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Nr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Tu(w,O){let Z=Ze.get(w);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function b0(w,O,Z,W,X){O.isScene!==!0&&(O=dt),it.resetTextureUnits();let be=O.fog,Oe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,Se=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Mt.workingColorSpace,De=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,qe=R.get(W.envMap||Oe,De),nt=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,yt=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ze=!!Z.morphAttributes.position,mt=!!Z.morphAttributes.normal,qt=!!Z.morphAttributes.color,Ft=ki;W.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ft=A.toneMapping);let Dt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,gn=Dt!==void 0?Dt.length:0,ke=Ze.get(W),Cn=m.state.lights;if(de===!0&&(Ne===!0||w!==Y)){let kt=w===Y&&W.id===q;te.setState(W,w,kt)}let wt=!1,Os=!1;W.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Cn.state.version||X.isBatchedMesh&&ke.batching===!1||!X.isBatchedMesh&&ke.batching===!0||X.isBatchedMesh&&ke.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&ke.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&ke.instancing===!1||!X.isInstancedMesh&&ke.instancing===!0||X.isSkinnedMesh&&ke.skinning===!1||!X.isSkinnedMesh&&ke.skinning===!0||X.isInstancedMesh&&ke.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ke.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ke.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ke.instancingMorph===!1&&X.morphTexture!==null||ke.envMap!==qe||W.fog===!0&&ke.fog!==be||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==te.numPlanes||ke.numIntersection!==te.numIntersection)||ke.vertexAlphas!==nt||ke.vertexTangents!==yt||ke.morphTargets!==ze||ke.morphNormals!==mt||ke.morphColors!==qt||ke.morphTargetsCount!==gn||ke.numLightProbeGrids!==bu(m.state.lightProbeGridArray)?wt=!0:(ke.outputColorSpace!==Se||ke.toneMapping!==Ft)&&(Os=!0):(wt=!0,ke.__version=W.version);let xn=ke.currentProgram;(wt===!0||Os===!0)&&(xn=Os===!0?v0(W,O,X,Se,Ft):Qr(W,O,X),B&&W.isNodeMaterial&&B.onUpdateProgram(W,xn,ke));let Ao=!1,ms=!1,ks=!1,bt=xn.getUniforms(),on=ke.uniforms;if(pe.useProgram(xn.program)&&(Ao=!0,ms=!0,ks=!0),W.id!==q&&(q=W.id,ms=!0),Ao||Y!==w){pe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),bt.setValue(k,"projectionMatrix",w.projectionMatrix),bt.setValue(k,"viewMatrix",w.matrixWorldInverse);let tn=bt.map.cameraPosition;tn!==void 0&&tn.setValue(k,at.setFromMatrixPosition(w.matrixWorld)),Lt.logarithmicDepthBuffer&&bt.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&bt.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),Y!==w&&(Y=w,ms=!0,ks=!0)}if(ke.needsLights&&(Cn.state.sunShadowMap.length>0&&bt.setValue(k,"sunShadowMap",Cn.state.sunShadowMap,it),Cn.state.directionalShadowMap.length>0&&bt.setValue(k,"directionalShadowMap",Cn.state.directionalShadowMap,it),Cn.state.spotShadowMap.length>0&&bt.setValue(k,"spotShadowMap",Cn.state.spotShadowMap,it),Cn.state.pointShadowMap.length>0&&bt.setValue(k,"pointShadowMap",Cn.state.pointShadowMap,it)),X.isSkinnedMesh){bt.setOptional(k,X,"bindMatrix"),bt.setOptional(k,X,"bindMatrixInverse");let kt=X.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),bt.setValue(k,"boneTexture",kt.boneTexture,it))}X.isBatchedMesh&&(bt.setOptional(k,X,"batchingTexture"),bt.setValue(k,"batchingTexture",X._matricesTexture,it),bt.setOptional(k,X,"batchingIdTexture"),bt.setValue(k,"batchingIdTexture",X._indirectTexture,it),bt.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&bt.setValue(k,"batchingColorTexture",X._colorsTexture,it));let oi=Z.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&D.update(X,Z,xn),(ms||ke.receiveShadow!==X.receiveShadow)&&(ke.receiveShadow=X.receiveShadow,bt.setValue(k,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(on.envMapIntensity.value=O.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=Ay()),ms){if(bt.setValue(k,"toneMappingExposure",A.toneMappingExposure),ke.needsLights&&S0(on,ks),be&&W.fog===!0&&me.refreshFogUniforms(on,be),me.refreshMaterialUniforms(on,W,Te,Ge,m.state.transmissionRenderTarget[w.id]),ke.needsLights&&ke.numLightProbeGrids>0){let kt=v,tn=0;for(let Ei of m.state.lightProbeGridArray)Ei.texture!==null&&(kt.textures[tn]=Ei.texture,kt.min[tn]=Ei.boundingBox.min,kt.max[tn]=Ei.boundingBox.max,kt.resolution[tn]=Ei.resolution,kt.intensity[tn]=Ei.intensity,tn++);for(let Ei in kt)kt[Ei].length=tn;on.probesSH.value=kt.textures,on.probesMin.value=kt.min,on.probesMax.value=kt.max,on.probesResolution.value=kt.resolution,on.probesIntensity.value=kt.intensity}Nr.upload(k,Su(ke),on,it)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Nr.upload(k,Su(ke),on,it),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&bt.setValue(k,"center",X.center),bt.setValue(k,"modelViewMatrix",X.modelViewMatrix),bt.setValue(k,"normalMatrix",X.normalMatrix),bt.setValue(k,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let kt=W.uniformsGroups;for(let tn=0,Ei=kt.length;tn<Ei;tn++){let Au=kt[tn];Ce.update(Au,xn),Ce.bind(Au,xn)}}return xn}function S0(w,O){w.ambientLightColor.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function T0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(w,O,Z){let W=Ze.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ze.get(w.texture).__webglTexture=O,Ze.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let Z=Ze.get(w);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,Z=0){K=w,J=O,G=Z;let W=null,X=!1,be=!1;if(w){let Se=Ze.get(w);if(Se.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(k.FRAMEBUFFER,Se.__webglFramebuffer),he.copy(w.viewport),ye.copy(w.scissor),Fe=w.scissorTest,pe.viewport(he),pe.scissor(ye),pe.setScissorTest(Fe),q=-1;return}else if(Se.__webglFramebuffer===void 0)it.setupRenderTarget(w);else if(Se.__hasExternalTextures)it.rebindTextures(w,Ze.get(w.texture).__webglTexture,Ze.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let nt=w.depthTexture;if(Se.__boundDepthTexture!==nt){if(nt!==null&&Ze.has(nt)&&(w.width!==nt.image.width||w.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(w)}}let De=w.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(be=!0);let qe=Ze.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qe[O])?W=qe[O][Z]:W=qe[O],X=!0):w.samples>0&&it.useMultisampledRTT(w)===!1?W=Ze.get(w).__webglMultisampledFramebuffer:Array.isArray(qe)?W=qe[Z]:W=qe,he.copy(w.viewport),ye.copy(w.scissor),Fe=w.scissorTest}else he.copy(Xe).multiplyScalar(Te).round(),ye.copy(lt).multiplyScalar(Te).round(),Fe=xt;if(Z!==0&&(W=N),pe.bindFramebuffer(k.FRAMEBUFFER,W)&&pe.drawBuffers(w,W),pe.viewport(he),pe.scissor(ye),pe.setScissorTest(Fe),X){let Se=Ze.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,Se.__webglTexture,Z)}else if(be){let Se=O;for(let De=0;De<w.textures.length;De++){let qe=Ze.get(w.textures[De]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+De,qe.__webglTexture,Z,Se)}}else if(w!==null&&Z!==0){let Se=Ze.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Se.__webglTexture,Z)}q=-1};function wu(w){let O=Ze.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=Lt.textureFormatReadable(w.format),O.__typeReadable=Lt.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,Z,W,X,be,Oe,Se=0){if(!(w&&w.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ze.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe]),Array.isArray(De)&&(De=De[0]),De){let qe=pe.getBoundFramebuffer(k.READ_FRAMEBUFFER);pe.bindFramebuffer(k.READ_FRAMEBUFFER,De);try{let nt=w.textures[Se],yt=nt.format,ze=nt.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Se);let mt=wu(nt);if(mt.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-W&&Z>=0&&Z<=w.height-X&&k.readPixels(O,Z,W,X,ue.convert(yt),ue.convert(ze),be)}finally{pe.bindFramebuffer(k.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(w,O,Z,W,X,be,Oe,Se=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ze.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe]),Array.isArray(De)&&(De=De[0]),De)if(O>=0&&O<=w.width-W&&Z>=0&&Z<=w.height-X){let qe=pe.getBoundFramebuffer(k.READ_FRAMEBUFFER);pe.bindFramebuffer(k.READ_FRAMEBUFFER,De);let nt=w.textures[Se],yt=nt.format,ze=nt.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Se);let mt=wu(nt);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,qt),k.bufferData(k.PIXEL_PACK_BUFFER,be.byteLength,k.STREAM_READ),k.readPixels(O,Z,W,X,ue.convert(yt),ue.convert(ze),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(k.READ_FRAMEBUFFER,qe);let Ft=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Wd(k,Ft,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,qt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,be),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(qt),k.deleteSync(Ft),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,Z=0){let W=Math.pow(2,-Z),X=Math.floor(w.image.width*W),be=Math.floor(w.image.height*W),Oe=O!==null?O.x:0,Se=O!==null?O.y:0;it.setTexture2D(w,0),pe.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,Oe,Se,X,be),pe.unbindTexture()},this.copyTextureToTexture=function(w,O,Z=null,W=null,X=0,be=0){let Oe,Se,De,qe,nt,yt,ze,mt,qt,Ft=w.isCompressedTexture?w.mipmaps[be]:w.image;if(Z!==null)Oe=Z.max.x-Z.min.x,Se=Z.max.y-Z.min.y,De=Z.isBox3?Z.max.z-Z.min.z:1,qe=Z.min.x,nt=Z.min.y,yt=Z.isBox3?Z.min.z:0;else{let bt=Math.pow(2,-X);Oe=Math.floor(w.width*bt),Se=Math.floor(w.height*bt),w.isDataArrayTexture?De=Ft.depth:w.isData3DTexture?De=Math.floor(Ft.depth*bt):De=1,qe=0,nt=0,yt=0}W!==null?(ze=W.x,mt=W.y,qt=W.z):(ze=0,mt=0,qt=0);let Dt=ue.convert(O.format),gn=ue.convert(O.type),ke;O.isData3DTexture?(it.setTexture3D(O,0),ke=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(it.setTexture2DArray(O,0),ke=k.TEXTURE_2D_ARRAY):(it.setTexture2D(O,0),ke=k.TEXTURE_2D),pe.activeTexture(k.TEXTURE0),pe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),pe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),pe.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let Cn=pe.getParameter(k.UNPACK_ROW_LENGTH),wt=pe.getParameter(k.UNPACK_IMAGE_HEIGHT),Os=pe.getParameter(k.UNPACK_SKIP_PIXELS),xn=pe.getParameter(k.UNPACK_SKIP_ROWS),Ao=pe.getParameter(k.UNPACK_SKIP_IMAGES);pe.pixelStorei(k.UNPACK_ROW_LENGTH,Ft.width),pe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ft.height),pe.pixelStorei(k.UNPACK_SKIP_PIXELS,qe),pe.pixelStorei(k.UNPACK_SKIP_ROWS,nt),pe.pixelStorei(k.UNPACK_SKIP_IMAGES,yt);let ms=w.isDataArrayTexture||w.isData3DTexture,ks=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let bt=Ze.get(w),on=Ze.get(O),oi=Ze.get(bt.__renderTarget),kt=Ze.get(on.__renderTarget);pe.bindFramebuffer(k.READ_FRAMEBUFFER,oi.__webglFramebuffer),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let tn=0;tn<De;tn++)ms&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ze.get(w).__webglTexture,X,yt+tn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ze.get(O).__webglTexture,be,qt+tn)),k.blitFramebuffer(qe,nt,qe+Oe,nt+Se,ze,mt,ze+Oe,mt+Se,k.DEPTH_BUFFER_BIT,k.NEAREST);pe.bindFramebuffer(k.READ_FRAMEBUFFER,null),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||Ze.has(w)){let bt=Ze.get(w),on=Ze.get(O);pe.bindFramebuffer(k.READ_FRAMEBUFFER,F),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,V);for(let oi=0;oi<De;oi++)ms?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,bt.__webglTexture,X,yt+oi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,bt.__webglTexture,X),ks?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,on.__webglTexture,be,qt+oi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,on.__webglTexture,be),X!==0?k.blitFramebuffer(qe,nt,qe+Oe,nt+Se,ze,mt,ze+Oe,mt+Se,k.COLOR_BUFFER_BIT,k.NEAREST):ks?k.copyTexSubImage3D(ke,be,ze,mt,qt+oi,qe,nt,Oe,Se):k.copyTexSubImage2D(ke,be,ze,mt,qe,nt,Oe,Se);pe.bindFramebuffer(k.READ_FRAMEBUFFER,null),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ks?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(ke,be,ze,mt,qt,Oe,Se,De,Dt,gn,Ft.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(ke,be,ze,mt,qt,Ft.width,Ft.height,De,Dt,Ft.data):k.texSubImage3D(ke,be,ze,mt,qt,Oe,Se,De,Dt,gn,Ft):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,be,ze,mt,Oe,Se,Dt,gn,Ft.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,be,ze,mt,Ft.width,Ft.height,Dt,Ft.data):k.texSubImage2D(k.TEXTURE_2D,be,ze,mt,Oe,Se,Dt,gn,Ft);pe.pixelStorei(k.UNPACK_ROW_LENGTH,Cn),pe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,wt),pe.pixelStorei(k.UNPACK_SKIP_PIXELS,Os),pe.pixelStorei(k.UNPACK_SKIP_ROWS,xn),pe.pixelStorei(k.UNPACK_SKIP_IMAGES,Ao),be===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(ke),pe.unbindTexture()},this.initRenderTarget=function(w){Ze.get(w).__webglFramebuffer===void 0&&it.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?it.setTextureCube(w,0):w.isData3DTexture?it.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?it.setTexture2DArray(w,0):it.setTexture2D(w,0),pe.unbindTexture()},this.resetState=function(){J=0,G=0,K=null,pe.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var no=new U;function ii(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;no.copy(e),no[i]=0,no.normalize();let c=.5*a/(a+o),h=1-no.angleTo(n)/l;return Math.sign(no[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Or=class n extends ln{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,c=new U,h=new U(e,t,i).divideScalar(2).subScalar(r),p=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,_=p.length/6,y=new U,d=.5/a;for(let x=0,M=0;x<p.length;x+=3,M+=2)switch(l.fromArray(p,x),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),p[x+0]=h.x*Math.sign(l.x)+c.x*r,p[x+1]=h.y*Math.sign(l.y)+c.y*r,p[x+2]=h.z*Math.sign(l.z)+c.z*r,f[x+0]=c.x,f[x+1]=c.y,f[x+2]=c.z,Math.floor(x/_)){case 0:y.set(1,0,0),u[M+0]=ii(y,c,"z","y",r,i),u[M+1]=1-ii(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),u[M+0]=1-ii(y,c,"z","y",r,i),u[M+1]=1-ii(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),u[M+0]=1-ii(y,c,"x","z",r,e),u[M+1]=ii(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),u[M+0]=1-ii(y,c,"x","z",r,e),u[M+1]=1-ii(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),u[M+0]=1-ii(y,c,"x","y",r,e),u[M+1]=1-ii(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),u[M+0]=ii(y,c,"x","y",r,e),u[M+1]=1-ii(y,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var an=1080,An=1920,us=new Pc({antialias:!0,preserveDrawingBuffer:!0});us.setSize(an,An,!1);us.shadowMap.enabled=!0;us.shadowMap.type=qs;us.toneMapping=Wa;var ri=document.createElement("canvas");ri.width=an;ri.height=An;var _e=ri.getContext("2d");(document.getElementById("panggung")||document.body).append(ri);var le=new ga,Si=new Mn(50,an/An,.1,200),Bf=new Ba(16777215,6719573,1),On=new Ha(16777215,2);On.castShadow=!0;On.shadow.mapSize.set(2048,2048);Object.assign(On.shadow.camera,{left:-16,right:16,top:16,bottom:-16,far:80});On.shadow.bias=-6e-4;On.shadow.normalBias=.04;var Oc=new gi(16756832,0,30,1.6);le.add(Bf,On,On.target,Oc);var Lp=7,$e=()=>(Lp=Lp*16807%2147483647)/2147483647,z=(n,e={})=>new vn({color:n,roughness:.75,...e}),C=(n,e,t,i,s,r=0,a=0,o=0,l)=>{let c=new P(new ln(e,t,i),s.isMaterial?s:z(s,l));return c.position.set(r,a,o),c.castShadow=c.receiveShadow=!0,n.add(c),c},Le=(n,e,t,i,s,r,a,o,l=.07)=>{let c=new P(new Or(e,t,i,3,l),s.isMaterial?s:z(s));return c.position.set(r,a,o),c.castShadow=c.receiveShadow=!0,n.add(c),c},St=(n,e,t)=>{let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new wa(i);return s.colorSpace=Rn,s.anisotropy=8,s},Cy={};function Wp(n,e){let t=n+e,i=n.endsWith("_o");return i&&(n=n.slice(0,-2)),Cy[t]??=St(512,512,s=>{if(s.lineCap="round",s.lineJoin="round",s.strokeStyle=s.fillStyle="#0c0a0c",[168,344].forEach((a,o)=>{let l=o?-1:1;if(s.strokeStyle=s.fillStyle="#0c0a0c",n=="happy")s.lineWidth=17,s.beginPath(),s.arc(a,232,34,Math.PI*1.1,Math.PI*1.9),s.stroke();else if(n=="blink")s.lineWidth=15,s.beginPath(),s.moveTo(a-32,226),s.lineTo(a+32,226),s.stroke();else if(n=="shock")s.fillStyle="#fff",s.lineWidth=13,s.beginPath(),s.arc(a,212,48,0,7),s.fill(),s.stroke(),s.fillStyle="#0c0a0c",s.beginPath(),s.arc(a,212,13,0,7),s.fill();else if(n=="melek"||n=="merah"){let c=n=="merah";if(s.fillStyle=c?"#ffe3df":"#fff",s.lineWidth=12,s.beginPath(),s.arc(a,212,54,0,7),s.fill(),s.stroke(),c){s.strokeStyle="#e5484d",s.lineWidth=5;for(let h=0;h<8;h++){let p=h*.785+.3;s.beginPath(),s.moveTo(a+Math.cos(p)*48,212+Math.sin(p)*48),s.lineTo(a+Math.cos(p+.18)*28,212+Math.sin(p+.18)*28),s.stroke()}s.fillStyle="#69c8ff",s.beginPath(),s.ellipse(a-l*20,296,13,24,0,0,7),s.fill()}s.fillStyle="#0c0a0c",s.beginPath(),s.arc(a,212,c?15:24,0,7),s.fill(),s.fillStyle="#fff",s.beginPath(),s.arc(a+7,203,c?4:8,0,7),s.fill(),s.strokeStyle="#0c0a0c",s.lineWidth=12,s.beginPath(),s.arc(a,176,62,Math.PI*1.25,Math.PI*1.75),s.stroke()}else n=="mejam_"?(s.lineWidth=16,s.beginPath(),s.arc(a,204,36,Math.PI*.12,Math.PI*.88),s.stroke()):n=="blank"?(s.fillStyle="#fff",s.lineWidth=10,s.beginPath(),s.ellipse(a,214,32,46,0,0,7),s.fill(),s.stroke()):(s.beginPath(),s.ellipse(a,218,25,42,0,0,7),s.fill(),s.fillStyle="#fff",s.beginPath(),s.ellipse(a+8,200,8,12,0,0,7),s.fill(),s.fillStyle="#0c0a0c");if(n=="brave"&&(s.lineWidth=20,s.beginPath(),s.moveTo(a-l*52,142),s.lineTo(a+l*40,182),s.stroke()),n=="sad"&&(s.lineWidth=16,s.beginPath(),s.moveTo(a-l*48,176),s.quadraticCurveTo(a,140,a+l*36,136),s.stroke(),s.fillStyle="#69c8ff",s.beginPath(),s.ellipse(a-l*14,304,12,22,0,0,7),s.fill()),n=="shock"&&(s.lineWidth=13,s.beginPath(),s.arc(a,170,58,Math.PI*1.25,Math.PI*1.75),s.stroke()),e&&n!="happy"){s.lineWidth=10;for(let c of[0,1])s.beginPath(),s.moveTo(a-l*26,192+c*18),s.lineTo(a-l*52,176+c*20),s.stroke()}}),s.strokeStyle=s.fillStyle="#0c0a0c",s.lineWidth=14,s.beginPath(),i)s.ellipse(256,366,n=="happy"?52:36,40,0,0,7),s.fill(),s.fillStyle="#e0566a",s.beginPath(),s.ellipse(256,388,24,14,0,0,7),s.fill(),s.fillStyle="#fff",s.fillRect(230,330,52,11);else if(n=="happy")s.moveTo(178,318),s.quadraticCurveTo(256,334,334,318),s.quadraticCurveTo(322,420,256,420),s.quadraticCurveTo(190,420,178,318),s.fill(),s.fillStyle="#fff",s.fillRect(204,328,104,20),s.fillStyle="#e0566a",s.beginPath(),s.ellipse(256,400,36,16,0,0,7),s.fill();else if(n=="merah"){s.moveTo(186,372);for(let a=0;a<5;a++)s.quadraticCurveTo(200+a*28,a%2?352:392,214+a*28,372);s.stroke()}else["norm","melek","mejam_"].includes(n)?(s.moveTo(186,338),s.quadraticCurveTo(256,398,326,338),s.stroke()):n=="sad"?(s.moveTo(196,386),s.quadraticCurveTo(256,330,316,386),s.stroke()):n=="shock"?(s.ellipse(256,372,28,38,0,0,7),s.fill()):n=="brave"?(s.moveTo(204,366),s.lineTo(308,354),s.stroke()):(s.moveTo(210,362),s.lineTo(302,362),s.stroke())})}var Xp=(()=>{let n=[[0,0]],e=.4,t=.13,i=.8;for(let s=0;s<=6;s++){let r=-Math.PI/2+s*Math.PI/12;n.push([e-t+Math.cos(r)*t,t+Math.sin(r)*t])}for(let s=0;s<=6;s++){let r=s*Math.PI/12;n.push([e-t+Math.cos(r)*t,i-t+Math.sin(r)*t])}return n.push([0,i]),new Oa(n.map(s=>new fe(...s)),40)})(),qp=new Pe(.404,.404,.72,24,1,!0,-.92,1.84);function He(n){let e=new $,t=new $;e.add(t),t.scale.setScalar(.88);let i=z(n.skin,{roughness:.6}),s=z(n.shirt),r=z(n.pants),a=z(n.shoe||2236972),o=z(n.hair,{roughness:.45,flatShading:!0}),l=(u,_,y,d,x,M,T,v)=>Le(u,_,y,d,x,M,T,v,.022),c=(u,_,y)=>{let d=new $;d.position.set(u,_,0);let x=_<1.5,M=x?-.62:-.3,T=x?0:.31,v=new $;v.position.y=M,d.add(v),d.lo=v;let[[E,m],[g,b,I]]=y;l(d,.61,T-M,.61,m,0,(T+M)/2,0);let A=new P(new Pe(.302,.302,.6,18),m);A.rotation.z=Math.PI/2,A.position.y=M,A.castShadow=!0,d.add(A);let L=E-(T-M);return l(v,.6,L,.6,m,0,-L/2,0),l(v,.61+(I||0),g,.61+(I||0),b,0,-L-g/2,0),t.add(d),d};if(e.LL=c(-.31,1.24,[[.94,r],[.3,a,.02]]),e.RL=c(.31,1.24,[[.94,r],[.3,a,.02]]),e.LA=c(-.93,2.17,[[.94,s],[.3,i,-.015]]),e.RA=c(.93,2.17,[[.94,s],[.3,i,-.015]]),l(t,1.24,1.24,.62,s,0,1.86,0),n.skirt&&l(t,1.3,.42,.7,r,0,1.2,0),n.stripe&&C(t,1.25,.2,.63,n.stripe,0,1.9,0),n.star){let u=C(t,.3,.3,.04,n.star,0,1.95,.315);u.rotation.z=.785}let h=new $;h.position.y=2.48,t.add(h),e.hd=h;let p=new P(Xp,i);p.castShadow=p.receiveShadow=!0,h.add(p),e.fm=new tt({transparent:!0,map:Wp("norm",n.lash),toneMapped:!1});let f=new P(qp,e.fm);f.position.y=.38,h.add(f),e.face=f;{let u=z(n.hair,{roughness:.42}),_=z(n.streak||n.hair,{roughness:.42}),y=new Ye(1,18,12),d=(m,g,b,I,A,L,B=0,N=0,F=0,V=u)=>{let J=new P(y,V);return J.position.set(m,g,b),J.scale.set(I,A,L),J.rotation.set(B,N,F),J.castShadow=!0,h.add(J),J},x=(m=.5,g=-.36,b=.45,I=u)=>{let A=new P(new Ye(m,28,16,0,6.2832,0,1.5),I);A.position.set(0,b,-.02),A.rotation.x=g,A.castShadow=!0,h.add(A)},M=(m,g,b=5,I=1)=>{for(let A=0;A<b;A++){let L=Math.PI-I+A*2*I/(b-1);d(Math.sin(L)*.38,m,Math.cos(L)*.37,.17,g,.13,0,L,0)}},T=n.style;T!="botak"&&x(.52);let v=(m,g,b,I,A=0,L=0,B)=>{let N=new P(new Ct(I,.045,8,20),z(B||n.bow||15026253));N.position.set(m,g,b),N.rotation.set(A,L,0),h.add(N)},E=(m,g,b,I,A,L,B,N=u)=>{let F=new P(new Pt(I,A,7),N);F.position.set(m,g,b),F.rotation.set(L,0,B),F.castShadow=!0,h.add(F)};if(T=="curtain"){for(let m of[-1,1])d(m*.12,.77,.4,.09,.21,.07,.25,0,m*.85,m>0?_:u),d(m*.27,.7,.35,.09,.24,.08,.1,m*.5,m*.5),d(m*.4,.58,.2,.08,.29,.14,0,m*.3,m*.12),d(m*.43,.5,-.05,.08,.32,.2);M(.38,.34);for(let m of[-1,1])for(let g=0;g<3;g++)d(m*(.09+g*.14),.89-g*.07,-.04,.1,.09,.43,0,0,-m*(.2+g*.3))}else if(T=="slick"){for(let m=0;m<5;m++){let g=-.3+m*.15;d(g,.93-Math.abs(g)*.35,.02,.1,.12,.47,-.12,0,-g*.8)}for(let m=0;m<4;m++)d(-.24+m*.16,.88,.33,.11,.17,.14,-.5,0,-(m-1.5)*.18);for(let m of[-1,1])d(m*.43,.55,-.02,.07,.24,.24),d(m*.4,.62,.24,.05,.13,.09,0,0,m*.1);M(.12,.52,5,.85)}else if(T=="curly"){for(let m=0;m<64;m++){let g=1-(m+.5)/64*1.35,b=Math.sqrt(Math.max(0,1-g*g)),I=m*2.39996,A=Math.sin(I)*b,L=.5+g*.5;A>.25&&L<.72||d(Math.cos(I)*b*.5,L,A*.48-.02,.135,.135,.135)}if(n.band){let m=new P(new Pe(.5,.5,.12,32,1,!0),z(n.band,{side:2}));m.position.set(0,.67,-.01),m.rotation.x=-.12,h.add(m)}}else if(T=="bun"){for(let g=0;g<4;g++)d(-.26+g*.17,.74+g*.02,.37-Math.abs(g-1.3)*.03,.13,.2,.07,.2,0,1-g*.08);for(let g of[-1,1])d(g*.42,.5,.1,.06,.26,.13);M(.42,.3),d(0,1.08,-.2,.23,.21,.23);let m=new P(new Ct(.16,.04,8,20),z(16765803));m.position.set(0,.94,-.18),m.rotation.x=1.35,h.add(m)}else if(T=="pony"){for(let g=0;g<4;g++)d(.26-g*.17,.74+g*.02,.37-Math.abs(g-1.3)*.03,.13,.19,.07,.2,0,-1+g*.08);for(let g of[-1,1])d(g*.42,.45,.12,.05,.32,.1);M(.45,.28),d(0,.75,-.58,.15,.17,.16),d(0,.35,-.66,.17,.44,.15,.12);let m=new P(new Ct(.12,.04,8,18),z(n.bow||15026253));m.position.set(0,.78,-.47),h.add(m)}else if(T=="long"){for(let m=0;m<5;m++)d(-.25+m*.125,.73+m*.012,.385-Math.abs(m-2)*.03,.085,.16,.06,.1,0,.35);for(let m of[-1,1])d(m*.43,.3,.16,.075,.5,.1),d(m*.45,.15,-.08,.1,.68,.18);if(M(.02,.78),n.bow){let m=d(.36,.82,.24,.1,.1,.06,0,.6,.5,z(n.bow));d(.46,.74,.18,.08,.09,.05,0,.6,.5,z(n.bow))}}else if(T=="quiff"){for(let m=0;m<5;m++)d(-.24+m*.12,.98-Math.abs(m-2)*.035,.26,.1,.17,.2,-.55,0,-(m-2)*.16,m==3?_:u);for(let m=0;m<5;m++)d(-.22+m*.11,.98-Math.abs(m-2)*.03,-.08,.1,.12,.32,.15,0,0,m==3?_:u);for(let m=0;m<4;m++)d(-.24+m*.16,.78,.36,.09,.09,.06,.3,0,.4);for(let m of[-1,1])d(m*.43,.55,0,.045,.2,.22);M(.5,.18),d(0,.55,-.56,.1,.1,.13),d(0,.36,-.62,.08,.2,.08,.2,0,0,_)}else if(T=="kepang"){for(let m=0;m<5;m++)d(-.25+m*.125,.75+m*.01,.385-Math.abs(m-2)*.03,.085,.14,.06,.1,0,-.35,m==1?_:u);for(let m of[-1,1]){d(m*.43,.55,.02,.06,.22,.2);for(let b=0;b<4;b++)d(m*(.5+b*.035),.32-b*.17,.08+b*.03,.12-b*.012,.12,.12-b*.012,0,0,0,m<0&&b>1?_:u);let g=new P(new Ct(.09,.035,8,18),z(n.bow||16777215));g.position.set(m*.62,-.27,.17),g.rotation.x=1.57,h.add(g),d(m*.63,-.36,.18,.08,.1,.08)}M(.42,.3)}else if(T=="jambul"){for(let m=0;m<6;m++)d(-.26+m*.105,.76,.37-Math.abs(m-2.5)*.025,.075,.1,.06,.2,0,.2);for(let m=0;m<3;m++)d((m-1)*.09,1.1+(m==1?.1:0),.02,.06,.2,.06,-.2,0,-(m-1)*.45);for(let m of[-1,1])d(m*.43,.55,0,.05,.2,.21);M(.48,.2)}else if(T=="bando"){for(let g=0;g<7;g++)d(-.3+g*.1,.7,.385-Math.abs(g-3)*.035,.07,.15,.06);for(let g of[-1,1])d(g*.44,.28,.14,.08,.56,.13),d(g*.46,.14,-.1,.11,.7,.19);for(let g=0;g<2;g++)for(let b=0;b<4;b++)d(-.27+b*.18,.3-g*.34,-.42,.13,.36,.12,0,0,0,g&&b==1?_:u);let m=new P(new Ct(.535,.055,10,36,Math.PI),z(n.bow));m.position.set(0,.5,.08),m.rotation.x=-.12,h.add(m);for(let g of[-1,1])d(.28+g*.11,1,.14,.13,.09,.06,0,0,g*.45,z(n.bow));d(.28,1,.17,.05,.05,.05,0,0,0,z(16777215))}else if(T=="twin"){for(let m=0;m<6;m++)d(-.28+m*.112,.72+(m==2||m==3?.03:0),.385-Math.abs(m-2.5)*.03,.08,.16,.06,.1,0,(m-2.5)*.12,m==4?_:u);for(let m of[-1,1]){d(m*.43,.42,.17,.05,.3,.08),d(m*.52,.86,-.12,.15,.15,.15),v(m*.45,.8,-.1,.12,0,1.2);for(let g=0;g<6;g++)d(m*(.66+Math.sin(g*.8)*.07),.7-g*.2,-.12-g*.015,.17-g*.014,.2,.17-g*.014,0,0,m*(.25-g*.09),g>=4?_:u)}M(.45,.26)}else if(T=="duri"){for(let m=0;m<34;m++){let g=1-(m+.5)/34*1.05,b=Math.sqrt(Math.max(0,1-g*g)),I=m*2.39996,A=Math.cos(I)*b,L=Math.sin(I)*b;if(L>.45&&g<.45)continue;let B=new P(new Pt(.15,.5+m%3*.09,6),m%4==1?_:u),N=new U(A+.18,g+.35,L-.12).normalize();B.position.set(A*.44,.5+g*.45,L*.42-.02).addScaledVector(N,.14),B.quaternion.setFromUnitVectors(new U(0,1,0),N),B.castShadow=!0,h.add(B)}for(let m=0;m<5;m++)E(-.26+m*.13,.74,.39-Math.abs(m-2)*.03,.085,.34,.25,Math.PI+(m-1.5)*.22,m==3?_:u)}else if(T=="kribo"){for(let m=0;m<120;m++){let g=1-(m+.5)/120*1.45,b=Math.sqrt(Math.max(0,1-g*g)),I=m*2.39996,A=Math.sin(I)*b,L=.62+g*.62;A>.2&&L<.8||d(Math.cos(I)*b*.68,L,A*.62-.08,.17,.17,.17,0,0,0,m%9==0?_:u)}if(n.band){let m=new P(new Pe(.535,.535,.13,32,1,!0),z(n.band,{side:2}));m.position.set(0,.68,0),h.add(m)}}else if(T=="kepangsamping"){for(let m=0;m<5;m++)d(.24-m*.13,.76+m*.018,.37-Math.abs(m-1.4)*.03,.13,.17,.07,.2,0,-1+m*.1);for(let m of[-1,1])d(m*.43,.46,.1,.055,.3,.13);M(.42,.3);for(let m=0;m<6;m++)d(.46+Math.sin(m*1.2)*.03,.2-m*.17,.2+m*.035,.15-m*.012,.13,.14-m*.012,0,0,m%2?.4:-.4);v(.47,-.76,.4,.075,1.57),d(.47,-.88,.41,.08,.12,.08);for(let m=0;m<6;m++){let g=m*1.047;d(-.42+Math.cos(g)*.03,.78+Math.sin(g)*.1,.22+Math.cos(g)*.1,.035,.065,.065,0,0,0,z(16777215))}d(-.46,.78,.22,.04,.05,.05,0,0,0,z(16766011))}else if(T=="botak"){for(let m of[-1,1])for(let g=0;g<4;g++)d(m*.42,.38+g%2*.14,.1-g*.12,.1,.13,.12);for(let m=0;m<7;m++){let g=Math.PI-1.1+m*.367;d(Math.sin(g)*.4,.36+m%2*.1,Math.cos(g)*.4,.13,.15,.11)}for(let m=0;m<3;m++)d((m-1)*.05,.86,0,.02,.13,.02,-.3,0,(1-m)*.5);for(let m=0;m<5;m++)d(-.2+m*.1,.07-(2-Math.abs(m-2))*.045,.37-Math.abs(m-2)*.03,.08,.13,.07)}else if(T=="mullet"){for(let m=0;m<6;m++)d(-.27+m*.108,.8,.36-Math.abs(m-2.5)*.03,.08,.12,.08,.2,0,.25);for(let m=0;m<5;m++)d(-.24+m*.12,.97-Math.abs(m-2)*.04,0,.1,.12,.36);for(let m of[-1,1])d(m*.44,.44,.04,.045,.2,.12);for(let m=0;m<3;m++)for(let g=0;g<5;g++)d(-.32+g*.16,.38-m*.17,-.4-m*.045,.12,.17,.1,.25)}else if(T=="ekorkuda"){for(let m=0;m<5;m++)d(-.26+m*.13,.8+m*.012,.33-Math.abs(m-2)*.03,.11,.12,.12,-.4,0,0);for(let m of[-1,1])d(m*.43,.5,.12,.04,.3,.06);d(0,1.08,-.22,.17,.17,.17),v(0,1.02,-.2,.14,1.2);for(let m=0;m<7;m++)d(Math.sin(m*.9)*.05,1.1-m*.2,-.44-Math.sin(m*.45)*.18,.18-m*.012,.19,.16-m*.012,0,0,0,m>4?_:u);M(.46,.24)}else if(T=="cepak"){for(let m=0;m<60;m++){let g=1-(m+.5)/60*.75,b=Math.sqrt(Math.max(0,1-g*g)),I=m*2.39996,A=Math.sin(I)*b;A>.75||d(Math.cos(I)*b*.47,.5+g*.5,A*.45-.02,.07,.09,.07)}M(.5,.16)}else if(T=="polos")M(.45,.2,5,.8);else if(T=="odango"){for(let m=0;m<5;m++)d(-.25+m*.125,.72+m*.012,.39-Math.abs(m-2)*.03,.085,.15,.06,.1,0,.3,m==3?_:u);for(let m of[-1,1]){d(m*.44,.32,.2,.05,.4,.07,0,0,m*.06,m>0?_:u),d(m*.36,1,-.06,.2,.19,.2);let g=new P(new Ct(.14,.035,8,20),z(n.bow||16777215));g.position.set(m*.29,.9,-.05),g.rotation.set(1.35,m*.6,0),h.add(g)}M(.4,.32)}else if(T=="bowl"){for(let m=0;m<7;m++)d(-.3+m*.1,.68,.385-Math.abs(m-3)*.035,.075,.13,.06);for(let m of[-1,1])d(m*.44,.52,.12,.07,.2,.16),d(m*.45,.5,-.12,.08,.23,.18);M(.44,.27),d(0,.98,-.03,.36,.1,.36)}else if(T=="side"){for(let m=0;m<6;m++)d(-.26+m*.11,.88+m*.022,.1,.1,.12,.4,-.15,0,-.35);for(let m=0;m<4;m++)d(-.2+m*.15,.84+m*.03,.36,.13,.12,.1,-.3,0,.55);for(let m of[-1,1])d(m*.43,.5,.02,.045,.24,.2);M(.45,.24)}else if(T=="wavy"){for(let m=0;m<4;m++)d(.26-m*.17,.75+m*.02,.37-Math.abs(m-1.3)*.03,.13,.17,.07,.2,0,-1+m*.08);for(let m of[-1,1])for(let g=0;g<5;g++)d(m*(.44+Math.sin(g*1.6)*.05),.5-g*.2,.06-g*.03,.12,.17,.17);for(let m=0;m<4;m++)for(let g=0;g<4;g++)d(-.27+g*.18+m%2*.05,.4-m*.21,-.4-m%2*.03,.14,.17,.12)}else if(T=="bob"){for(let m=0;m<6;m++)d(-.27+m*.108,.7,.385-Math.abs(m-2.5)*.03,.07,.13,.06);for(let m of[-1,1])d(m*.43,.36,.12,.08,.46,.15),d(m*.44,.34,-.12,.1,.48,.18);M(.3,.5)}else if(T=="mohawk"){for(let m=0;m<7;m++){let g=-.5+m*.38;d(0,.5+Math.cos(g)*.56,-Math.sin(g)*.5+.02,.1,.2,.13,-g,0,0,_)}M(.5,.2)}else{for(let m=0;m<5;m++)d(-.3+m*.15,.78+m*.02,.35-Math.abs(m-2)*.03,.12,.17,.1,.3,0,.75);d(.1,.97,.05,.36,.13,.38,0,0,-.12);for(let m of[-1,1])d(m*.42,.58,0,.05,.18,.2);M(.5,.24)}}return n.robe&&(e.mask=new $,h.add(e.mask)),e.lash=!!n.lash,e.b=t,le.add(e),e.visible=!1,e}var ie={laras:He({skin:13208930,shirt:15906354,pants:2784643,hair:2824726,style:"tails",bow:15026253,lash:1,skirt:1,star:16777215,shoe:15026253}),bimo:He({skin:13208930,shirt:4825946,pants:4017003,hair:2824726,cap:15033914,stripe:16052702}),damar:He({skin:12155988,shirt:8015795,pants:2961730,hair:1643552,style:"spike",stripe:14272511}),ibu:He({skin:13671024,shirt:13127775,pants:7023932,hair:3350554,style:"long",lash:1,skirt:1}),penjaga:He({skin:12155988,shirt:2827074,pants:2827074,hair:1643552,robe:1})},Yp=[];for(let n=0;n<8;n++)Yp.push(He({skin:[13208930,14264446,11038538][n%3],shirt:[6000593,14249100,7127200,14719560][n%4],pants:[3752026,5913917][n%2],hair:[2365461,4861213,1446688][n%3],style:["cepak","ekorkuda","kribo","twin","quiff","mullet","duri","kepangsamping"][n],bow:[0,16744368,0,3856080,0,0,0,16777215][n]||void 0,streak:[0,0,0,0,0,0,0,0][n]||void 0,lash:[1,3,5,7].includes(n)}));Yp.forEach((n,e)=>ie["k"+e]=n);var Zi=new $;le.add(Zi);C(Zi,90,.2,90,7975766,0,-.1,0).castShadow=!1;C(Zi,6,.06,80,13482128,0,.02,0).castShadow=!1;for(let n=0;n<26;n++)C(Zi,1.2+$e(),.04,.7,12166012,-2+$e()*4,.05,-34+n*2.1);var kn=z(12575733,{emissive:16762976,emissiveIntensity:0}),Ry=[15784373,15246744,11128790,15983521,12825053,12114088];for(let n of[-1,1])for(let e=0;e<6;e++){let t=new $;t.position.set(n*8,0,8-e*7),t.rotation.y=-n*Math.PI/2,Zi.add(t);let i=3.6+$e()*1.4;C(t,5,i,4,Ry[(e+(n>0?3:0))%6],0,i/2,0);let s=[11880763,7031354,4156285][e%3];for(let r=0;r<5;r++)C(t,5.6,.45,4.8-r*1,s,0,i+.2+r*.42,0);C(t,1,1.9,.12,8014635,0,.95,2.02),C(t,.12,.12,.1,16110443,.33,.95,2.1);for(let r of[-1.6,1.6]){C(t,1.15,1.15,.08,16777215,r,2.1,2.02),C(t,.95,.95,.1,kn,r,2.1,2.04),C(t,.06,.95,.12,16777215,r,2.1,2.05),C(t,1.2,.25,.35,9067060,r,1.42,2.15);for(let a=0;a<4;a++)C(t,.18,.2,.18,[16739201,16765286][a%2],r-.4+a*.27,1.62,2.18)}}for(let n of[-1,1])for(let e=0;e<8;e++){let t=new $;if(t.position.set(n*(4.4+$e()*.5),0,10.5-e*7),Zi.add(t),e%2){C(t,.5,1.6,.5,8016432,0,.8,0);let i=5216840+(e<<9);C(t,2,1.4,2,i,0,2.2,0),C(t,1.3,1,1.3,i,0,3.2,0)}else C(t,.16,3.2,.16,3357252,0,1.6,0),C(t,.5,.55,.5,kn,0,3.4,0),C(t,.66,.12,.66,3357252,0,3.75,0)}var Dp=St(512,512,n=>{n.fillStyle="#f7efd8",n.beginPath(),n.arc(256,256,250,0,7),n.fill(),n.lineWidth=22,n.strokeStyle="#5b3b24",n.beginPath(),n.arc(256,256,240,0,7),n.stroke(),n.fillStyle="#38231a",n.font="bold 62px Inter",n.textAlign="center",n.textBaseline="middle";for(let e=1;e<=12;e++)n.fillText(e,256+Math.sin(e*Math.PI/6)*186,260-Math.cos(e*Math.PI/6)*186)});function Zp(n,e,t,i,s){let r=new $;r.position.set(t,i,s),n.add(r);let a=new P(new Et(e,48),z(16777215,{map:Dp,transparent:!0,emissive:16769184,emissiveMap:Dp,emissiveIntensity:.25}));r.add(a);let o=(l,c)=>{let h=new $;return h.position.z=.05,C(h,c,l,.05,10165276,0,l/2,0),r.add(h),h};return r.h=o(e*.5,e*.09),r.m=o(e*.76,e*.06),r.set=l=>{r.m.rotation.z=-l/60*Math.PI*2,r.h.rotation.z=-l/720*Math.PI*2},r}var Us=new $;Us.position.set(0,0,-22);Zi.add(Us);C(Us,6,15,6,9406359,0,7.5,0);for(let n=0;n<5;n++)C(Us,6.3,.3,6.3,7235192,0,n*3.4+.2,0);C(Us,7,5.6,7,8090504,0,17,0);for(let n=0;n<7;n++)C(Us,7.8-n*1.1,.9,7.8-n*1.1,4863328,0,20.2+n*.85,0);C(Us,2.2,3.4,.2,3810328,0,1.7,3.05);var Py=Zp(Us,2.4,0,17,3.56),Iy=new Pe(.3,.3,.7,12),zf=new Sa(new Yt,new br({color:16777215,size:.35,fog:!1}));{let n=[];for(let e=0;e<500;e++){let t=$e()*6.28,i=$e()*1.3+.1;n.push(90*Math.cos(t)*Math.cos(i),90*Math.sin(i),90*Math.sin(t)*Math.cos(i))}zf.geometry.setAttribute("position",new ot(n,3)),le.add(zf)}var Mo=new $;Zi.add(Mo);C(Mo,3.4,.18,1,10117686,0,.95,0);C(Mo,3.4,.7,.14,10117686,0,1.6,-.5);for(let n of[-1.4,1.4])C(Mo,.18,.95,.8,3817290,n,.47,0);var un=new $;le.add(un);for(let n=0;n<11;n++)C(un,1.06,.2,10,n%2?10251074:9199161,-5.5+n*1.1,-.1,0);C(un,12,8,.2,6061987,0,4,-5);C(un,.2,8,10,5469590,-5.6,4,0);C(un,.2,8,10,5469590,5.6,4,0);C(un,11,.4,.1,15260868,0,.2,-4.85);C(un,2.4,2.4,.1,15853523,-2.6,4.6,-4.88);C(un,2.1,2.1,.12,z(1847132,{emissive:3494031,emissiveIntensity:.8}),-2.6,4.6,-4.86);C(un,.1,2.1,.16,15853523,-2.6,4.6,-4.84);C(un,2.1,.1,.16,15853523,-2.6,4.6,-4.84);C(un,2.6,.7,4.4,15327956,4,.6,-2.5);C(un,2.65,.3,3,14047852,4,1.05,-1.8);C(un,1.8,.35,.9,16777215,4,1.15,-4.1);var Ji=new $;un.add(Ji);Ji.position.set(-.3,0,.2);C(Ji,3.6,.16,1.7,11039039,0,1.55,0);for(let n of[-1.6,1.6])C(Ji,.18,1.5,1.4,8213040,n,.75,0);C(Ji,.4,.1,.4,3355460,-1.35,1.68,-.3);C(Ji,.08,.6,.08,3355460,-1.35,2,-.3);C(Ji,.6,.4,.5,z(16765562,{emissive:16755251,emissiveIntensity:1.4}),-1.35,2.4,-.3);var Zc=new $;Ji.add(Zc);Zc.position.set(.1,1.68,.1);C(Zc,1.1,.06,.75,9187129);C(Zc,1.02,.08,.68,16512484,0,.02,0);var ps=new $;un.add(ps);ps.position.set(0,.02,2.6);C(ps,2.2,.02,1.7,1313800);var Ly=C(ps,1.06,.14,1.9,10251074,1.7,.25,0);Ly.rotation.z=.3;var mS=C(ps,1.15,.22,.85,3889728,0,.1,0);C(ps,1.05,.16,.87,15326392,.03,.1,.01);C(ps,.16,.24,.87,13214011,-.35,.1,0);var qr=new $;le.add(qr);C(qr,30,.2,30,5913124,0,-.5,0);C(qr,6.4,.25,8.4,3889728,0,-.25,0);var Np={buku:["Buku ini milik:","LARAS","","umur 12 tahun"],buku2:["Laras,","ini bukan pertama","kalinya kamu","berusia 12 tahun."],buku3:["JANGAN TIDUR!","Jam di menara","mencuri ingatanmu.","Hentikan sebelum","TENGAH MALAM!"]},Qf={};for(let n in Np)Qf[n]=St(1024,1344,(e,t,i)=>{e.fillStyle="#f6ecd0",e.fillRect(0,0,t,i),e.strokeStyle="#c9d5dd",e.lineWidth=3;for(let s=210;s<i;s+=130)e.beginPath(),e.moveTo(40,s),e.lineTo(t-40,s),e.stroke();if(e.strokeStyle="#e59a9a",e.beginPath(),e.moveTo(110,0),e.lineTo(110,i),e.stroke(),e.fillStyle="#253a75",e.textBaseline="alphabetic",Np[n].forEach((s,r)=>{e.save();let a=/!/.test(s);a&&(e.fillStyle="#b3202a"),e.font=`${n=="buku"&&r==1?210:a?124:116}px Hand`,e.translate(140,200+r*130+(n=="buku"?r*40:0)),e.rotate(-.015+r*.006),e.fillText(s,0,0),e.restore()}),e.strokeStyle="#253a75",e.lineWidth=7,n=="buku3")e.beginPath(),e.arc(520,1060,170,0,7),e.moveTo(520,1060),e.lineTo(520,930),e.moveTo(520,1060),e.lineTo(490,970),e.stroke(),e.strokeStyle="#b3202a",e.lineWidth=16,e.beginPath(),e.moveTo(330,880),e.lineTo(710,1240),e.moveTo(710,880),e.lineTo(330,1240),e.stroke();else if(n=="buku2"){e.font="100px Hand",e.fillStyle="#b3202a";for(let s=0;s<6;s++)e.beginPath(),e.moveTo(200+s*90+(s>4?20:0),860),e.lineTo(190+s*90,1010),e.lineWidth=14,e.strokeStyle="#b3202a",e.stroke()}else{e.beginPath();for(let s of[330,560])e.moveTo(s+60,960),e.arc(s,960,60,0,7),e.moveTo(s,1020),e.lineTo(s,1170),e.moveTo(s-60,1080),e.lineTo(s+60,1080);e.stroke()}});var vo=new P(new rt(6,8),z(16777215,{map:Qf.buku}));vo.rotation.x=-Math.PI/2;vo.position.y=-.1;vo.receiveShadow=!0;qr.add(vo);var wi=new $;le.add(wi);C(wi,16,.2,30,4932183,0,-.1,-4);for(let n=0;n<8;n++)for(let e=0;e<4;e++)(n+e)%2&&C(wi,2.5,.02,2.5,6115952,-3.75+e*2.5,.02,6-n*2.5);C(wi,16,16,.3,3814216,0,8,-14);var Dy=Zp(wi,2.6,0,8.2,-13.7),Yi=[];{let n=[8381439,16765803,16752331,11075486,13084415];for(let e of[-1,1])for(let t=0;t<6;t++){C(wi,1.1,.14,26,7030057,e*5.3,.7+t*1.55,-2);for(let i=0;i<20;i++)Yi.push([e*5.2,1.15+t*1.55,9-i*1.15,n[(i*3+t*2+(e>0))%5]])}for(let e=0;e<4;e++)for(let t of[-1,1]){C(wi,2.6,.14,1,7030057,t*3.6,.7+e*1.55,-13.3);for(let i=0;i<3;i++)Yi.push([t*3.6-.8+i*.8,1.15+e*1.55,-13.2,n[(i+e)%5]])}}var ho=new Qt(Iy,new tt({transparent:!0,opacity:.42,toneMapped:!1}),Yi.length),fo=new Qt(new ln(.24,.3,.24),new tt({toneMapped:!1}),Yi.length),Jc=new Qt(new Pe(.24,.24,.12,10),z(9071162),Yi.length);{let n=new Je,e=new gt;Yi.forEach((t,i)=>{n.setHex(t[3]),ho.setColorAt(i,n),fo.setColorAt(i,n),e.makeTranslation(t[0],t[1]+.4,t[2]),Jc.setMatrixAt(i,e),e.makeTranslation(t[0],t[1],t[2]),ho.setMatrixAt(i,e),fo.setMatrixAt(i,e)})}wi.add(ho,fo,Jc);[ho,fo,Jc].forEach(n=>n.frustumCulled=!1);var Zr=new $;C(Zr,.12,1.4,.12,9067060,0,.5,0);C(Zr,.85,.42,.42,10134448,0,1.2,0);ie.laras.RA.add(Zr);Zr.position.set(0,-1,.1);Zr.rotation.x=Math.PI/2;var Kc=420,er=new Qt(new ln(.16,.16,.04),new tt({toneMapped:!1}),Kc);{let n=new Je,e=new gt;for(let t=0;t<Kc;t++)n.setHex(Yi[t*7%Yi.length][3]),er.setColorAt(t,n),er.setMatrixAt(t,e)}er.frustumCulled=!1;le.add(er);var Gf=[...Array(Kc)].map(()=>[$e(),$e(),$e(),$e()]),vi=new $;le.add(vi);{C(vi,30,.3,8,7030057,0,-.15,0),C(vi,30,20,.2,2761782,0,8,-4);let n=new P(new Pe(1.2,1.2,2.6,28),new vn({color:10479871,transparent:!0,opacity:.28,roughness:.05,emissive:2787498,emissiveIntensity:.35}));n.position.y=1.32,vi.add(n);let e=new P(new Pe(1,1,.4,28),z(11569722));e.position.y=2.8,e.castShadow=!0,vi.add(e),vi.core=C(vi,.7,.7,.7,new tt({color:16769162,toneMapped:!1}),0,1.45,0);let t=new P(new rt(1.5,.62),new tt({map:St(480,200,i=>{i.fillStyle="#f6ecd0",i.fillRect(0,0,480,200),i.strokeStyle="#7a5230",i.lineWidth=12,i.strokeRect(10,10,460,180),i.fillStyle="#38231a",i.font="900 120px Inter",i.textAlign="center",i.fillText("BIMO",240,143)})}));t.position.set(0,.62,1.23),vi.add(t);for(let i=0;i<40;i++){let s=C(vi,.12+$e()*.3,.05,.1+$e()*.25,z(10476784,{roughness:.1}),($e()-.5)*9,.03,($e()-.3)*4);s.rotation.y=$e()*6}}var Ki={hall:[1777718,1.25,16773336,1.5,[3,14,9],0],red:[2755864,1,16747120,1.3,[3,14,9],0],blue:[793660,1,8833279,1.4,[-3,12,9],0],doom:[2822200,.9,13081599,1.5,[-8,16,10],1],day:[10475765,1.5,16774102,2.8,[9,16,12],0],gray:[11186362,1.4,14673134,1.4,[6,16,10],0],night:[1317436,.75,10335487,1.3,[-8,16,10],1],dawn:[16762266,1.3,16764824,3,[-12,9,12],0],bed:[1053992,.55,9086207,.7,[-6,10,8],1],book:[2102544,.9,16767392,1.9,[-5,9,4],1],in:[1511974,.8,12167423,.9,[4,14,10],1]},hs=n=>n<0?0:n>1?1:n*n*(3-2*n),Ny=(n,e,t)=>n+(e-n)*t,Up=(n,e,t)=>n.map((i,s)=>Ny(i,e[s],t)),Jp=0,js=(n,e,t,i=0,s="norm",r={})=>{let a=ie[n];a.visible=!0,a.used=Vt;let o=Vt,l=e*3+t+n.charCodeAt(1)%7;a.position.set(e,r.y||0,t),a.scale.setScalar(r.s||(n=="ibu"||n=="penjaga"?1.05:1)),a.f=s;let c=Y=>Y<0?[Y*.8,Y*.3]:[Y,-.06],[h,p]=c(r.la||0),[f,u]=c(r.ra||0),_=Math.sin(o*1.7+l),y=Math.sin(o*2.6+l*1.7),d=Math.sin(o*3.3+l*.9);r.la?(h+=y*.09,p+=d*.13-.05):(h+=_*.14-.08,p-=.3+y*.16),r.ra?(f+=d*.09,u+=y*.13-.05):(f-=_*.14+.08,u-=.3+d*.16);let x=-.1-(r.laz||0)-y*.05,M=.1+(r.raz||0)+d*.05,T=r.lean||0,v=Math.sin(o*1.5+l)*.12,E=Math.sin(o*1.9+l)*.05,m=Math.sin(o*3.8+l)*.03-.02,g=-.05+Math.sin(o*1.9+l)*.07,b=-.05-Math.sin(o*1.9+l)*.07,I=.12+Math.sin(o*3.8+l)*.05,A=.12+Math.sin(o*3.8+l)*.05;T+=Math.sin(o*3.8+l)*.025;let L=(r.hx||0)+Math.sin(o*2.4+l)*.06,B=(r.hy||0)+Math.sin(o*1.3+l*2)*.17,N=(r.hz||0)+Math.sin(o*1.7+l)*.09;if(r.walk){let Y=r.amp||.75,he=o*r.walk+l,ye=Math.sin(he),Fe=Math.cos(he);g=ye*Y,b=-ye*Y,I=.1+Math.max(0,-Fe)*Y*1.35,A=.1+Math.max(0,Fe)*Y*1.35;let j=Y>.6;r.la||(h=-ye*Y*.9,p=j?-1.25:-.35),r.ra||(f=ye*Y*.9,u=j?-1.25:-.35),v+=ye*.16*Y,T+=j?.17:.04,m=Math.abs(Fe)*.13*Y,E+=Fe*.05*Y,B-=ye*.08*Y}r.sit&&(g=b=-1.45,I=A=.25),r.kneel&&(g=-1.5,I=1.5,b=.12,A=1.5,m-=.55*a.scale.x);let F=kc&&Vf[kc.voice]===n,V=!1;if(F){let Y=kc.words.find(he=>o>=he[1]&&o<he[2]);if(Y){let he=(o-Y[1])/(Y[2]-Y[1]);V=Math.sin(he*Math.PI*Math.max(1,Math.round(Y[0].length/3)))**2>.35,L+=Math.sin(o*9)*.05,B+=Math.sin(o*3.1)*.12,N+=Math.sin(o*4.3)*.05,v+=Math.sin(o*2.7)*.07,r.la||(h-=.55+.3*Math.sin(o*4),p-=.7+.25*Math.sin(o*5.3))}}let J=[h,x,p,f,M,u,T,v,E,L,B,N,i,g,I,b,A,m],G=a.sp;if(!G||a.sid!==Wr)a.sp=J.map(Y=>[Y,0]),a.sid=Wr,a.st=Vt;else{let Y=Math.min(.05,Math.max(0,Vt-a.st));a.st=Vt;let he=3,ye=Y/he;for(let Fe=0;Fe<J.length;Fe++){let j=r.walk||Fe>12?34:Fe<6?15:Fe<9?11:13,Me=r.walk||Fe>12?.9:.42,Ee=G[Fe];for(let Ge=0;Ge<he;Ge++)Ee[1]+=(j*j*(J[Fe]-Ee[0])-2*Me*j*Ee[1])*ye,Ee[0]+=Ee[1]*ye}}let K=a.sp.map(Y=>Y[0]);a.LA.rotation.set(K[0],0,K[1]),a.LA.lo.rotation.x=K[2],a.RA.rotation.set(K[3],0,K[4]),a.RA.lo.rotation.x=K[5],a.b.rotation.set(K[6],K[7],K[8]),a.hd.rotation.set(K[9],K[10],K[11]),a.rotation.y=K[12]+(r.walk||r.sit?0:Math.sin(o*1.2+l)*.06),a.LL.rotation.set(K[13],0,0),a.LL.lo.rotation.x=K[14],a.RL.rotation.set(K[15],0,0),a.RL.lo.rotation.x=K[16],a.b.position.y=K[17];let q=((o+l*.37)%2.9+2.9)%2.9<.12&&!Jp&&!["happy","blank","shock","melek","merah","mejam_"].includes(s);return a.fm.map=Wp(V?s+"_o":q?"blink":s,a.lash?1:0),a},kc=null,Wr=-1,Bc=-1,Vf={c:"tari",k:"mang",m:"bayu",n:null},Vt=0,Uy=Math.PI,Fn={flash:0,shake:0};var eu={F:"#9aa3b0",C:"#4ade80",A:"#c084fc",S:"#a3ff3c",SS:"#ff3b5c","?":"#ff9a2e"},Fy={},uo=n=>Fy[n]??=St(256,256,e=>{let t=eu[n]||"#9aa3b0";e.beginPath();for(let i=0;i<6;i++){let s=i*Math.PI/3+Math.PI/6;e[i?"lineTo":"moveTo"](128+Math.cos(s)*108,128+Math.sin(s)*108)}e.closePath(),e.fillStyle="#0d1018",e.fill(),e.lineWidth=18,e.strokeStyle=t,e.stroke(),e.fillStyle=t,e.font=`900 ${n.length>1?92:124}px Inter`,e.textAlign="center",e.textBaseline="middle",e.fillText(n,128,136)}),je=n=>new tt({color:n,toneMapped:!1});function Ds(n,e,t){let i=je(t);n.trim=i;let s=(...r)=>{let a=C(...r);return a.castShadow=!1,a};for(let r of[-1,1])s(n.b,.045,1.2,.02,i,r*.13,1.86,.315),s(n.b,.045,.3,.02,i,r*.13,1.1,.315);s(n.b,1.26,.05,.64,i,0,1.27,0),s(n.b,.8,.07,.64,i,0,2.46,0);for(let r of[n.LA,n.RA])s(r.lo,.63,.05,.63,i,0,-.3,0),s(r,.63,.04,.63,i,0,.02,0);for(let r of[n.LL,n.RL])s(r.lo,.63,.05,.63,i,0,-.28,0);return n.bd=new P(new rt(.42,.42),new tt({map:uo(e),transparent:!0,toneMapped:!1})),n.bd.position.set(.37,2.1,.33),n.b.add(n.bd),n.rank=e,n}Object.assign(ie,{jaka:Ds(He({skin:12155988,shirt:1914199,pants:1581102,hair:1450042,streak:16747054,style:"curtain",shoe:15234107}),"F",16751150),rendra:Ds(He({skin:14264446,shirt:1320220,pants:1054740,hair:14673608,style:"slick",shoe:2241311}),"S",10747708),ucup:Ds(He({skin:13208930,shirt:5916210,pants:3025466,hair:3809560,style:"curly",band:3850440}),"F",5232864),guru:He({skin:13671024,shirt:7028640,pants:2957632,hair:4860454,style:"bun",lash:1,skirt:1,star:16765803})});{let n=new $;ie.guru.hd.add(n);for(let e of[-.14,.14]){let t=new P(new Ct(.105,.016,8,24),z(2236962));t.position.set(e,.44,.4),n.add(t)}C(n,.08,.02,.02,2236962,0,.46,.42)}var mn=new $;le.add(mn);{let n=e=>(e.castShadow=!1,e);for(let e=0;e<18;e++)for(let t=0;t<4;t++)n(C(mn,2.46,.2,2.96,(t+e)%2?12173258:11186622,-3.75+t*2.5,-.1,15-e*3));n(C(mn,10,.1,54,7239302,0,-.16,-10));for(let e of[-1,1]){n(C(mn,.3,7.4,54,13616302,e*5.1,3.7,-10)),n(C(mn,.36,.3,54,3108728,e*5.05,3.75,-10));for(let t=0;t<30;t++){let i=14-t*1.6;if(t%7==5){n(C(mn,.2,3.3,1.5,7031347,e*4.95,1.65,i)),C(mn,.22,.9,.9,z(10473704,{emissive:10473704,emissiveIntensity:.4}),e*4.93,2.4,i);continue}let s=C(mn,.5,3.3,1.5,[3112838,13666874][(t/7|0)%2],e*4.75,1.65,i);s.castShadow=!1;for(let r=0;r<3;r++)C(mn,.02,.06,.8,1844272,e*4.49,2.6+r*.18,i);C(mn,.04,.3,.1,15263976,e*4.48,1.7,i-.5)}}n(C(mn,10.4,.2,54,4870244,0,7.5,-10)),n(C(mn,10.4,7.6,.3,3423058,0,3.8,-37))}var Kp=je(16775398);for(let n=0;n<9;n++)C(mn,3.2,.08,1.2,Kp,0,7.36,12-n*5.5).castShadow=!1;var $p=[];for(let n=0;n<4;n++)$p.push(C(mn,.5,.35,.5,je(16722474),n%2?3.4:-3.4,7.15,4-n*6));var bo=new $;mn.add(bo);C(bo,1.3,1.1,1.3,3817560,0,.55,0);C(bo,1.5,.14,1.5,13214011,0,1.14,0);var Oy=new vn({color:12576511,emissive:6737151,emissiveIntensity:.8,roughness:.15,flatShading:!0}),$c=new P(new Ar(.62),Oy);$c.scale.y=1.45;$c.position.y=2.2;$c.castShadow=!0;bo.add($c);var ds=new $;le.add(ds);C(ds,160,.2,160,7975766,0,-.1,-40);var ky=[];for(let n of[0,1]){let e=new $;ds.add(e),e.position.set(0,0,-34);let t=(i,s,r,a,o)=>{let l=new P(new Pe(i,s,r,9,1,!1,n*Math.PI,Math.PI),z(o,{flatShading:!0,side:2}));l.position.y=a,e.add(l)};t(5,15,14,7,7305864),t(.2,5,7,17.5,16054527),ky.push(e)}for(let n=0;n<14;n++){let e=(n%2?1:-1)*(6+$e()*9),t=-8-$e()*14;C(ds,.4,1.4,.4,8016432,e,.7,t),C(ds,1.9,2.2,1.9,4164166,e,2.4,t)}var By=C(ds,.5,40,.5,je(14221194),0,18,-19),jp="varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",Qp="float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}",po={transparent:!0,depthWrite:!1,side:2,blending:Ir},zy=[...Array(5)].map(()=>{let n=new $;le.add(n);let e=new Zn({...po,uniforms:{t:{value:0},c:{value:new Je},k:{value:1}},vertexShader:jp,fragmentShader:Qp+"uniform float t,k;uniform vec3 c;varying vec2 v;void main(){float a=v.x*6.2832;vec2 p=vec2(cos(a)*3.+7.,sin(a)*3.+v.y*3.5-t*3.2);float q=n(p)+.5*n(p*2.3);float f=smoothstep(v.y*1.35+.02,v.y*1.35+.32,q*1.05);gl_FragColor=vec4(mix(c,vec3(1.),smoothstep(.9,1.35,q)*.5)*f*k*(1.-v.y*.6)*.5,1.);}"});for(let[o,l,c]of[[1.5,1.3,4.6],[1.25,1.1,3.7]]){let h=new P(new Pe(o,l,c,36,1,!0),e);h.position.y=c/2,n.add(h)}let t=new tt({...po,toneMapped:!1}),i=new P(new Fi(1.7,1.85,48),t),s=new P(new Fi(1.42,1.47,6),t);for(let o of[i,s])o.rotation.x=-Math.PI/2,o.position.y=.06,n.add(o);let r=new Qt(new ln(.045,.7,.045),t,26);r.frustumCulled=!1,n.add(r);let a=new gi(16777215,0,12,1.5);return a.position.y=2,a.visible=!0,n.add(a),n.m=e,n.rm=t,n.st=r,n.L=a,n.rg2=s,n}),Gy=0;var jc=new Zn({transparent:!0,side:2,depthWrite:!1,uniforms:{t:{value:0},c:{value:new Je(3116287)}},vertexShader:jp,fragmentShader:Qp+"uniform float t;uniform vec3 c;varying vec2 v;void main(){vec2 p=(v-.5)*2.;float r=length(p),a=atan(p.y,p.x);float s=a+4.5/(r+.25)-t*2.4;float q=n(vec2(cos(s)*2.+5.,sin(s)*2.+r*5.));float rim=smoothstep(.55,.88,r+q*.1);vec3 k=mix(c*.12,c*1.1,q*q*1.3);k=mix(k,mix(c,vec3(1.),.75),rim*(.55+.6*q));float al=1.-smoothstep(.9,.99,r+q*.07-.03);gl_FragColor=vec4(k,al);}"}),tu=new P(new rt(1,1),jc);le.add(tu);var e0=new gi(5614335,0,30,1.3);le.add(e0);var nu=new $;le.add(nu);for(let n=0;n<100;n++){let e=new P(tu.geometry,jc),t=n*2.399,i=Math.sqrt(n+.6);e.position.set(Math.cos(t)*i*2.6,24+Math.sin(t)*i*2,-30-$e()*8),e.sz=2+$e()*3.2,e.dl=i/10,nu.add(e)}var Ut=new $;le.add(Ut);var kr=z(5595246,{flatShading:!0}),Dc=z(4015699),so=je(8254463);{let n=(e,t,i,s,r,a,o,l,c=0)=>{let h=Le(e,t,i,s,r,a,o,l,.12);return h.rotation.z=c,h};n(Ut,2.6,2.1,1.7,kr,0,3.5,0),n(Ut,1.9,.9,1.4,Dc,0,2.2,0);for(let e of[-1,1])n(Ut,.95,1.9,1.1,kr,e*.62,.95,0),n(Ut,1.15,.5,1.4,Dc,e*.62,.25,.1);Ut.hd=new $,Ut.hd.position.set(0,4.6,.2),Ut.add(Ut.hd),n(Ut.hd,1.5,1.2,1.25,kr,0,.6,0),n(Ut.hd,1.7,.35,1.4,Dc,0,1.1,0);for(let e of[-1,1])C(Ut.hd,.36,.2,.06,so,e*.36,.66,.64);for(let e=0;e<5;e++)C(Ut.hd,.14,.16,.06,so,-.4+e*.2,.22,.63);Ut.A=[-1,1].map(e=>{let t=new $;return t.position.set(e*1.75,4.2,0),Ut.add(t),n(t,1.15,1.1,1.3,Dc,0,0,0),n(t,.85,1.5,.95,kr,e*.1,-1.1,0),n(t,1.2,1.3,1.25,kr,e*.12,-2.2,.1),C(t,.1,.9,.06,so,e*.12,-1.1,.5),t});for(let[e,t,i,s]of[[-.5,3.7,1,.5],[.4,3.3,1.1,-.5],[.1,4,.7,.2]]){let r=C(Ut,.1,i,.06,so,e,t,.87);r.rotation.z=s}}var Qc=new Qt(new mi(.3),kr,190);Qc.frustumCulled=!1;Qc.castShadow=!0;le.add(Qc);var iu=new P(new rt(4.4,4.4),new tt({map:uo("F"),transparent:!0,toneMapped:!1}));le.add(iu);var Vy=["F","C","A","S"].map(n=>{let e=new P(new rt(1.15,1.15),new tt({map:uo(n),transparent:!0,toneMapped:!1}));return le.add(e),e}),So=new $;le.add(So);C(So,.2,.55,.2,16773596,0,.27,0);var gS=C(So,.13,.26,.13,je(16758062),0,.7,0),su=new gi(16756816,0,8,1.5);su.position.y=.8;So.add(su);var ru=new P(new Fi(.86,1,48),new tt({...po,color:16756832,toneMapped:!1}));le.add(ru);var t0=new P(new Ye(.5,20,14),je(14221194));le.add(t0);function Fp(n){Vt=n,Yy(),Qy(),lM(),xM(),TM();for(let e of["ucup","rendra"])ie[e].bd.material.map=uo(ie[e].rank);Gy=0,zy.forEach(e=>{e.visible=!1,e.L.intensity=0}),[tu,nu,Ut,Qc,iu,So,ru,t0,bo,By].forEach(e=>e.visible=!1),Vy.forEach(e=>e.visible=!1),e0.intensity=0,su.intensity=0,jc.uniforms.t.value=n,Kp.color.setHex(16775398),$p.forEach(e=>e.visible=!1),so.color.setHex(8254463),ie.jaka.bd.material.map=uo("F"),Ut.rotation.set(0,0,0),Ut.scale.setScalar(1),Ut.hd.position.set(0,4.6,.2),Ut.hd.rotation.set(0,0,0),Ut.children.forEach(e=>e.visible=!0)}var ro=n=>Math.abs(Math.sin(Vt*9+n*1.7))*.1;var Hy={set:mn,glow:1};Object.assign(Ki,{gold:[15247456,1.1,16768922,2.2,[-6,12,10],0]});eu["\u2605"]="#ffd43b";eu.Q="#c026ff";var Jr=(n,e,t)=>{let i=new $,s=z(e,{metalness:.5,roughness:.3,emissive:e,emissiveIntensity:.35,side:2});i.position.y=t,n.add(i);let r=new P(new Pe(.36,.34,.13,24,1,!0),s);i.add(r);for(let a=0;a<8;a++){let o=a*Math.PI/4,l=new P(new Pt(.075,.26,4),s);l.position.set(Math.sin(o)*.35,.17,Math.cos(o)*.35),i.add(l)}return i},Kr=(n,e)=>{let t=C(n.b,1.35,2.05,.05,e,0,1.42,-.42);return t.rotation.x=.1,t};Object.assign(ie,{raja:Ds(He({skin:12155988,shirt:1914199,pants:1581102,hair:1450042,style:"curtain",shoe:15234107}),"\u2605",16766011),ratu:Ds(He({skin:12890846,shirt:2363450,pants:1444388,hair:3871072,style:"pony",bow:12592895,lash:1,skirt:1}),"Q",14239487)});Jr(ie.raja.hd,16103470,1.02);Kr(ie.raja,9183023);Jr(ie.ratu.hd,10494176,1.02);Kr(ie.ratu,3870044);ie.ratu.bd.visible=!1;{let n=new P(new Pe(.6,1.05,1.35,10,1,!0),z(1837870,{side:2}));n.position.y=.72,n.castShadow=!0,ie.ratu.b.add(n)}var Wy=Jr(ie.jaka.hd,16103470,1.04),Xy=Kr(ie.jaka,14243371),Lf=[Ut.children.indexOf(Ut.hd),...Ut.A.map(n=>Ut.children.indexOf(n))],qy=[...Array(5)].map(()=>{let n=Ut.clone(!0);return n.hd=n.children[Lf[0]],n.A=[n.children[Lf[1]],n.children[Lf[2]]],le.add(n),n});var Is=new Qt(new Ye(.09,8,6),new tt({color:16769658,toneMapped:!1}),200);Is.frustumCulled=!1;le.add(Is);var n0=(n,e=16769658)=>{Is.visible=!0,Is.material.color.setHex(e);for(let t=0;t<200;t++){let i=n(t,Gf[t],Gf[t+200]);rn.set(i[0],i[1],i[2]),Yc.setScalar(Math.max(.001,i[3])),yo.compose(rn,y0.identity(),Yc),Is.setMatrixAt(t,yo)}Is.instanceMatrix.needsUpdate=!0},au=new P(new Pe(.28,.28,1,14).rotateX(Math.PI/2),je(15235583));le.add(au);var i0=new P(au.geometry,new tt({...po,color:10494207,toneMapped:!1}));le.add(i0);var s0=new P(new Ye(1.7,28,18),new tt({...po,color:1849866,toneMapped:!1}));le.add(s0);var Yr=new $;le.add(Yr);for(let n of[-1,1])C(Yr,.7,6.2,.7,11880763,n*3.1,3.1,0),C(Yr,.95,.25,.95,15784373,n*3.1,6.3,0);C(Yr,7,1.25,.3,3108728,0,6.95,0);{let n=new P(new rt(6,.95),new tt({transparent:!0,map:St(1200,190,e=>{e.fillStyle="#fff",e.font="900 128px Inter",e.textAlign="center",e.textBaseline="middle",e.fillText("SEKOLAH JAKA",600,102)})}));n.position.set(0,6.95,.17),Yr.add(n)}function Yy(){qy.forEach(n=>n.visible=!1),[Is,au,i0,s0,Yr,Wy,Xy].forEach(n=>n.visible=!1),jc.uniforms.c.value.setHex(3116287)}Object.assign(Ki,{fest:[1843536,.95,16763024,1.8,[5,14,9],1],gelap:[723484,.5,10002687,.7,[-6,12,8],1],alley:[1053482,.75,11122943,1.1,[-3,14,8],1]});Object.assign(ie,{naya:He({skin:13208930,shirt:15771194,pants:3813205,hair:2758418,streak:9430015,style:"odango",bow:16777215,lash:1,skirt:1,stripe:16773596,shoe:16052714}),dito:He({skin:13208930,shirt:14239803,pants:3099243,hair:2758418,style:"bowl",stripe:16771522,shoe:16052714}),nenek:He({skin:12155988,shirt:4165498,pants:7027242,hair:13225172,style:"bun",lash:1,skirt:1}),kapten:Ds(He({skin:13671024,shirt:2634314,pants:1778227,hair:5917248,style:"side",shoe:1316383}),"\u2605",16106818),tentara:Ds(He({skin:11038538,shirt:6037284,pants:2757912,hair:1840146,style:"mohawk",streak:12071466,shoe:1316383}),"\u2605",16739146),dokter:He({skin:14264446,shirt:16054267,pants:8365769,hair:7028520,style:"wavy",lash:1,shoe:16777215}),ibu:He({skin:13208930,shirt:5929144,pants:3093848,hair:2758418,style:"long",bow:9430015,lash:1,skirt:1})});ie.kapten.bd.visible=ie.tentara.bd.visible=!1;Kr(ie.kapten,9183023);for(let n of[-1,1]){let e=new P(new Ye(1,14,8),z(5917248));e.scale.set(.1,.035,.04),e.position.set(n*.075,.245,.405),e.rotation.z=-n*.2,ie.kapten.hd.add(e),C(ie.kapten.b,.5,.09,.66,16106818,n*.93,2.5,0)}C(ie.dokter.b,.34,.1,.03,15026253,0,1.95,.32);C(ie.dokter.b,.1,.34,.03,15026253,0,1.95,.32);{let n=new $;ie.nenek.hd.add(n);for(let t of[-.14,.14]){let i=new P(new Ct(.105,.014,8,24),z(14201946));i.position.set(t,.44,.4),n.add(i)}let e=Le(ie.nenek.b,1.32,.3,.72,14263361,0,2.36,0)}var Df=(n,e,t)=>{let i=new Dn;return i.moveTo(0,0),i.bezierCurveTo(-n*1.05,0,-n*1.15,e*.42,-n*.55,e*.62),i.quadraticCurveTo(-n*.5,e*.45,-n*.34,e*.42),i.quadraticCurveTo(-n*.32,e*.8,t*n,e),i.quadraticCurveTo(n*.2,e*.72,n*.42,e*.44),i.quadraticCurveTo(n*.6,e*.5,n*.62,e*.66),i.bezierCurveTo(n*1.2,e*.4,n*1,0,0,0),new Xs(i,14)},Zy=[Df(.5,1.35,.12),Df(.39,1.05,.1),Df(.23,.62,.05)];var Jy=[...Array(14)].map(()=>{let n=new $;return le.add(n),n.m=Zy.map((e,t)=>{let i=new P(e,new tt({color:16777215,toneMapped:!1,side:2,fog:!1}));return i.position.set(0,.04*t,.03*t),n.add(i),i}),n}),Ky=[...Array(3)].map(()=>{let n=new gi(16777215,0,14,1.4);return le.add(n),n}),$y=0,jy=0;var xS=new U;var bi=new $;le.add(bi);{let n=St(512,512,t=>{t.fillStyle="#2c2f45",t.fillRect(0,0,512,512);for(let i=0;i<8;i++)for(let s=-1;s<5;s++){let r=(s*7+i*13)%5;t.fillStyle=["#565b7c","#4f5474","#5d6386","#494e6c","#585d80"][(r+5)%5],t.fillRect(s*128+i%2*64+4,i*64+4,120,56)}});n.wrapS=n.wrapT=is;let e=(t,i,s,r,a,o)=>{let l=n.clone();l.repeat.set(t/4,i/4),l.needsUpdate=!0;let c=new P(new rt(t,i),z(16777215,{map:l}));c.position.set(s,r,a),c.rotation.y=o,c.receiveShadow=!0,bi.add(c)};e(34,14,-3.6,7,-2,Math.PI/2),e(34,14,3.6,7,-2,-Math.PI/2),e(7.4,9,0,4.5,-18,0),C(bi,7.4,.2,34,5264746,0,-.1,-2);for(let t=0;t<9;t++)C(bi,1.6+$e()*2,.02,.9,4672352,-2+$e()*4,.02,-15+t*2.7);for(let[t,i,s]of[[-2.7,-3,1.2],[-2.5,-4.5,1],[2.7,-8,1.3],[2.6,-1.5,.9],[-2.8,-11,1.4]])C(bi,s,s,s,9068348,t,s/2,i),C(bi,s*1.03,.1,s*1.03,7030057,t,s*.5,i);for(let[t,i]of[[2.7,-4.5],[-2.7,1.2]]){let s=new P(new Pe(.5,.42,1.3,14),z(4161382,{metalness:.3}));s.position.set(t,.65,i),s.castShadow=!0,bi.add(s)}for(let[t,i,s]of[[-3.55,5,-6],[3.55,5.5,-11],[3.55,4.5,-1]])C(bi,.1,1.6,1.4,z(16767370,{emissive:16758858,emissiveIntensity:.9}),t,i,s),C(bi,.14,.1,1.5,2895685,t,i,s)}var Vc=new $;le.add(Vc);{let n=(t,i,s,r,a)=>{let o=new P(new Pe(t,i,s,36),z(a));o.position.y=r,o.receiveShadow=!0,Vc.add(o)};n(2.1,2.3,.3,.15,9402982),n(1.75,1.85,.2,.4,14072204);let e=new P(new Ct(1.45,.05,8,40),je(16761402));e.rotation.x=Math.PI/2,e.position.y=.52,Vc.add(e)}var Es=new $;le.add(Es);{let n=z(788246,{roughness:.5}),e=new tt({color:9055202,side:cn,toneMapped:!1,fog:!1}),t=(l,c,h,p,f,u,_,y=0)=>{for(let[d,x]of[[n,0],[e,.11]]){let M=new P(l,d);M.position.set(c,h,p-(x?.05:0)),M.scale.set(f+x,u+x,_+x),M.rotation.z=y,Es.add(M)}},i=new Ye(1,24,16),s=new Pt(1,2,9);t(i,0,3.2,0,2.6,3,1.7),t(i,0,1,0,3.4,1.5,2);for(let l of[-1,1])t(s,l*1.4,6.2,0,.55,1.1,.5,-l*.35),t(s,l*3.1,3.6,.3,.5,1.7,.5,-l*1.15),t(s,l*3.3,1.6,.6,.5,1.5,.5,-l*1.5);t(s,0,6.7,0,.5,.9,.5);let r=je(16180991);Es.ey=[];for(let l of[-1,1]){let c=new P(i,r);c.position.set(l*.95,4.1,1.55),c.scale.set(.5,.36,.12),c.rotation.z=l*.45,Es.add(c),Es.ey.push(c)}let a=new Dn;a.moveTo(-1.3,0);for(let l=0;l<6;l++)a.lineTo(-1.3+(l+.5)*.433,-.42),a.lineTo(-1.3+(l+1)*.433,0);for(let l=6;l>0;l--)a.lineTo(-1.3+(l-.5)*.433,.3-0),a.lineTo(-1.3+(l-1)*.433,.02);let o=new P(new Xs(a),r);o.position.set(0,2.6,1.78),Es.add(o),Es.mo=o}function Qy(){$y=0,jy=0,Jy.forEach(n=>n.visible=!1),Ky.forEach(n=>n.intensity=0),Vc.visible=Es.visible=!1}var eM={set:bi,mood:"alley",glow:1};Object.assign(Ki,{arena:[9424370,1.35,16773583,2.7,[8,16,11],0],badai:[3809334,1.3,16752762,1.9,[-7,14,10],0],malam:[1317436,.8,11123967,1.4,[-6,14,9],1],senja:[15771768,1.2,16765082,2.4,[-9,10,11],0]});Object.assign(ie,{arga:He({skin:13208930,shirt:15759908,pants:2310251,hair:1845056,streak:3526848,style:"quiff",stripe:16774368,shoe:16052714}),baron:He({skin:14264446,shirt:2768783,pants:1778752,hair:2890516,streak:5752831,style:"mohawk",shoe:16052714}),kakek:He({skin:12155988,shirt:5077586,pants:5916210,hair:15132908,style:"curtain",shoe:5913898}),rajaP:Ds(He({skin:11038538,shirt:4854816,pants:1969428,hair:9146264,style:"slick",shoe:1316383}),"\u2605",16106818)});ie.rajaP.bd.visible=!1;Kr(ie.rajaP,9183023);var tM=Jr(ie.rajaP.hd,16103470,1),nM=Jr(le,16103470,0);for(let[n,e,t]of[[ie.kakek,15132908,[[0,.05,.38,.26,.15,.09],[-.2,.12,.35,.1,.13,.07],[.2,.12,.35,.1,.13,.07],[0,-.08,.36,.15,.16,.08]]],[ie.rajaP,9146264,[[0,.06,.38,.22,.1,.08],[-.24,.15,.32,.07,.16,.07],[.24,.15,.32,.07,.16,.07]]]])for(let i of t){let s=new P(new Ye(1,16,10),z(e));s.position.set(i[0],i[1],i[2]),s.scale.set(i[3],i[4],i[5]),s.castShadow=!0,n.hd.add(s)}for(let n of[-1,1])C(ie.rajaP.b,.56,.12,.7,16106818,n*.93,2.5,0);{let n=new P(new rt(.5,.5),new tt({transparent:!0,map:St(128,128,e=>{e.fillStyle="#23406b",e.font="900 120px Inter",e.textAlign="center",e.textBaseline="middle",e.fillText("5",64,70)})}));n.position.set(0,1.9,.325),ie.arga.b.add(n),n.scale.setScalar(.8)}var Op={robek:[8219224,0,5194294],emas:[16763176,.55,16774064],petir:[3116287,.35,14677247],es:[11070719,.3,16777215],merah:[14826299,0,16777215],hijau:[4175968,0,16777215],ungu:[9064400,0,16777215],raja:[3481642,0,16106818]},Ns={};for(let n in Op){let[e,t,i]=Op[n];Ns[n]=[z(e,{roughness:.35,emissive:e,emissiveIntensity:t}),z(i,{roughness:.5,emissive:i,emissiveIntensity:t*.6})]}var iM=n=>{n.gv=[];for(let e of[n.LA,n.RA]){let t=new $;t.position.y=-.52,e.lo.add(t);let i=[Le(t,.8,.62,.82,Ns.merah[0],0,-.1,0,.2),Le(t,.26,.34,.34,Ns.merah[0],e===n.LA?.42:-.42,0,.18,.1)],s=[Le(t,.7,.2,.7,Ns.merah[1],0,.28,0,.05)],r=[C(t,.3,.24,.02,13218192,.1,-.05,.42),C(t,.05,.3,.03,2760986,-.2,-.12,.42),C(t,.22,.05,.03,2760986,-.2,-.1,.42)];r[0].rotation.z=.3,n.gv.push({h:t,M0:i,M1:s,pt:r})}};for(let n of["arga","baron","rajaP","kakek","k0","k1","k2","k3","k4","k5","k6","k7"])iM(ie[n]);var sM=(n,e)=>{let t=ie[n];for(let i of t.gv)i.h.visible=!!e,e&&(i.M0.forEach(s=>s.material=Ns[e][0]),i.M1.forEach(s=>s.material=Ns[e][1]),i.pt.forEach(s=>s.visible=e=="robek"))};var Qn=new $;le.add(Qn);{let n=h=>(h.castShadow=!1,h.receiveShadow=!0,Qn.add(h),h),e=(h,p,f,u,_,y=0,d)=>{let x=n(new P(new Pe(h,p,f,56),z(_,d)));return x.position.set(0,u,y),x};e(14.5,14.5,.2,-.1,13215864),e(7.2,7.4,.16,0,4870760),e(6.9,6.9,.17,.01,5923968);for(let[h,p]of[[6.2,6.45],[1.9,2.1]]){let f=n(new P(new Fi(h,p,64),z(16054010)));f.rotation.x=-Math.PI/2,f.position.y=.105}let t=(h,p,f,u)=>{let _=n(new P(new Pe(h,h,p,56,1,!0),z(u,{side:2})));return _.position.y=f,_};t(14.5,2.6,1.3,9067068),t(14.45,.25,2.6,16106818);let i=[12159586,11041365];for(let h=0;h<6;h++){let p=n(new P(new Fi(14.5+h*1.5,16+h*1.5,56),z(i[h%2])));p.rotation.x=-Math.PI/2,p.position.y=2.6+h*.95,t(16+h*1.5,.95,3.05+h*.95,i[(h+1)%2])}t(23.6,3.4,10,7292464),t(23.5,.4,11.8,16106818);let s=560,r=[15026253,4952032,15905331,5419884,10118102,15761326,16052714],a=Qn.bd=new Qt(new ln(.62,.8,.5),z(16777215),s),o=Qn.hd2=new Qt(new ln(.42,.42,.42),z(16777215),s),l=new Je;for(let h=0;h<s;h++)a.setColorAt(h,l.setHex(r[$e()*7|0])),o.setColorAt(h,l.setHex([13208930,14264446,11038538][$e()*3|0]));a.frustumCulled=o.frustumCulled=!1,Qn.add(a,o);for(let h=0;h<12;h++){let p=h*Math.PI/6+.26,f=Math.sin(p)*14.2,u=-Math.cos(p)*14.2,_=C(Qn,1.5,2.1,.08,[13120060,3104696][h%2],f,1.4,u);_.rotation.y=-p,C(Qn,.5,.5,.1,16106818,f*.995,1.5,u*.995).rotation.set(0,-p,.785);let d=C(Qn,.7,9.5,.7,14205856,Math.sin(p)*23,8,-Math.cos(p)*23)}let c=Qn.th=new $;Qn.add(c),c.position.set(0,3.6,-14.6),C(c,6,.4,3.4,9183023,0,-.2,0),C(c,6.2,2,.3,5906480,0,-1,1.7),C(c,6.3,.16,.36,16106818,0,0,1.7),C(c,2.4,3.8,.4,16106818,0,2,-1.1),C(c,2,3.4,.5,9183023,0,1.9,-1.05);for(let h of[-1,1])C(c,.5,6,.5,14205856,h*2.8,3,-.9),C(c,.12,2.6,1.6,9183023,h*2.8,4,-.2);C(c,6.6,.5,2.6,5906480,0,6.1,-.4)}var _S=new U(0,1,0),Gn=new $;le.add(Gn);{Le(Gn,1.7,.9,1.2,10835246,0,.45,0,.06);for(let n of[-.6,.6])C(Gn,.16,.94,1.24,16106818,n,.46,0);C(Gn,.3,.34,.06,16106818,0,.75,.62),Gn.lid=new $,Gn.lid.position.set(0,.9,-.6),Gn.add(Gn.lid),Le(Gn.lid,1.74,.34,1.24,12084282,0,.17,.6,.08);for(let n of[-.6,.6])C(Gn.lid,.17,.37,1.27,16106818,n,.17,.6);Gn.g=[-1,1].map(n=>{let e=new $;return e.position.set(n*.38,1,0),Gn.add(e),Le(e,.62,.62,.62,Ns.robek[0],0,0,0,.18),Le(e,.52,.2,.52,Ns.robek[1],0,-.36,0,.05),C(e,.26,.2,.03,13218192,n*.05,.06,.32).rotation.z=.3,C(e,.05,.26,.03,2760986,-.16,-.02,.32),e})}var Xr=new $;le.add(Xr);{let n=(e,t,i,s)=>{let r=new P(new Pe(e,e,t,28),z(s));r.position.y=i,r.castShadow=!0,Xr.add(r)};n(.75,.8,.4,9068348),n(.6,.34,.97,16773596),n(.62,.1,1.12,15761326);for(let e=0;e<5;e++){let t=e*1.256;C(Xr,.06,.28,.06,[4952032,15905331][e%2],Math.sin(t)*.36,1.3,Math.cos(t)*.36),C(Xr,.08,.12,.08,je(16758062),Math.sin(t)*.36,1.5,Math.cos(t)*.36)}}var ou=new P(new mi(1.15),z(7107716,{flatShading:!0}));ou.castShadow=!0;le.add(ou);var lu=new P(new Ye(.36,24,16),new vn({roughness:.5,map:St(256,128,n=>{["#e5484d","#fff","#4b8fe0","#fff","#f2b233","#fff"].forEach((e,t)=>{n.fillStyle=e,n.fillRect(t*43,0,43,128)})})}));lu.castShadow=!0;le.add(lu);var rM=(n,e)=>St(512,512,t=>{let i=(s,r,a)=>{t.beginPath();for(let o=0;o<24;o++){let l=o*Math.PI/12,c=o%2?r:s*(o%4?.84:1);t[o?"lineTo":"moveTo"](256+Math.cos(l)*c,256+Math.sin(l)*c)}t.closePath(),t.fillStyle=a,t.fill()};i(250,140,"#14121c"),i(232,126,n),i(170,92,e),i(105,60,"#fff")}),aM=[["#ffb01f","#ffe45a"],["#3f9bff","#a8e6ff"]].map(n=>{let e=new P(new rt(1,1),new tt({map:rM(...n),transparent:!0,toneMapped:!1,depthTest:!1,fog:!1}));return e.renderOrder=9,le.add(e),e});var Hc=new Qt(new ln(1,1,1),je(12577535),160);Hc.frustumCulled=!1;le.add(Hc);var oM=0,Hf=new gi(5748735,0,10,1.4);le.add(Hf);var yS=new U,MS=new U;function lM(){for(let n in ie)ie[n].rotation.x=ie[n].rotation.z=0,ie[n].gv&&sM(n,null);[Gn,Xr,ou,lu,nM,...aM].forEach(n=>n.visible=!1),oM=0;for(let n=0;n<160;n++)Hc.setMatrixAt(n,yo.makeScale(0,0,0));Hc.instanceMatrix.needsUpdate=!0,Hf.intensity=0,Hf.color.setHex(5748735),tM.visible=!0,Qn.th.visible=!0,Is.visible=!1,ie.rajaP.face}var cM={set:Qn,glow:0,mood:"arena"},ao={set:Zi,glow:0,mood:"day",clock:540};var Nf={ra:-2.8,la:-2.8,raz:.12,laz:.12};Object.assign(Ki,{kelas:[10473704,1.35,16773336,2,[4,12,10],0],menara:[1710134,.95,16767400,1.7,[4,12,9],1],laut:[16760970,1.3,16765856,2.6,[-8,9,10],0],kacau:[2759744,1.05,13214975,1.6,[-6,14,10],1],kamar:[1053992,1,16767408,1.5,[4,10,9],1]});var Ai=(n,e)=>{for(let t of[-1,1]){let i=new P(new Ye(1,14,8),z(e));i.scale.set(.1,.035,.04),i.position.set(t*.075,.26,.405),i.rotation.z=-t*.2,n.hd.add(i)}},tr=(n,e)=>{let t=new $;n.hd.add(t);for(let i of[-.14,.14]){let s=new P(new Ct(.11,.016,8,24),z(e));s.position.set(i,.44,.4),t.add(s)}C(t,.08,.02,.02,e,0,.46,.42)};Object.assign(ie,{caca:He({skin:13208930,shirt:2601120,pants:8011407,hair:3809050,streak:16744368,style:"kepang",bow:16766011,lash:1,skirt:1,stripe:16774368,shoe:16777215}),pipo:He({skin:13208930,shirt:16762941,pants:3895216,hair:3809050,style:"jambul",shoe:15026253,star:16777215}),lulu:He({skin:14726284,shirt:9206744,pants:4931466,hair:9063210,style:"wavy",lash:1,skirt:1,star:16766011,shoe:16777215}),mama:He({skin:14726284,shirt:15232858,pants:3297402,hair:9063210,style:"long",bow:16777215,lash:1,skirt:1}),bakso:He({skin:11038538,shirt:15026253,pants:3817295,hair:1840146,style:"bowl"}),bugu:He({skin:14264446,shirt:4952032,pants:2832998,hair:5909788,style:"bob",lash:1,skirt:1}),dokt:He({skin:12155988,shirt:16054267,pants:5996447,hair:2303534,style:"side",shoe:16777215}),t1:He({skin:13671024,shirt:1843248,pants:1316383,hair:1316383,style:"polos",shoe:789778}),t2:He({skin:11038538,shirt:1843248,pants:1316383,hair:1316383,style:"polos",shoe:789778})});Ai(ie.bakso,1840146);tr(ie.bugu,15026253);tr(ie.dokt,2236962);C(ie.bakso.b,1,1.1,.04,16774368,0,1.65,.33);C(ie.bakso.b,1.28,.1,.66,16774368,0,2.2,0);{let n=new P(new Pe(.44,.4,.34,20),z(16777215));n.position.y=1,ie.bakso.hd.add(n);let e=new P(new Ye(.47,20,12),z(16777215));e.scale.y=.6,e.position.y=1.2,ie.bakso.hd.add(e)}for(let n of[-1,1])C(ie.dokt.b,.05,.7,.03,3817295,n*.2,2.1,.325);C(ie.dokt.b,.3,.09,.03,15026253,.36,1.7,.325);C(ie.dokt.b,.09,.3,.03,15026253,.36,1.7,.326);for(let n of[ie.t1,ie.t2]){let e=new P(new Et(.27,28),je(16777215));e.position.set(0,1.9,.325),n.b.add(e);let t=new P(new Et(.17,24),je(789778));t.position.set(0,1.9,.33),n.b.add(t);let i=new P(new Ye(.56,26,14,0,6.283,0,1.45),z(1316383,{roughness:.3}));i.position.set(0,.56,-.02),i.castShadow=!0,n.hd.add(i);let s=new P(new Pe(.62,.62,.05,28),z(1316383));s.position.set(0,.62,.06),n.hd.add(s),n.sl=new P(new Ye(.12,14,10),je(16722474)),n.sl.position.set(0,1.16,0),n.hd.add(n.sl),Ai(n,1316383)}var hM={},fM=(n,e)=>hM[n+e]??=uM(n,e),uM=(n,e)=>{let t=1,i=St(1024,460,s=>{s.font="900 150px Inter";let r=s.measureText(n).width,a=Math.min(980,r+130);r>850&&(s.font=`900 ${Math.floor(150*850/r)}px Inter`),s.fillStyle="#14121c",s.beginPath(),s.roundRect(512-a/2,20,a,300,90),s.fill(),s.beginPath(),s.moveTo(430,300),s.lineTo(470,440),s.lineTo(580,300),s.fill(),s.fillStyle=e||"#fff",s.beginPath(),s.roundRect(512-a/2+16,36,a-32,268,76),s.fill(),s.beginPath(),s.moveTo(452,290),s.lineTo(478,404),s.lineTo(556,290),s.fill(),s.fillStyle="#14121c",s.textAlign="center",s.textBaseline="middle",s.fillText(n,512,178)});return i.bw=dM(n),i},dM=n=>{let e=document.createElement("canvas").getContext("2d");return e.font="900 150px Inter",Math.min(980,e.measureText(n).width+130)/1024},cu=[0,1].map(()=>{let n=new P(new rt(2.4,1.08),new tt({transparent:!0,toneMapped:!1,depthTest:!1,fog:!1}));return n.renderOrder=8,le.add(n),n}),Wf=0,pM=(n,e,t,i,s,r,a=1)=>{if(s<0||Wf>1)return;let o=cu[Wf++];o.visible=!0,o.material.map=fM(n,r),o.position.set(e,t+Math.sin(Vt*3)*.03,i),o.quaternion.copy(Si.quaternion);let l=Math.min(1,s*6);o.scale.setScalar(a*(l<1?l*(1.25-.25*l):1)+.001)},mM=()=>{Si.updateMatrixWorld(!0);let n=Si.matrixWorldInverse.copy(Si.matrixWorld).invert();for(let e of du){if(!e.visible||(e.quaternion.copy(Si.quaternion),e.scale.x<.7||e.position.z<-.9))continue;rn.copy(e.position).applyMatrix4(n);let t=-rn.z*Math.tan(25*Math.PI/180),i=t*an/An,s=e.scale.x*.5;Math.abs(rn.x)>i+.5||(rn.x=Math.max(-i*.97+s,Math.min(i*.97-s,rn.x)),rn.y=Math.min(t*.93-s,rn.y),e.position.copy(rn.applyMatrix4(Si.matrixWorld)))}for(let e of cu){if(!e.visible)continue;e.quaternion.copy(Si.quaternion),rn.copy(e.position).applyMatrix4(n);let t=-rn.z,i=t*Math.tan(25*Math.PI/180),s=i*an/An,r=e.material.map.bw*2.4/2,a=Math.min(e.scale.x,s*.88/r);e.scale.setScalar(a);let o=s*.95-r*a,l=i*.9-.5*a;rn.x=Math.max(-o,Math.min(o,rn.x)),rn.y=Math.min(l,rn.y),e.position.copy(rn.applyMatrix4(Si.matrixWorld))}},Vi=new $;le.add(Vi);{Le(Vi,2.5,1.15,1.1,3112888,0,.95,0,.05),C(Vi,2.6,.1,1.2,16052714,0,1.55,0);for(let t of[-1,1]){C(Vi,.08,1.7,.08,16052714,t*1.15,2.4,-.4);let i=new P(new Pe(.36,.36,.12,20),z(2237484));i.rotation.x=Math.PI/2,i.position.set(t*.75,.36,.58),i.castShadow=!0,Vi.add(i)}for(let t=0;t<7;t++)C(Vi,.4,.1,1.5,t%2?16777215:15026253,-1.2+t*.4,3.3,0);let n=new P(new Pe(.4,.34,.5,22),z(12896722,{metalness:.5,roughness:.3}));n.position.set(-.6,1.85,0),Vi.add(n);for(let t=0;t<5;t++){let i=new P(new Ye(.13,12,8),z(10976092));i.position.set(-.6+Math.cos(t*1.26)*.2,2.12,Math.sin(t*1.26)*.2),Vi.add(i)}let e=new P(new rt(2.2,.7),new tt({transparent:!0,map:St(660,210,t=>{t.fillStyle="#ffd43b",t.font="900 150px Inter",t.textAlign="center",t.textBaseline="middle",t.fillText("BAKSO",330,112)})}));e.position.set(0,.98,.56),Vi.add(e)}var Zt=new $;le.add(Zt);{for(let e=0;e<12;e++)C(Zt,1.06,.2,14,e%2?12618326:11697483,-5.8+e*1.06,-.1,0);C(Zt,13,8,.2,15916980,0,4,-4);for(let e of[-1,1])C(Zt,.2,8,14,15126428,e*6,4,0),C(Zt,.24,2.6,2.4,z(12576511,{emissive:12576511,emissiveIntensity:.5}),e*5.95,3.6,-.6);C(Zt,5.4,3,.16,9067060,0,3.6,-3.9),Zt.pp=new P(new rt(5.1,2.7),new tt({toneMapped:!1})),Zt.pp.position.set(0,3.6,-3.8),Zt.add(Zt.pp);let n=e=>St(1020,540,t=>{t.fillStyle="#1f5a45",t.fillRect(0,0,1020,540),t.fillStyle="#f4fff6",t.font="900 210px Inter",t.textAlign="center",t.textBaseline="middle",t.fillText(e,510,280)});Zt.tx=[n("1+1 = \u2026"),n("1+1 = 2")],Zt.pp.material.map=Zt.tx[0]}var vS=[0,1].map(n=>St(1020,540,e=>{if(n){e.fillStyle="#07070b",e.fillRect(0,0,1020,540),e.fillStyle="#e8ecff",e.font="900 170px Inter",e.textAlign="center",e.textBaseline="middle",e.fillText("TAM\u2026",510,280);return}let t=e.createLinearGradient(0,0,0,540);t.addColorStop(0,"#ff9a62"),t.addColorStop(1,"#ffe0a0"),e.fillStyle=t,e.fillRect(0,0,1020,540),e.fillStyle="#fff3c4",e.beginPath(),e.arc(510,330,110,0,7),e.fill(),e.fillStyle="#3a2f6b",e.fillRect(0,400,1020,140);for(let[i,s]of[[400,1],[600,.85]])e.fillStyle="#1d1838",e.fillRect(i-45*s,400-190*s,90*s,120*s),e.fillRect(i-38*s,400-270*s,76*s,76*s),e.fillRect(i-40*s,400-70*s,36*s,80*s),e.fillRect(i+4*s,400-70*s,36*s,80*s)})),gM=(n,e)=>{C(Zt,1.5,.1,.8,14263391,n,1.12,e);for(let t of[-1,1])C(Zt,.1,1.1,.7,5988976,n+t*.65,.55,e)};for(let[n,e]of[[-1.3,1.4],[1.3,1.4]])gM(n,e);var $r=new $;le.add($r);Le($r,1.7,.3,4.2,16777215,0,1,0,.08);for(let n of[-1,1])for(let e of[-1.8,1.8])C($r,.12,1,.12,10134448,n*.7,.5,e);Le($r,1.2,.25,.8,12574962,0,1.25,-1.6,.1);C($r,1.7,1.6,.1,10134448,0,1.6,-2.1);var dn=new $;le.add(dn);{let n=new P(new Pe(6,6,.2,40),z(7031347));n.position.y=-.1,n.receiveShadow=!0,dn.add(n);let e=new P(new Pe(3,3,.04,40),z(5914522));e.position.y=.02,e.receiveShadow=!0,dn.add(e);let t=new P(new Fi(2.6,2.75,48),z(16766011));t.rotation.x=-Math.PI/2,t.position.y=.05,dn.add(t);let i=new P(new Pe(6,6,10,40,1,!0),z(7300232,{side:2}));i.position.y=5,i.receiveShadow=!0,dn.add(i);for(let a=0;a<12;a++){let o=a*Math.PI/6,l=C(dn,.35,10,.35,5326952,Math.sin(o)*5.85,5,Math.cos(o)*5.85);l.rotation.y=o}let s=new P(new Et(1.7,40),je(16773312));s.position.set(0,5.4,-5.6),dn.add(s);let r=new P(new Ct(1.75,.14,10,44),z(13214011));r.position.copy(s.position),dn.add(r);for(let a=0;a<12;a++){let o=a*Math.PI/6,l=C(dn,.09,.3,.04,3811864,Math.sin(o)*1.45,5.4+Math.cos(o)*1.45,-5.55);l.rotation.z=-o}dn.h1=C(dn,.1,1.1,.05,3811864,0,5.9,-5.52),C(dn,.8,.1,.05,3811864,.35,5.4,-5.52);for(let a=0;a<26;a++){let o=$e()*6.28,l=3.6+$e()*1.7;if(Math.cos(o)>.35)continue;let c=.3+$e()*1.5;C(dn,.8,c,.6,[16051416,15260864,16446952][a%3],Math.sin(o)*l,c/2,Math.cos(o)*l).rotation.y=$e()*3}Le(dn,1.5,2.9,.3,16106818,0,1.45,-2,.1),Le(dn,1.2,2.5,.34,9183071,0,1.4,-1.96,.1),Le(dn,1.4,.35,1.2,9183071,0,.75,-1.5,.1)}var hu=new Qt(new rt(.42,.56),new vn({side:2,roughness:.9,map:St(128,170,n=>{n.fillStyle="#fffaf0",n.fillRect(0,0,128,170),n.fillStyle="#5a6078";for(let e=0;e<5;e++)n.fillRect(16,22+e*24,e==4?34:96,8);n.beginPath();for(let e=0;e<3;e++)n.arc(64+e*16,122,5,0,7);n.fill()})}),150);hu.frustumCulled=!1;le.add(hu);var $n=new $;le.add($n);{C($n,3.2,9,.8,7300232,-3.1,4.5,0),C($n,3.2,9,.8,7300232,3.1,4.5,0),C($n,3.2,5,.8,7300232,0,6.8,0),C($n,3.4,.3,1,13214011,0,4.35,0),C($n,20,.2,14,5722222,0,-.1,3),$n.d=[-1,1].map(t=>{let i=new $;i.position.set(t*1.5,0,.1),$n.add(i),C(i,1.48,4.2,.2,8210988,-t*.75,2.1,0);for(let r of[.8,2.1,3.4])C(i,1.4,.16,.24,3817295,-t*.75,r,0);let s=new P(new Ye(.12,14,10),z(16106818,{metalness:.4}));return s.position.set(-t*1.25,2,.2),i.add(s),i});let e=je(16770984);$n.g=new P(new rt(3,4.3),e),$n.g.position.set(0,2.15,-.5),$n.add($n.g)}var Ti=new $;le.add(Ti);{let n=new P(new rt(160,120),z(3114680,{roughness:.35}));n.rotation.x=-Math.PI/2,n.position.set(0,-.35,-62),Ti.add(n),C(Ti,40,.5,9,15323032,0,-.3,3);for(let t=0;t<9;t++)C(Ti,2.6,.14,.55,t%2?10251074:9199161,0,.1,1.5-t*.6);for(let t of[-1,1])for(let i of[1.4,-1,-3.4])C(Ti,.22,1.4,.22,7030057,t*1.3,-0,i);let e=new P(new Et(5,48),je(16771512));e.position.set(0,7,-95),Ti.add(e),Ti.wv=[...Array(26)].map((t,i)=>{let s=C(Ti,2+$e()*4,.05,.14,12576501,-16+$e()*32,-.3,-6-$e()*34);return s.castShadow=!1,s.x0=s.position.x,s})}var cs=new $;le.add(cs);{let n=new Dn;n.moveTo(-2.6,1.2),n.lineTo(2.8,1.2),n.lineTo(2,-.5),n.lineTo(-2,-.5);let e=new Ui(n,{depth:1.8,bevelEnabled:!1}),t=new P(e,z(10831150));t.position.z=-.9,t.castShadow=!0,cs.add(t),C(cs,5.3,.2,2,16052714,.1,1.25,0),Le(cs,1.8,1,1.4,16052714,-1.1,1.85,0,.08),C(cs,2,.14,1.6,3112888,-1.1,2.4,0),C(cs,.16,5,.16,7030057,.7,3.7,0);let i=new Dn;i.moveTo(0,0),i.quadraticCurveTo(1.6,1.4,0,3.6),i.lineTo(0,0);let s=new P(new Xs(i,12),z(16774364,{side:2}));s.scale.set(1.7,1,1),s.position.set(.8,1.8,.1),s.castShadow=!0,cs.add(s),C(cs,.6,.36,.04,15026253,.4,6,0)}var fu=new P(new Pe(3.2,3.2,60,24,1,!1,0,Math.PI),z(3840976,{roughness:.3,side:2}));fu.rotation.z=Math.PI/2;le.add(fu);var uu=[16722474,2780159].map(n=>{let e=new gi(n,0,16,1.2);return le.add(e),e});function xM(){[...cu,Vi,$r,hu,$n,cs,fu].forEach(n=>n.visible=!1),Wf=0,uu.forEach(n=>n.intensity=0),Zt.pp.material.map=Zt.tx[0],Ji.visible=ps.visible=!1;for(let n in ie)ie[n].hd&&(ie[n].visible=ie[n].visible)}var _M={set:Zt,mood:"kelas"};var yM={set:Ti,mood:"laut"},MM={set:un,mood:"kamar",glow:1};var en={tamat:{...ao,cam:[[.2,1.8,4.8],[0,3,9.4]],look:[[.1,1.6,0],[0,3,0]],f(n,e){js("caca",-.6,0,.15,"happy",{s:.92,...n>1?Nf:{},y:n>1?ro(1):0}),js("pipo",.75,.35,-.1,"happy",{s:.74,...Nf,y:ro(2)*2.5}),pM("KALIMAT!",.8,2.95,.8,n<1.5?n-.1:-1,"#ffd43b",.8),js("lulu",-1.95,-.6,.2,"happy",{s:.76,la:-2.5,y:ro(3)}),js("mama",2.1,-.8,-.2,"happy",{ra:-2.5+Math.sin(n*9)*.3}),[["bakso",-3,-2.3],["bugu",-1.2,-2.5],["dokt",1.1,-2.5],["t1",3,-2.3]].forEach(([t,i,s],r)=>js(t,i,s,0,"happy",{...Nf,y:ro(r)})),n>1.2&&n0((t,i)=>{let s=(n*.4+i[3])%1;return[(i[0]-.5)*8,7-s*7,-2+i[1]*3.5,.9]},[16766011,16744368][0])}}},r0=new $;iu.add(r0);[[.2,.9,.5,1.3],[-.1,.1,-.5,1.2],[.35,-.7,.35,1.3],[-.75,-.2,1.2,1]].forEach(n=>{let e=C(r0,.07,n[3],.02,je(16777215),n[0],n[1],.05);e.rotation.z=n[2]});var a0=new P(new rt(1.05,.85),new tt({side:2,map:St(460,380,n=>{n.fillStyle="#fff",n.fillRect(0,0,460,380),n.fillStyle="#9fd8f5",n.fillRect(22,22,416,336),n.fillStyle="#79b356",n.fillRect(22,250,416,108);let e=(t,i,s,r)=>{n.fillStyle="#2a1712",n.beginPath(),n.arc(t,i-6*s,60*s,0,7),n.fill(),n.fillStyle="#c98d62",n.beginPath(),n.roundRect(t-44*s,i-40*s,88*s,84*s,16),n.fill(),n.fillStyle="#2a1712",n.fillRect(t-46*s,i-52*s,92*s,24*s),n.fillStyle=r,n.fillRect(t-60*s,i+46*s,120*s,130*s),n.fillStyle="#0c0a0c";for(let a of[-17,17])n.beginPath(),n.ellipse(t+a*s,i-4*s,5*s,9*s,0,0,7),n.fill();n.strokeStyle="#0c0a0c",n.lineWidth=5,n.beginPath(),n.arc(t,i+14*s,14*s,.2,2.9),n.stroke()};e(175,150,1.05,"#5a78b8"),e(310,215,.72,"#f0a63a")})}));le.add(a0);Object.assign(ie,{nala:He({skin:13208930,shirt:16747054,pants:2310266,hair:9059106,streak:16744368,style:"twin",bow:16769357,lash:1,shoe:16777215,star:16777215}),bimo:He({skin:14726284,shirt:8146392,pants:2895679,hair:1451100,streak:3782911,style:"duri",shoe:10741301,stripe:16777215}),bunda:He({skin:14264446,shirt:15887757,pants:5914490,hair:2758418,style:"kepangsamping",bow:16766011,lash:1,skirt:1}),kakek:He({skin:13208930,shirt:16052194,pants:8014380,hair:16053495,style:"botak",skirt:1,shoe:5978916}),maling:He({skin:12155988,shirt:2764090,pants:2303279,hair:2889744,style:"kribo",band:15026253,stripe:16053492,shoe:789778}),satpam:He({skin:11038538,shirt:15791096,pants:1914199,hair:3810328,style:"mullet",shoe:789778}),pakgu:He({skin:12155988,shirt:3120759,pants:3817295,hair:5909788,style:"curly",shoe:3810328})});Ai(ie.kakek,15132394);Ai(ie.satpam,1316383);tr(ie.pakgu,2236962);tr(ie.kakek,9067060);{C(ie.maling.b,1.25,.16,.63,16053492,0,2.25,0),C(ie.maling.b,1.25,.16,.63,16053492,0,1.5,0);let n=new P(new Pe(.54,.5,.3,26),z(1914199));n.position.y=.95,n.castShadow=!0,ie.satpam.hd.add(n);let e=C(ie.satpam.hd,.8,.05,.4,789778,0,.82,.42);e.rotation.x=.15,C(ie.satpam.hd,.16,.16,.04,16766011,0,.98,.53),C(ie.satpam.b,.12,.6,.04,1316383,0,2.05,.325)}var du=[...Array(34)].map(()=>{let n=new P(new rt(1,1),new tt({transparent:!0,toneMapped:!1,fog:!1}));return n.renderOrder=4,le.add(n),n}),o0=0;var vM=(n,e,t,i,s,r,a,o={})=>{let l=Vt;Vt=Math.min(l,l-n+e);let c=js(t,i,s,r,a,o);return Vt=l,c};var bM=()=>{let n=new $,e=new P(new Ct(.3,.17,14,28),z(14260821));e.castShadow=!0,n.add(e);let t=new P(new Ct(.3,.178,14,28),z(16744368,{roughness:.35}));t.position.z=.05,t.scale.set(.98,.98,.8),n.add(t);for(let i=0;i<12;i++){let s=i*.524,r=C(n,.07,.025,.025,[16777215,16766011,4964607][i%3],Math.cos(s)*(.24+i%2*.12),Math.sin(s)*(.24+i%2*.12),.2);r.rotation.z=s*2}return le.add(n),n},SM=[...Array(16)].map(bM),fs=new $;le.add(fs);{Le(fs,2,1.7,2,1615776,0,.85,0,.06),C(fs,.36,1.72,2.04,16758062,0,.85,0),C(fs,2.04,1.72,.36,16758062,0,.85,0);let n=fs.l=new $;n.position.set(0,1.7,0),fs.add(n),Le(n,2.2,.4,2.2,2080952,0,.2,0,.06),C(n,.38,.42,2.23,16758062,0,.2,0),C(n,2.23,.42,.38,16758062,0,.2,0);for(let e of[-1,1]){let t=new P(new Ct(.26,.1,10,24),z(16758062));t.position.set(e*.3,.6,0),t.rotation.z=e*.5,t.scale.y=.75,t.castShadow=!0,n.add(t)}}var Hi=new $;le.add(Hi);{let n=z(16777215);Le(Hi,.6,.5,.75,n,0,.3,0,.15),Le(Hi,.34,.45,.34,n,0,.7,.28,.1),C(Hi,.12,.16,.26,15026253,0,.98,.28),C(Hi,.13,.1,.16,16758062,0,.7,.5);for(let e of[-1,1])C(Hi,.03,.07,.07,789004,e*.175,.78,.34),Le(Hi,.1,.3,.45,15658734,e*.33,.34,-.02,.04),C(Hi,.05,.22,.05,16758062,e*.15,-.05,0);Le(Hi,.3,.4,.2,n,0,.55,-.4,.06)}var jr=new $;le.add(jr);Le(jr,1.9,.25,1.6,9410211,0,.12,0,.04);Le(jr,1.6,.8,1.3,12173258,0,.6,0,.04);Le(jr,1.8,.16,1.5,9410211,0,1.05,0,.04);{let n=new P(new rt(1.4,.42),new tt({map:St(560,168,e=>{e.fillStyle="#c9a13b",e.fillRect(0,0,560,168),e.fillStyle="#3a2a18",e.font="900 78px Inter",e.textAlign="center",e.textBaseline="middle",e.fillText("MALING AYAM",280,88,520)})}));n.position.set(0,.6,.67),jr.add(n)}var Wi=new $;le.add(Wi);{let n=new P(new Pe(.42,.42,.14,32),z(16758062,{metalness:.4,roughness:.3}));n.rotation.x=Math.PI/2,Wi.add(n),Wi.f=new P(new Et(.35,32),je(8254463)),Wi.f.position.z=.08,Wi.add(Wi.f),C(Wi,.05,.25,.02,1316383,0,.1,.09),C(Wi,.2,.05,.02,1316383,.08,0,.09);for(let e of[-1,1])Le(Wi,.4,.7,.08,8146392,0,e*.7,-.02,.03)}var bS=[...Array(6)].map((n,e)=>St(700,420,t=>{t.fillStyle="#0b1420",t.fillRect(0,0,700,420);let i=e?"#3dff8a":"#ff3b4e";if(t.lineWidth=20,t.strokeStyle=i,t.strokeRect(110,110,440,200),t.fillStyle=i,t.fillRect(562,170,34,80),e)for(let s=0;s<e;s++)t.fillRect(134+s*81,134,66,152);else t.font="900 150px Inter",t.textAlign="center",t.textBaseline="middle",t.fillText("0%",330,216)})),jn=new $;le.add(jn);{Le(jn,5,4.6,1.6,4937328,0,2.5,0,.12),Le(jn,5.5,.5,2,3357778,0,.25,0,.08),Le(jn,5.3,.4,1.9,3357778,0,4.8,0,.08);let n=new P(new rt(3.3,1.98),new tt({toneMapped:!1}));n.position.set(0,3.15,.83),jn.add(n),jn.s=n,C(jn,3.6,2.3,.1,13214011,0,3.15,.78),jn.gr=[-1,1].map(e=>{let t=new $;t.position.set(e*1.75,1.25,.95),jn.add(t);let i=new P(new Pe(.5,.5,.2,24),z(13214011,{metalness:.4,roughness:.4}));i.rotation.x=Math.PI/2,t.add(i);for(let s=0;s<8;s++){let r=C(t,.22,.3,.2,z(13214011),Math.sin(s*.785)*.6,Math.cos(s*.785)*.6,0);r.rotation.z=-s*.785}return t});for(let e=0;e<7;e++)C(jn,.22,.22,.1,je([16726862,16766011,4063114][e%3]),-.9+e*.3,1.35,.85);for(let e of[-1,1]){let t=new P(new Pe(.22,.22,6,16),z(9081768,{metalness:.5,roughness:.35}));t.position.set(e*2.9,3,-.1),jn.add(t)}}var l0=new P(new rt(.9,1.15),new tt({side:2,map:St(360,460,n=>{n.fillStyle="#fffaf0",n.fillRect(0,0,360,460),n.fillStyle="#e5484d",n.font="900 54px Inter",n.fillText("Untuk Nala",26,84),n.fillStyle="#8a90a0";for(let e=0;e<5;e++)n.fillRect(28,130+e*44,e==4?150:300,12);n.fillStyle="#7c4dd8",n.font="900 46px Inter",n.fillText("- Bimo",170,410)})}));le.add(l0);var c0=new P(new Ye(.11,14,10),je(9428223));le.add(c0);var h0=new P(new rt(1,1),new tt({transparent:!0,toneMapped:!1,fog:!1}));le.add(h0);function TM(){JM(),HM(),OM(),PM(),o0=0,Fn.grey=0,[...du,...SM,fs,Hi,jr,Wi,jn,l0,c0,h0].forEach(n=>n.visible=!1),fs.l.position.set(0,1.7,0),fs.l.rotation.set(0,0,0);for(let n of["nala","bimo","maling"])ie[n].tb=n=="maling"?.62:n=="bimo"?.12:0;ru.rotation.set(0,0,0)}var Xi=(n,e,t,i,s=1,r=0)=>(n.visible=!0,n.position.set(e,t,i),n.scale.setScalar(s),n.rotation.set(0,r,0),n);Object.assign(en,{});var Xf=(n,e,t,i=1024,s=230)=>new tt({map:St(i,s,r=>{r.fillStyle=e,r.fillRect(0,0,i,s),r.lineWidth=14,r.strokeStyle=t,r.strokeRect(16,16,i-32,s-32),r.fillStyle=t;let a=140;r.font=`900 ${a}px Inter`;let o=r.measureText(n).width;o>i-110&&(a*=(i-110)/o,r.font=`900 ${a}px Inter`),r.textAlign="center",r.textBaseline="middle",r.fillText(n,i/2,s/2+6)})}),Vn=n=>(n.castShadow=!1,n),hn=new $;le.add(hn);{Vn(C(hn,120,.2,120,8370266,0,-.12,-20)),Vn(C(hn,7,.1,90,6120048,0,-.03,-20));for(let a=0;a<14;a++)Vn(C(hn,.22,.02,1.6,16052714,0,.03,8-a*4));for(let a=0;a<6;a++)Vn(C(hn,.7,.02,2.2,16777215,-2.6+a*1.04,.031,-5));for(let a of[-1,1]){Vn(C(hn,1.6,.22,90,13220256,a*4.3,.04,-20));for(let o=0;o<30;o++)Vn(C(hn,.3,.26,1.4,o%2?2764086:16777215,a*3.45,.05,10-o*1.5))}let n=["WARUNG BU TINI","ES KELAPA","TOKO KUE","PANGKAS RAMBUT","PECEL LELE","FOTOKOPI","TOKO MAINAN","NASI UDUK","TAMBAL BAN","TOKO BUKU"],e=[16177063,15902867,11065552,16246433,13023462,12180640],t=[[15026253,16777215],[2071951,16777215],[15900716,16774358],[3895216,16777215]],i=["#c22f3a","#137a70","#b8640f","#2b4f93"];for(let a of[-1,1])for(let o=0;o<5;o++){let l=o*2+(a>0?1:0),c=new $;c.position.set(a*7.4,0,5.5-o*6.2),c.rotation.y=-a*Math.PI/2,hn.add(c);let h=4.6+l*7%3*.7;C(c,5.6,h,4,e[l%6],0,h/2,0),C(c,3.2,2.1,.1,3811876,-.7,1.15,2),C(c,3.3,.9,.6,10251074,-.7,.5,2.2);for(let _=0;_<5;_++)Le(c,.42,.36,.36,[16766011,15026253,8046415,16747054,16744368][(_+l)%5],-2+_*.62,1.12,2.25,.1);C(c,1,2.1,.1,8014635,1.95,1.05,2.02);let p=new $;p.position.set(-.2,2.75,2),p.rotation.x=.42,c.add(p);for(let _=0;_<9;_++)C(p,.6,.08,1.5,t[l%4][_%2],-2.4+_*.6,0,.7);let f=new P(new rt(4.4,.95),Xf(n[l],i[l%4],"#fff7dc"));f.position.set(0,3.55,2.06),c.add(f);for(let _ of[-1.5,1.5])h>4.9&&C(c,1,.8,.08,z(12575733,{emissive:16762976,emissiveIntensity:.15}),_,4.55,2.01);let u=new P(new Pt(4.5,1.7,4),z([11883323,11028271,12870719][l%3],{flatShading:!0}));u.rotation.y=Math.PI/4,u.scale.z=.78,u.position.y=h+.85,u.castShadow=!0,c.add(u)}let s=(a,o,l,c)=>{let h=new $;h.position.set(a,0,o),h.scale.setScalar(l),hn.add(h);let p=0;for(let u=0;u<7;u++){let _=new P(new Pe(.17-u*.008,.21-u*.01,.82,9),z(u%2?10121288:8871996));p+=c*u*.035,_.position.set(p,.4+u*.76,0),_.rotation.z=-c*u*.05,_.castShadow=!0,h.add(_)}let f=new $;f.position.set(p+c*.1,5.6,0),h.add(f);for(let u=0;u<9;u++){let _=u*.698,y=new $;y.rotation.y=_,f.add(y);for(let d=0;d<4;d++){let x=C(y,.62-d*.1,.05,.78,[4168266,5222485][u%2],0,.12-d*d*.12,.35+d*.66);x.rotation.x=.12+d*.24}}for(let u=0;u<4;u++){let _=new P(new Ye(.2,12,8),z(8034876));_.position.set(Math.cos(u*1.57)*.26,-.15,Math.sin(u*1.57)*.26),f.add(_)}};[[-4.5,2.6,.86,1],[4.6,-.4,.92,-1],[-4.6,-6.5,1,1],[4.6,-9.4,.95,-1],[-4.7,-14,1,1],[4.7,-17,1,-1]].forEach(a=>s(...a));for(let a=0;a<5;a++){let o=1-a*4.6;for(let l=0;l<15;l++){let c=-4.4+l*.63,h=5.9+(c/4.4)**2*.7,p=new P(new Et(.3,3),new vn({color:l%2?16777215:14692154,side:2,roughness:.8}));p.rotation.z=-Math.PI/2,p.position.set(c,h-.12,o),hn.add(p)}}for(let a of[-1,1]){for(let o=0;o<6;o++)C(hn,1.9-o*.24,1.05,1.7-o*.18,o%2?12737082:11553840,a*(4+o*.09),.52+o*1.05,-22);C(hn,2.1,.3,1.9,15326400,a*4,.15,-21.98),C(hn,.5,.7,.5,16766011,a*4.5,6.6,-22)}let r=(a,o,l,c,h)=>{let p=new P(new Pe(a,o,l,24),z(h));p.position.set(0,c,-34),hn.add(p)};r(5,6,1.2,.6,15131350),r(3.2,1.2,1.8,3,16052714),r(.42,1.15,15,11,16315886),r(1.4,.7,.7,18.6,15131350);{let a=new P(new Pt(.95,2.4,14),z(16760878,{emissive:16752640,emissiveIntensity:.35,metalness:.3}));a.position.set(0,20.1,-34),hn.add(a)}for(let[a,o,l,c,h]of[[-26,-74,24,24,7314104],[20,-80,30,30,6457771]]){let p=new P(new Pt(l,c,9),new tt({color:h,fog:!1}));p.position.set(a,c/2-3,o),hn.add(p)}}var Un=new $;le.add(Un);{Vn(C(Un,90,.2,90,6048322,0,-.1,-20)),Vn(C(Un,5.4,.06,60,9071442,0,0,-16));for(let c=0;c<22;c++)Vn(C(Un,5.2,.03,.12,7296322,0,.045,8-c*2));let n=["GULALI","LEMPAR BOLA","MARTABAK","KEMBANG API","ES CENDOL","BALON","SATE AYAM","BONEKA"],e=[15026253,15900716,2071951,9195480];for(let c of[-1,1])for(let h=0;h<4;h++){let p=h*2+(c>0?1:0),f=new $;f.position.set(c*4.9,0,2.6-h*4.6),f.rotation.y=-c*(Math.PI/2-.25),Un.add(f);let u=e[p%4];for(let y of[-1.6,1.6])for(let d of[-1,1])C(f,.12,3,.12,16052714,y,1.5,d);C(f,3.4,1.05,.7,u,0,.52,.9),C(f,3.5,.1,.85,16774364,0,1.1,.9),C(f,3.4,2.6,.1,z(16767392,{emissive:16754752,emissiveIntensity:.55}),0,1.6,-1);for(let y=0;y<6;y++){let d=new P(new Ye(.2,14,10),z([16744368,16766011,4964607,8046415][(y+p)%4]));d.position.set(-1.3+y*.52,1.34,.9),d.castShadow=!0,f.add(d)}for(let y=0;y<8;y++){let d=new P(new Pe(.05,2.5,1.3,3,1,!1,y*Math.PI/4,Math.PI/4),z(y%2?16777215:u,{side:2}));d.position.y=3.65,d.castShadow=!0,f.add(d)}let _=new P(new rt(3,.65),Xf(n[p],"#2a1a3a","#ffd43b"));_.position.set(0,2.75,1.6),f.add(_)}let t=new Qt(new Ye(.09,8,6),je(16768906),130);t.frustumCulled=!1,Un.add(t);let i=new gt,s=0;for(let c=0;c<8;c++)for(let h=0;h<16;h++){let p=-4.5+h*.6;t.setMatrixAt(s++,i.makeTranslation(p,4.6+(p/4.5)**2*.9,3-c*3))}for(;s<130;)t.setMatrixAt(s++,i.makeScale(0,0,0));let r=Un.w=new $;r.position.set(0,8.6,-20),Un.add(r);let a=z(16052714);for(let c of[-.6,.6]){for(let h of[6.4,4.2]){let p=new P(new Ct(h,.1,8,56),a);p.position.z=c,r.add(p)}for(let h=0;h<6;h++){let p=C(r,.1,12.8,.1,a,0,0,c);p.rotation.z=h*Math.PI/6}}let o=new Qt(new Ye(.15,8,6),je(16751312),48);o.frustumCulled=!1;for(let c=0;c<48;c++)o.setMatrixAt(c,i.makeTranslation(Math.cos(c*.1309)*6.4,Math.sin(c*.1309)*6.4,.78));r.add(o),r.c=[...Array(12)].map((c,h)=>{let p=new $;r.add(p),Le(p,1.35,.8,1.2,[15026253,16766011,2071951,4952032][h%4],0,-1,0,.12),C(p,1.45,.12,1.3,16777215,0,-.05,0);for(let f of[-.55,.55])C(p,.07,.7,.07,16777215,f,-.4,0);return p.a=h*Math.PI/6,p});for(let c of[-1,1])for(let h of[-1.1,1.1]){let p=C(Un,.35,9.6,.35,3895216,c*1.9,4.3,-20+h);p.rotation.z=c*.42}let l=new P(new rt(6,1.1),Xf("PASAR MALAM","#c22f3a","#ffe27a",1200,220));l.position.set(0,6.7,-9.4),Un.add(l);for(let c of[-1,1])C(Un,.3,7,.3,12726074,c*3.1,3.5,-9.5)}var wM=n=>{Un.w.rotation.z=n,Un.w.c.forEach(e=>{e.position.set(Math.cos(e.a)*6.4,Math.sin(e.a)*6.4,0),e.rotation.z=-n})};Object.assign(Ki,{pasar:[1711434,1.05,16764824,1.7,[4,13,10],1],beku:[1843256,1.05,12371711,1.6,[-6,14,10],1]});for(let[n,e]of[[un,{6061987:16043940,5469590:15646096}],[Zt,{15916980:12575696,15126428:10933183}]])n.traverse(t=>{if(t.material&&t.material.color){let i=t.material.color.getHex();for(let s in e)i==+s&&t.material.color.setHex(e[s])}});{let n={set:hn,mood:"day",glow:0},e={set:Un,mood:"pasar",glow:1};for(let t of["jbuka","aturan","ayam","langit","turun"].filter(i=>en[i]))Object.assign(en[t],n);for(let t of["kado","kesal","lima","bangun","jelek","nyala"].filter(i=>en[i]))Object.assign(en[t],e);for(let t of["beku","merah","buka2","surat2","sendiri","peluk6","maaf5","klik"].filter(i=>en[i]))Object.assign(en[t],e,{mood:"beku"});for(let t of["kenal","donat"].filter(i=>en[i])){Object.assign(en[t],{set:Ti,mood:"laut",glow:0});let i=en[t].f;en[t].f=(s,r)=>{i(s,r);for(let a of["nala","bimo"])ie[a].position.y+=.16;for(let a=0;a<o0;a++)du[a].position.y+=.16}}for(let t of["kado","kesal","lima","bangun","beku","merah","buka2","surat2","sendiri","peluk6","maaf5","klik","jelek","nyala"].filter(i=>en[i])){let i=en[t].f;en[t].f=(s,r)=>{let a=["merah","buka2","surat2","sendiri","peluk6","maaf5","klik"].includes(t);wM(a?1:t=="beku"?1-.5*Math.exp(-s*1.1):Vt*.35),i(s,r)}}}Object.assign(ie,{dara:He({skin:13208930,shirt:15290212,pants:3108698,hair:1905168,streak:16766011,style:"bando",bow:16766011,lash:1,skirt:1,star:16766011,shoe:16777215}),gilang:He({skin:13208930,shirt:2850272,pants:2764090,hair:1905168,streak:16742958,style:"curtain",shoe:16742958,stripe:16777215}),tani:He({skin:11038538,shirt:6258501,pants:5916210,hair:2759702,style:"cepak",shoe:8016432}),bibi:He({skin:13671024,shirt:10178496,pants:8010284,hair:2758418,style:"bun",lash:1,skirt:1}),nenek:He({skin:13208930,shirt:3843744,pants:7028522,hair:15263982,style:"bun",skirt:1,lash:1}),paman:He({skin:12155988,shirt:15900716,pants:3359068,hair:1316383,style:"quiff"})});Ai(ie.tani,2759702);tr(ie.nenek,9067060);Ai(ie.paman,1316383);{let n=new P(new Pt(.95,.5,28,1,!0),z(14728562,{side:2,flatShading:!0}));n.position.set(0,1.02,0),n.castShadow=!0,ie.tani.hd.add(n);for(let e=0;e<3;e++){let t=new P(new Ct(.3+e*.27,.014,6,30),z(11897410));t.rotation.x=Math.PI/2,t.position.set(0,1.12-e*.142,0),ie.tani.hd.add(t)}}var zr=new $;ie.gilang.b.add(zr);{for(let i of[-1,1]){let s=C(zr,.09,.75,.03,15026253,i*.17,2.12,.33);s.rotation.z=i*.42}let n=new P(new Pe(.21,.21,.07,24),z(16760878,{metalness:.4,roughness:.3}));n.rotation.x=Math.PI/2,n.position.set(0,1.72,.36),zr.add(n);let e=new P(new Et(.1,20),je(16777215));e.scale.y=.7,e.position.set(0,1.72,.4),zr.add(e);let t=new P(new Et(.045,16),je(1316383));t.position.set(0,1.72,.405),zr.add(t)}var pu=new $;ie.dara.hd.add(pu);for(let n of[-1,1])for(let e of[-1,1])C(pu,.055,.2,.015,15332607,n*.14+e*.045,.6,.415).rotation.set(-.12,n*.33,e*.25);var AM=()=>{for(let n in ie){let e=ie[n];if(e.stn){e.stn=0;for(let[t,i]of e.stL)t.material=i,i===e.fm&&i.color.setHex(16777215)}}};var Uf=()=>{let n=new $,e=new P(new Pe(.13,.13,.34,16),z(16054527));n.add(e);let t=new P(new Pe(.135,.135,.14,16),je(3782911));n.add(t);let i=new P(new Pt(.08,.2,12),z(2850272));return i.position.y=.27,n.add(i),le.add(n),n},EM=[Uf(),Uf(),Uf()],CM=[...Array(6)].map(()=>{let n=new P(new Ye(.07,12,8),je(9428223));return le.add(n),n}),Mi=new $;le.add(Mi);{Le(Mi,2.4,.16,1,11039039,0,1.45,0,.04);for(let n of[-1,1])C(Mi,.16,1.4,.8,8213040,n,.7,0);Le(Mi,1.1,.08,.7,14925962,0,1.57,.05,.03);for(let n=0;n<4;n++){let e=new P(new Ye(.17,14,10),z(11551866,{roughness:.4}));e.position.set([-.85,-.68,.8,.35][n],1.68,[.1,.32,.15,.1][n]),e.scale.y=.85,e.castShadow=!0,Mi.add(e)}Mi.k=new $,Mi.add(Mi.k),C(Mi.k,.5,.24,.03,14673646,-.2,.05,0),C(Mi.k,.3,.1,.06,3811876,.2,.1,0)}var Gr=new $;le.add(Gr);{for(let e=0;e<3;e++)C(Gr,.07,1.7,.07,3811876,Math.sin(e*2.09)*.3,.8,Math.cos(e*2.09)*.3).rotation.set(Math.cos(e*2.09)*-.35,0,Math.sin(e*2.09)*.35);Le(Gr,.8,.55,.5,2303534,0,1.85,0,.05);let n=new P(new Pe(.2,.2,.3,20),z(9081768));n.rotation.x=Math.PI/2,n.position.set(0,1.85,-.35),Gr.add(n),C(Gr,.3,.2,.2,16052714,.2,2.2,0)}var Nc=new $,pn=new $;le.add(pn);var kp=z(3813242,{roughness:.6}),io=z(2761056,{roughness:.7});{let n=(c,h,p,f,u=1,_=1,y=1,d=kp)=>{let x=new P(new Ye(c,30,20),d);return x.position.set(h,p,f),x.scale.set(u,_,y),x.castShadow=!0,pn.add(x),x};n(2.2,0,2.3,0,1.05,1.12,.85),n(1.5,0,.7,0,1.75,.65,1.05);for(let c of[-1,1])n(.9,c*1.5,.5,.35,1,.7,1,io),n(.65,c*2.3,.35,.1,1,.7,1,io);for(let c=0;c<9;c++){let h=-1.25+c*.3125,p=new P(new Pt(.24,.95,8),io);p.position.set(Math.sin(h)*2.05,2.45+Math.cos(h)*2.4,-.2),p.rotation.z=-h,p.castShadow=!0,pn.add(p)}let e=St(256,256,c=>{let h=c.createRadialGradient(128,128,10,128,128,120);h.addColorStop(0,"#ffe27a"),h.addColorStop(1,"#ff8a2e"),c.fillStyle=h,c.beginPath(),c.arc(128,128,120,0,7),c.fill(),c.lineWidth=12,c.strokeStyle="#7a2a10",c.stroke(),c.fillStyle="#0c0a14",c.beginPath(),c.arc(128,128,58,0,7),c.fill(),c.fillStyle="#fff",c.beginPath(),c.arc(98,92,20,0,7),c.fill()}),t=z(16776168,{emissive:16773312,emissiveIntensity:.35,roughness:.3}),i=new tt({map:e,transparent:!0,toneMapped:!1});pn.wh=t,pn.e=[];let s=(c,h,p)=>{let f=c/2.3100000000000005,u=(h-2.3)/(2.2*1.12),_=.85*2.2*Math.sqrt(Math.max(.02,1-f*f-u*u)),y=new $;y.position.set(c,h,_-.12*p),y.rotation.set(-u*.5,f*.6,0),pn.add(y);let d=new P(new Ye(p,22,16),t);d.scale.z=.7,y.add(d);let x=new $;y.add(x);let M=new P(new Et(p*.58,26),i);M.position.z=p*.72,x.add(M);let T=new P(new Ye(p*1.09,22,12,0,6.2832,0,1.5708),io);T.scale.set(1,1,1);let v=new $;v.scale.z=.97,v.add(T),y.add(v);let E=new P(new Ct(p*1.05,p*.13,8,20,2.4),z(1511478));E.rotation.z=Math.PI+.37,E.position.z=p*.28,y.add(E),pn.e.push({G:y,i_:x,l:T,r:p,bg:E})};s(-.78,2.95,.52),s(.78,2.95,.52),s(0,3.75,.4),[[-1.45,3.55,.27],[1.45,3.55,.27],[-.75,4.05,.24],[.75,4.05,.24],[-1.75,2.65,.25],[1.75,2.65,.25],[0,2.75,.2],[-1.6,1.85,.24],[1.6,1.85,.24],[-.42,4.42,.15],[.42,4.42,.15],[-1.2,2.2,.17],[1.2,2.2,.17],[-1.9,3.15,.14],[1.9,3.15,.14],[0,3.2,.12],[-1.95,2.1,.14],[1.95,2.1,.14]].forEach(c=>s(...c));let r=c=>St(512,300,h=>{if(h.lineCap=h.lineJoin="round",c=="tidur"){h.strokeStyle="#120c2a",h.lineWidth=20,h.beginPath(),h.arc(256,60,90,.5,2.64),h.stroke();return}if(h.fillStyle="#0c0618",h.strokeStyle="#120c2a",h.lineWidth=14,h.beginPath(),c=="sedih"){h.moveTo(120,200),h.quadraticCurveTo(256,60,392,200),h.quadraticCurveTo(256,150,120,200),h.fill(),h.stroke();return}let p=c=="buka"?270:170;h.moveTo(50,70),h.quadraticCurveTo(256,120,462,70),h.quadraticCurveTo(430,p,256,p),h.quadraticCurveTo(82,p,50,70),h.fill(),h.save(),h.clip(),h.fillStyle="#fff";for(let f=0;f<8;f++){let u=70+f*48;h.beginPath(),h.moveTo(u,60),h.lineTo(u+44,60),h.lineTo(u+22,128),h.fill()}c=="buka"&&(h.fillStyle="#e0566a",h.beginPath(),h.ellipse(256,262,90,36,0,0,7),h.fill()),h.restore(),h.stroke()});pn.mt={buka:r("buka"),tutup:r("tutup"),sedih:r("sedih"),tidur:r("tidur")},pn.m=new P(new rt(2.3,1.35),new tt({transparent:!0,toneMapped:!1,map:pn.mt.tutup})),pn.m.position.set(0,1.62,1.98),pn.add(pn.m),pn.A=[-1,1].map(c=>{let h=new $;h.position.set(c*2.05,2.2,.3),pn.add(h);for(let p=0;p<6;p++){let f=new P(new Ye(.34-p*.025,14,10),kp);f.position.set(c*(.15+p*.2),-.1-p*.16,.1+p*.16),f.castShadow=!0,h.add(f)}for(let p=0;p<4;p++){let f=new P(new Sr(.075,.35,4,8),io);f.position.set(c*(1.2+(p-1.5)*.13),-1.25,1.1),f.rotation.x=.4,f.castShadow=!0,h.add(f)}return h}),pn.add(Nc);let a=new P(new Pt(1.15,1.9,24),z(15290212));a.position.set(.25,5.35,0),a.rotation.z=-.35,Nc.add(a);let o=new P(new Ct(1.1,.2,12,32),z(16777215));o.position.set(-.06,4.52,0),o.rotation.set(1.57,.35,0),Nc.add(o);let l=new P(new Ye(.3,16,12),z(16777215));l.position.set(.62,6.35,0),Nc.add(l)}var SS=["\u266A","\u266B","Z"].map(n=>St(200,200,e=>{e.font="900 150px Inter, sans-serif",e.textAlign="center",e.textBaseline="middle",e.lineWidth=22,e.lineJoin="round",e.strokeStyle="#1a1230",e.strokeText(n,100,104),e.fillStyle=n=="Z"?"#cfe4ff":"#ffe27a",e.fillText(n,100,104)})),RM=[...Array(9)].map(()=>{let n=new P(new rt(.6,.6),new tt({transparent:!0,toneMapped:!1,fog:!1}));return n.renderOrder=6,le.add(n),n});var Rt=new $;le.add(Rt);{Vn(C(Rt,120,.2,120,7778638,0,-.12,-30)),Vn(C(Rt,4.6,.08,70,13081192,0,-0,-22));for(let r=0;r<34;r++){let a=Vn(Le(Rt,.5+$e()*.5,.05,.4+$e()*.3,11765333,-1.9+$e()*3.8,.04,8-r*1.4,.02));a.rotation.y=$e()*3}for(let r of[-1,1])for(let a=0;a<4;a++)Vn(C(Rt,7,.5+a*.55,34,[9422682,8239694][a%2],r*(16+a*6),(.5+a*.55)/2-.1,-20)),Vn(C(Rt,.3,.62+a*.55,34,10121288,r*(12.6+a*6),(.62+a*.55)/2-.1,-20));let n=new Qt(new Pt(.09,.7,5),z(12114e3),700);n.frustumCulled=!1;let e=new gt;for(let r=0;r<700;r++){let a=r%2?1:-1,o=(r>>1)%3;e.makeTranslation(a*(13.4+o*6+$e()*5),.75+o*.55,-5-$e()*30),n.setMatrixAt(r,e)}Rt.add(n);let t=(r,a,o,l,c)=>{let h=new $;h.position.set(r,0,a),h.rotation.y=o,Rt.add(h);for(let f of[-2,0,2])for(let u of[-1.4,1.4])C(h,.24,1.1,.24,7030057,f,.55,u);C(h,5,.2,3.8,9067060,0,1.15,.2);for(let f=0;f<9;f++)C(h,.52,2.3,3.1,f%2?l:l-657928,-2.08+f*.52,2.4,-.1);C(h,.95,1.8,.1,5913124,-.9,2.15,1.5);for(let f of[.9])C(h,1.2,1,.1,5913124,f,2.6,1.48),C(h,1,.8,.12,kn,f,2.6,1.49),C(h,.07,.8,.14,5913124,f,2.6,1.5);for(let f=0;f<3;f++)C(h,1.1,.16,.4,10251074,-.9,.25+f*.32,2.9-f*.36);for(let f=0;f<6;f++)C(h,6.2-f*.55,.34,4.9-f*.78,f%2?c:c-789e3,0,3.72+f*.3,0);for(let f of[-1,1]){let u=C(h,.14,1.5,.14,5913124,f*1.75,5.9,0);u.rotation.z=-f*.55}let p=new P(new Ye(.2,14,10),kn);p.position.set(2.2,3.1,2),h.add(p)};[[-6.2,3.2,1.25,13212258,10517062],[6.3,1.2,-1.25,12158290,9399358],[-6.6,-5.2,1.3,13805678,10122306],[6.7,-7.4,-1.3,12619610,10517062],[-7,-14,1.35,12158290,9399358],[7,-16,-1.35,13805678,10122306]].forEach(r=>t(...r));for(let r of[-1,1])for(let a=0;a<22;a++){let o=new P(new Pe(.07,.07,1.1+a%3*.12,8),z(a%2?14205034:12888660));if(o.position.set(r*2.75,.55,7-a*1),o.castShadow=!0,Rt.add(o),a%6==0)for(let l of[.4,.85]){let c=new P(new Pe(.045,.045,6,8),z(12097610));c.rotation.x=Math.PI/2,c.position.set(r*2.75,l,4-a),Rt.add(c)}}let i=(r,a,o)=>{let l=new $;l.position.set(r,0,a),l.scale.setScalar(o),Rt.add(l);let c=new P(new Pe(.17,.25,2.4,10),z(10335322));c.position.y=1.2,c.castShadow=!0,l.add(c);for(let h=0;h<8;h++){let p=new $;p.position.y=2.35,p.rotation.y=h*.785,l.add(p);for(let f=0;f<3;f++){let u=C(p,.62-f*.13,.04,.8,[5221962,6734426][h%2],0,.42-f*f*.24+.1*f,.35+f*.66);u.rotation.x=-.45+f*.5}}for(let h=0;h<7;h++){let p=new P(new Sr(.06,.24,4,8),z(16766011));p.position.set(.28+Math.cos(h)*.1,1.95-(h>>1)*.13,Math.sin(h*2)*.13),p.rotation.z=.5,l.add(p)}};[[-3.7,.4,1],[3.8,3.4,.95],[3.7,-3.4,1.05],[-3.8,-8.4,1.1],[3.9,-11.6,1.1]].forEach(r=>i(...r)),Rt.ob=[];for(let[r,a]of[[-2.45,2],[2.45,0],[-2.45,-4],[2.45,-6.5],[-2.45,-10]]){let o=new P(new Pe(.06,.06,2.4,8),z(12097610));o.position.set(r,1.2,a),Rt.add(o);let l=new P(new Pt(.15,.45,10),je(16752688));l.position.set(r,2.62,a),Rt.add(l),Rt.ob.push(l)}let s=Rt.b=new $;s.position.set(0,0,-17),Rt.add(s);for(let r=0;r<9;r++){let a=r*.7,o=new P(new Pe(.5,.95,7,10),z(r%2?7031347:5913898));o.position.set(Math.cos(a)*.9,3.4,Math.sin(a)*.7),o.rotation.set(Math.sin(a)*.12,0,-Math.cos(a)*.12),o.castShadow=!0,s.add(o)}for(let r=0;r<30;r++){let a=r*2.4,o=Math.sqrt(r)*.95,l=new P(new mi(1.7+$e()*.7),z([4164166,3504702,4889168][r%3],{flatShading:!0}));l.position.set(Math.cos(a)*o,8.2+$e()*2.4-o*.22,Math.sin(a)*o*.7),l.castShadow=!0,s.add(l)}for(let r=0;r<26;r++){let a=-4.6+r*.37,o=2+$e()*2.6;C(s,.06,o,.06,7035450,a,7.2-o/2,1.2+$e()*2)}for(let[r,a,o,l,c]of[[-28,-84,26,26,7314104],[24,-90,34,34,6260392]]){let h=new P(new Pt(o,l,9),new tt({color:c,fog:!1}));h.position.set(r,l/2-3,a),Rt.add(h),(Rt.gn??=[]).push(h)}Rt.bl=new P(new Et(4.2,44),new tt({color:16774088,fog:!1,toneMapped:!1})),Rt.bl.position.set(9,30,-85),Rt.add(Rt.bl)}Object.assign(Ki,{dsiang:[10345719,1.3,16773324,2.6,[6,15,10],0],night:[1581646,1.15,12110079,1.7,[-5,14,10],0],dfajar:[16762778,1.25,16768174,2.4,[-7,11,11],0]});function PM(){AM(),Jp=1,[...EM,...CM,...RM,Mi,Gr,pn].forEach(n=>n.visible=!1),pu.visible=!1,zr.visible=!0,Rt.ob.forEach((n,e)=>{n.scale.set(1,1+Math.sin(Vt*13+e*2)*.2,1),n.position.y=2.62+Math.sin(Vt*13+e*2)*.03})}var IM={set:Rt,mood:"dsiang"},LM={set:Rt,mood:"night",glow:1},DM={set:Rt,mood:"dfajar",glow:1};Object.assign(en,{});Object.assign(ie,{rara:He({skin:13208930,shirt:1684901,pants:7028640,hair:3808330,streak:16752412,style:"ekorkuda",bow:16752412,lash:1,skirt:1,star:16777215,shoe:16752412}),opa:He({skin:13208930,shirt:14254635,pants:4016732,hair:16053495,style:"curtain",shoe:7030057,stripe:16773320}),guru:He({skin:12155988,shirt:3890139,pants:2764090,hair:1839632,style:"quiff",shoe:1316383}),copet:He({skin:13671024,shirt:2764090,pants:4864602,hair:6958874,style:"mullet",stripe:15026253,shoe:1316383}),wati:He({skin:11038538,shirt:15909424,pants:11022954,hair:1316383,style:"kepangsamping",bow:16735370,lash:1,skirt:1})});Ai(ie.opa,16053495);tr(ie.opa,3811876);tr(ie.guru,1316383);var si=null;var NM=[...Array(10)].map(()=>{let n=new P(new Pe(.035,.035,1,7),z(15257504));return n.castShadow=!0,le.add(n),n}),UM=0,TS=new U,wS=new U,AS=new U(0,1,0);var FM=[...Array(6)].map(()=>{let n=new $,e=new P(new mi(.42),z(9278627,{flatShading:!0}));e.scale.y=.8,e.position.y=.32,e.castShadow=!0,n.add(e);let t=new P(new Ct(.11,.035,8,18),z(3817293));t.position.y=.72,n.add(t);let i=new P(new rt(.56,.28),new tt({transparent:!0,toneMapped:!1,map:St(256,128,s=>{s.font="900 84px Inter,sans-serif",s.textAlign="center",s.textBaseline="middle",s.lineWidth=18,s.lineJoin="round",s.strokeStyle="#1a1c26",s.strokeText("10KG",128,66),s.fillStyle="#fff",s.fillText("10KG",128,66)})}));return i.position.set(0,.34,.42),n.add(i),le.add(n),n}),Cs=new $;le.add(Cs);{Le(Cs,1.5,1.75,1.25,16054527,0,.95,0,.1),Le(Cs,1.5,.85,1.25,15002872,0,2.28,0,.1),C(Cs,.09,.8,.1,9081768,-.55,1.15,.68),C(Cs,.09,.4,.1,9081768,-.55,2.25,.68),C(Cs,.26,2.72,1.29,15026253,.25,1.36,0);for(let n of[-1,1]){let e=new P(new Ct(.24,.08,10,20),z(15026253));e.position.set(.25+n*.24,2.92,0),e.rotation.z=n*.5,e.scale.y=.7,Cs.add(e)}}var oo=new $;le.add(oo);{Le(oo,.6,.45,.25,15290250,0,0,0,.08);let n=new P(new Ct(.22,.035,8,20,Math.PI),z(16766011));n.position.y=.2,oo.add(n),C(oo,.14,.12,.05,16766011,0,.05,.14)}var wn=new $;le.add(wn);{let n=St(512,512,u=>{u.fillStyle="#c9b9a6",u.fillRect(0,0,512,512);for(let _=0;_<8;_++)for(let y=0;y<8;y++){let d=(y*7+_*13)%5;u.fillStyle=["#e8dccb","#dccdb8","#e2d2c4","#d8c6b2","#ecdfd2"][d],u.beginPath(),u.roundRect(y*64+(_%2?-28:4)+0,_*64+4,56,56,14),u.fill(),_%2&&y==7&&(u.beginPath(),u.roundRect(484,_*64+4,56,56,14),u.fill())}});n.wrapS=n.wrapT=is,n.repeat.set(30,30);let e=new P(new rt(120,120),new vn({map:n,roughness:.9}));e.rotation.x=-Math.PI/2,e.position.z=-20,e.receiveShadow=!0,wn.add(e);let t=(u,_,y,d)=>{let x=new Dn;x.moveTo(-u/2,0),x.lineTo(u/2,0),x.lineTo(0,_),x.closePath();let M=new P(new Ui(x,{depth:y,bevelEnabled:!1}),z(d));return M.castShadow=!0,M},i=(u,_)=>new tt({toneMapped:!1,color:14540253,map:St(512,110,y=>{y.fillStyle=_,y.fillRect(0,0,512,110),y.fillStyle="#fff8e4",y.font="900 66px Inter,sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText(u,256,58)})}),s=(u,_,y,d,x,M,T,v,E)=>{let m=new $;m.position.set(u,0,_),m.rotation.y=y,wn.add(m),C(m,x,d,3.4,M,0,d/2,-1.7);let g=t(x+.5,1.9,3.9,T);g.position.set(0,d,-3.65),m.add(g);let b=new P(new Et(.38,24),kn);b.position.set(0,d+.55,.27),m.add(b);let I=new P(new Ct(.4,.07,8,24),z(16777215));I.position.copy(b.position),m.add(I);for(let L=0;L<2;L++)for(let B of[-1,1]){let N=3.1+L*1.55;if(!(N>d-.6)){C(m,.98,1.12,.1,16777215,B*x*.25,N,.02),C(m,.8,.94,.12,kn,B*x*.25,N,.03),C(m,.06,.94,.14,16777215,B*x*.25,N,.04),Le(m,1.05,.18,.26,11560250,B*x*.25,N-.62,.14);for(let F=0;F<4;F++){let V=new P(new Ye(.12,8,6),z([16735354,16766011,16777215,16748472][F]));V.position.set(B*x*.25-.36+F*.24,N-.48,.16),m.add(V)}}}C(m,1,1.9,.1,T,-x*.25,.95,.04),C(m,1.5,1.2,.12,kn,x*.2,1.2,.03);for(let L=0;L<7;L++){let B=C(m,x*.92/7,.07,1.05,L%2?16777215:E,-x*.46+(L+.5)*(x*.92)/7,2.12,.5);B.rotation.x=.35}let A=new P(new rt(x*.8,.62),i(v,"#"+E.toString(16).padStart(6,"0")));A.position.set(0,2.5,.12),m.add(A)};[[-3.9,3.6,1,5,4.2,16767416,13194303,"BUBUR AYAM",14239791],[-3.9,-.9,1,6.2,4.2,12575696,4161386,"APOTEK",2789226],[-3.9,-5.4,1,5,4.2,16238288,11029098,"BAKSO",13187676],[-3.9,-9.9,1,6.2,4.2,13620981,4872864,"TOKO MAINAN",4151480],[3.9,3.6,-1,6.2,4.2,13625079,4157344,"ES TELER",2783424],[3.9,-.9,-1,5,4.2,16773304,13208106,"ROTI",14256666],[3.9,-5.4,-1,6.2,4.2,14929394,8014496,"SALON",9063104],[3.9,-9.9,-1,5,4.2,16765104,12081210,"SATE",12077098]].forEach(u=>s(u[0],u[1],u[2]*Math.PI/2,...u.slice(3))),[[-5,-17,.15,6,5,16769216,12079162,"KANTOR POS",14243887],[5,-17,-.15,6,5,13167320,3832426,"BANK",2789242]].forEach(u=>s(...u));let r=new $;r.position.set(0,0,-19),wn.add(r),C(r,3,9,3,15983304,0,4.5,0),C(r,3.4,.4,3.4,13194303,0,6.2,0),C(r,3.6,.45,3.6,13194303,0,9.1,0);let a=new P(new Pt(2.5,3.2,4),z(12075823));a.rotation.y=.785,a.position.y=10.9,r.add(a);let o=new P(new Et(1.1,40),new tt({toneMapped:!1,color:15658734,map:St(256,256,u=>{u.fillStyle="#fffdf2",u.beginPath(),u.arc(128,128,126,0,7),u.fill(),u.lineWidth=14,u.strokeStyle="#3a2a24",u.beginPath(),u.arc(128,128,119,0,7),u.stroke();for(let _=0;_<12;_++)u.save(),u.translate(128,128),u.rotate(_*.5236),u.fillStyle="#3a2a24",u.fillRect(-5,-104,10,20),u.restore();u.lineCap="round",u.lineWidth=13,u.beginPath(),u.moveTo(128,128),u.lineTo(80,92),u.moveTo(128,128),u.lineTo(158,50),u.stroke()})}));o.position.set(0,7.7,1.52),r.add(o),C(r,1.3,2.4,.1,8010282,0,1.2,1.52);let l=new $;l.position.set(0,0,-9.5),wn.add(l);let c=new P(new Pe(2.2,2.3,.6,28),z(15260875));c.position.y=.3,c.receiveShadow=!0,l.add(c);let h=new P(new Pe(1.95,1.95,.05,28),z(6276328,{roughness:.2}));h.position.y=.6,l.add(h);let p=new P(new Pe(.25,.35,1.7,14),z(15260875));p.position.y=1.3,l.add(p);let f=new P(new Pe(.95,.4,.3,22),z(15260875));f.position.y=2.1,l.add(f),wn.air=[...Array(28)].map((u,_)=>{let y=new P(new Ye(.07,8,6),je(13168895));return l.add(y),y});for(let[u,_]of[[-2.75,-7],[2.75,-7],[-3,1.4],[3,1.4]]){Le(wn,.8,.6,.8,11560250,u,.3,_,.06);let y=new P(new Pe(.08,.1,1.1,8),z(8016432));y.position.set(u,1,_),wn.add(y);let d=new P(new mi(.7),z(6270554,{flatShading:!0}));d.position.set(u,1.9,_),d.castShadow=!0,wn.add(d)}wn.lam=[];for(let u=0;u<4;u++)for(let _=0;_<9;_++){let y=new P(new Ye(.13,10,8),je([16766011,16744368,7332095,16752704][_%4]));y.position.set(-4+_,5.3-Math.sin(_/8*3.14)*.9,1-u*4),wn.add(y),wn.lam.push(y)}}var qi=new $;le.add(qi);{let e=new Qt(new Ye(1,18,12),z(16777215,{roughness:1,emissive:12573951,emissiveIntensity:.25}),420);e.frustumCulled=!1,e.receiveShadow=!0;let t=new gt,i=new Xn;for(let a=0;a<420;a++){let o=1.1+$e()*1.5,l=($e()-.5)*44,c=6-$e()*46;t.compose(new U(l,-o*.62+(Math.abs(l)>7?$e()*1.6:0),c),i,new U(o*1.35,o*.62,o*1.1)),e.setMatrixAt(a,t)}qi.add(e),qi.b=[];let s=(a,o,l,c,h=1)=>{let p=new $;p.position.set(a,o,l),p.scale.setScalar(h);let f=new P(new Ye(.6,20,16),z(c,{roughness:.35}));f.scale.y=1.15,f.castShadow=!0,p.add(f);let u=new P(new Pe(.02,.02,1.6,5),z(16777215));u.position.y=-1.4,p.add(u),qi.add(p),p.y0=o,qi.b.push(p)};[[-3.4,4.6,-3,16735354],[3.6,5,-3.6,16766011],[-5,5.6,-7,6279423],[5.4,5.8,-8,11569919],[1.4,6.6,-9,16752442],[-1.8,6.4,-10,8052874]].forEach(a=>s(...a));let r=(a,o,l,c,h,p)=>{let f=new $;f.position.set(a,o,l),f.scale.setScalar(c),qi.add(f),f.y0=o,qi.b.push(f),C(f,3,2.4,2.6,h,0,1.2,0);let u=new P(new Pt(2.5,1.7,4),z(p));u.rotation.y=.785,u.position.y=3.2,u.castShadow=!0,f.add(u),C(f,.8,1.4,.1,p,-.6,.7,1.32),C(f,.9,.8,.1,kn,.75,1.4,1.32);for(let _=0;_<7;_++){let y=_*.9,d=new P(new Ye(1,14,10),z(16777215,{emissive:12573951,emissiveIntensity:.25}));d.position.set(Math.cos(y)*1.7,-.3,Math.sin(y)*1.4),d.scale.y=.6,f.add(d)}};r(-5.6,.6,-6,1,16767416,13194303),r(5.8,1,-7,1,12575696,4161386),r(-3.6,2.2,-14,1.1,16238288,11029098),r(4,2.8,-15,1.1,13620981,4872864),r(0,3.4,-20,1.4,16773304,13208106)}var mo=new $;le.add(mo);mo.c=[...Array(16)].map((n,e)=>{let t=new $;for(let i=0;i<5;i++){let s=new P(new Ye(.9+(e+i)%3*.3,14,10),z(16777215,{roughness:1,emissive:10139880,emissiveIntensity:.25}));s.position.set((i-2)*1,Math.sin(i*2+e)*.3,0),s.scale.y=.7,t.add(s)}return mo.add(t),t});Object.assign(Ki,{alunS:[10149109,1.25,16773844,2.6,[6,15,10],0],awanS:[9425151,1.35,16774880,2.3,[5,14,9],0]});function OM(){si=null,UM=0,[...NM,...FM,Cs,oo].forEach(n=>n.visible=!1);for(let n in ie)ie[n].hd.scale.set(1,1,1);ie.copet.rotation.z=0,wn.air.forEach((n,e)=>{let t=(Vt*.8+e/28)%1,i=e*2.4;n.position.set(Math.cos(i)*t*1.5,2.3+Math.sin(t*3.14)*.8-t*1.6,Math.sin(i)*t*1.5)}),qi.b.forEach((n,e)=>{n.position.y=n.y0+Math.sin(Vt*.9+e*1.7)*.18,n.rotation.z=Math.sin(Vt*.7+e)*.05}),mo.c.forEach((n,e)=>{n.position.set((e%2?1:-1)*(2.6+e*37%5*.9),((e*2.3-Vt*9)%36+36)%36-12,-4-e*53%7)})}var kM={set:wn,mood:"alunS"},BM={set:wn,mood:"night",glow:1},zM={set:qi,mood:"awanS"};Object.assign(en,{});Object.assign(ie,{naya:He({skin:12155988,shirt:16761902,pants:3104688,hair:4858904,style:"bob",lash:1,shoe:15026253,star:16777215}),mbah:He({skin:13208930,shirt:8011674,pants:3814208,hair:15790324,style:"botak",stripe:16766011,shoe:5913124}),raksa:He({skin:10134440,shirt:8226701,pants:6976634,hair:5937738,style:"bowl",shoe:5858154})});Ai(ie.mbah,15790324);var zc=new $;{let n=ie.raksa,e=(t,i,s,r,a,o=6266956)=>{let l=new P(new mi(a),z(o,{flatShading:!0}));l.position.set(i,s,r),l.scale.y=.5,l.castShadow=!0,t.add(l)};for(let t=0;t<9;t++)e(n.b,-.55+t*.14,2.5,(t%3-1)*.2,.14+t%2*.05),e(n.LA,-.2+t%3*.2,.33,(t%4-1.5)*.15,.14),e(n.RA,-.2+t%3*.2,.33,(t%4-1.5)*.15,.14);for(let[t,i]of[[-.4,2.1],[.35,1.5],[.45,2.2],[-.3,1.4]])C(n.b,.02,.3,.02,4015433,t,i,.32).rotation.z=t*2;for(let t=0;t<5;t++)C(n.b,.05,.35+t%2*.2,.04,5212736,-.5+t*.25,2.25,.33);for(let t of[-.14,.14]){let i=new P(new Et(.1,28),je(16769658));i.position.set(t,.44,.425),i.rotation.y=t*1.6,zc.add(i);let s=new P(new Et(.036,20),je(2757640));s.position.set(t,.44,.435),s.rotation.y=t*1.6,zc.add(s)}n.hd.add(zc)}var f0=je(16757575),Bp=je(16743004),GM=je(16764784),Rs=(n,e,t,i,s=1,r=f0)=>{let a=new $;a.position.set(e,t,i),a.scale.setScalar(s);let o=new P(new Ye(.3,18,14),r);o.scale.y=1.1,a.add(o);for(let l of[-1,1]){let c=new P(new Pe(.13,.13,.07,14),z(5909018));c.position.y=l*.32,a.add(c)}return n.add(a),a},u0=[...Array(12)].map((n,e)=>Rs(le,0,0,0,1,je([16757575,16747100,16767082][e%3]))),Ff=[0,1,2].map(n=>u0[n].children[0].material),Vr=new $;le.add(Vr);{let n=new P(new Pe(.1,.1,.42,14).rotateX(Math.PI/2),z(15026253));Vr.add(n);let e=new P(new Pe(.17,.11,.18,16).rotateX(Math.PI/2),z(2764090));e.position.z=.28,Vr.add(e);let t=new P(new Et(.15,20),je(16774864));t.position.z=.375,Vr.add(t),Vr.on=t}var d0=new P(new Pe(1,.06,1,28,1,!0).translate(0,.5,0).rotateX(Math.PI/2),new tt({color:16773296,transparent:!0,opacity:.3,side:2,depthWrite:!1,blending:Ir,toneMapped:!1}));le.add(d0);var lo=new $;le.add(lo);{let n=new P(new Ye(1,32,24),je(16772784));lo.add(n);for(let[t,i,s]of[[-.35,.4,.2],[.4,.1,.26],[-.1,-.4,.18],[.25,.6,.12],[-.55,-.1,.12]]){let r=new P(new Et(s,20),je(15913596)),a=Math.sqrt(1-t*t-i*i)*1.01;r.position.set(t*1.01,i*1.01,a),r.lookAt(t*3,i*3,a*3),lo.add(r)}let e=new P(new Pe(.35,.42,.25,20),z(13208106));e.position.y=1.02,lo.add(e)}var Wc=new $;le.add(Wc);{let n=[15026253,16766011,3856032,4952032,16748472,16752442];for(let e=0;e<7;e++)for(let t=0;t<6;t++){let i=Le(Wc,.98,.98,.12,n[(e*2+t*3)%6],(e-3)*.98,t*.98+.5,0,.05);if((e+t)%3==0){let s=new P(new Et(.22,18),je(16775396));s.position.set((e-3)*.98,t*.98+.5,.066),Wc.add(s)}}}var VM=[15026253,16766011,4952032,16748472].map(n=>{let e=new $;le.add(e),Le(e,.75,.8,.06,n,0,-.5,0,.03);for(let t of[-1,1])Le(e,.3,.34,.06,n,t*.45,-.27,0,.03).rotation.z=t*.35,C(e,.06,.18,.08,13208138,t*.25,-.03,.03);return e}),zn=new $;le.add(zn);{Le(zn,.8,.7,1,16777215,0,.75,0,.18),Le(zn,.5,.65,.5,16777215,0,1.35,.38,.15);let n=new P(new Pt(.13,.3,4),z(16752684));n.rotation.x=Math.PI/2,n.position.set(0,1.38,.75),zn.add(n);for(let s=0;s<3;s++)Le(zn,.1,.2,.16,15026253,0,1.72+(s==1?.05:0),.25+s*.14,.04);for(let s of[-1,1]){let r=new P(new Et(.06,16),je(1315356));r.position.set(s*.15,1.46,.635),zn.add(r),C(zn,.07,.4,.07,16752684,s*.2,.2,.05),C(zn,.2,.05,.28,16752684,s*.2,.03,.12);let a=Le(zn,.12,.45,.65,15264496,s*.45,.8,-.02,.06);a.rotation.x=.2}Le(zn,.4,.5,.2,15264496,0,1.05,-.55,.08).rotation.x=-.5;let e=new P(new Ct(.3,.04,8,24),z(2764090));e.rotation.x=1.57,e.position.set(0,1.56,.38),zn.add(e);let t=new P(new Pe(.12,.1,.12,16).rotateX(1.57),z(4147814));t.position.set(0,1.58,.68),zn.add(t);let i=new P(new Et(.1,16),je(16774864));i.position.set(0,1.58,.745),zn.add(i)}var fn=new $;le.add(fn);{let n=St(512,512,a=>{a.fillStyle="#6f9f58",a.fillRect(0,0,512,512);for(let o=0;o<900;o++)a.fillStyle=["#7bad62","#648f50","#86b86c"][o%3],a.fillRect(o*97%512,o*53%512,10,5)});n.wrapS=n.wrapT=is,n.repeat.set(20,20);let e=new P(new rt(140,140),new vn({map:n,roughness:1}));e.rotation.x=-Math.PI/2,e.position.z=-30,e.receiveShadow=!0,fn.add(e);for(let a=0;a<34;a++)for(let o=0;o<4;o++){let l=Le(fn,1.05,.14,.8,[12166796,11114112,13088156,11575434][(a*3+o*5)%4],-1.75+o*1.15+a%2*.25,.02,8-a*.92,.06);l.castShadow=!1}let t=new P(new Ye(20,40,20,0,6.283,0,1.57),z(6263120,{flatShading:!0}));t.scale.y=.22,t.position.set(0,-.4,-36),t.receiveShadow=!0,fn.add(t);for(let[a,o,l]of[[-26,-60,1.2],[24,-66,1.4],[0,-80,1.7]]){let c=new P(new Pt(16*l,18*l,7),z(6127503,{flatShading:!0}));c.position.set(a,8*l-3,o),fn.add(c)}let i=(a,o,l,c,h,p=1)=>{let f=new $;f.position.set(a,0,o),f.rotation.y=l,f.scale.setScalar(p),fn.add(f);for(let y of[-1.4,1.4])for(let d of[-.2,-2.8])C(f,.25,1.1,.25,5913124,y,.55,d);Le(f,3.6,.25,3.8,9068348,0,1.1,-1.4,.05),Le(f,3.1,2.3,2.9,c,0,2.35,-1.6,.06);for(let y=0;y<6;y++)C(f,.05,2.3,.04,7030057,-1.4+y*.56,2.35,-.13);let u=new Dn;u.moveTo(-2.3,0),u.quadraticCurveTo(-1,.6,0,3),u.quadraticCurveTo(1,.6,2.3,0),u.closePath();let _=new P(new Ui(u,{depth:4,bevelEnabled:!1}),z(h));_.position.set(0,3.4,-3.6),_.castShadow=!0,f.add(_);for(let y=0;y<4;y++)C(f,4.4-y*1,.07,.05,16773320,0,3.55+y*.42,.42).scale.x=[1,.8,.62,.4][y];C(f,.8,1.5,.1,7027236,-.8,1.95,-.1);for(let[y,d]of[[.65,2.5]])C(f,1.15,1.15,.1,16773320,y,d,-.12),C(f,.95,.95,.12,kn,y,d,-.1),C(f,.06,.95,.14,16773320,y,d,-.09),C(f,.95,.06,.14,16773320,y,d,-.09);for(let y=0;y<3;y++)C(f,1,.12,.35,9068348,-.8,.9-y*.33,.55+y*.35);Rs(f,-1.7,3,.35,.9),Rs(f,1.75,3,.35,.9,Bp)};[[-4.3,2.6,1,15247484,9058874],[-4.4,-2.2,1,8370352,3821434],[-4.3,-7,1,15257482,8010330],[-4.6,-12,1,13208232,3828314],[4.3,2.6,-1,9089240,6961786],[4.4,-2.2,-1,15777912,4155978],[4.3,-7,-1,14191224,3820138],[4.6,-12,-1,11061384,9062954]].forEach(a=>i(a[0],a[1],a[2]*Math.PI/2,a[3],a[4])),fn.gt=[];for(let a=0;a<4;a++)for(let o=0;o<7;o++){let l=Rs(fn,-3+o,5-Math.sin(o/6*3.14)*.8,1.5-a*4.2,.62,o%2?f0:Bp);fn.gt.push(l)}for(let[a,o]of[[-2.5,-.2],[2.5,-4.8],[-2.5,-9.4]])C(fn,.14,2.7,.14,5913124,a,1.35,o),C(fn,.6,.1,.1,5913124,a-Math.sign(a)*.25,2.65,o),Rs(fn,a-Math.sign(a)*.5,2.25,o,.85);let s=new $;s.position.set(3.4,0,-19),fn.add(s);for(let a of[-1,1])for(let o of[-1,1])C(s,.3,8,.3,7030057,a*1.1,4,o*1.1);for(let a=0;a<4;a++)C(s,2.5,.16,.16,9068348,0,1.4+a*1.9,1.1).rotation.z=a%2?.35:-.35;Le(s,3.4,.3,3.4,9068348,0,8,0,.06);let r=new P(new Pt(2.6,1.9,4),z(9058874));r.rotation.y=.785,r.position.y=12,s.add(r);for(let a of[-1,1])for(let o of[-1,1])C(s,.2,3,.2,7030057,a*1.3,9.6,o*1.3);Rs(s,0,9.6,0,3)}var Gt=new $;le.add(Gt);{for(let r=0;r<9;r++)Le(Gt,.86,.2,7,[10120002,9068348,11040588][r%3],-3.5+r*.88,-.1,.8,.03);for(let r=0;r<13;r++)C(Gt,.13,1,.13,7030057,-3.7+r*.62,.5,-2.5);Le(Gt,8,.16,.26,8213040,0,1.05,-2.5,.05);for(let r of[-1,1]){C(Gt,.3,7,.3,7030057,r*3,3.5,-2.3);for(let a=0;a<9;a++)C(Gt,.13,1,.13,7030057,r*3.75,.5,-2+a*.62);Le(Gt,.26,.16,6.6,8213040,r*3.75,1.05,.8,.05)}Le(Gt,7.4,.3,.5,8007728,0,6.6,-2.3,.06),Gt.big=new $,Gt.add(Gt.big),Gt.big.position.set(1.85,0,-1.2),Le(Gt.big,1.5,.5,1.5,5913124,0,.25,0,.06);let n=Rs(Gt.big,0,1.75,0,3.4,Gt.bm=je(16757575)),e=150,t=Gt.kt=new Qt(new ln(.5,.5,.2),GM,e),i=new gt;for(let r=0;r<e;r++)i.makeTranslation(($e()-.5)*60,-9-$e()*3,-12-$e()*45),t.setMatrixAt(r,i);t.frustumCulled=!1,Gt.add(t);let s=new P(new rt(200,120),z(2109498));s.rotation.x=-Math.PI/2,s.position.set(0,-13,-50),Gt.add(s);for(let r=0;r<34;r++){let a=new P(new Pt(2.4,2.6,4),z([3817322,5911632,3100501][r%3]));a.rotation.y=.785,a.position.set(($e()-.5)*56,-7.6-$e(),-14-$e()*36),Gt.add(a),C(Gt,3,2.6,3,4867680,a.position.x,a.position.y-2.4,a.position.z)}}var zt=new $;le.add(zt);{C(zt,14,.2,12,10120002,0,-.1,0),C(zt,5.2,9,.2,8366280,-4.1,4.5,-3.5),C(zt,5.2,9,.2,8366280,4.1,4.5,-3.5),C(zt,3.1,2,.2,8366280,0,1,-3.5),C(zt,3.1,3.7,.2,8366280,0,7.2,-3.5);for(let[e,t,i,s]of[[3.4,.2,0,2],[3.4,.2,0,5.3],[.2,3.4,-1.6,3.65],[.2,3.4,1.6,3.65],[.1,3.3,0,3.65],[3.2,.1,0,3.65]])C(zt,e,t,.32,16773336,i,s,-3.45);for(let e of[-1,1])C(zt,.2,9,12,8366280,e*5,4.5,0);for(let e of[-1,1]){let t=Le(zt,.8,3.9,.15,15034477,e*2.1,3.6,-3.2,.05)}zt.rj=new $,zt.add(zt.rj),Le(zt.rj,2.6,.6,4.2,8213040,0,.4,0,.06),Le(zt.rj,2.4,.35,4,16775404,0,.85,0,.1),Le(zt.rj,2.55,.3,2.6,4952032,0,1.05,.75,.1);for(let e=0;e<3;e++)Le(zt.rj,2.57,.31,.3,16766011,0,1.055,0+e*.8,.08);Le(zt.rj,1.5,.35,.8,16777215,0,1.12,-1.45,.14),Le(zt.rj,2.7,1.7,.2,7030057,0,1.2,-2.1,.06),zt.l=[[-2.6,1.6,-2.2,1.5],[2.6,1.6,-2.2,1.5],[-3.6,3.4,-1.5,1],[3.6,3.2,-1.5,1],[-2.9,5.4,-2,.9],[2.9,5.2,-2,.9]].map(e=>Rs(zt,...e));for(let e of[-1,1])Le(zt,1,1.1,1,9068348,e*2.6,.55,-2.2,.06)}var ES=new Je(3814468);function HM(){Gt.big.visible=!0,fn.gt.forEach((n,e)=>n.visible=!0),[...u0,...VM,Vr,d0,lo,Wc,zn].forEach(n=>n.visible=!1),zc.visible=!1,ie.raksa.rotation.z=0,ie.raksa.rotation.x=0,ie.mbah.rotation.z=0,Gt.bm.color.setHex(16757575),zt.rj.visible=!0,fn.gt.forEach((n,e)=>n.rotation.z=Math.sin(Vt*1.6+e)*.12),Ff[0].color.setHex(16757575),Ff[1].color.setHex(16747100),Ff[2].color.setHex(16767082),zt.l.forEach((n,e)=>n.rotation.z=Math.sin(Vt+e)*.05),uu[1].intensity=0}var WM={set:fn,mood:"alunS"},XM={set:fn,mood:"night",glow:1},qM={set:Gt,mood:"night",glow:1};Object.assign(en,{});Object.assign(ie,{tari:He({skin:13208930,shirt:16744298,pants:2792847,hair:2364440,streak:16748496,style:"odango",bow:16766011,lash:1,skirt:1,star:16777215,shoe:16777215}),mang:He({skin:12155988,shirt:16052714,pants:3820138,hair:1839632,style:"side",stripe:3843669,shoe:5913124}),polis:He({skin:11038538,shirt:7035450,pants:4865320,hair:1316383,style:"cepak",shoe:1316383}),bayu:He({skin:14723194,shirt:16758062,pants:4157392,hair:5910298,style:"curly",stripe:15026253,shoe:16777215}),mamah:He({skin:14723194,shirt:9068480,pants:15231626,hair:3809044,style:"bun",lash:1,skirt:1,shoe:16748472})});Ai(ie.mang,1839632);Ai(ie.polis,1316383);{let n=ie.bayu.hd;for(let e of[-1,1]){let t=new P(new Et(.07,20),new tt({color:16744319,transparent:!0,opacity:.55,toneMapped:!1}));t.position.set(e*.235,.27,.345),t.rotation.y=e*.62,n.add(t)}}var go={},To=(n,e,t)=>{let i=new $;ie[n].hd.add(i),t(i),i.visible=!1,(go[e]??=[]).push(i)};var p0=n=>{let e=new P(new Pe(.4,.36,.2,24,1,!0),z(16766011,{side:2,metalness:.3,roughness:.35}));e.position.y=1.06,n.add(e);for(let t=0;t<8;t++){let i=t*.785,s=new P(new Pt(.1,.26,4),z(16766011));s.position.set(Math.cos(i)*.39,1.26,Math.sin(i)*.39),n.add(s);let r=new P(new Ye(.045,10,8),je([16735370,6279423][t%2]));r.position.set(Math.cos(i)*.4,1.07,Math.sin(i)*.4),n.add(r)}},m0=(n,e)=>t=>{let i=new P(new Pe(.85,.9,.07,30),z(n));i.position.y=.98,t.add(i);let s=new P(new Pe(.42,.48,.35,26),z(n));s.position.y=1.15,t.add(s);for(let r=0;r<6;r++){let a=new P(new Ye(.11,10,8),z([16735354,16777215,16766011][r%3]));a.position.set(-.3+r*.12,1.06,.48-Math.abs(r-2.5)*.03),t.add(a)}},mu=n=>e=>{let t=new P(new Pt(.34,.8,22),z(n));t.position.y=1.35,e.add(t);let i=new P(new Ye(.11,12,10),z(16777215));i.position.y=1.76,e.add(i)};To("mang","teh",m0(16752584));To("k0","teh",mu(8052928));To("k5","teh",p0);To("tari","teh",mu(16766011));To("polis","putri",p0);{let n=new $;ie.polis.b.add(n);let e=new P(new Pe(.66,1.35,1.3,16,1,!0),z(16748488,{side:2}));e.position.y=.95,n.add(e),Le(n,1.28,.8,.68,16756952,0,2.05,0,.04);for(let a=0;a<5;a++){let o=new P(new Ye(.07,10,8),je(16777215));o.position.set(-.4+a*.2,2.1-Math.abs(a-2)*-.05,.37),n.add(o)}n.visible=!1,go.putri.push(n);let t=new $;ie.polis.hd.add(t);let i=new P(new Pe(.56,.47,.24,26),z(4865320));i.position.y=1,t.add(i);let s=new P(new Pe(.5,.5,.05,26,1,!1,-1.1,2.2),z(1316383));s.position.set(0,.88,.14),t.add(s);let r=new P(new Et(.1,18),je(16766011));r.position.set(0,1,.53),t.add(r),go.topi=[t]}var Qs=new $;le.add(Qs);{let n=new P(new Pe(.38,.2,.3,26),z(16777215));Qs.add(n);let e=new P(new Ct(.37,.03,8,28),z(2850272));e.rotation.x=1.57,e.position.y=.14,Qs.add(e);let t=new P(new Et(.35,24),z(14260810));t.rotation.x=-1.57,t.position.y=.13,Qs.add(t);for(let i=0;i<4;i++){let s=new P(new Ye(.11,12,10),z(9067068));s.position.set([-.15,.13,.02,-.03][i],.18,[.05,.08,-.14,.19][i]),Qs.add(s)}}var xo=new $;le.add(xo);{let n=z(16777215,{side:2}),e=z(16752442,{side:2});for(let i=0;i<9;i++)for(let s of[-1,1]){let r=new P(new Ye(1,10,8),i>5?e:n),a=.34*Math.sin((i+1.5)/10.5*3.14);r.scale.set(a,.16,.03),r.position.set(s*a*.7,i*.2,0),r.rotation.z=s*.6,xo.add(r)}let t=new P(new Pe(.025,.04,2.7,8),z(15785136));t.position.y=.6,xo.add(t)}var vt=new $;le.add(vt);{let n=St(1024,1024,f=>{f.fillStyle="#8cc977",f.fillRect(0,0,1024,1024),f.fillStyle="#7dbb69";for(let u=0;u<8;u++)for(let _=0;_<8;_++)(u+_)%2&&f.fillRect(u*128,_*128,128,128);f.fillStyle="#6a7080",f.fillRect(420,0,184,1024),f.fillRect(0,300,1024,120),f.strokeStyle="#fff",f.lineWidth=10,f.setLineDash([46,36]),f.beginPath(),f.moveTo(512,0),f.lineTo(512,1024),f.moveTo(0,360),f.lineTo(1024,360),f.stroke()}),e=St(512,512,f=>{for(let u=0;u<8;u++)f.fillStyle=u%2?"#a8d4ea":"#b8def0",f.fillRect(u*64,0,64,512);f.fillStyle="#fff3c0";for(let u=0;u<10;u++){let _=u*157%512,y=u*211%512;f.beginPath();for(let d=0;d<10;d++){let x=d*.628-1.57,M=d%2?9:22;f.lineTo(_+Math.cos(x)*M,y+Math.sin(x)*M)}f.fill()}});e.wrapS=e.wrapT=is,e.repeat.set(4,3);let t=new P(new rt(90,70),z(13210463));t.rotation.x=-Math.PI/2,t.position.set(0,-.06,-5),t.receiveShadow=!0,vt.add(t);let i=new P(new rt(22,30),new vn({map:n,roughness:1}));i.rotation.x=-Math.PI/2,i.position.set(0,0,-4),i.receiveShadow=!0,vt.add(i);let s=new P(new rt(90,60),new vn({map:e,roughness:1}));s.position.set(0,30,-28),vt.add(s),C(vt,90,2.4,.6,16777215,0,1.2,-27.8),C(vt,10.4,22,.5,16777215,-7.5,11,-27.8),vt.gl=new P(new rt(8.8,20.4),je(16773304)),vt.gl.position.set(-7.5,10.2,-27.5),vt.add(vt.gl),vt.pt=new $,vt.pt.position.set(-11.9,0,-27.4),vt.add(vt.pt),Le(vt.pt,8.8,20.4,.5,15241818,4.4,10.2,0,.1);for(let f of[5.2,14.8])Le(vt.pt,6.2,7.4,.3,14253896,4.4,f,.2,.1);let r=new P(new Ye(.55,20,16),z(16766011,{metalness:.5,roughness:.3}));r.position.set(7.8,9.6,.7),vt.pt.add(r),C(vt,10,10,.4,16777215,8.5,17,-27.8),vt.jd=new P(new rt(9,9),je(12577535)),vt.jd.position.set(8.5,17,-27.55),vt.add(vt.jd),C(vt,.4,9,.3,16777215,8.5,17,-27.4),C(vt,9,.4,.3,16777215,8.5,17,-27.4);for(let f of[-1,1])Le(vt,2.4,12,.6,16748410,8.5+f*5.4,16.6,-27.2,.25);Le(vt,11,3,14,9068348,15,1.6,-19,.2),Le(vt,10.6,1.8,13.6,7311328,15,3.8,-19,.6);let a=(f,u)=>new vn({roughness:.8,map:St(256,256,y=>{y.fillStyle="#fdf0d5",y.fillRect(0,0,256,256),y.lineWidth=26,y.strokeStyle=u,y.strokeRect(13,13,230,230),y.fillStyle=u,y.font="900 170px Inter,sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText(f,128,138)})});[["A","#e5484d",-6.6,1.5,-9,.2],["B","#2b7de0",-9.4,1.5,-11,-.2],["C","#2aa65a",-7.9,4.5,-10,.35],["D","#e08a1a",7.2,1.5,-11,-.25],["E","#8a4ac0",9.9,1.5,-9.6,.15]].forEach(f=>{let u=new P(new Or(3,3,3,3,.2),a(f[0],f[1]));u.position.set(f[2],f[3],f[4]),u.rotation.y=f[5],u.castShadow=u.receiveShadow=!0,vt.add(u)});let o=new $;o.position.set(11.5,5.2,-15),o.rotation.y=-.45,vt.add(o);let l=z(11565642,{roughness:1}),c=z(15255962,{roughness:1}),h=(f,u,_,y,d=l,x=1,M=1,T=1)=>{let v=new P(new Ye(f,26,18),d);v.position.set(u,_,y),v.scale.set(x,M,T),v.castShadow=!0,o.add(v)};h(2.2,0,2,0,l,1,1.1,.9),h(1.5,0,2,1,c,1,1.1,.7),h(1.8,0,5.6,0);for(let f of[-1,1])h(.65,f*1.3,7,0),h(.38,f*1.3,7,.4,c),h(.8,f*2.2,2.9,.5,l,.8,1.4,.8),h(.95,f*1.3,.4,1.6,l,1,1,1.3),h(.16,f*.6,5.9,1.65,z(1315356));h(.75,0,5.2,1.4,c),h(.22,0,5.4,2.1,z(3810328));for(let[f,u,_,y]of[[-4.4,6.2,1.2,15026253],[4.8,7,-.9,2858464]]){let d=new $;d.position.set(f,.3,u),d.rotation.y=_,vt.add(d);let x=new P(new Pe(.3,.3,5,6).rotateZ(Math.PI/2),z(y));x.castShadow=!0,d.add(x);let M=new P(new Pt(.3,.8,6).rotateZ(-Math.PI/2),z(15782048));M.position.x=2.9,d.add(M)}let p=(f,u,_,y,d,x,M,T)=>{let v=new $;v.position.set(u,0,_),v.rotation.y=y,f.add(v),Le(v,d,x,2.8,M,0,x/2,-1.4,.12);let E=new Dn;E.moveTo(-d/2-.3,0),E.lineTo(d/2+.3,0),E.lineTo(0,1.7),E.closePath();let m=new P(new Ui(E,{depth:3.2,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2}),z(T));m.position.set(0,x,-3),m.castShadow=!0,v.add(m),Le(v,.9,1.7,.12,T,-d*.22,.85,.02,.04);for(let[g,b]of[[d*.24,1.3],[-d*.24,x-.85],[d*.24,x-.85]])b>x-.5||b<2.2&&g<0||(C(v,.95,.95,.1,16777215,g,b,.01),C(v,.75,.75,.12,kn,g,b,.02),C(v,.06,.75,.14,16777215,g,b,.03),C(v,.75,.06,.14,16777215,g,b,.03));return v};vt.rk=p,[[-3.7,3.4,1,3.4,3.6,16747130,4943824],[-3.7,-.4,1,3.4,4.6,16767082,15034477],[-3.7,-4.2,1,3.4,3.6,8378040,16752442],[3.7,3.4,-1,3.4,4.6,9091327,15034477],[3.7,-.4,-1,3.4,3.6,16756944,6965952],[3.7,-4.2,-1,3.4,4.6,13150448,3843722]].forEach(f=>p(vt,f[0],f[1],f[2]*Math.PI/2,...f.slice(3)))}var eh=new $;le.add(eh);vt.rk(eh,0,1.4,0,3.4,3.6,8378040,15034477);var Ps=new $;le.add(Ps);{let n=new P(new Pe(1.15,1.15,.12,32),z(16777215));n.position.y=1.15,n.castShadow=!0,Ps.add(n);let e=new P(new Pe(.12,.3,1.1,14),z(16756944));e.position.y=.55,Ps.add(e);for(let s=0;s<4;s++){let r=s*1.57+.78,a=new P(new Pe(.15,.1,.18,16),z([16748472,9091327,16767082,8378040][s]));a.position.set(Math.cos(r)*.78,1.3,Math.sin(r)*.78),Ps.add(a)}let t=new P(new Ye(.34,20,16),z(16748472));t.position.y=1.5,t.scale.y=.85,Ps.add(t);let i=new P(new Pe(.05,.07,.4,10),z(16748472));i.position.set(.4,1.55,0),i.rotation.z=-.9,Ps.add(i)}Object.assign(Ki,{kmrS:[15983300,1.35,16773332,2.3,[6,16,12],0]});var YM={set:vt,mood:"kmrS"},ZM=n=>{vt.pt.rotation.y=-1.25*n};function JM(){[Qs,xo,eh,Ps].forEach(n=>n.visible=!1);for(let n in go)go[n].forEach(e=>e.visible=n=="topi");ZM(0),ie.bayu.rotation.z=0}Object.assign(en,{});var co=Math.PI/180,Jt=(n,e=0,t=-60,i=60)=>(n=+n,Number.isFinite(n)?Math.max(t,Math.min(i,n)):e),KM=n=>{let e=n%2147483647||7;return()=>(e=e*48271%2147483647)/2147483647},Nn=(n,e)=>new Je(n).multiplyScalar(e).getHex(),Br=(n,e,t)=>new Je(n).lerp(new Je(e),t).getHex(),Xc={kotak:()=>new ln(1,1,1),bola:()=>new Ye(.5,28,18),tabung:()=>new Pe(.5,.5,1,28),kerucut:()=>new Pt(.5,1,28),piramida:()=>new Pt(.7071,1,4).rotateY(Math.PI/4),atap:()=>{let n=new Dn;return n.moveTo(-.5,-.5),n.lineTo(.5,-.5),n.lineTo(0,.5),n.closePath(),new Ui(n,{depth:1,bevelEnabled:!1}).translate(0,0,-.5)},cincin:()=>new Ct(.42,.08,12,36),kubah:()=>new Ye(.5,28,14,0,6.2832,0,1.5708).scale(1,2,1).translate(0,-.5,0),batu:()=>new mi(.5),kristal:()=>new Ar(.5),bintang:()=>{let n=new Dn;for(let e=0;e<10;e++){let t=e*Math.PI/5,i=e%2?.21:.5;n[e?"lineTo":"moveTo"](Math.sin(t)*i,Math.cos(t)*i)}return new Ui(n,{depth:1,bevelEnabled:!1}).translate(0,0,-.5)}},qf=(n,e,t={})=>e?new vn({color:n,emissive:n,emissiveIntensity:.85,roughness:.6}):z(n,t);function ce(n,e,t,i,s,r,a=0,o=0,l=0,c={}){let h,p=Math.min(t,i,s);e=="kotak"&&p>.05?h=new Or(t,i,s,2,Math.min(.09,p*.2)):(h=(Xc[e]||Xc.kotak)(),h.scale(t,i,s));let f=new P(h,r.isMaterial?r:qf(r,c.nyala,e=="batu"||e=="kristal"?{flatShading:!0}:{}));return f.position.set(a,o+i/2,l),c.ry&&(f.rotation.y=c.ry),c.rz&&(f.rotation.z=c.rz),c.rx&&(f.rotation.x=c.rx),f.castShadow=c.bayang!==!1,f.receiveShadow=!0,n.add(f),f}var Of=(n,e,t,i=1024,s=340)=>St(i,s,r=>{r.fillStyle=e,r.fillRect(0,0,i,s),r.fillStyle=t,r.textAlign="center",r.textBaseline="middle";let a=String(n||"").slice(0,28).toUpperCase(),o=s*.62;r.font=`900 ${o}px Inter`,o=Math.min(o,o*i*.9/Math.max(1,r.measureText(a).width)),r.font=`900 ${o}px Inter`,r.fillText(a,i/2,s/2)}),Hr=n=>"#"+new Je(n).getHexString(),g0={rumah:[6,6.4,5,(n,e,t,i)=>{ce(n,"kotak",5.4,3.8,4.6,e),ce(n,"atap",6.4,2.6,5.4,t,0,3.8,0),ce(n,"kotak",1.2,2.2,.12,Nn(t,.6),0,0,2.33),ce(n,"bola",.14,.14,.14,16765803,.4,1,2.44);for(let s of[-1,1])ce(n,"kotak",1.25,1.25,.1,16777215,s*1.75,1.35,2.32),ce(n,"kotak",1,1,.1,kn,s*1.75,1.47,2.35),ce(n,"kotak",.07,1,.12,16777215,s*1.75,1.47,2.37),ce(n,"kotak",1.4,.22,.35,Nn(t,.8),s*1.75,1.1,2.45);ce(n,"kotak",.7,1.5,.7,Nn(e,.75),1.7,4.6,-.6),ce(n,"kotak",1.8,.16,.9,13617341,0,0,2.7)}],gedung:[5,13,5,(n,e,t,i)=>{ce(n,"kotak",5,12.4,5,e),ce(n,"kotak",5.3,.5,5.3,t,0,12.3,0);for(let s=0;s<7;s++)for(let r=0;r<3;r++)ce(n,"kotak",.95,1.05,.08,i()<.75?kn:z(4016998),-1.55+r*1.55,1.9+s*1.45,2.5,{bayang:!1});ce(n,"kotak",1.5,1.6,.14,Nn(t,.6),0,0,2.5)}],toko:[6,5,4,(n,e,t,i,s)=>{ce(n,"kotak",6,4.2,4,e),ce(n,"kotak",6.2,.3,4.2,Nn(e,.8),0,4.2,0),ce(n,"kotak",3.4,1.9,.1,kn,-.9,.9,2),ce(n,"kotak",1.2,2.5,.1,Nn(t,.6),1.9,0,2);for(let a=0;a<8;a++)ce(n,"kotak",.75,.1,1.3,a%2?16777215:t,-2.62+a*.75,2.85,2.5,{rx:.35});let r=new P(new rt(4.8,.95),z(16777215,{map:Of(s.teks||"TOKO",Hr(t),"#ffffff",1024,200)}));r.position.set(0,3.75,2.06),n.add(r)}],pohon:[3.2,5,3.2,(n,e,t,i)=>{ce(n,"tabung",.5,2.4,.5,t);for(let[s,r,a,o]of[[0,2.9,0,2.4],[-.85,2.3,.2,1.7],[.85,2.4,.1,1.7],[.1,2.2,.8,1.5],[0,2.4,-.8,1.6]]){let l=ce(n,"batu",o,o*.92,o,Br(e,16777215,i()*.14),s,r-.2,a);l.rotation.y=i()*6}}],pinus:[2.8,5.6,2.8,(n,e,t)=>{ce(n,"tabung",.42,1.3,.42,t);for(let i=0;i<4;i++)ce(n,"kerucut",2.8-i*.55,1.9-i*.15,2.8-i*.55,Br(e,16777215,i*.06),0,1+i*1.05,0)}],palem:[4,5.6,4,(n,e,t)=>{for(let i=0;i<6;i++)ce(n,"tabung",.46-i*.03,.95,.46-i*.03,i%2?t:Nn(t,.85),Math.sin(i*.28)*.5,i*.8,0);for(let i=0;i<8;i++){let s=new $;s.position.set(.5,5.1,0),s.rotation.y=i*Math.PI/4,n.add(s);let r=ce(s,"bola",2.3,.14,.6,e,1,-.1,0);r.rotation.z=-.42}for(let i=0;i<3;i++)ce(n,"bola",.4,.4,.4,7030054,.5+Math.cos(i*2.1)*.3,4.65,Math.sin(i*2.1)*.3)}],semak:[2,1.1,1.2,(n,e,t,i)=>{for(let[s,r]of[[-.55,.95],[0,1.2],[.55,.9]])ce(n,"batu",r,r*.9,r,Br(e,16777215,i()*.14),s,-.06,0)}],bunga:[.5,.95,.5,(n,e,t)=>{ce(n,"tabung",.07,.65,.07,5216842);for(let i=0;i<5;i++){let s=i*1.257;ce(n,"bola",.22,.22,.1,e,Math.cos(s)*.15,.58+Math.sin(s)*.15,0)}ce(n,"bola",.17,.17,.15,t,0,.6,.03)}],lampu_jalan:[1,4.6,1,(n,e,t)=>{ce(n,"tabung",.5,.25,.5,e),ce(n,"tabung",.16,3.9,.16,e),ce(n,"kotak",.55,.7,.55,t,0,3.8,0,{nyala:1}),ce(n,"piramida",.85,.4,.85,e,0,4.45,0)}],pagar:[4,1.2,.2,(n,e)=>{for(let t=0;t<8;t++)ce(n,"kotak",.3,1,.1,e,-1.75+t*.5,0,0),ce(n,"piramida",.3,.2,.1,e,-1.75+t*.5,.98,0);for(let t of[.3,.72])ce(n,"kotak",4,.13,.08,e,0,t,-.08)}],bangku:[2.6,1.2,.8,(n,e,t)=>{ce(n,"kotak",2.6,.12,.8,e,0,.5,0),ce(n,"kotak",2.6,.55,.1,e,0,.72,-.36);for(let i of[-1,1])ce(n,"kotak",.14,.5,.7,t,i*1.05,0,0)}],meja:[2.6,1.2,1.4,(n,e,t)=>{ce(n,"kotak",2.6,.14,1.4,e,0,1.06,0);for(let i of[-1,1])for(let s of[-1,1])ce(n,"kotak",.16,1.06,.16,t,i*1.12,0,s*.54)}],kursi:[1,1.8,1,(n,e,t)=>{ce(n,"kotak",1,.14,1,e,0,.75,0),ce(n,"kotak",1,1,.12,e,0,.85,-.44);for(let i of[-1,1])for(let s of[-1,1])ce(n,"kotak",.12,.75,.12,t,i*.42,0,s*.42)}],rak:[3,3.6,.8,(n,e,t,i)=>{ce(n,"kotak",3,3.6,.1,Nn(e,.7),0,0,-.35);for(let r of[-1,1])ce(n,"kotak",.14,3.6,.8,e,r*1.43,0,0);let s=[t,15033434,5214176,15909195,6273146,10909912];for(let r=0;r<4;r++)if(ce(n,"kotak",2.9,.12,.8,e,0,r*1.14,0),r<3){let a=-1.25;for(;a<1.15;){let o=.14+i()*.16;ce(n,"kotak",o,.6+i()*.3,.5,s[Math.floor(i()*6)],a+o/2,r*1.14+.12,0),a+=o+.03}}}],lemari:[2.2,3.8,1,(n,e,t)=>{ce(n,"kotak",2.2,3.8,1,e);for(let i of[-1,1])ce(n,"kotak",.95,3.2,.08,Br(e,16777215,.18),i*.52,.3,.5),ce(n,"bola",.14,.14,.14,t,i*.14,1.8,.58)}],kasur:[2.6,1.7,4,(n,e,t)=>{ce(n,"kotak",2.6,.5,4,t),ce(n,"kotak",2.4,.4,3.7,16777215,0,.45,0),ce(n,"kotak",2.5,.28,2.5,e,0,.68,.65),ce(n,"kotak",1.7,.3,.7,16777215,0,.85,-1.35),ce(n,"kotak",2.6,1.7,.2,t,0,0,-1.95)}],sofa:[3.4,1.7,1.4,(n,e,t)=>{ce(n,"kotak",3.4,.6,1.4,e,0,.15,0),ce(n,"kotak",3.4,1.3,.4,e,0,.4,-.5);for(let i of[-1,1])ce(n,"kotak",.4,1,1.4,e,i*1.5,.15,0),ce(n,"kotak",1.25,.25,.95,Br(e,16777215,.2),i*.65,.72,.15);ce(n,"kotak",.6,.6,.2,t,-.95,.9,-.1,{rz:.3})}],jendela:[2.4,2.4,.2,(n,e,t)=>{ce(n,"kotak",2.4,2.4,.12,e),ce(n,"kotak",2,2,.1,qf(t,1),0,.2,.05,{bayang:!1}),ce(n,"kotak",.1,2,.12,e,0,.2,.08),ce(n,"kotak",2,.1,.12,e,0,1.15,.08)}],pintu:[1.9,3.4,.3,(n,e,t)=>{ce(n,"kotak",1.9,3.4,.2,t),ce(n,"kotak",1.5,3.1,.2,e,0,0,.06);for(let i of[.4,1.75])ce(n,"kotak",1,1.05,.08,Nn(e,.85),0,i,.15);ce(n,"bola",.18,.18,.18,16765803,.52,1.5,.24)}],papan:[3.4,2.8,.3,(n,e,t,i,s)=>{for(let a of[-1,1])ce(n,"kotak",.16,1.7,.16,Nn(e,.7),a*1.2,0,-.05);ce(n,"kotak",3.4,1.3,.16,Nn(e,.8),0,1.5,0);let r=new P(new rt(3.2,1.1),z(16777215,{map:Of(s.teks,Hr(e),Hr(t))}));r.position.set(0,2.15,.09),n.add(r)}],awan:[4,1.6,1.6,(n,e)=>{for(let[t,i,s]of[[-1.2,0,1.3],[-.3,.15,1.75],[.7,.1,1.5],[1.4,0,1]])ce(n,"bola",s,s*.85,s,qf(e,0),t,i,0,{bayang:!1})}],gunung:[18,11,12,(n,e,t)=>{ce(n,"kerucut",18,11,12,z(e,{flatShading:!0}),0,0,0,{bayang:!1}),ce(n,"kerucut",5.6,3.45,3.75,z(t,{flatShading:!0}),0,7.6,0,{bayang:!1})}],batu_besar:[2,1.5,1.7,(n,e)=>{ce(n,"batu",2,1.5,1.7,e,0,-.15,0),ce(n,"batu",1,.75,.9,Nn(e,.88),.95,-.08,.35)}],tenda:[4.4,4.4,4,(n,e,t)=>{for(let i of[-1,1])for(let s of[-1,1])ce(n,"tabung",.14,2.7,.14,16777215,i*1.95,0,s*1.7);ce(n,"piramida",4.4,1.6,4,e,0,2.7,0);for(let i=0;i<8;i++)ce(n,"kotak",.55,.5,.08,i%2?t:e,-1.93+i*.55,2.3,1.95)}],mobil:[2.2,1.7,4,(n,e,t)=>{ce(n,"kotak",2.1,.75,4,e,0,.35,0),ce(n,"kotak",1.8,.7,2,t,0,1.05,-.15);for(let i of[-1,1])for(let s of[-1.2,1.2]){let r=ce(n,"tabung",.75,.35,.75,2303020,i*.95,.2,s);r.rotation.z=Math.PI/2}for(let i of[-1,1])ce(n,"bola",.35,.35,.15,16774080,i*.7,.6,2,{nyala:1})}],layar:[3.6,2.4,.3,(n,e,t,i,s)=>{ce(n,"kotak",3.6,2.2,.2,e);let r=new P(new rt(3.3,1.9),new tt({map:Of(s.teks,Hr(t),"#ffffff",1024,590),toneMapped:!1}));r.position.set(0,1.1,.12),n.add(r)}],kolam:[4,.12,3,(n,e,t)=>{ce(n,"tabung",4,.1,3,t,0,0,0),ce(n,"tabung",3.6,.12,2.6,z(e,{roughness:.15,metalness:.2}),0,0,0)}],karpet:[4,.05,3,(n,e,t)=>{ce(n,"kotak",4,.04,3,t),ce(n,"kotak",3.6,.06,2.6,e)}],jalan:[4,.05,40,(n,e,t)=>{ce(n,"kotak",4,.04,40,e);for(let i=0;i<14;i++)ce(n,"kotak",.16,.06,1.5,t,0,0,-18.5+i*2.85)}]},$M=["kolam","karpet","jalan"];function x0(n,e,t,i){let s=g0[e.jenis],r=En(e.warna,14207152),a=En(e.warna2,9067068),o=Math.max(1,Math.min(20,e.ulang|0||1)),l=[],c=Jt(e.l,0,0,80)||(s?s[0]:1),h=Jt(e.t,0,0,40)||(s?s[1]:1),p=Jt(e.d,0,0,80)||(s?s[2]:1);for(let f=0;f<o;f++)for(let u of e.cermin?[1,-1]:[1]){let _=new $,y=KM(t*97+f*13+(u>0?1:5));if(s){s[3](_,r,a,y,e);let E=!e.l&&!e.d&&e.t?h/s[1]:0;_.scale.set(E||c/s[0],E||h/s[1],E||p/s[2])}else ce(_,e.jenis,c,h,p,r,0,0,0,{nyala:e.nyala});let d=u*(Jt(e.x)+f*Jt(e.jarakX,0)),x=Jt(e.y,0,-3,40),M=Jt(e.z,0,-60,12)+f*Jt(e.jarakZ,0),T=Math.abs(Math.sin(Jt(e.putar,0,-360,360)*co))>.7?p:c,v=T==c?p:c;!i&&!$M.includes(e.jenis)&&h>.3&&x<3.4&&Math.abs(d)-T/2<2.3&&M+v/2>-1.9&&(M>-1.9||Math.abs(d)<2.3)&&(M=-2.2-v/2),!i&&M+v/2>3&&Math.abs(d)-T/2<5.2&&h>.3&&(M=2-v/2),_.position.set(d,x,M),_.rotation.set(0,Jt(e.putar,0,-360,360)*co*u,Jt(e.miring,0,-360,360)*co*u),n.add(_),l.push(_)}return l}var zp={siang:[1.3,16773584,2.6,[6,15,10]],senja:[1.15,16763536,2.3,[-8,9,10]],malam:[1.1,12110079,1.6,[-5,14,10]],badai:[1.05,13482239,1.5,[-6,14,10]],ajaib:[1.25,16769279,2.1,[5,14,9]]},jM=(n,e)=>new tt({side:cn,fog:!1,toneMapped:!1,depthWrite:!1,map:St(8,512,t=>{let i=t.createLinearGradient(0,0,0,512);i.addColorStop(0,n),i.addColorStop(.47,e),i.addColorStop(1,e),t.fillStyle=i,t.fillRect(0,0,8,512)})}),_o=[],Ls={},Gp=n=>{le.remove(n),n.traverse(e=>{if(e.geometry){e.geometry.dispose();for(let t of[].concat(e.material))t!==kn&&(t.map?.dispose(),t.dispose())}})};function QM(n){let e=new $,t=zp[n.suasana]||zp.siang,i=En(n.langit,8177909),s=En(n.cakrawala,14676991),r=En(n.tanah,8239966);if(le.add(e),_o.push(e),n.ruangan){let l=En(n.dinding,15786180),c=Nn(l,.72);ce(e,"kotak",14,.2,30,r,0,-.2,6);for(let h=0;h<8;h++)ce(e,"kotak",.04,.02,30,Nn(r,.88),-5.6+h*1.6,-.005,6,{bayang:!1});ce(e,"kotak",14,8,.3,l,0,0,-6.2,{bayang:!1});for(let h of[-1,1])ce(e,"kotak",.3,8,30,Nn(l,.93),h*5.6,0,6,{bayang:!1}),ce(e,"kotak",.12,.4,30,c,h*5.4,0,6,{bayang:!1});ce(e,"kotak",14,.4,.12,c,0,0,-6,{bayang:!1}),ce(e,"kotak",14,.25,30,Br(l,16777215,.45),0,8,6,{bayang:!1})}else{let l=new P(new Et(95,48),z(r,{roughness:.95}));l.rotation.x=-Math.PI/2,l.position.y=-.02,l.receiveShadow=!0,e.add(l);let c=new P(new Ye(98,32,24),jM(Hr(i),Hr(s)));c.renderOrder=-5,e.add(c)}(n.isi||[]).slice(0,40).forEach((l,c)=>x0(e,n.ruangan?{...l,z:Math.max(-5.8,Jt(l.z)),x:Math.max(-5.2,Math.min(5.2,Jt(l.x)))}:l,c)),e.visible=!1;let a="x_"+_o.length,o=["malam","badai"].includes(n.suasana);return Ki[a]=[n.ruangan?En(n.dinding,15786180):s,t[0],t[1],t[2],t[3],0],{set:e,mood:a,glow:o||n.suasana=="ajaib"?1:0,bintang:n.suasana=="malam"&&!n.ruangan,lampu:o||n.suasana=="senja",terang:!o}}function ev(n){let e=new $,t=new $;e.add(t),(n.isi||[]).slice(0,24).forEach((l,c)=>x0(t,l,c,1));let i=new ni().setFromObject(t),s=i.getSize(new U),r=i.getCenter(new U),a=n.letak=="tangan"?.95:n.letak=="belakang"?4.5:n.letak=="melayang"?1.5:1.25,o=a/Math.max(.01,s.x,s.y,s.z);return t.position.set(-r.x*o,-i.min.y*o,-r.z*o),t.scale.setScalar(o),e.visible=!1,e.letak=n.letak,e.tg=s.y*o,le.add(e),e}var tv=(n,e,t,i,s)=>{let r=n.letak,a=1+.25*Math.exp(-e*7)*Math.cos(e*20);if(r=="tangan"){Xi(n,t,1.55-n.tg*.25,i+1,a);return}if(r=="belakang")return Xi(n,0,0,-4.2,1);if(r=="melayang")return Xi(n,0,3.3+Nt(Vt*2)*.12,i-.6,a,Vt*.9);Xi(n,s%2?.78:0,0,i+(s%2?.85:1.15),a)};function nv(n,e){(e||[]).slice(0,14).forEach((t,i)=>{let s=t.tempel||"kepala",r={kepala:n.hd,tangan_kanan:n.RA.lo,tangan_kiri:n.LA.lo}[s]||n.b||n.children[0],a={kepala:[0,0,0],badan:[0,0,0],punggung:[0,0,-.33],tangan_kanan:[0,-.62,0],tangan_kiri:[0,-.62,0]}[s]||[0,0,0];for(let o of t.cermin?[1,-1]:[1]){let l=Jt(t.l,.2,.01,4)||.2,c=Jt(t.t,.2,.01,4)||.2,h=Jt(t.d,.2,.01,4)||.2;ce(r,Xc[t.jenis]?t.jenis:"kotak",l,c,h,En(t.warna,16766011),a[0]+o*Jt(t.x,0,-3,3),a[1]+Jt(t.y,0,-3,4),a[2]+Jt(t.z,0,-3,3),{nyala:t.nyala,ry:Jt(t.putar,0,-360,360)*co*o,rz:Jt(t.miring,0,-360,360)*co*o})}})}var En=(n,e)=>n?parseInt(String(n).replace("#",""),16):e,Yf={alun_siang:{...kM},alun_malam:{...BM},desa_siang:{...IM},desa_fajar:{...DM},desa_malam:{...LM},kota_siang:{...ao},kota_senja:{...ao,mood:"senja"},kota_pesta:{...ao,mood:"fest",glow:1},kota_badai:{...ao,mood:"kacau",glow:1},kelas:{..._M,dz:-1},kamar:{...MM},gang:{...eM},arena:{...cM},kapal:{...yM},bukit_siang:{...WM},bukit_malam:{...XM},atap:{...qM},kamar_raksasa:{...YM},awan:{...zM},lorong:{...Hy,mood:"hall"},lapangan:{set:ds,mood:"gold",glow:1}},Zf={kecil:.72,normal:.94,besar:1.5,raksasa:3.6},Nt=Math.sin,Gc={diam:()=>[{},"norm"],bicara:(n,e)=>[{la:-.9+Nt(n*4+e)*.35,ra:-.7+Nt(n*5.1+e)*.3},"norm"],lambai:n=>[{ra:-2.6+Nt(n*12)*.35},"happy"],tunjuk:n=>[{ra:-1.6+Nt(n*6)*.06,raz:.25},"brave"],sorak:(n,e)=>[{ra:-2.6+Nt(n*12+e)*.3,la:-2.5+Nt(n*11+e)*.3},"happy",{y:ro(e)}],lompat:(n,e)=>[{ra:-2,la:-2},"happy",{y:Math.abs(Nt(n*5+e))*.55}],jalan:(n,e,t)=>{let i=Math.min(1,n/1.5);return[i<1?{walk:9,amp:.55,ry:t*1.3}:{},"norm",{x:-t*3.2*(1-i)}]},lari:(n,e,t)=>[{walk:14,amp:1,ry:1.35},"shock",{x:-2.1+(n*2.3+e*1.1)%4.6}],lari_tempat:(n,e)=>[{walk:14,amp:1},"shock"],joget:(n,e)=>[{ra:-1.6+Nt(n*8+e)*.8,la:-1.6-Nt(n*8+e)*.8,hz:Nt(n*8)*.2,lean:Nt(n*4)*.1},"happy",{y:Math.abs(Nt(n*8+e))*.12,x:Nt(n*4+e)*.16}],tertawa:(n,e)=>[{la:-1.2,ra:-1.2,laz:-.5,raz:-.5,hx:-.15,hz:Nt(n*15+e)*.12,lean:.12*Nt(n*12)},"happy"],membeku:n=>[{beku:1,ra:-1.3},"blank"],takut:(n,e)=>[{la:-1.95,ra:-1.95,laz:-.5,raz:-.5,hz:Nt(n*34+e)*.05},"shock",{x:Nt(n*40+e)*.015}],sedih:()=>[{hx:.32,lean:.1},"sad"],marah:n=>[{la:-.5,ra:-.5,laz:.55,raz:.55,hx:.05,hz:Nt(n*18)*.03},"brave"],pikir:n=>[{ra:-2.1,raz:-.55,hz:.12,hx:-.05},"norm"],geleng:n=>[{hy:Nt(n*9)*.55},"sad"],angguk:n=>[{hx:.15+Nt(n*8)*.2},"happy"],peluk:()=>[{la:-1.5,ra:-1.5,laz:-.35,raz:-.35},"happy"],angkat:n=>[{la:-2.8,ra:-2.8},"brave"],bawa:()=>[{la:-1.35,ra:-1.35,laz:-.4,raz:-.4},"norm"],duduk:()=>[{sit:1,la:-.5,ra:-.5},"norm",{yS:-.8}],tidur:n=>[{sit:1,hx:.35,hz:.25+Nt(n*1.5)*.06},"mejam_",{yS:-.8}],jatuh:n=>[{la:-2.4,ra:-2.4,jatuh:hs(n*2.2)},"shock",{y:.32*hs(n*2.2)}],terbang:(n,e)=>[{la:-1.4,ra:-1.4,laz:.9,raz:.9},"happy",{y:.9+Nt(n*2.4+e)*.25}]},Jf={bakso:()=>(Xi(Qs,0,1.72,1.02,1.15),"bawa"),kue:()=>Xi(Xr,0,0,1.5,.85),peti:()=>Xi(Gn,0,0,1.4,.9),meja_teh:()=>Xi(Ps,0,0,1.1,.72),rumah_mainan:()=>Xi(eh,0,0,-1.2,.8),bulu_ayam:()=>Xi(xo,.75,1.5+Nt(Vt*9)*.1,1,.55)},Uc=(n,e,t,i)=>n0((s,r)=>s>e?[0,-9,0,0]:i(s,r),t),Kf={kilau:(n,e)=>Uc(n,44,16769658,(t,i)=>{let s=(n*.6+i[3])%1;return[e+(i[0]-.5)*4.2,.4+i[1]*3.4+s*.5,-.9+i[2]*.3,.95*Nt(s*3.14)]}),hati:(n,e)=>Uc(n,40,16748472,(t,i)=>{let s=(n*.5+i[3])%1;return[e+(i[0]-.5)*4,.8+s*3.4,-.6+i[1]*.4,1.5*(1-s)]}),asap:(n,e)=>Uc(n,60,15263984,(t,i)=>{let s=i[0]*6.28,r=Math.min(1,n*1.2);return[e+Math.cos(s)*r*2.1*i[1],.4+i[2]*2.4*r,.9+Nt(s)*r*.6,Math.max(0,5*(1-n*.9)*(.4+i[3]))]}),salju:(n,e)=>Uc(n,150,16777215,(t,i)=>{let s=(n*.25+i[3])%1;return[e+(i[0]-.5)*6+Nt(n+t)*.2,6-s*6.4,-2+i[1]*3.5,.55]}),guncang:n=>{Fn.shake=Math.max(Fn.shake,.16*Math.exp(-n*2.4))},kilat:n=>{Fn.flash=Math.max(Fn.flash,.85*Math.exp(-n*7))},abu:n=>{Fn.grey=hs(n*3)},angka1:n=>{si=["1",n]},angka2:n=>{si=["2",n]},angka3:n=>{si=["3",n]},tanya:n=>{si=["?",n]},seru:n=>{si=["!",n]}},$f={kumis:n=>Ai(n,n.wr),kacamata:n=>{for(let e of[-.14,.14]){let t=new P(new Ct(.105,.016,8,24),z(2236962));t.position.set(e,.44,.4),n.hd.add(t)}C(n.hd,.08,.02,.02,2236962,0,.46,.42)},mahkota:n=>Jr(n.hd,16103470,1.02),jubah:n=>Kr(n,9183023),topi_polisi:n=>{let e=n.hd,t=new P(new Pe(.56,.47,.24,26),z(2898524));t.position.y=1,e.add(t);let i=new P(new Pe(.5,.5,.05,26,1,!1,-1.1,2.2),z(1316383));i.position.set(0,.88,.14),e.add(i);let s=new P(new Et(.1,18),je(16766011));s.position.set(0,1,.53),e.add(s)},topi_pesta:n=>mu(8052928)(n.hd),topi_lebar:n=>m0(16752584)(n.hd),pipi_merah:n=>{for(let e of[-1,1]){let t=new P(new Et(.07,20),new tt({color:16744319,transparent:!0,opacity:.55,toneMapped:!1}));t.position.set(e*.235,.27,.345),t.rotation.y=e*.62,n.hd.add(t)}}},kf=[],qc={};function iv(n){let e={skin:En(n.kulit,13208930),shirt:En(n.baju,6000593),pants:En(n.celana,3752026),hair:En(n.warnaRambut,2364440),streak:En(n.warnaRambut2)||void 0,shoe:En(n.sepatu,16777215),style:n.rambut||"side",bow:En(n.pita,16766011),lash:n.bulu?1:0,skirt:n.rok?1:0,stripe:En(n.garis)||void 0},t=He(e);return t.wr=e.hair,(n.aksesori||[]).forEach(i=>$f[i]&&$f[i](t)),nv(t,n.hiasan),t}var sv=n=>{le.remove(n),n.traverse(e=>{e.geometry&&e.geometry!==Xp&&e.geometry!==qp&&e.geometry.dispose()})},Vp={1:[[0,0]],2:[[-.86,0],[.86,0]],3:[[-1.45,-.2],[0,.35],[1.45,-.2]],4:[[-1.5,-1.1],[-.62,.3],[.72,.3],[1.55,-1.1]],5:[[-1.75,-1.3],[-1,.2],[0,-1],[1,.2],[1.75,-1.3]]},rv=(n,e,t)=>{if(!e)return .25;let i=r=>r.toLowerCase().replace(/[^a-z0-9]/g,""),s=n.words.find(r=>i(r[0])==i(e));return s?Math.max(0,s[1]-t):.25};function av(n,e){let t=n.adegan||{},i=qc[t.tempat]||Yf[t.tempat]||Object.values(qc)[0]||Yf.alun_siang,s=i.dz||0,r=(t.tokoh||[]).filter(F=>ie[F.id]),a=r.filter(F=>F.ukuran=="raksasa"),o=r.filter(F=>F.ukuran!="raksasa").slice(0,5),l=Vp[Math.max(1,o.length)]||Vp[5],c=o.length,h=a.length>0,p=o.findIndex(F=>F.id==t.fokus),f=t.fokus&&a.some(F=>F.id==t.fokus)||!c&&h,u=[4.5,4.5,6.3,7.8,8.8,9.6][c],_=p>=0?l[p][0]:0,y=p>=0?l[p][1]:0,d=(o.length==1||p>=0)&&Zf[o[Math.max(0,p)].ukuran]||.94,x=2.2*d+.05,M=p>=0?4.5:u,T={dekat:[[.25,x+.12,M*.86],[0,x+.16,M*.74],x,x+.06],sedang:[[-.35,x,u*1.08],[.1,x+.08,u*.96],x-.18,x-.1],lebar:[[-.6,x+.5,u*1.45],[.3,x+.8,u*1.32],x-.1,x+.1],masuk:[[0,x+.25,u*1.35],[0,x+.12,M*.76],x-.1,x+.04],mundur:[[0,x+.12,M*.78],[0,x+.55,u*1.4],x,x],bawah:[[.5,.55,u*1.05],[0,.7,u*.95],x+.1,x+.25],atas:[[-.3,x+3.2,u*.95],[.2,x+2.7,u*.9],x-.5,x-.4],putar:[[-u*.5,x+.3,u*.95],[u*.5,x+.3,u*.95],x-.1,x-.1]}[t.kamera]||null,v,E,m=T||[[-.35,x,u*1.08],[.1,x+.08,u*.96],x-.18,x-.1],g=["dekat"].includes(t.kamera)?_:0,b=["dekat","masuk"].includes(t.kamera)?_:0,I=t.kamera=="mundur"?_:g;v=[[m[0][0]+I,m[0][1],m[0][2]+s+(I?y:0)],[m[1][0]+b,m[1][1],m[1][2]+s+(b?y:0)]],E=[[I,m[2],s],[b,m[3],s]],h&&(f?(v=[[.3,5.6,3+s],[0,6,1.8+s]],E=[[0,5.9,-6+s],[0,6.1,-6+s]]):(v=[[-.5,2.1,8.6+s],[.2,2.9,9+s]],E=[[0,2.7,s],[0,4.5,-4+s]]));let A=(t.efek||[]).filter(F=>Kf[F]),L=rv(n,t.kataEfek,e),B=Math.min(8,t.warga||0),N=(F,V,J,G,K,q)=>{let Y=Zf[q||F.ukuran]||.94,he=Gc[F.aksi]||Gc.diam;(t.benda=="bakso"||Ls[t.benda]?.letak=="tangan")&&G==0&&!F.aksiTetap&&["diam","bicara",void 0].includes(F.aksi)&&(he=Gc.bawa);let ye=V<0?-1:1,[Fe,j,Me]=he(K,G,ye,Y),Ee=Me||{},Ge={depan:0,kiri:-1.2,kanan:1.2,belakang:Uy}[F.hadap]??Fe.ry??-V*.3,Te=Fe.jatuh,Be={...Fe,s:Y,y:(Ee.y||0)+(Ee.yS||0)*Y+(F.y||0)};delete Be.ry,delete Be.jatuh;let It=V+(Ee.x||0),Xe=J+(Ee.z||0)+s,lt=F.ekspresi&&F.ekspresi!="otomatis"?F.ekspresi:j;if(Be.beku)delete Be.beku,vM(K,.1,F.id,It,Xe,Ge,lt,Be);else{let xt=js(F.id,It,Xe,Ge,lt,Be);Te&&(xt.rotation.x=-1.5*Te)}};return{...i,cam:v,look:E,f(F,V){o.forEach((G,K)=>N(G,l[K][0],l[K][1],K,F)),a.forEach((G,K)=>{let q=G.aksi=="diam"||!G.aksi;N({...G,aksi:G.aksi},a.length>1?K?3:-3:0,-6.6,K,F,"raksasa"),ie[G.id].position.y-=q||G.aksi!="duduk"&&G.aksi!="tidur"?1.9:0});for(let G=0;G<B;G++){let K=G%2?1:-1,q=G>>1;N({id:"k"+G,aksi:t.aksiWarga||"diam",ukuran:"normal"},K*(1.9+q%2*.75),-2-q*1.25,G,F)}let J=Ls[t.benda];J?tv(J,F,J.letak=="tangan"&&c?l[0][0]:0,(c?l[0][1]:0)+s,c):t.benda&&Jf[t.benda]&&Jf[t.benda](F),F>=L&&A.forEach(G=>Kf[G](F-L,_))}}}var jf=1,_0=!1;window.kualitas=(n,e)=>{jf=n,_0=!!e,us.setSize(Math.round(an*n),Math.round(An*n),!1),ri.width=Math.round(an*n),ri.height=Math.round(An*n),e&&On.shadow.mapSize.x>1024&&(On.shadow.mapSize.set(1024,1024),On.shadow.map?.dispose(),On.shadow.map=null)};var Fc="t_",ov=n=>({...n,tokoh:(n.tokoh||[]).map(e=>({...e,id:Fc+e.id})),segs:n.segs.map(e=>({...e,voice:!e.voice||e.voice=="narator"||e.voice=="n"?"n":Fc+e.voice,adegan:{...e.adegan,fokus:e.adegan?.fokus?Fc+e.adegan.fokus:"",tokoh:(e.adegan?.tokoh||[]).map(t=>({...t,id:Fc+t.id}))}}))});window.muat=n=>{n=ov(n),kf.forEach(t=>{sv(ie[t]),delete ie[t],delete Vf[t]}),kf=[],_o.forEach(Gp),_o=[];for(let t in Ls)Gp(Ls[t]);Ls={},qc={};for(let t of n.tempatBaru||[])qc[t.id]=QM(t);for(let t of n.bendaBaru||[])Ls[t.id]=ev(t);for(let t of n.tokoh||[])ie[t.id]||(ie[t.id]=iv(t),Vf[t.id]=t.id,kf.push(t.id));Tn={part:1,et:"",...n};let e=0;return Tn.segs.forEach((t,i)=>{t.shot="a"+i,en[t.shot]=av(t,e),e=t.cut}),Wr=-1,Bc=-1,Tn.segs.length};window.katalog={tempat:Object.keys(Yf),aksi:Object.keys(Gc),efek:Object.keys(Kf),benda:Object.keys(Jf),aksesori:Object.keys($f),ukuran:Object.keys(Zf),elemen:[...Object.keys(g0),...Object.keys(Xc)]};window.potret=n=>{let e=[us.domElement.width,us.domElement.height];muat({total:2,tokoh:[n],judul:[],segs:[{voice:"n",start:0,end:2,cut:2,words:[],adegan:{tempat:"awan",kamera:"sedang",tokoh:[{id:n.id,aksi:"lambai"}]}}]}),frame(1);let t=document.createElement("canvas");t.width=240,t.height=320;let i=ri.width/1080;return t.getContext("2d").drawImage(ri,140*i,330*i,800*i,1066*i,0,0,240,320),t.toDataURL("image/jpeg",.85)};var Sn=-1,Tn;window.init=async n=>{Tn=n};var yo=new gt,y0=new Xn,Hp=new pi,rn=new U,Yc=new U;window.frame=n=>{let e=Tn.segs.findIndex(y=>n<y.cut);e<0&&(e=Tn.segs.length-1);let t=Tn.segs[e],i=e?Tn.segs[e-1].cut:0,s=t.cut-i,r=n-i,a=r/s,o=en[t.shot];if(Sn=-1,kc=t.voice=="n"?null:t,e!==Wr||n<Bc||n-Bc>.05){Wr=-2;for(let y in ie)ie[y].sid=-9;Wr=e;for(let y=i;y<n-.001;y+=1/30)Fp(y),Fn.flash=Fn.shake=0,o.f(y-i,(y-i)/s);for(let y in ie)ie[y].visible=!1}Bc=n,Vt=n;for(let y in ie)ie[y].visible=!1,ie[y].fm.opacity=1;[Zi,un,qr,wi,vi,mn,ds,bi,Qn,Zt,dn,Ti,hn,Un,Rt,wn,qi,mo,fn,Gt,zt,vt].forEach(y=>y.visible=y===o.set),_o.forEach(y=>y.visible=y===o.set);for(let y in Ls)Ls[y].visible=!1;Fp(n),a0.visible=!1,Zt.pp.visible=!0,uu[0].color.setHex(16722474),Mo.visible=!!o.bench,Ji.visible=!!o.desk,ps.visible=!!o.hole,Zr.visible=!!o.hammer,jn.s.visible=!0,o.page&&(vo.material.map=Qf[o.page]);let l=Ki[o.mood];if(le.background=new Je(l[0]),le.fog=o.set===qr||o.set===vi||o.set===ds?null:new ma(l[0],o.set===wi?14:24,o.set===wi?42:75),Bf.intensity=l[1],On.color.setHex(l[2]),On.intensity=l[3],zf.visible=!!o.bintang||["night","fest"].includes(o.mood),Rt.bl.visible=o.mood=="night",Rt.gn.forEach((y,d)=>y.material.color.setHex(o.mood=="night"?2503786:o.mood=="dfajar"?13668234:[7314104,6260392][d])),kn.emissiveIntensity=o.lampu||o.mood=="night"||o.mood=="fest"?1.6:0,o.lamp?(Oc.position.set(...o.lamp),Oc.intensity=o.lamp[3]):Oc.intensity=0,Fn.flash=0,Fn.shake=0,o.f(r,a),o.clock!=null){let y=o.clock+(o.mood=="night"?r:o.hammer?Math.min(.4,r*.15):r/60);Py.set(y),Dy.set(y)}let c=hs(a)*.55+a*.45,h=Up(o.cam[0],o.cam[1],c),p=Up(o.look[0],o.look[1],c);o.follow&&(h[2]-=r*3.4,p[2]-=r*3.4),On.position.set(l[4][0],l[4][1],l[4][2]+(o.follow?-r*3.4:0)),On.target.position.set(0,0,o.follow?-r*3.4:0);let f=o.shake||0;if(Sn>0&&(f=.35*Math.exp(-Sn*2.5)),o.follow&&(f=.03),f+=Fn.shake,h[0]+=Math.sin(n*47)*f,h[1]+=Math.cos(n*39)*f,h[0]+=Math.sin(n*1.1)*.035,h[1]+=Math.sin(n*1.5+1)*.025,Si.position.set(...h),Si.lookAt(...p),mM(),ho.visible=fo.visible=Jc.visible=!(Sn>0),er.visible=Sn>0,Sn>0){for(let y=0;y<Kc;y++){let d=Yi[y*7%Yi.length],x=Gf[y];rn.set(d[0]*(1-Sn*.35*x[0]),d[1]+Sn*(x[1]*5)-Sn*Sn*1.6*x[3],d[2]*.7+Sn*2*x[2]),Hp.set(Sn*9*x[0],Sn*7*x[1],x[2]*6),Yc.setScalar(1+x[3]*1.2),yo.compose(rn,y0.setFromEuler(Hp),Yc),er.setMatrixAt(y,yo)}er.instanceMatrix.needsUpdate=!0,Bf.intensity=.8+Sn*1.6}us.render(le,Si),_e.setTransform(1,0,0,1,0,0),_e.filter="none",_e.globalAlpha=1,_e.drawImage(us.domElement,0,0,ri.width,ri.height),_e.setTransform(jf,0,0,jf,0,0),o.glow&&!_0&&(_e.save(),_e.globalCompositeOperation="screen",_e.globalAlpha=.4,_e.filter="blur(22px) brightness(.85)",_e.drawImage(ri,0,0,an,An),_e.restore()),Fn.grey>0&&(_e.save(),_e.globalCompositeOperation="saturation",_e.globalAlpha=Fn.grey,_e.fillStyle="#888",_e.fillRect(0,0,an,An),_e.restore(),_e.fillStyle=`rgba(120,150,200,${Fn.grey*.16})`,_e.fillRect(0,0,an,An));let u=_e.createRadialGradient(an/2,An*.45,An*.32,an/2,An*.5,An*.68);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,o.terang||o.mood=="day"||o.mood=="dawn"?"rgba(20,10,40,.3)":"rgba(0,0,10,.62)"),_e.fillStyle=u,_e.fillRect(0,0,an,An);let _=Sn>0?Math.exp(-Sn*3)*.95:0;if(r<.12&&e&&(t.adegan?.efek||[]).includes("kilat")&&(_=.7*(1-r/.12)),_=Math.max(_,Fn.flash),_>0&&(_e.fillStyle=`rgba(255,250,235,${_})`,_e.fillRect(0,0,an,An)),n<t.end+.25){let y=[],d=[];for(let M of t.words)d.length&&[...d,M].map(T=>T[0]).join(" ").length>19&&(y.push(d),d=[]),d.push(M),(d.length>=3||/[.,!?]$/.test(M[0])||d.map(T=>T[0]).join(" ").length>16)&&(y.push(d),d=[]);d.length&&y.push(d);let x=t.words.filter(M=>n>=M[1]-.03).pop();if(x&&n<t.end+.2){let M=Math.min(1,(n-x[1]+.03)/.09),T=.86+.14*hs(M),v=x[0].replace(/[.,]+$/,"");_e.save(),_e.translate(an/2,1330),_e.scale(T,T),_e.textAlign="center",_e.textBaseline="middle",_e.lineJoin="round",_e.font="900 92px Inter",_e.lineWidth=20,_e.strokeStyle="#0b0a10",_e.shadowColor="rgba(0,0,0,.55)",_e.shadowBlur=14,_e.shadowOffsetY=6,_e.strokeText(v,0,0),_e.shadowColor="transparent",_e.fillStyle="#fff",_e.fillText(v,0,0),_e.restore()}}if(si&&si[1]>=0){let y=si[1],d=1+.7*Math.exp(-y*9)*Math.cos(y*18);_e.save(),_e.translate(an*.82,n<3?620:360),_e.rotate(.1+Math.sin(n*5)*.05),_e.scale(d,d),_e.textAlign="center",_e.textBaseline="middle",_e.lineJoin="round",_e.font="900 250px Inter",_e.lineWidth=52,_e.strokeStyle="#1a1230",_e.strokeText(si[0],0,0),_e.fillStyle=["#fff","#ffe14d","#ff9f3a","#ff5c5c"][+si[0]]||"#fff",_e.fillText(si[0],0,0),_e.restore()}if(n<3){let y=hs(n/.25+.35)*(1-hs((n-2.55)/.4)),d=.9+.1*hs(n/.3+.3);_e.save(),_e.globalAlpha=y,_e.translate(an/2,300),_e.scale(d,d),_e.rotate(-.025),_e.textAlign="center",_e.textBaseline="middle",_e.lineJoin="round",(Tn.judul||[]).forEach((x,M)=>{let T=Tn.judul.length,v=170;_e.font=`900 ${v}px Inter`,v=Math.min(v,v*930/Math.max(1,_e.measureText(x).width)),_e.font=`900 ${v}px Inter`;let E=(M-(T-1)/2)*165;_e.lineWidth=34,_e.strokeStyle="#14121c",_e.strokeText(x,0,E),_e.fillStyle=M%2?"#ffd43b":"#fff",_e.fillText(x,0,E)}),_e.restore()}if(e==Tn.segs.length-1&&n>t.end+.25){let y=hs((n-t.end-.25)/.4);_e.globalAlpha=y,_e.textAlign="center",_e.font=Tn.part==1?"900 120px Inter":"900 190px Inter",_e.lineWidth=24,_e.lineJoin="round",_e.strokeStyle="#120c1e",_e.strokeText(Tn.et,an/2,Tn.part==1?1375:330),_e.fillStyle="#ffd43b",_e.fillText(Tn.et,an/2,Tn.part==1?1375:330),_e.textAlign="left",_e.globalAlpha=1}return t.shot};window.shot=n=>(frame(n),ri.toDataURL("image/jpeg",.93));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
