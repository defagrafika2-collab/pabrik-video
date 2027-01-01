(()=>{var $u=0,Dh=1,ju=2;var zs=1,Qu=2,Sr=3,ys=0,hn=1,Li=2,Vs=0,Tr=1,wr=2,Nh=3,Uh=4,ed=5;var Hs=100,td=101,nd=102,id=103,sd=104,rd=200,ad=201,od=202,ld=203,Fh=204,Oh=205,cd=206,hd=207,fd=208,ud=209,dd=210,pd=211,md=212,gd=213,xd=214,$o=0,jo=1,Qo=2,ur=3,el=4,tl=5,nl=6,il=7,Bh=0,_d=1,yd=2,Di=0,kh=1,Gh=2,zh=3,Oa=4,Vh=5,Hh=6,Wh=7;var Xh=300,es=301,vs=302,Ba=303,ka=304,Ki=1e3,Ti=1001,sl=1002,Vt=1003,Il=1004;var qh=1005;var An=1006,vd=1007;var Ws=1008;var Dn=1009,Yh=1010,Zh=1011,Ar=1012,Ll=1013,hi=1014,Xn=1015,fi=1016,Dl=1017,Nl=1018,Xs=1020,Jh=35902,Kh=35899,$h=1021,jh=1022,ui=1023,Ei=1026,Ni=1027,Ul=1028,Fl=1029,Ms=1030,Ol=1031;var Bl=1033,Ga=33776,za=33777,Va=33778,Ha=33779,kl=35840,Gl=35841,zl=35842,Vl=35843,Hl=36196,Wl=37492,Xl=37496,ql=37488,Yl=37489,Wa=37490,Zl=37491,Jl=37808,Kl=37809,$l=37810,jl=37811,Ql=37812,ec=37813,tc=37814,nc=37815,ic=37816,sc=37817,rc=37818,ac=37819,oc=37820,lc=37821,cc=36492,hc=36494,fc=36495,uc=36283,dc=36284,Xa=36285,pc=36286;var ta=2300,rl=2301,Jo=2302,vh=2303,Mh=2400,bh=2401,Sh=2402;var Md=3200;var mc=0,bd=1,ts="",wn="srgb",na="srgb-linear",ia="linear",wt="srgb";var Ko=7680;var Sd=519,Td=512,wd=513,Ad=514,Qh=515,Ed=516,Cd=517,ef=518,tf=519,Rd=35044;var nf="300 es",Kn=2e3,dr=2001;function c0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var h0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(h0.Float16Array=Float16Array);function f0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pd(){let n=sa("canvas");return n.style.display="block",n}var mu={},pr=null;function sf(...n){let e="THREE."+n.shift();pr?pr("log",e,...n):console.log(e,...n)}function Id(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=Id(n);let e="THREE."+n.shift();if(pr)pr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ze(...n){n=Id(n);let e="THREE."+n.shift();if(pr)pr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function wi(...n){let e=n.join(" ");e in mu||(mu[e]=!0,je(...n))}function Ld(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Dd={[$o]:$o,[Qo]:nl,[el]:el,[ur]:tl,[jo]:jo,[nl]:Qo,[il]:il,[tl]:ur},Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yc=Math.PI/180,al=180/Math.PI;function Er(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function u0(n,e){return(n%e+e)%e}function Zc(n,e,t){return(1-t)*n+t*e}function gc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function rf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function d0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=rf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function p0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=rf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var he=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],f=r[a+0],u=r[a+1],_=r[a+2],y=r[a+3];if(p!==y||l!==f||c!==u||h!==_){let d=l*f+c*u+h*_+p*y;d<0&&(f=-f,u=-u,_=-_,y=-y,d=-d);let x=1-o;if(d<.9995){let v=Math.acos(d),w=Math.sin(v);x=Math.sin(x*v)/w,o=Math.sin(o*v)/w,l=l*x+f*o,c=c*x+u*o,h=h*x+_*o,p=p*x+y*o}else{l=l*x+f*o,c=c*x+u*o,h=h*x+_*o,p=p*x+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=v,c*=v,h*=v,p*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=r[a],f=r[a+1],u=r[a+2],_=r[a+3];return e[t]=o*_+h*p+l*u-c*f,e[t+1]=l*_+h*f+c*p-o*u,e[t+2]=c*_+h*u+o*f-l*p,e[t+3]=h*_-o*p-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),p=o(r/2),f=l(i/2),u=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*h*p+c*u*_,this._y=c*u*p-f*h*_,this._z=c*h*_+f*u*p,this._w=c*h*p-f*u*_;break;case"YXZ":this._x=f*h*p+c*u*_,this._y=c*u*p-f*h*_,this._z=c*h*_-f*u*p,this._w=c*h*p+f*u*_;break;case"ZXY":this._x=f*h*p-c*u*_,this._y=c*u*p+f*h*_,this._z=c*h*_+f*u*p,this._w=c*h*p-f*u*_;break;case"ZYX":this._x=f*h*p-c*u*_,this._y=c*u*p+f*h*_,this._z=c*h*_-f*u*p,this._w=c*h*p+f*u*_;break;case"YZX":this._x=f*h*p+c*u*_,this._y=c*u*p+f*h*_,this._z=c*h*_-f*u*p,this._w=c*h*p-f*u*_;break;case"XZY":this._x=f*h*p-c*u*_,this._y=c*u*p-f*h*_,this._z=c*h*_+f*u*p,this._w=c*h*p+f*u*_;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],f=i+o+p;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>p){let u=2*Math.sqrt(1+i-o-p);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>p){let u=2*Math.sqrt(1+o-i-p);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*c+a*p-o*h,this.y=i+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Jc.copy(this).projectOnVector(e),this.sub(Jc)}reflect(e){return this.sub(Jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jc=new U,gu=new kn,it=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],f=i[2],u=i[5],_=i[8],y=s[0],d=s[3],x=s[6],v=s[1],w=s[4],M=s[7],E=s[2],m=s[5],g=s[8];return r[0]=a*y+o*v+l*E,r[3]=a*d+o*w+l*m,r[6]=a*x+o*M+l*g,r[1]=c*y+h*v+p*E,r[4]=c*d+h*w+p*m,r[7]=c*x+h*M+p*g,r[2]=f*y+u*v+_*E,r[5]=f*d+u*w+_*m,r[8]=f*x+u*M+_*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,f=o*l-h*r,u=c*r-a*l,_=t*p+i*f+s*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=p*y,e[1]=(s*c-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=f*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=u*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kc.makeScale(e,t)),this}rotate(e){return wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kc.makeRotation(-e)),this}translate(e,t){return wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kc=new it,xu=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_u=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m0(){let n={enabled:!0,workingColorSpace:na,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[na]:{primaries:e,whitePoint:i,transfer:ia,toXYZ:xu,fromXYZ:_u,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:xu,fromXYZ:_u,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),n}var yt=m0();function Ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $s,ol=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{$s===void 0&&($s=sa("canvas")),$s.width=e.width,$s.height=e.height;let s=$s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=$s}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ji(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ji(t[i]/255)*255):t[i]=Ji(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},g0=0,mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Er(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($c(s[a].image)):r.push($c(s[a]))}else r=$c(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function $c(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ol.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var x0=0,jc=new U,En=class n extends Ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ti,s=Ti,r=An,a=Ws,o=ui,l=Dn,c=n.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Er(),this.name="",this.source=new mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ki:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ki:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Xh;En.DEFAULT_ANISOTROPY=1;var Ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ft(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],f=l[1],u=l[5],_=l[9],y=l[2],d=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-y)<.01&&Math.abs(_-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+y)<.1&&Math.abs(_+d)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,M=(u+1)/2,E=(x+1)/2,m=(h+f)/4,g=(p+y)/4,b=(_+d)/4;return w>M&&w>E?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=m/i,r=g/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=m/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=g/r,s=b/r),this.set(i,s,r,t),this}let v=Math.sqrt((d-_)*(d-_)+(p-y)*(p-y)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(d-_)/v,this.y=(p-y)/v,this.z=(f-h)/v,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ll=class extends Ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new mr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends ll{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ra=class extends En{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends En{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,p,f,u,_,y,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,p,f,u,_,y,d)}set(e,t,i,s,r,a,o,l,c,h,p,f,u,_,y,d){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=p,x[14]=f,x[3]=u,x[7]=_,x[11]=y,x[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/js.setFromMatrixColumn(e,0).length(),r=1/js.setFromMatrixColumn(e,1).length(),a=1/js.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=a*h,u=a*p,_=o*h,y=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=u+_*c,t[5]=f-y*c,t[9]=-o*l,t[2]=y-f*c,t[6]=_+u*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,u=l*p,_=c*h,y=c*p;t[0]=f+y*o,t[4]=_*o-u,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=u*o-_,t[6]=y+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,u=l*p,_=c*h,y=c*p;t[0]=f-y*o,t[4]=-a*p,t[8]=_+u*o,t[1]=u+_*o,t[5]=a*h,t[9]=y-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,u=a*p,_=o*h,y=o*p;t[0]=l*h,t[4]=_*c-u,t[8]=f*c+y,t[1]=l*p,t[5]=y*c+f,t[9]=u*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,u=a*c,_=o*l,y=o*c;t[0]=l*h,t[4]=y-f*p,t[8]=_*p+u,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*p+_,t[10]=f-y*p}else if(e.order==="XZY"){let f=a*l,u=a*c,_=o*l,y=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=f*p+y,t[5]=a*h,t[9]=u*p-_,t[2]=_*p-u,t[6]=o*h,t[10]=y*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_0,e,y0)}lookAt(e,t,i){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),hs.crossVectors(i,On),hs.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),hs.crossVectors(i,On)),hs.normalize(),yo.crossVectors(On,hs),s[0]=hs.x,s[4]=yo.x,s[8]=On.x,s[1]=hs.y,s[5]=yo.y,s[9]=On.y,s[2]=hs.z,s[6]=yo.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],f=i[9],u=i[13],_=i[2],y=i[6],d=i[10],x=i[14],v=i[3],w=i[7],M=i[11],E=i[15],m=s[0],g=s[4],b=s[8],P=s[12],A=s[1],L=s[5],k=s[9],N=s[13],F=s[2],V=s[6],X=s[10],z=s[14],J=s[3],K=s[7],Y=s[11],ce=s[15];return r[0]=a*m+o*A+l*F+c*J,r[4]=a*g+o*L+l*V+c*K,r[8]=a*b+o*k+l*X+c*Y,r[12]=a*P+o*N+l*z+c*ce,r[1]=h*m+p*A+f*F+u*J,r[5]=h*g+p*L+f*V+u*K,r[9]=h*b+p*k+f*X+u*Y,r[13]=h*P+p*N+f*z+u*ce,r[2]=_*m+y*A+d*F+x*J,r[6]=_*g+y*L+d*V+x*K,r[10]=_*b+y*k+d*X+x*Y,r[14]=_*P+y*N+d*z+x*ce,r[3]=v*m+w*A+M*F+E*J,r[7]=v*g+w*L+M*V+E*K,r[11]=v*b+w*k+M*X+E*Y,r[15]=v*P+w*N+M*z+E*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],f=e[10],u=e[14],_=e[3],y=e[7],d=e[11],x=e[15],v=l*u-c*f,w=o*u-c*p,M=o*f-l*p,E=a*u-c*h,m=a*f-l*h,g=a*p-o*h;return t*(y*v-d*w+x*M)-i*(_*v-d*E+x*m)+s*(_*w-y*E+x*g)-r*(_*M-y*m+d*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],f=e[10],u=e[11],_=e[12],y=e[13],d=e[14],x=e[15],v=t*o-i*a,w=t*l-s*a,M=t*c-r*a,E=i*l-s*o,m=i*c-r*o,g=s*c-r*l,b=h*y-p*_,P=h*d-f*_,A=h*x-u*_,L=p*d-f*y,k=p*x-u*y,N=f*x-u*d,F=v*N-w*k+M*L+E*A-m*P+g*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/F;return e[0]=(o*N-l*k+c*L)*V,e[1]=(s*k-i*N-r*L)*V,e[2]=(y*g-d*m+x*E)*V,e[3]=(f*m-p*g-u*E)*V,e[4]=(l*A-a*N-c*P)*V,e[5]=(t*N-s*A+r*P)*V,e[6]=(d*M-_*g-x*w)*V,e[7]=(h*g-f*M+u*w)*V,e[8]=(a*k-o*A+c*b)*V,e[9]=(i*A-t*k-r*b)*V,e[10]=(_*m-y*M+x*v)*V,e[11]=(p*M-h*m-u*v)*V,e[12]=(o*P-a*L-l*b)*V,e[13]=(t*L-i*P+s*b)*V,e[14]=(y*w-_*E-d*v)*V,e[15]=(h*E-p*w+f*v)*V,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,p=o+o,f=r*c,u=r*h,_=r*p,y=a*h,d=a*p,x=o*p,v=l*c,w=l*h,M=l*p,E=i.x,m=i.y,g=i.z;return s[0]=(1-(y+x))*E,s[1]=(u+M)*E,s[2]=(_-w)*E,s[3]=0,s[4]=(u-M)*m,s[5]=(1-(f+x))*m,s[6]=(d+v)*m,s[7]=0,s[8]=(_+w)*g,s[9]=(d-v)*g,s[10]=(1-(f+y))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=js.set(s[0],s[1],s[2]).length(),o=js.set(s[4],s[5],s[6]).length(),l=js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ni.copy(this);let c=1/a,h=1/o,p=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=p,ni.elements[9]*=p,ni.elements[10]*=p,t.setFromRotationMatrix(ni),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Kn,l=!1){let c=this.elements,h=2*r/(t-e),p=2*r/(i-s),f=(t+e)/(t-e),u=(i+s)/(i-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===Kn)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===dr)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Kn,l=!1){let c=this.elements,h=2/(t-e),p=2/(i-s),f=-(t+e)/(t-e),u=-(i+s)/(i-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===Kn)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===dr)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},js=new U,ni=new mt,_0=new U(0,0,0),y0=new U(1,1,1),hs=new U,yo=new U,On=new U,yu=new mt,vu=new kn,li=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vu.setFromEuler(this),this.setFromQuaternion(vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var aa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},v0=0,Mu=new U,Qs=new kn,Wi=new mt,vo=new U,qr=new U,M0=new U,b0=new kn,bu=new U(1,0,0),Su=new U(0,1,0),Tu=new U(0,0,1),wu={type:"added"},S0={type:"removed"},er={type:"childadded",child:null},Qc={type:"childremoved",child:null},eh=!0,th=!0,Cn=class n extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new li,i=new kn,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new it}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=eh,this.matrixWorldAutoUpdate=th,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(bu,e)}rotateY(e){return this.rotateOnAxis(Su,e)}rotateZ(e){return this.rotateOnAxis(Tu,e)}translateOnAxis(e,t){return Mu.copy(e).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bu,e)}translateY(e){return this.translateOnAxis(Su,e)}translateZ(e){return this.translateOnAxis(Tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?vo.copy(e):vo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(qr,vo,this.up):Wi.lookAt(vo,qr,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Wi),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wu),er.child=e,this.dispatchEvent(er),er.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(S0),Qc.child=e,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wu),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,e,M0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,b0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),f=a(e.skeletons),u=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),th}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),th=e}};Cn.DEFAULT_UP=new U(0,1,0);var j=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},T0={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new j,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new j,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new j,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let d=t.getJointPose(y,i),x=this._getHandJoint(c,y);d!==null&&(x.matrix.fromArray(d.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=d.radius),x.visible=d!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),u=.02,_=.005;c.inputState.pinching&&f>u+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new j;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function nh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var tt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=yt.workingColorSpace){if(e=u0(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=nh(a,r,e+1/3),this.g=nh(a,r,e),this.b=nh(a,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=wn){function i(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){let i=Nd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return yt.workingToColorSpace(xn.copy(this),e),Math.round(ft(xn.r*255,0,255))*65536+Math.round(ft(xn.g*255,0,255))*256+Math.round(ft(xn.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(xn.copy(this),t);let i=xn.r,s=xn.g,r=xn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=wn){yt.workingToColorSpace(xn.copy(this),e);let t=xn.r,i=xn.g,s=xn.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(Ns),ii.s===0&&(ii.h=Ns.h),Ns.s===0&&(Ns.h=ii.h);let i=Zc(ii.h,Ns.h,t),s=Zc(ii.s,Ns.s,t),r=Zc(ii.l,Ns.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new tt;tt.NAMES=Nd;var oa=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new tt(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},la=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},si=new U,Xi=new U,ih=new U,qi=new U,tr=new U,nr=new U,Au=new U,sh=new U,rh=new U,ah=new U,oh=new Ut,lh=new Ut,ch=new Ut,ca=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){si.subVectors(s,t),Xi.subVectors(i,t),ih.subVectors(e,t);let a=si.dot(si),o=si.dot(Xi),l=si.dot(ih),c=Xi.dot(Xi),h=Xi.dot(ih),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,u=(c*l-o*h)*f,_=(a*h-o*l)*f;return r.set(1-u-_,_,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(a,qi.y),l.addScaledVector(o,qi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return oh.setScalar(0),lh.setScalar(0),ch.setScalar(0),oh.fromBufferAttribute(e,t),lh.fromBufferAttribute(e,i),ch.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(oh,r.x),a.addScaledVector(lh,r.y),a.addScaledVector(ch,r.z),a}static isFrontFacing(e,t,i,s){return si.subVectors(i,t),Xi.subVectors(e,t),si.cross(Xi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),si.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;tr.subVectors(s,i),nr.subVectors(r,i),sh.subVectors(e,i);let l=tr.dot(sh),c=nr.dot(sh);if(l<=0&&c<=0)return t.copy(i);rh.subVectors(e,s);let h=tr.dot(rh),p=nr.dot(rh);if(h>=0&&p<=h)return t.copy(s);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(tr,a);ah.subVectors(e,r);let u=tr.dot(ah),_=nr.dot(ah);if(_>=0&&u<=_)return t.copy(r);let y=u*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(nr,o);let d=h*_-u*p;if(d<=0&&p-h>=0&&u-_>=0)return Au.subVectors(r,s),o=(p-h)/(p-h+(u-_)),t.copy(s).addScaledVector(Au,o);let x=1/(d+y+f);return a=y*x,o=f*x,t.copy(i).addScaledVector(tr,a).addScaledVector(nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ri=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mo.copy(i.boundingBox)),Mo.applyMatrix4(e.matrixWorld),this.union(Mo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Yr),bo.subVectors(this.max,Yr),ir.subVectors(e.a,Yr),sr.subVectors(e.b,Yr),rr.subVectors(e.c,Yr),!hh(w0,ir,sr,rr,bo)))return!1;fs.subVectors(sr,ir),us.subVectors(rr,sr),Us.subVectors(ir,rr);let t=[0,-fs.z,fs.y,0,-us.z,us.y,0,-Us.z,Us.y,fs.z,0,-fs.x,us.z,0,-us.x,Us.z,0,-Us.x,-fs.y,fs.x,0,-us.y,us.x,0,-Us.y,Us.x,0];return hh(t,ir,sr,rr,bo)?(So.crossVectors(fs,us),t=[So.x,So.y,So.z],hh(t,ir,sr,rr,bo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new U,new U,new U,new U,new U,new U,new U,new U],ri=new U,Mo=new Ri,ir=new U,sr=new U,rr=new U,fs=new U,us=new U,Us=new U,Yr=new U,bo=new U,So=new U,Fs=new U,w0=[1,0,0,0,1,0,0,0,1];function hh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Fs.fromArray(n,r);let o=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=e.dot(Fs),c=t.dot(Fs),h=i.dot(Fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Kt=new U,To=new he,A0=0,oi=class extends Ci{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rd,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=e!==void 0?rf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)To.fromBufferAttribute(this,t),To.applyMatrix3(e),this.setXY(t,To.x,To.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):d0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):p0(e,this.array)}};var ha=class extends oi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var fa=class extends oi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var rt=class extends oi{constructor(e,t,i){super(new Float32Array(e),t,i)}},E0=new Ri,Zr=new U,fh=new U,$i=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):E0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zr.subVectors(e,this.center);let t=Zr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Zr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zr.copy(e.center).add(fh)),this.expandByPoint(Zr.copy(e.center).sub(fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},C0=0,Jn=new mt,uh=new Cn,ar=new U,Bn=new Ri,Jr=new Ri,bi=new U,wo=new U,Ao=new U,qt=class n extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(c0(e)?fa:ha)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new it().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,i){return Jn.makeTranslation(e,t,i),this.applyMatrix4(Jn),this}scale(e,t,i){return Jn.makeScale(e,t,i),this.applyMatrix4(Jn),this}lookAt(e){return uh.lookAt(e),uh.updateMatrix(),this.applyMatrix4(uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(wo.addVectors(this.boundingBox.min,Bn.min),Ao.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(wo),this.boundingBox.expandByPoint(Ao)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(wo.addVectors(Bn.min,Jr.min),Ao.addVectors(Bn.max,Jr.max),Bn.expandByPoint(wo),Bn.expandByPoint(Ao)):(Bn.expandByPoint(Jr.min),Bn.expandByPoint(Jr.max))}Bn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)bi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(bi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)bi.fromBufferAttribute(o,c),l&&(ar.fromBufferAttribute(e,c),bi.add(ar)),s=Math.max(s,i.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new oi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new U,l[P]=new U;let h=new U,p=new U,f=new U,u=new he,_=new he,y=new he,d=new U,x=new U;function v(P,A,L){c[P]=c[A]=c[L]=1,h.fromBufferAttribute(i,P),p.fromBufferAttribute(i,A),f.fromBufferAttribute(i,L),u.fromBufferAttribute(r,P),_.fromBufferAttribute(r,A),y.fromBufferAttribute(r,L),p.sub(h),f.sub(h),_.sub(u),y.sub(u);let k=1/(_.x*y.y-y.x*_.y);isFinite(k)&&(d.copy(p).multiplyScalar(y.y).addScaledVector(f,-_.y).multiplyScalar(k),x.copy(f).multiplyScalar(_.x).addScaledVector(p,-y.x).multiplyScalar(k),o[P].add(d),o[A].add(d),o[L].add(d),l[P].add(x),l[A].add(x),l[L].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let P=0,A=w.length;P<A;++P){let L=w[P],k=L.start,N=L.count;for(let F=k,V=Math.min(e.count,k+N);F<V;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let M=new U,E=new U,m=new U,g=new U;function b(P){m.fromBufferAttribute(s,P),g.copy(m);let A=o[P];M.copy(A),M.sub(m.multiplyScalar(m.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),E.crossVectors(g,A);let k=E.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,k)}for(let P=0,A=i.count;P<A;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new oi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,p=new U;if(e)for(let f=0,u=e.count;f<u;f+=3){let _=e.getX(f+0),y=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,d),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,d),o.add(h),l.add(h),c.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)bi.fromBufferAttribute(e,t),bi.normalize(),e.setXYZ(t,bi.x,bi.y,bi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,f=new c.constructor(l.length*h),u=0,_=0;for(let y=0,d=l.length;y<d;y++){o.isInterleavedBufferAttribute?u=l[y]*o.data.stride+o.offset:u=l[y]*h;for(let x=0;x<h;x++)f[_++]=c[u++]}return new oi(f,h,p)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let f=c[h],u=e(f,i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let u=c[p];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let f=0,u=p.length;f<u;f++)h.push(p[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dh=new U,R0=new U,P0=new it,ai=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=dh.subVectors(i,t).cross(R0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(dh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||P0.getNormalMatrix(e),s=this.coplanarPoint(dh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},I0=0,ji=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Er(),this.name="",this.type="Material",this.blending=Tr,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fh,this.blendDst=Oh,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ai().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new he().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zi=new U,ph=new U,Eo=new U,Co=new U,ua=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ph.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),Co.copy(this.origin).sub(ph);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Eo),o=Co.dot(this.direction),l=-Co.dot(Eo),c=Co.lengthSq(),h=Math.abs(1-a*a),p,f,u,_;if(h>0)if(p=a*l-o,f=a*o-l,_=r*h,p>=0)if(f>=-_)if(f<=_){let y=1/h;p*=y,f*=y,u=p*(p+a*f+2*o)+f*(a*p+f+2*l)+c}else f=r,p=Math.max(0,-(a*f+o)),u=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(a*f+o)),u=-p*p+f*(f+2*l)+c;else f<=-_?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c):f<=_?(p=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),u=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(ph).addScaledVector(Eo,f),u}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let i=Zi.dot(this.direction),s=Zi.dot(Zi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(o=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=e.x-a.x,f=e.y-a.y,u=e.z-a.z,_=t.x-a.x,y=t.y-a.y,d=t.z-a.z,x=i.x-a.x,v=i.y-a.y,w=i.z-a.z,M=Math.abs(l),E=Math.abs(c),m=Math.abs(h),g,b,P,A,L,k,N,F,V,X,z,J;if(M>=E&&M>=m?(P=l,k=p,V=_,J=x,l>=0?(g=c,b=h,A=f,L=u,N=y,F=d,X=v,z=w):(g=h,b=c,A=u,L=f,N=d,F=y,X=w,z=v)):E>=m?(P=c,k=f,V=y,J=v,c>=0?(g=h,b=l,A=u,L=p,N=d,F=_,X=w,z=x):(g=l,b=h,A=p,L=u,N=_,F=d,X=x,z=w)):(P=h,k=u,V=d,J=w,h>=0?(g=l,b=c,A=p,L=f,N=_,F=y,X=x,z=v):(g=c,b=l,A=f,L=p,N=y,F=_,X=v,z=x)),P===0)return null;let K=g/P,Y=b/P,ce=1/P,_e=A-K*k,Ue=L-Y*k,$=N-K*V,ye=F-Y*V,Ae=X-K*J,Ge=z-Y*J,Se=Ae*ye-Ge*$,Be=_e*Ge-Ue*Ae,Rt=$*Ue-ye*_e;if(s){if(Se<0||Be<0||Rt<0)return null}else if((Se<0||Be<0||Rt<0)&&(Se>0||Be>0||Rt>0))return null;let We=Se+Be+Rt;if(We===0)return null;let ot=ce*(Se*k+Be*V+Rt*J);return(We>0?ot<0:ot>0)?null:this.at(ot/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class extends ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Eu=new mt,Os=new ua,Ro=new $i,Cu=new U,Po=new U,Io=new U,Lo=new U,Ru=new U,Pu=new U,Iu=new U,Do=new he,No=new he,Uo=new he,mh=new Ut,Fo=new Ut,Lu=new U,Oo=new U,I=class extends Cn{constructor(e=new qt,t=new nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Fo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let p=l[c];p!==0&&(mh.fromBufferAttribute(a[c],t),o?Fo.addScaledVector(mh,p):Fo.addScaledVector(mh.sub(i),p))}i.add(Fo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!(Ro.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Ro,Cu)===null||Os.origin.distanceToSquared(Cu)>(e.far-e.near)**2))&&(Eu.copy(r).invert(),Os.copy(e.ray).applyMatrix4(Eu),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=f.length;_<y;_++){let d=f[_],x=a[d.materialIndex],v=Math.max(d.start,u.start),w=Math.min(o.count,Math.min(d.start+d.count,u.start+u.count));for(let M=v,E=w;M<E;M+=3){let m=o.getX(M),g=o.getX(M+1),b=o.getX(M+2);s=Bo(this,x,e,i,c,h,p,m,g,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let _=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let d=_,x=y;d<x;d+=3){let v=o.getX(d),w=o.getX(d+1),M=o.getX(d+2);s=Bo(this,a,e,i,c,h,p,v,w,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=f.length;_<y;_++){let d=f[_],x=a[d.materialIndex],v=Math.max(d.start,u.start),w=Math.min(l.count,Math.min(d.start+d.count,u.start+u.count));for(let M=v,E=w;M<E;M+=3){let m=M,g=M+1,b=M+2;s=Bo(this,x,e,i,c,h,p,m,g,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let _=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let d=_,x=y;d<x;d+=3){let v=d,w=d+1,M=d+2;s=Bo(this,a,e,i,c,h,p,v,w,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function L0(n,e,t,i,s,r,a,o){let l;if(e.side===hn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ys,o),l===null)return null;Oo.copy(o),Oo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Oo);return c<t.near||c>t.far?null:{distance:c,point:Oo.clone(),object:n}}function Bo(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Po),n.getVertexAttribute("position",l,Io),n.getVertexAttribute("position",c,Lo);let h=L0(n,e,t,i,Po,Io,Lo,Lu);if(h){let p=new U;ca.getBarycoord(Lu,Po,Io,Lo,p),s&&(n.getVertexAttribute("uv",o,Do),n.getVertexAttribute("uv",l,No),n.getVertexAttribute("uv",c,Uo),h.uv=new he().addScaledVector(Do,p.x).addScaledVector(No,p.y).addScaledVector(Uo,p.z)),r&&(n.getVertexAttribute("uv1",o,Do),n.getVertexAttribute("uv1",l,No),n.getVertexAttribute("uv1",c,Uo),h.uv1=new he().addScaledVector(Do,p.x).addScaledVector(No,p.y).addScaledVector(Uo,p.z)),a&&(n.getVertexAttribute("normal",o,Ru),n.getVertexAttribute("normal",l,Pu),n.getVertexAttribute("normal",c,Iu),h.normal=new U().addScaledVector(Ru,p.x).addScaledVector(Pu,p.y).addScaledVector(Iu,p.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};ca.getNormal(Po,Io,Lo,f.normal),h.face=f,h.barycoord=p}return h}var da=class extends En{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Vt,h=Vt,p,f){super(null,a,o,l,c,h,s,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pa=class extends oi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},or=new mt,Du=new mt,ko=[],Nu=new Ri,D0=new mt,Kr=new I,$r=new $i,$t=class extends I{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,D0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,or),Nu.copy(e.boundingBox).applyMatrix4(or),this.boundingBox.union(Nu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,or),$r.copy(e.boundingSphere).applyMatrix4(or),this.boundingSphere.union($r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(i),e.ray.intersectsSphere($r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),Du.multiplyMatrices(i,or),Kr.matrixWorld=Du,Kr.raycast(e,ko);for(let a=0,o=ko.length;a<o;a++){let l=ko[a];l.instanceId=r,l.object=this,t.push(l)}ko.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new da(new Float32Array(s*this.count),s,this.count,Ul,Xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Bs=new $i,N0=new he(.5,.5),Go=new U,ps=class{constructor(e=new ai,t=new ai,i=new ai,s=new ai,r=new ai,a=new ai){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Kn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],f=r[6],u=r[7],_=r[8],y=r[9],d=r[10],x=r[11],v=r[12],w=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,u-h,x-_,E-v).normalize(),s[1].setComponents(c+a,u+h,x+_,E+v).normalize(),s[2].setComponents(c+o,u+p,x+y,E+w).normalize(),s[3].setComponents(c-o,u-p,x-y,E-w).normalize(),i)s[4].setComponents(l,f,d,M).normalize(),s[5].setComponents(c-l,u-f,x-d,E-M).normalize();else if(s[4].setComponents(c-l,u-f,x-d,E-M).normalize(),t===Kn)s[5].setComponents(c+l,u+f,x+d,E+M).normalize();else if(t===dr)s[5].setComponents(l,f,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);let t=N0.distanceTo(e.center);return Bs.radius=.7071067811865476+t,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Go.x=s.normal.x>0?e.max.x:e.min.x,Go.y=s.normal.y>0?e.max.y:e.min.y,Go.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uu=new mt,hl=class n{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Uu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ps),i[s].setFromProjectionMatrix(Uu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ps),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var xr=class extends ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fu=new mt,Th=new ua,zo=new $i,Vo=new U,ma=class extends Cn{constructor(e=new qt,t=new xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(s),zo.radius+=r,e.ray.intersectsSphere(zo)===!1)return;Fu.copy(s).invert(),Th.copy(e.ray).applyMatrix4(Fu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let _=f,y=u;_<y;_++){let d=c.getX(_);Vo.fromBufferAttribute(p,d),Ou(Vo,d,l,s,e,t,this)}}else{let f=Math.max(0,a.start),u=Math.min(p.count,a.start+a.count);for(let _=f,y=u;_<y;_++)Vo.fromBufferAttribute(p,_),Ou(Vo,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ou(n,e,t,i,s,r,a){let o=Th.distanceSqToPoint(n);if(o<t){let l=new U;Th.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ga=class extends En{constructor(e=[],t=es,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xa=class extends En{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qi=class extends En{constructor(e,t,i=hi,s,r,a,o=Vt,l=Vt,c,h=Ei,p=1){if(h!==Ei&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_a=class extends Qi{constructor(e,t=hi,i=es,s,r,a=Vt,o=Vt,l,c=Ei){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ya=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cn=class n extends qt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],f=0,u=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(p,2));function _(y,d,x,v,w,M,E,m,g,b,P){let A=M/g,L=E/b,k=M/2,N=E/2,F=m/2,V=g+1,X=b+1,z=0,J=0,K=new U;for(let Y=0;Y<X;Y++){let ce=Y*L-N;for(let _e=0;_e<V;_e++){let Ue=_e*A-k;K[y]=Ue*v,K[d]=ce*w,K[x]=F,c.push(K.x,K.y,K.z),K[y]=0,K[d]=0,K[x]=m>0?1:-1,h.push(K.x,K.y,K.z),p.push(_e/g),p.push(1-Y/b),z+=1}}for(let Y=0;Y<b;Y++)for(let ce=0;ce<g;ce++){let _e=f+ce+V*Y,Ue=f+ce+V*(Y+1),$=f+(ce+1)+V*(Y+1),ye=f+(ce+1)+V*Y;l.push(_e,Ue,ye),l.push(Ue,$,ye),J+=6}o.addGroup(u,J,P),u+=J,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},_r=class n extends qt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,p=Math.PI/2*e,f=t,u=2*p+f,_=i*2+r,y=s+1,d=new U,x=new U;for(let v=0;v<=_;v++){let w=0,M=0,E=0,m=0;if(v<=i){let P=v/i,A=P*Math.PI/2;M=-h-e*Math.cos(A),E=e*Math.sin(A),m=-e*Math.cos(A),w=P*p}else if(v<=i+r){let P=(v-i)/r;M=-h+P*t,E=e,m=0,w=p+P*f}else{let P=(v-i-r)/i,A=P*Math.PI/2;M=h+e*Math.sin(A),E=e*Math.cos(A),m=e*Math.sin(A),w=p+f+P*p}let g=Math.max(0,Math.min(1,w/u)),b=0;v===0?b=-.5/s:v===_&&(b=.5/s);for(let P=0;P<=s;P++){let A=P/s,L=A*Math.PI*2,k=Math.sin(L),N=Math.cos(L);x.x=-E*N,x.y=M,x.z=E*k,o.push(x.x,x.y,x.z),d.set(-E*N,m,E*k),d.normalize(),l.push(d.x,d.y,d.z),c.push(A+b,g)}if(v>0){let P=(v-1)*y;for(let A=0;A<s;A++){let L=P+A,k=P+A+1,N=v*y+A,F=v*y+A+1;a.push(L,k,N),a.push(k,F,N)}}}this.setIndex(a),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Et=class n extends qt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,h=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=t;p++,f+=3){let u=i+p/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(o,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Re=class n extends qt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],f=[],u=[],_=0,y=[],d=i/2,x=0;v(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(u,2));function v(){let M=new U,E=new U,m=0,g=(t-e)/i;for(let b=0;b<=r;b++){let P=[],A=b/r,L=A*(t-e)+e;for(let k=0;k<=s;k++){let N=k/s,F=N*l+o,V=Math.sin(F),X=Math.cos(F);E.x=L*V,E.y=-A*i+d,E.z=L*X,p.push(E.x,E.y,E.z),M.set(V,g,X).normalize(),f.push(M.x,M.y,M.z),u.push(N,1-A),P.push(_++)}y.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let A=y[P][b],L=y[P+1][b],k=y[P+1][b+1],N=y[P][b+1];(e>0||P!==0)&&(h.push(A,L,N),m+=3),(t>0||P!==r-1)&&(h.push(L,k,N),m+=3)}c.addGroup(x,m,0),x+=m}function w(M){let E=_,m=new he,g=new U,b=0,P=M===!0?e:t,A=M===!0?1:-1;for(let k=1;k<=s;k++)p.push(0,d*A,0),f.push(0,A,0),u.push(.5,.5),_++;let L=_;for(let k=0;k<=s;k++){let F=k/s*l+o,V=Math.cos(F),X=Math.sin(F);g.x=P*X,g.y=d*A,g.z=P*V,p.push(g.x,g.y,g.z),f.push(0,A,0),m.x=V*.5+.5,m.y=X*.5*A+.5,u.push(m.x,m.y),_++}for(let k=0;k<s;k++){let N=E+k,F=L+k;M===!0?h.push(F,F+1,N):h.push(F+1,F,N),b+=3}c.addGroup(x,b,M===!0?1:2),x+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Lt=class n extends Re{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},va=class n extends qt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let w=new U,M=new U,E=new U;for(let m=0;m<t.length;m+=3)u(t[m+0],w),u(t[m+1],M),u(t[m+2],E),l(w,M,E,v)}function l(v,w,M,E){let m=E+1,g=[];for(let b=0;b<=m;b++){g[b]=[];let P=v.clone().lerp(M,b/m),A=w.clone().lerp(M,b/m),L=m-b;for(let k=0;k<=L;k++)k===0&&b===m?g[b][k]=P:g[b][k]=P.clone().lerp(A,k/L)}for(let b=0;b<m;b++)for(let P=0;P<2*(m-b)-1;P++){let A=Math.floor(P/2);P%2===0?(f(g[b][A+1]),f(g[b+1][A]),f(g[b][A])):(f(g[b][A+1]),f(g[b+1][A+1]),f(g[b+1][A]))}}function c(v){let w=new U;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(v),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let v=new U;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let M=d(v)/2/Math.PI+.5,E=x(v)/Math.PI+.5;a.push(M,1-E)}_(),p()}function p(){for(let v=0;v<a.length;v+=6){let w=a[v+0],M=a[v+2],E=a[v+4],m=Math.max(w,M,E),g=Math.min(w,M,E);m>.9&&g<.1&&(w<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function u(v,w){let M=v*3;w.x=e[M+0],w.y=e[M+1],w.z=e[M+2]}function _(){let v=new U,w=new U,M=new U,E=new U,m=new he,g=new he,b=new he;for(let P=0,A=0;P<r.length;P+=9,A+=6){v.set(r[P+0],r[P+1],r[P+2]),w.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),m.set(a[A+0],a[A+1]),g.set(a[A+2],a[A+3]),b.set(a[A+4],a[A+5]),E.copy(v).add(w).add(M).divideScalar(3);let L=d(E);y(m,A+0,v,L),y(g,A+2,w,L),y(b,A+4,M,L)}}function y(v,w,M,E){E<0&&v.x===1&&(a[w]=v.x-1),M.x===0&&M.z===0&&(a[w]=E/2/Math.PI+.5)}function d(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Pi=class n extends va{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new he:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,s=[],r=[],a=[],o=new U,l=new mt;for(let u=0;u<=e;u++){let _=u/e;s[u]=this.getTangentAt(_,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(ft(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,_))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(ft(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],u*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},yr=class extends zn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new he){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*p+this.aX,c=f*p+u*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fl=class extends yr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function af(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,p){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+p)+(l-o)/p;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Bu=new U,ku=new U,gh=new af,xh=new af,_h=new af,ul=class extends zn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ku.subVectors(s[0],s[1]).add(s[0]),c=ku);let p=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Bu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(p),u),y=Math.pow(p.distanceToSquared(f),u),d=Math.pow(f.distanceToSquared(h),u);y<1e-4&&(y=1),_<1e-4&&(_=y),d<1e-4&&(d=y),gh.initNonuniformCatmullRom(c.x,p.x,f.x,h.x,_,y,d),xh.initNonuniformCatmullRom(c.y,p.y,f.y,h.y,_,y,d),_h.initNonuniformCatmullRom(c.z,p.z,f.z,h.z,_,y,d)}else this.curveType==="catmullrom"&&(gh.initCatmullRom(c.x,p.x,f.x,h.x,this.tension),xh.initCatmullRom(c.y,p.y,f.y,h.y,this.tension),_h.initCatmullRom(c.z,p.z,f.z,h.z,this.tension));return i.set(gh.calc(l),xh.calc(l),_h.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gu(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function U0(n,e){let t=1-n;return t*t*e}function F0(n,e){return 2*(1-n)*n*e}function O0(n,e){return n*n*e}function Qr(n,e,t,i){return U0(n,e)+F0(n,t)+O0(n,i)}function B0(n,e){let t=1-n;return t*t*t*e}function k0(n,e){let t=1-n;return 3*t*t*n*e}function G0(n,e){return 3*(1-n)*n*n*e}function z0(n,e){return n*n*n*e}function ea(n,e,t,i,s){return B0(n,e)+k0(n,t)+G0(n,i)+z0(n,s)}var Ma=class extends zn{constructor(e=new he,t=new he,i=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new he){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends zn{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y),ea(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends zn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends zn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends zn{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends zn{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y),Qr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(Gu(o,l.x,c.x,h.x,p.x),Gu(o,l.y,c.y,h.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},wh=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:ul,CubicBezierCurve:Ma,CubicBezierCurve3:dl,EllipseCurve:yr,LineCurve:ba,LineCurve3:pl,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:ml,SplineCurve:Ta}),gl=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new wh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},wa=class extends gl{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ba(this.currentPoint.clone(),new he(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Sa(this.currentPoint.clone(),new he(e,t),new he(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Ma(this.currentPoint.clone(),new he(e,t),new he(i,s),new he(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ta(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new yr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vn=class extends wa{constructor(e){super(e),this.uuid=Er(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new wa().fromJSON(s))}return this}};function V0(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Ud(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Y0(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,p=l;for(let f=t;f<s;f+=t){let u=n[f],_=n[f+1];u<o&&(o=u),_<l&&(l=_),u>h&&(h=u),_>p&&(p=_)}c=Math.max(h-o,p-l),c=c!==0?32767/c:0}return Aa(r,a,t,o,l,c,0),a}function Ud(n,e,t,i,s){let r;if(s===sm(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=zu(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=zu(a/i|0,n[a],n[a+1],r);return r&&vr(r,r.next)&&(Ca(r),r=r.next),r}function ks(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(vr(t,t.next)||zt(t.prev,t,t.next)===0)){if(Ca(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Aa(n,e,t,i,s,r,a){if(!n)return;!a&&r&&j0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?W0(n,i,s,r):H0(n)){e.push(l.i,n.i,c.i),Ca(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=X0(ks(n),e),Aa(n,e,t,i,s,r,2)):a===2&&q0(n,e,t,i,s,r):Aa(ks(n),e,t,i,s,r,1);break}}}function H0(n){let e=n.prev,t=n,i=n.next;if(zt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),p=Math.min(o,l,c),f=Math.max(s,r,a),u=Math.max(o,l,c),_=i.next;for(;_!==e;){if(_.x>=h&&_.x<=f&&_.y>=p&&_.y<=u&&jr(s,o,r,l,a,c,_.x,_.y)&&zt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function W0(n,e,t,i){let s=n.prev,r=n,a=n.next;if(zt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,p=r.y,f=a.y,u=Math.min(o,l,c),_=Math.min(h,p,f),y=Math.max(o,l,c),d=Math.max(h,p,f),x=Ah(u,_,e,t,i),v=Ah(y,d,e,t,i),w=n.prevZ,M=n.nextZ;for(;w&&w.z>=x&&M&&M.z<=v;){if(w.x>=u&&w.x<=y&&w.y>=_&&w.y<=d&&w!==s&&w!==a&&jr(o,h,l,p,c,f,w.x,w.y)&&zt(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=u&&M.x<=y&&M.y>=_&&M.y<=d&&M!==s&&M!==a&&jr(o,h,l,p,c,f,M.x,M.y)&&zt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=x;){if(w.x>=u&&w.x<=y&&w.y>=_&&w.y<=d&&w!==s&&w!==a&&jr(o,h,l,p,c,f,w.x,w.y)&&zt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=v;){if(M.x>=u&&M.x<=y&&M.y>=_&&M.y<=d&&M!==s&&M!==a&&jr(o,h,l,p,c,f,M.x,M.y)&&zt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function X0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!vr(i,s)&&Od(i,t,t.next,s)&&Ea(i,s)&&Ea(s,i)&&(e.push(i.i,t.i,s.i),Ca(t),Ca(t.next),t=n=s),t=t.next}while(t!==n);return ks(t)}function q0(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&tm(a,o)){let l=Bd(a,o);a=ks(a,a.next),l=ks(l,l.next),Aa(a,e,t,i,s,r,0),Aa(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Y0(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Ud(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(em(c))}s.sort(Z0);for(let r=0;r<s.length;r++)t=J0(s[r],t);return t}function Z0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function J0(n,e){let t=K0(n,e);if(!t)return e;let i=Bd(t,n);return ks(i,i.next),ks(t,t.next)}function K0(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(vr(n,t))return t;do{if(vr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Fd(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let p=Math.abs(s-t.y)/(i-t.x);Ea(t,n)&&(p<h||p===h&&(t.x>a.x||t.x===a.x&&$0(a,t)))&&(a=t,h=p)}t=t.next}while(t!==o);return a}function $0(n,e){return zt(n.prev,n,e.prev)<0&&zt(e.next,n,n.next)<0}function j0(n,e,t,i){let s=n;do s.z===0&&(s.z=Ah(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Q0(s)}function Q0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Ah(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function em(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Fd(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function jr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Fd(n,e,t,i,s,r,a,o)}function tm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!nm(n,e)&&(Ea(n,e)&&Ea(e,n)&&im(n,e)&&(zt(n.prev,n,e.prev)||zt(n,e.prev,e))||vr(n,e)&&zt(n.prev,n,n.next)>0&&zt(e.prev,e,e.next)>0)}function zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function vr(n,e){return n.x===e.x&&n.y===e.y}function Od(n,e,t,i){let s=Wo(zt(n,e,t)),r=Wo(zt(n,e,i)),a=Wo(zt(t,i,n)),o=Wo(zt(t,i,e));return!!(s!==r&&a!==o||s===0&&Ho(n,t,e)||r===0&&Ho(n,i,e)||a===0&&Ho(t,n,i)||o===0&&Ho(t,e,i))}function Ho(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Wo(n){return n>0?1:n<0?-1:0}function nm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Od(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ea(n,e){return zt(n.prev,n,n.next)<0?zt(n,e,n.next)>=0&&zt(n,n.prev,e)>=0:zt(n,e,n.prev)<0||zt(n,n.next,e)<0}function im(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Bd(n,e){let t=Eh(n.i,n.x,n.y),i=Eh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function zu(n,e,t,i){let s=Eh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ca(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Eh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sm(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Ch=class{static triangulate(e,t,i=2){return V0(e,t,i)}},Ai=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Vu(e),Hu(i,e);let a=e.length;t.forEach(Vu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Hu(i,t[l]);let o=Ch.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Vu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Hu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ms=class n extends qt{constructor(e=new Vn([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:u-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:rm,w,M=!1,E,m,g,b;if(x){w=x.getSpacedPoints(h),M=!0,f=!1;let se=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(h,se),m=new U,g=new U,b=new U}f||(d=0,u=0,_=0,y=0);let P=o.extractPoints(c),A=P.shape,L=P.holes;!Ai.isClockWise(A)&&(A=A.reverse());for(let se=0,me=L.length;se<me;se++){let ue=L[se];Ai.isClockWise(ue)&&(L[se]=ue.reverse())}function N(se){let ue=10000000000000001e-36,De=se[0];for(let Te=1;Te<=se.length;Te++){let st=Te%se.length,He=se[st],ut=He.x-De.x,xt=He.y-De.y,bt=ut*ut+xt*xt,B=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(De.x),Math.abs(De.y)),Zt=ue*B*B;if(bt<=Zt){se.splice(st,1),Te--;continue}De=He}}N(A),L.forEach(N);let F=L.length,V=A;for(let se=0;se<F;se++){let me=L[se];A=A.concat(me)}function X(se,me,ue){return me||Ze("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(me,ue)}let z=A.length;function J(se,me,ue){let De,Te,st,He=se.x-me.x,ut=se.y-me.y,xt=ue.x-se.x,bt=ue.y-se.y,B=He*He+ut*ut,Zt=He*bt-ut*xt;if(Math.abs(Zt)>Number.EPSILON){let dt=Math.sqrt(B),Pt=Math.sqrt(xt*xt+bt*bt),de=me.x-ut/dt,Ht=me.y+He/dt,qe=ue.x-bt/Pt,et=ue.y+xt/Pt,R=((qe-de)*bt-(et-Ht)*xt)/(He*bt-ut*xt);De=de+He*R-se.x,Te=Ht+ut*R-se.y;let S=De*De+Te*Te;if(S<=2)return new he(De,Te);st=Math.sqrt(S/2)}else{let dt=!1;He>Number.EPSILON?xt>Number.EPSILON&&(dt=!0):He<-Number.EPSILON?xt<-Number.EPSILON&&(dt=!0):Math.sign(ut)===Math.sign(bt)&&(dt=!0),dt?(De=-ut,Te=He,st=Math.sqrt(B)):(De=He,Te=ut,st=Math.sqrt(B/2))}return new he(De/st,Te/st)}let K=[];for(let se=0,me=V.length,ue=me-1,De=se+1;se<me;se++,ue++,De++)ue===me&&(ue=0),De===me&&(De=0),K[se]=J(V[se],V[ue],V[De]);let Y=[],ce,_e=K.concat();for(let se=0,me=F;se<me;se++){let ue=L[se];ce=[];for(let De=0,Te=ue.length,st=Te-1,He=De+1;De<Te;De++,st++,He++)st===Te&&(st=0),He===Te&&(He=0),ce[De]=J(ue[De],ue[st],ue[He]);Y.push(ce),_e=_e.concat(ce)}let Ue;if(d===0)Ue=Ai.triangulateShape(V,L);else{let se=[],me=[];for(let ue=0;ue<d;ue++){let De=ue/d,Te=u*Math.cos(De*Math.PI/2),st=_*Math.sin(De*Math.PI/2)+y;for(let He=0,ut=V.length;He<ut;He++){let xt=X(V[He],K[He],st);Be(xt.x,xt.y,-Te),De===0&&se.push(xt)}for(let He=0,ut=F;He<ut;He++){let xt=L[He];ce=Y[He];let bt=[];for(let B=0,Zt=xt.length;B<Zt;B++){let dt=X(xt[B],ce[B],st);Be(dt.x,dt.y,-Te),De===0&&bt.push(dt)}De===0&&me.push(bt)}}Ue=Ai.triangulateShape(se,me)}let $=Ue.length,ye=_+y;for(let se=0;se<z;se++){let me=f?X(A[se],_e[se],ye):A[se];M?(g.copy(E.normals[0]).multiplyScalar(me.x),m.copy(E.binormals[0]).multiplyScalar(me.y),b.copy(w[0]).add(g).add(m),Be(b.x,b.y,b.z)):Be(me.x,me.y,0)}for(let se=1;se<=h;se++)for(let me=0;me<z;me++){let ue=f?X(A[me],_e[me],ye):A[me];M?(g.copy(E.normals[se]).multiplyScalar(ue.x),m.copy(E.binormals[se]).multiplyScalar(ue.y),b.copy(w[se]).add(g).add(m),Be(b.x,b.y,b.z)):Be(ue.x,ue.y,p/h*se)}for(let se=d-1;se>=0;se--){let me=se/d,ue=u*Math.cos(me*Math.PI/2),De=_*Math.sin(me*Math.PI/2)+y;for(let Te=0,st=V.length;Te<st;Te++){let He=X(V[Te],K[Te],De);Be(He.x,He.y,p+ue)}for(let Te=0,st=L.length;Te<st;Te++){let He=L[Te];ce=Y[Te];for(let ut=0,xt=He.length;ut<xt;ut++){let bt=X(He[ut],ce[ut],De);M?Be(bt.x,bt.y+w[h-1].y,w[h-1].x+ue):Be(bt.x,bt.y,p+ue)}}}Ae(),Ge();function Ae(){let se=s.length/3;if(f){let me=0,ue=z*me;for(let De=0;De<$;De++){let Te=Ue[De];Rt(Te[2]+ue,Te[1]+ue,Te[0]+ue)}me=h+d*2,ue=z*me;for(let De=0;De<$;De++){let Te=Ue[De];Rt(Te[0]+ue,Te[1]+ue,Te[2]+ue)}}else{for(let me=0;me<$;me++){let ue=Ue[me];Rt(ue[2],ue[1],ue[0])}for(let me=0;me<$;me++){let ue=Ue[me];Rt(ue[0]+z*h,ue[1]+z*h,ue[2]+z*h)}}i.addGroup(se,s.length/3-se,0)}function Ge(){let se=s.length/3,me=0;Se(V,me),me+=V.length;for(let ue=0,De=L.length;ue<De;ue++){let Te=L[ue];Se(Te,me),me+=Te.length}i.addGroup(se,s.length/3-se,1)}function Se(se,me){let ue=se.length;for(;--ue>=0;){let De=ue,Te=ue-1;Te<0&&(Te=se.length-1);for(let st=0,He=h+d*2;st<He;st++){let ut=z*st,xt=z*(st+1),bt=me+De+ut,B=me+Te+ut,Zt=me+Te+xt,dt=me+De+xt;We(bt,B,Zt,dt)}}}function Be(se,me,ue){l.push(se),l.push(me),l.push(ue)}function Rt(se,me,ue){ot(se),ot(me),ot(ue);let De=s.length/3,Te=v.generateTopUV(i,s,De-3,De-2,De-1);gt(Te[0]),gt(Te[1]),gt(Te[2])}function We(se,me,ue,De){ot(se),ot(me),ot(De),ot(me),ot(ue),ot(De);let Te=s.length/3,st=v.generateSideWallUV(i,s,Te-6,Te-3,Te-2,Te-1);gt(st[0]),gt(st[1]),gt(st[3]),gt(st[1]),gt(st[2]),gt(st[3])}function ot(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function gt(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return am(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new wh[s.type]().fromJSON(s)),new n(i,e.options)}},rm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new he(r,a),new he(o,l),new he(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],p=e[i*3+2],f=e[s*3],u=e[s*3+1],_=e[s*3+2],y=e[r*3],d=e[r*3+1],x=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new he(a,1-l),new he(c,1-p),new he(f,1-_),new he(y,1-x)]:[new he(o,1-l),new he(h,1-p),new he(u,1-_),new he(d,1-x)]}};function am(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ra=class n extends qt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ft(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,p=new U,f=new he,u=new U,_=new U,y=new U,d=0,x=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:d=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,u.x=x*1,u.y=-d,u.z=x*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:d=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,u.x=x*1,u.y=-d,u.z=x*0,_.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(_)}for(let v=0;v<=t;v++){let w=i+v*h*s,M=Math.sin(w),E=Math.cos(w);for(let m=0;m<=e.length-1;m++){p.x=e[m].x*M,p.y=e[m].y,p.z=e[m].x*E,a.push(p.x,p.y,p.z),f.x=v/t,f.y=m/(e.length-1),o.push(f.x,f.y);let g=l[3*m+0]*M,b=l[3*m+1],P=l[3*m+0]*E;c.push(g,b,P)}}for(let v=0;v<t;v++)for(let w=0;w<e.length-1;w++){let M=w+v*e.length,E=M,m=M+e.length,g=M+e.length+1,b=M+1;r.push(E,m,b),r.push(g,b,m)}this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("uv",new rt(o,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Pa=class n extends va{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},at=class n extends qt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,p=e/o,f=t/l,u=[],_=[],y=[],d=[];for(let x=0;x<h;x++){let v=x*f-a;for(let w=0;w<c;w++){let M=w*p-r;_.push(M,-v,0),y.push(0,0,1),d.push(w/o),d.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let w=v+c*x,M=v+c*(x+1),E=v+1+c*(x+1),m=v+1+c*x;u.push(w,M,m),u.push(M,E,m)}this.setIndex(u),this.setAttribute("position",new rt(_,3)),this.setAttribute("normal",new rt(y,3)),this.setAttribute("uv",new rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ii=class n extends qt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],p=e,f=(t-e)/s,u=new U,_=new he;for(let y=0;y<=s;y++){for(let d=0;d<=i;d++){let x=r+d/i*a;u.x=p*Math.cos(x),u.y=p*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),_.x=(u.x/t+1)/2,_.y=(u.y/t+1)/2,h.push(_.x,_.y)}p+=f}for(let y=0;y<s;y++){let d=y*(i+1);for(let x=0;x<i;x++){let v=x+d,w=v,M=v+i+1,E=v+i+2,m=v+1;o.push(w,M,m),o.push(M,E,m)}}this.setIndex(o),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Gs=class n extends qt{constructor(e=new Vn([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(r,3)),this.setAttribute("uv",new rt(a,2));function c(h){let p=s.length/3,f=h.extractPoints(t),u=f.shape,_=f.holes;Ai.isClockWise(u)===!1&&(u=u.reverse());for(let d=0,x=_.length;d<x;d++){let v=_[d];Ai.isClockWise(v)===!0&&(_[d]=v.reverse())}let y=Ai.triangulateShape(u,_);for(let d=0,x=_.length;d<x;d++){let v=_[d];u=u.concat(v)}for(let d=0,x=u.length;d<x;d++){let v=u[d];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let d=0,x=y.length;d<x;d++){let v=y[d],w=v[0]+p,M=v[1]+p,E=v[2]+p;i.push(w,M,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return om(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function om(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Ye=class n extends qt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new U,f=new U,u=[],_=[],y=[],d=[];for(let x=0;x<=i;x++){let v=[],w=x/i,M=a+w*o,E=e*Math.cos(M),m=Math.sqrt(e*e-E*E),g=0;x===0&&a===0?g=.5/t:x===i&&l===Math.PI&&(g=-.5/t);for(let b=0;b<=t;b++){let P=b/t,A=s+P*r;p.x=-m*Math.cos(A),p.y=E,p.z=m*Math.sin(A),_.push(p.x,p.y,p.z),f.copy(p).normalize(),y.push(f.x,f.y,f.z),d.push(P+g,1-w),v.push(c++)}h.push(v)}for(let x=0;x<i;x++)for(let v=0;v<t;v++){let w=h[x][v+1],M=h[x][v],E=h[x+1][v],m=h[x+1][v+1];(x!==0||a>0)&&u.push(w,M,m),(x!==i-1||l<Math.PI)&&u.push(M,E,m)}this.setIndex(u),this.setAttribute("position",new rt(_,3)),this.setAttribute("normal",new rt(y,3)),this.setAttribute("uv",new rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ct=class n extends qt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],p=[],f=new U,u=new U,_=new U;for(let y=0;y<=i;y++){let d=a+y/i*o;for(let x=0;x<=s;x++){let v=x/s*r;u.x=(e+t*Math.cos(d))*Math.cos(v),u.y=(e+t*Math.cos(d))*Math.sin(v),u.z=t*Math.sin(d),c.push(u.x,u.y,u.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),_.subVectors(u,f).normalize(),h.push(_.x,_.y,_.z),p.push(x/s),p.push(y/i)}}for(let y=1;y<=i;y++)for(let d=1;d<=s;d++){let x=(s+1)*y+d-1,v=(s+1)*(y-1)+d-1,w=(s+1)*(y-1)+d,M=(s+1)*y+d;l.push(x,v,M),l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function qs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Wu(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Wu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function yn(n){let e={};for(let t=0;t<n.length;t++){let i=qs(n[t]);for(let s in i)e[s]=i[s]}return e}function Wu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function lm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function of(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var kd={clone:qs,merge:yn},cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=lm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new tt().setHex(s.value);break;case"v2":this.uniforms[i].value=new he().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(s.value);break;case"m3":this.uniforms[i].value=new it().fromArray(s.value);break;case"m4":this.uniforms[i].value=new mt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xl=class extends Hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rn=class extends ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mc,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var _l=class extends ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yl=class extends ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Xo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var gs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vl=class extends gs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mh,endingEnd:Mh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bh:r=e,o=2*t-i;break;case Sh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bh:a=e,l=2*i-t;break;case Sh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,u=this._weightNext,_=(i-t)/(s-t),y=_*_,d=y*_,x=-f*d+2*f*y-f*_,v=(1+f)*d+(-1.5-2*f)*y+(-.5+f)*_+1,w=(-1-u)*d+(1.5+u)*y+.5*_,M=u*d-u*y;for(let E=0;E!==o;++E)r[E]=x*a[h+E]+v*a[c+E]+w*a[l+E]+M*a[p+E];return r}},Ml=class extends gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),p=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*p+a[l+f]*h;return r}},bl=class extends gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sl=class extends gs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let _=(i-t)/(s-t),y=1-_;for(let d=0;d!==o;++d)r[d]=a[c+d]*y+a[l+d]*_;return r}let f=o*2,u=e-1;for(let _=0;_!==o;++_){let y=a[c+_],d=a[l+_],x=u*f+_*2,v=p[x],w=p[x+1],M=e*f+_*2,E=h[M],m=h[M+1],g=um(i,t,v,E,s);r[_]=Gd(g,y,w,m,d)}return r}};function Gd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function fm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function um(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Gd(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=fm(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Wn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lr(t,this.TimeBufferType),this.values=lr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:lr(e.times,Array),values:lr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Xo(e.settings)&&(i.settings={inTangents:lr(e.settings.inTangents,Array),outTangents:lr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ta:t=this.InterpolantFactoryMethodDiscrete;break;case rl:t=this.InterpolantFactoryMethodLinear;break;case Jo:t=this.InterpolantFactoryMethodSmooth;break;case vh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return rl;case this.InterpolantFactoryMethodSmooth:return Jo;case this.InterpolantFactoryMethodBezier:return vh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Xo(this.settings)&&(Xu(this.settings.inTangents,e),Xu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Xo(this.settings)&&(qu(this.settings.inTangents,e),qu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&f0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Jo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,f=p-i,u=p+i;for(let _=0;_!==i;++_){let y=t[p+_];if(y!==t[f+_]||y!==t[u+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,f=a*i;for(let u=0;u!==i;++u)t[f+u]=t[p+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function qu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=rl;var xs=class extends Wn{constructor(e,t,i){super(e,t,i)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=ta;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends Wn{constructor(e,t,i,s){super(e,t,i,s)}};Tl.prototype.ValueTypeName="color";var wl=class extends Wn{constructor(e,t,i,s){super(e,t,i,s)}};wl.prototype.ValueTypeName="number";var Al=class extends gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ia=class extends Wn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Al(this.times,this.values,this.getValueSize(),e)}};Ia.prototype.ValueTypeName="quaternion";Ia.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Wn{constructor(e,t,i){super(e,t,i)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=ta;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends Wn{constructor(e,t,i,s){super(e,t,i,s)}};El.prototype.ValueTypeName="vector";var Cl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){let u=c[p],_=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zd=new Cl,Rl=class{constructor(e){this.manager=e!==void 0?e:zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mr=class extends Cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},La=class extends Mr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yh=new mt,Yu=new U,Zu=new U,Da=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yu),Zu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){yh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(yh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===dr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(yh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qo=new U,Yo=new kn,Si=new U,Na=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qo,Yo,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Yo,Si.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(qo,Yo,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Yo,Si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ds=new U,Ju=new he,Ku=new he,_n=class extends Na{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=al*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return al*2*Math.atan(Math.tan(Yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,Ju,Ku),t.subVectors(Ku,Ju)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Rh=class extends Da{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0}},ci=class extends Mr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ua=class extends Na{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ph=class extends Da{constructor(){super(new Ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fa=class extends Mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new Ph}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var cr=-90,hr=1,br=class extends Cn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(cr,hr,e,t);s.layers=this.layers,this.add(s);let r=new _n(cr,hr,e,t);r.layers=this.layers,this.add(r);let a=new _n(cr,hr,e,t);a.layers=this.layers,this.add(a);let o=new _n(cr,hr,e,t);o.layers=this.layers,this.add(o);let l=new _n(cr,hr,e,t);l.layers=this.layers,this.add(l);let c=new _n(cr,hr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,f,u),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Pl=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var lf="\\[\\]\\.:\\/",dm=new RegExp("["+lf+"]","g"),cf="[^"+lf+"]",pm="[^"+lf.replace("\\.","")+"]",mm=/((?:WC+[\/:])*)/.source.replace("WC",cf),gm=/(WCOD+)?/.source.replace("WCOD",pm),xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cf),_m=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cf),ym=new RegExp("^"+mm+gm+xm+_m+"$"),vm=["material","materials","bones","map"],Zo=["__proto__","constructor","prototype"],Ih=class{constructor(e,t,i){let s=i||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dm,"")}static parseTrackName(e){let t=ym.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);vm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zo.includes(i)||Zo.includes(t.objectIndex)||Zo.includes(s)||Zo.includes(r)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Ih;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kv=new Float32Array(1);var Lh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function hf(n,e,t,i){let s=Mm(i);switch(t){case $h:return n*e;case Ul:return n*e/s.components*s.byteLength;case Fl:return n*e/s.components*s.byteLength;case Ms:return n*e*2/s.components*s.byteLength;case Ol:return n*e*2/s.components*s.byteLength;case jh:return n*e*3/s.components*s.byteLength;case ui:return n*e*4/s.components*s.byteLength;case Bl:return n*e*4/s.components*s.byteLength;case Ga:case za:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Va:case Ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gl:case Vl:return Math.max(n,16)*Math.max(e,8)/4;case kl:case zl:return Math.max(n,8)*Math.max(e,8)/2;case Hl:case Wl:case ql:case Yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xl:case Wa:case Zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case $l:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ec:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case tc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case nc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ic:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case sc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case rc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ac:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case oc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case lc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case cc:case hc:case fc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case uc:case dc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Xa:case pc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mm(n){switch(n){case Dn:case Yh:return{byteLength:1,components:1};case Ar:case Zh:case fi:return{byteLength:2,components:1};case Dl:case Nl:return{byteLength:2,components:4};case hi:case Ll:case Xn:return{byteLength:4,components:1};case Jh:case Kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function cp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Sm(n){let e=new WeakMap;function t(l,c){let h=l.array,p=l.usage,f=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,p),l.onUploadCallback();let _;if(h instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=n.HALF_FLOAT;else if(h instanceof Uint16Array)_=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=n.SHORT;else if(h instanceof Uint32Array)_=n.UNSIGNED_INT;else if(h instanceof Int32Array)_=n.INT;else if(h instanceof Int8Array)_=n.BYTE;else if(h instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let p=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,p);else{f.sort(s);let u=0;for(let _=1;_<f.length;_++){let y=f[u],d=f[_];d.start<=y.start+y.count+1?y.count=Math.max(y.count,d.start+d.count-y.start):(++u,f[u]=d)}f.length=u+1;for(let _=0,y=f.length;_<y;_++){let d=f[_];n.bufferSubData(h,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,Dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Om=`#ifdef USE_IRIDESCENCE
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
#endif`,Bm=`#ifdef USE_BUMPMAP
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ym=`#define PI 3.141592653589793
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
} // validated`,Zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mg=`#ifdef USE_ANISOTROPY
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
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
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
#endif`,Mg=`uniform sampler2D dfgLUT;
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
}`,bg=`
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dg=`#if defined( USE_POINTS_UV )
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
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Og=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`#ifdef USE_MORPHTARGETS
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
#endif`,Gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,Yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lx=`float getShadowMask() {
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
}`,cx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hx=`#ifdef USE_SKINNING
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
#endif`,fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,dx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tx=`uniform sampler2D t2D;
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`uniform float backgroundBlurriness;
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`#include <common>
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
}`,Px=`#if DEPTH_PACKING == 3200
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
}`,Ix=`#define DISTANCE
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
}`,Lx=`#define DISTANCE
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ux=`uniform float scale;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Bx=`uniform vec3 diffuse;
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
}`,kx=`#define LAMBERT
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
}`,Gx=`#define LAMBERT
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
}`,zx=`#define MATCAP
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
}`,Vx=`#define MATCAP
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
}`,Hx=`#define NORMAL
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
}`,Wx=`#define NORMAL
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
}`,Xx=`#define PHONG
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
}`,qx=`#define PHONG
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
}`,Yx=`#define STANDARD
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
}`,Zx=`#define STANDARD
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
}`,Jx=`#define TOON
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
}`,Kx=`#define TOON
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
}`,$x=`uniform float size;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,e1=`uniform vec3 color;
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
}`,t1=`uniform float rotation;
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
}`,n1=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Tm,alphahash_pars_fragment:wm,alphamap_fragment:Am,alphamap_pars_fragment:Em,alphatest_fragment:Cm,alphatest_pars_fragment:Rm,aomap_fragment:Pm,aomap_pars_fragment:Im,batching_pars_vertex:Lm,batching_vertex:Dm,begin_vertex:Nm,beginnormal_vertex:Um,bsdfs:Fm,iridescence_fragment:Om,bumpmap_pars_fragment:Bm,clipping_planes_fragment:km,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:zm,clipping_planes_vertex:Vm,color_fragment:Hm,color_pars_fragment:Wm,color_pars_vertex:Xm,color_vertex:qm,common:Ym,defaultnormal_vertex:Zm,displacementmap_pars_vertex:Jm,displacementmap_vertex:Km,emissivemap_fragment:$m,emissivemap_pars_fragment:jm,colorspace_fragment:Qm,colorspace_pars_fragment:eg,envmap_fragment:tg,envmap_common_pars_fragment:ng,envmap_pars_fragment:ig,envmap_pars_vertex:sg,envmap_physical_pars_fragment:mg,envmap_vertex:rg,fog_vertex:ag,fog_pars_vertex:og,fog_fragment:lg,fog_pars_fragment:cg,gradientmap_pars_fragment:hg,lightmap_pars_fragment:fg,lights_lambert_fragment:ug,lights_lambert_pars_fragment:dg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:xg,lights_phong_fragment:_g,lights_phong_pars_fragment:yg,lights_physical_fragment:vg,lights_physical_pars_fragment:Mg,lights_fragment_begin:bg,lights_fragment_maps:Sg,lights_fragment_end:Tg,lightprobes_pars_fragment:wg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Eg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Rg,map_fragment:Pg,map_pars_fragment:Ig,map_particle_fragment:Lg,map_particle_pars_fragment:Dg,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Fg,morphcolor_vertex:Og,morphnormal_vertex:Bg,morphtarget_pars_vertex:kg,morphtarget_vertex:Gg,normal_fragment_begin:zg,normal_fragment_maps:Vg,normal_pars_fragment:Hg,normal_pars_vertex:Wg,normal_vertex:Xg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Yg,clearcoat_normal_fragment_maps:Zg,clearcoat_pars_fragment:Jg,iridescence_pars_fragment:Kg,opaque_fragment:$g,packing:jg,premultiplied_alpha_fragment:Qg,project_vertex:ex,dithering_fragment:tx,dithering_pars_fragment:nx,roughnessmap_fragment:ix,roughnessmap_pars_fragment:sx,shadowmap_pars_fragment:rx,shadowmap_pars_vertex:ax,shadowmap_vertex:ox,shadowmask_pars_fragment:lx,skinbase_vertex:cx,skinning_pars_vertex:hx,skinning_vertex:fx,skinnormal_vertex:ux,specularmap_fragment:dx,specularmap_pars_fragment:px,tonemapping_fragment:mx,tonemapping_pars_fragment:gx,transmission_fragment:xx,transmission_pars_fragment:_x,uv_pars_fragment:yx,uv_pars_vertex:vx,uv_vertex:Mx,worldpos_vertex:bx,background_vert:Sx,background_frag:Tx,backgroundCube_vert:wx,backgroundCube_frag:Ax,cube_vert:Ex,cube_frag:Cx,depth_vert:Rx,depth_frag:Px,distance_vert:Ix,distance_frag:Lx,equirect_vert:Dx,equirect_frag:Nx,linedashed_vert:Ux,linedashed_frag:Fx,meshbasic_vert:Ox,meshbasic_frag:Bx,meshlambert_vert:kx,meshlambert_frag:Gx,meshmatcap_vert:zx,meshmatcap_frag:Vx,meshnormal_vert:Hx,meshnormal_frag:Wx,meshphong_vert:Xx,meshphong_frag:qx,meshphysical_vert:Yx,meshphysical_frag:Zx,meshtoon_vert:Jx,meshtoon_frag:Kx,points_vert:$x,points_frag:jx,shadow_vert:Qx,shadow_frag:e1,sprite_vert:t1,sprite_frag:n1},Za=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ga(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:Vs});r.uniforms.tEquirect.value=t;let a=new I(s,r),o=t.minFilter;return t.minFilter===Ws&&(t.minFilter=An),new br(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},yc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new br(1,10,null),this._boxMesh=new I(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===es||e.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vc(n,e,t){return new Za(n,{minFilter:Ws,generateMipmaps:e,type:fi,colorSpace:na,depthBuffer:t})}function Rr(n,e,t){return new Hn({name:n,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:hn,blending:Vs,depthTest:!1,depthWrite:!1})}function Vd(n){return Rr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hd(n){return Rr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var i1=256,Wd=256,s1=512,df=class{constructor(e){this._cubeMapGenerator=new yc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(gc(6/r),16),i1),o=Math.min(2*a,Wd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=vc(a,!1,!1),i.texture.minFilter=An);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=r1());let f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(p.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===es||e.mapping===vs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(gc(s),Wd),s1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function r1(){return Rr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pe={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Fi={basic:{uniforms:yn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:yn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:yn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:yn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:yn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:yn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:yn([Pe.points,Pe.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:yn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:yn([Pe.common,Pe.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:yn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:yn([Pe.sprite,Pe.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:yn([Pe.common,Pe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:yn([Pe.lights,Pe.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Fi.physical={uniforms:yn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var xc={r:0,b:0,g:0},a1=new mt,hp=new it;hp.set(-1,0,0,0,1,0,0,0,1);function o1(n,e,t,i,s,r){let a=new tt(0),o=s===!0?0:1,l,c,h=null,p=0,f=null,u=new WeakMap,_=null;function y(E){let m=E.isScene===!0?E.background:null;if(m&&m.isTexture){let g=m.mapping;(g===es||g===vs||g===Ba||g===ka)&&E.backgroundBlurriness>0&&m.isPMREMTexture===!1?m=d(E):m=e.get(m)}return m}function d(E){let m=E.background,g=u.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},u.set(E,g));let b=E.backgroundBlurriness;if(g.texture!==m||g.version!==m.pmremVersion||g.blurriness!==b){let P=m.image;if(!(P&&(m.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;_===null&&(_=new df(n)),g.renderTarget=_.fromTexture(m,b,g.renderTarget),g.texture!==m&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),m.addEventListener("dispose",g.onTextureDispose),g.texture=m),g.version=m.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function x(E){let m=!1,g=y(E);g===null?w(a,o):g&&g.isColor&&(w(g,1),m=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||m)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(E,m){let g=y(m);g&&g.isCubeTexture?(c===void 0&&(c=new I(new cn(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:qs(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(a1.makeRotationFromEuler(m.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hp),c.material.toneMapped=yt.getTransfer(g.colorSpace)!==wt,(h!==g||p!==g.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,p=g.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new I(new at(2,2),new Hn({name:"BackgroundMaterial",uniforms:qs(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=yt.getTransfer(g.colorSpace)!==wt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||p!==g.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,p=g.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function w(E,m){E.getRGB(xc,of(n)),t.buffers.color.setClear(xc.r,xc.g,xc.b,m,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(E,m=1){a.set(E),o=m,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,w(a,o)},render:x,addToRenderList:v,dispose:M}}function l1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(L,k,N,F,V){let X=!1,z=p(L,F,N,k);r!==z&&(r=z,c(r.object)),X=u(L,F,N,V),X&&_(L,F,N,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(L,k,N,F),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function p(L,k,N,F){let V=F.wireframe===!0,X=i[k.id];X===void 0&&(X={},i[k.id]=X);let z=L.isInstancedMesh===!0?L.id:0,J=X[z];J===void 0&&(J={},X[z]=J);let K=J[N.id];K===void 0&&(K={},J[N.id]=K);let Y=K[V];return Y===void 0&&(Y=f(l()),K[V]=Y),Y}function f(L){let k=[],N=[],F=[];for(let V=0;V<t;V++)k[V]=0,N[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:N,attributeDivisors:F,object:L,attributes:{},index:null}}function u(L,k,N,F){let V=r.attributes,X=k.attributes,z=0,J=N.getAttributes();for(let K in J)if(J[K].location>=0){let ce=V[K],_e=X[K];if(_e===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(_e=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(_e=L.instanceColor)),ce===void 0||ce.attribute!==_e||_e&&ce.data!==_e.data)return!0;z++}return r.attributesNum!==z||r.index!==F}function _(L,k,N,F){let V={},X=k.attributes,z=0,J=N.getAttributes();for(let K in J)if(J[K].location>=0){let ce=X[K];ce===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(ce=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(ce=L.instanceColor));let _e={};_e.attribute=ce,ce&&ce.data&&(_e.data=ce.data),V[K]=_e,z++}r.attributes=V,r.attributesNum=z,r.index=F}function y(){let L=r.newAttributes;for(let k=0,N=L.length;k<N;k++)L[k]=0}function d(L){x(L,0)}function x(L,k){let N=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;N[L]=1,F[L]===0&&(n.enableVertexAttribArray(L),F[L]=1),V[L]!==k&&(n.vertexAttribDivisor(L,k),V[L]=k)}function v(){let L=r.newAttributes,k=r.enabledAttributes;for(let N=0,F=k.length;N<F;N++)k[N]!==L[N]&&(n.disableVertexAttribArray(N),k[N]=0)}function w(L,k,N,F,V,X,z){z===!0?n.vertexAttribIPointer(L,k,N,V,X):n.vertexAttribPointer(L,k,N,F,V,X)}function M(L,k,N,F){y();let V=F.attributes,X=N.getAttributes(),z=k.defaultAttributeValues;for(let J in X){let K=X[J];if(K.location>=0){let Y=V[J];if(Y===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),Y!==void 0){let ce=Y.normalized,_e=Y.itemSize,Ue=e.get(Y);if(Ue===void 0)continue;let $=Ue.buffer,ye=Ue.type,Ae=Ue.bytesPerElement,Ge=ye===n.INT||ye===n.UNSIGNED_INT||Y.gpuType===Ll;if(Y.isInterleavedBufferAttribute){let Se=Y.data,Be=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,Rt=Y.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let We=0;We<K.locationSize;We++)x(K.location+We,Se.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let We=0;We<K.locationSize;We++)d(K.location+We);n.bindBuffer(n.ARRAY_BUFFER,$);for(let We=0;We<K.locationSize;We++)w(K.location+We,_e/K.locationSize,ye,ce,Be*Ae,(Rt+_e/K.locationSize*We)*Ae,Ge)}else{if(Y.isInstancedBufferAttribute){for(let Se=0;Se<K.locationSize;Se++)x(K.location+Se,Y.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Se=0;Se<K.locationSize;Se++)d(K.location+Se);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Se=0;Se<K.locationSize;Se++)w(K.location+Se,_e/K.locationSize,ye,ce,_e*Ae,_e/K.locationSize*Se*Ae,Ge)}}else if(z!==void 0){let ce=z[J];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(K.location,ce);break;case 3:n.vertexAttrib3fv(K.location,ce);break;case 4:n.vertexAttrib4fv(K.location,ce);break;default:n.vertexAttrib1fv(K.location,ce)}}}}v()}function E(){P();for(let L in i){let k=i[L];for(let N in k){let F=k[N];for(let V in F){let X=F[V];for(let z in X)h(X[z].object),delete X[z];delete F[V]}}delete i[L]}}function m(L){if(i[L.id]===void 0)return;let k=i[L.id];for(let N in k){let F=k[N];for(let V in F){let X=F[V];for(let z in X)h(X[z].object),delete X[z];delete F[V]}}delete i[L.id]}function g(L){for(let k in i){let N=i[k];for(let F in N){let V=N[F];if(V[L.id]===void 0)continue;let X=V[L.id];for(let z in X)h(X[z].object),delete X[z];delete V[L.id]}}}function b(L){for(let k in i){let N=i[k],F=L.isInstancedMesh===!0?L.id:0,V=N[F];if(V!==void 0){for(let X in V){let z=V[X];for(let J in z)h(z[J].object),delete z[J];delete V[X]}delete N[F],Object.keys(N).length===0&&delete i[k]}}}function P(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:m,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:d,disableUnusedAttributes:v}}function c1(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function h1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==ui&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Dn&&g!==Xn&&!b&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),m=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:d,maxAttributes:x,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:M,maxSamples:E,samples:m}}function f1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ai,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let u=p.length!==0||f||i!==0||s;return s=f,i=p.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=h(p,f,0)},this.setState=function(p,f,u){let _=p.clippingPlanes,y=p.clipIntersection,d=p.clipShadows,x=n.get(p);if(!s||_===null||_.length===0||r&&!d)r?h(null):c();else{let v=r?0:i,w=v*4,M=x.clippingState||null;l.value=M,M=h(_,f,w,u);for(let E=0;E!==w;++E)M[E]=t[E];x.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,f,u,_){let y=p!==null?p.length:0,d=null;if(y!==0){if(d=l.value,_!==!0||d===null){let x=u+y*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(d===null||d.length<x)&&(d=new Float32Array(x));for(let w=0,M=u;w!==y;++w,M+=4)a.copy(p[w]).applyMatrix4(v,o),a.normal.toArray(d,M),d[M+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,d}}var Xd=256,u1=3,d1=20,fp=256,up=16,p1=3,m1=new U,g1=new tt,Mc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=m1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,_=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(g1));let d=new br(i,s,h);return d.position.copy(o),d.update(l,e),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=_,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xd,gc(e))}_fromTexture(e,t){e.mapping===es||e.mapping===vs?this._setSize(e.image.length===0?Xd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=vc(e,!1,!1),i=Math.log2(e)-u1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=vc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=x1(),this._integrationMaterial=_1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/up);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-p1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(fp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=y1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function x1(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fp}u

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
	`)}function _1(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:up}},`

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
	`)}function y1(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d1}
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
	`)}function v1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Ba||u===ka)if(e.has(f)){let _=e.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let y=new Za(_.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,_=u===Ba||u===ka,y=u===es||u===vs;if(_||y){let d=t.get(f),x=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new Mc(n)),d=_?i.fromEquirectangular(f,d):i.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),d.texture;if(d!==void 0)return d.texture;{let v=f.image;return _&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new Mc(n)),d=_?i.fromEquirectangular(f):i.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function o(f,u){return u===Ba?f.mapping=es:u===ka&&(f.mapping=vs),f}function l(f){let u=0,_=6;for(let y=0;y<_;y++)f[y]!==void 0&&u++;return u===_}function c(f){let u=f.target;u.removeEventListener("dispose",c);let _=e.get(u);_!==void 0&&(e.delete(u),_.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let _=t.get(u);_!==void 0&&(t.delete(u),_.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function M1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&wi("WebGLRenderer: "+i+" extension not supported."),s}}}function b1(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let d in _.attributes)e.remove(_.attributes[d]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(e.remove(y),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(_){let y=_.attributes;for(let d in y)e.update(y[d],n.ARRAY_BUFFER)}function p(_){let y=_.index,d=_.attributes.position,x=0;if(d===void 0)return;let v=y!==null?y.count:d.count-1,w=d.count>=65535?fa:ha,M=new w(Math.ceil(v/3)*6,1),E=M.array;if(y!==null){let g=y.array;x=y.version;for(let b=0,P=0;b<v;b+=3){let A=g[b+0],L=g[b+1],k=g[b+2];E[P++]=A,E[P++]=L,E[P++]=L,E[P++]=k,E[P++]=k,E[P++]=A}}else{x=d.version;for(let g=0,b=0;g<v;g+=3){let P=g+0,A=g+1,L=g+2;E[b++]=P,E[b++]=A,E[b++]=A,E[b++]=L,E[b++]=L,E[b++]=P}}M.version=x;let m=r.get(_);m&&e.remove(m),r.set(_,M)}function f(_){let y=r.get(_);if(y){let d=_.index;d!==null&&y.version<d.version&&p(_)}else p(_);return r.get(_)}function u(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function S1(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){n.drawElements(i,f,r,p*a),t.update(f,i,1)}function c(p,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,p*a,u),t.update(f,i,u))}function h(p,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,u);let y=0;for(let d=0;d<u;d++)y+=f[d];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function T1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function w1(n,e,t){let i=new WeakMap,s=new Ut;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==p){let P=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;u===!0&&(w=1),_===!0&&(w=2),y===!0&&(w=3);let M=o.attributes.position.count*w,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let m=new Float32Array(M*E*4*p),g=new ra(m,M,E,p);g.type=Xn,g.needsUpdate=!0;let b=w*4;for(let A=0;A<p;A++){let L=d[A],k=x[A],N=v[A],F=M*E*4*A;for(let V=0;V<L.count;V++){let X=V*b;u===!0&&(s.fromBufferAttribute(L,V),m[F+X+0]=s.x,m[F+X+1]=s.y,m[F+X+2]=s.z,m[F+X+3]=0),_===!0&&(s.fromBufferAttribute(k,V),m[F+X+4]=s.x,m[F+X+5]=s.y,m[F+X+6]=s.z,m[F+X+7]=0),y===!0&&(s.fromBufferAttribute(N,V),m[F+X+8]=s.x,m[F+X+9]=s.y,m[F+X+10]=s.z,m[F+X+11]=N.itemSize===4?s.w:1)}}f={count:p,texture:g,size:new he(M,E)},i.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let _=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function A1(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,f=e.get(c,p);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var E1={[kh]:"LINEAR_TONE_MAPPING",[Gh]:"REINHARD_TONE_MAPPING",[zh]:"CINEON_TONE_MAPPING",[Oa]:"ACES_FILMIC_TONE_MAPPING",[Hh]:"AGX_TONE_MAPPING",[Wh]:"NEUTRAL_TONE_MAPPING",[Vh]:"CUSTOM_TONE_MAPPING"};function C1(n,e,t,i,s,r){let a=new Gn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new qt;h.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rt([0,2,0,0,2,0],2));let p=new xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new I(h,p),u=new Ua(-1,1,1,-1,0,1),_=null,y=null,d=!1,x,v=null,w=[],M=!1,E=performance.now();this.setSize=function(m,g){a.setSize(m,g),o!==null&&o.setSize(m,g),l!==null&&l.setSize(m,g);for(let b=0;b<w.length;b++){let P=w[b];P.setSize&&P.setSize(m,g)}},this.setEffects=function(m){w=m,M=w.length>0&&w[0].isRenderPass===!0;let g=a.width,b=a.height;w.length>0&&o===null&&(o=new Gn(g,b,{type:fi,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(g,b,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(A=>A.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Qi(g,b),r===!0&&(c.format=Ni,c.type=Xs)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let A=0;A<w.length;A++){let L=w[A];L.setSize&&L.setSize(g,b),P&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(m,g){if(d||m.toneMapping===Di&&w.length===0)return!1;if(v=g,g!==null){let b=g.width,P=g.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return M===!1&&m.setRenderTarget(a),x=m.toneMapping,m.toneMapping=Di,!0},this.hasRenderPass=function(){return M},this.end=function(m){m.toneMapping=x,d=!0;let g=performance.now(),b=(g-E)/1e3;E=g;let P=a,A=o;for(let L=0;L<w.length;L++){let k=w[L];k.enabled!==!1&&(k.render(m,A,P,b),k.needsSwap!==!1&&(P=A,A=A===o?l:o))}if(_!==m.outputColorSpace||y!==m.toneMapping){_=m.outputColorSpace,y=m.toneMapping,p.defines={},yt.getTransfer(_)===wt&&(p.defines.SRGB_TRANSFER="");let L=E1[y];L&&(p.defines[L]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=P.texture,m.setRenderTarget(v),m.render(f,u),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var dp=new En,pp=new Qi(1,1),mp=new _a(1),gp=new ra,xp=new cl,_p=new ga,qd=[],Yd=[],Zd=new Float32Array(16),Jd=new Float32Array(9),Kd=new Float32Array(4);function Pr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=qd[s];if(r===void 0&&(r=new Float32Array(s),qd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Sc(n,e){let t=Yd[e];t===void 0&&(t=new Int32Array(e),Yd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function R1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function P1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function I1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function L1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function D1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Kd.set(i),n.uniformMatrix2fv(this.addr,!1,Kd),tn(t,i)}}function N1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Jd.set(i),n.uniformMatrix3fv(this.addr,!1,Jd),tn(t,i)}}function U1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Zd.set(i),n.uniformMatrix4fv(this.addr,!1,Zd),tn(t,i)}}function F1(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function O1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function B1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function k1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function G1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function V1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function H1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function Tc(n){return n.version===0&&(n.compareFunction=tf,n.needsUpdate=!0),n}function W1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Tc(pp):r=dp,t.setTexture2D(e||r,s)}function X1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||xp,s)}function q1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Tc(mp):r=_p,t.setTextureCube(e||r,s)}function Y1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||gp,s)}function Z1(n){switch(n){case 5126:return R1;case 35664:return P1;case 35665:return I1;case 35666:return L1;case 35674:return D1;case 35675:return N1;case 35676:return U1;case 5124:case 35670:return F1;case 35667:case 35671:return O1;case 35668:case 35672:return B1;case 35669:case 35673:return k1;case 5125:return G1;case 36294:return z1;case 36295:return V1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return Y1}}function J1(n,e){n.uniform1fv(this.addr,e)}function K1(n,e){let t=Pr(e,this.size,2);n.uniform2fv(this.addr,t)}function $1(n,e){let t=Pr(e,this.size,3);n.uniform3fv(this.addr,t)}function j1(n,e){let t=Pr(e,this.size,4);n.uniform4fv(this.addr,t)}function Q1(n,e){let t=Pr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function e_(n,e){let t=Pr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function t_(n,e){let t=Pr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function n_(n,e){n.uniform1iv(this.addr,e)}function i_(n,e){n.uniform2iv(this.addr,e)}function s_(n,e){n.uniform3iv(this.addr,e)}function r_(n,e){n.uniform4iv(this.addr,e)}function a_(n,e){n.uniform1uiv(this.addr,e)}function o_(n,e){n.uniform2uiv(this.addr,e)}function l_(n,e){n.uniform3uiv(this.addr,e)}function c_(n,e){n.uniform4uiv(this.addr,e)}function h_(n,e,t){let i=this.cache,s=e.length,r=Sc(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Tc(pp):a=dp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function f_(n,e,t){let i=this.cache,s=e.length,r=Sc(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||xp,r[a])}function u_(n,e,t){let i=this.cache,s=e.length,r=Sc(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Tc(mp):a=_p;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function d_(n,e,t){let i=this.cache,s=e.length,r=Sc(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||gp,r[a])}function p_(n){switch(n){case 5126:return J1;case 35664:return K1;case 35665:return $1;case 35666:return j1;case 35674:return Q1;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return a_;case 36294:return o_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return d_}}var pf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Z1(t.type)}},mf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p_(t.type)}},gf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ff=/(\w+)(\])?(\[|\.)?/g;function $d(n,e){n.seq.push(e),n.map[e.id]=e}function m_(n,e,t){let i=n.name,s=i.length;for(ff.lastIndex=0;;){let r=ff.exec(i),a=ff.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$d(t,c===void 0?new pf(o,n,e):new mf(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new gf(o),$d(t,p)),t=p}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);m_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function jd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var g_=37297,x_=0;function __(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Qd=new it;function y_(n){yt._getMatrix(Qd,yt.workingColorSpace,n);let e=`mat3( ${Qd.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case ia:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ep(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+__(n.getShaderSource(e),o)}else return r}function v_(n,e){let t=y_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M_={[kh]:"Linear",[Gh]:"Reinhard",[zh]:"Cineon",[Oa]:"ACESFilmic",[Hh]:"AgX",[Wh]:"Neutral",[Vh]:"Custom"};function b_(n,e){let t=M_[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _c=new U;function S_(){yt.getLuminanceCoefficients(_c);let n=_c.x.toFixed(4),e=_c.y.toFixed(4),t=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function w_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function A_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ya(n){return n!==""}function tp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function np(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function xf(n){return n.replace(E_,C_)}function C_(n,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xf(t)}var R_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(n){return n.replace(R_,P_)}function P_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var I_={[zs]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function L_(n){return I_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D_={[vs]:"ENVMAP_MODE_REFRACTION"};function N_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":D_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U_={[Bh]:"ENVMAP_BLENDING_MULTIPLY",[_d]:"ENVMAP_BLENDING_MIX",[yd]:"ENVMAP_BLENDING_ADD"};function F_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":U_[n.combine]||"ENVMAP_BLENDING_NONE"}function O_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=L_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=N_(t),p=F_(t),f=T_(t),u=w_(r),_=s.createProgram(),y,d,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ya).join(`
`),y.length>0&&(y+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ya).join(`
`),d.length>0&&(d+=`
`)):(y=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),d=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?ht.tonemapping_pars_fragment:"",t.toneMapping!==Di?b_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,v_("linearToOutputTexel",t.outputColorSpace),S_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),a=xf(a),a=tp(a,t),a=np(a,t),o=xf(o),o=tp(o,t),o=np(o,t),a=ip(a),o=ip(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,d=["#define varying in",t.glslVersion===nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=x+y+a,w=x+d+o,M=jd(s,s.VERTEX_SHADER,v),E=jd(s,s.FRAGMENT_SHADER,w);s.attachShader(_,M),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function m(A){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(E)||"",F=L.trim(),V=k.trim(),X=N.trim(),z=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,M,E);else{let K=ep(s,M,"vertex"),Y=ep(s,E,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+K+`
`+Y)}else F!==""?je("WebGLProgram: Program Info Log:",F):(V===""||X==="")&&(J=!1);J&&(A.diagnostics={runnable:z,programLog:F,vertexShader:{log:V,prefix:y},fragmentShader:{log:X,prefix:d}})}s.deleteShader(M),s.deleteShader(E),g=new Cr(s,_),b=A_(s,_)}let g;this.getUniforms=function(){return g===void 0&&m(this),g};let b;this.getAttributes=function(){return b===void 0&&m(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(_,g_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=E,this}var B_=0,_f=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new yf(e),t.set(e,i)),i}},yf=class{constructor(e){this.id=B_++,this.code=e,this.usedTimes=0}};function k_(n){return n===Ms||n===Wa||n===Xa}function G_(n,e,t,i,s,r){let a=new aa,o=new _f,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,b,P,A,L,k){let N=A.fog,F=L.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=e.get(g.envMap||V,X),J=f[g.type],K=i.precision;g.precision!==null&&(K=i.getMaxPrecision(g.precision),K!==g.precision&&je("WebGLProgram.getParameters:",g.precision,"not supported, using",K,"instead."));let Y=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ce=Y!==void 0?Y.length:0,_e=0;F.morphAttributes.position!==void 0&&(_e=1),F.morphAttributes.normal!==void 0&&(_e=2),F.morphAttributes.color!==void 0&&(_e=3);let Ue,$,ye,Ae;if(J){let Ce=Fi[J];Ue=Ce.vertexShader,$=Ce.fragmentShader}else{Ue=g.vertexShader,$=g.fragmentShader;let Ce=o.getVertexShaderStage(g),ct=o.getFragmentShaderStage(g);o.update(g,Ce,ct),ye=Ce.id,Ae=ct.id}let Ge=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Be=L.isInstancedMesh===!0,Rt=L.isBatchedMesh===!0,We=!!g.map,ot=!!g.matcap,gt=!!z,se=gt&&z.isPMREMTexture===!0,me=!!g.aoMap,ue=!!g.lightMap,De=!!g.bumpMap&&g.wireframe===!1,Te=!!g.normalMap,st=!!g.displacementMap,He=!!g.emissiveMap,ut=!!g.metalnessMap,xt=!!g.roughnessMap,bt=g.anisotropy>0,B=g.clearcoat>0,Zt=g.diffuseRoughness>0,dt=g.dispersion>0,Pt=g.retroreflectivity>0,de=g.iridescence>0,Ht=g.sheen>0,qe=g.transmission>0,et=bt&&!!g.anisotropyMap,R=B&&!!g.clearcoatMap,S=B&&!!g.clearcoatNormalMap,H=B&&!!g.clearcoatRoughnessMap,re=Zt&&!!g.diffuseRoughnessMap,ne=de&&!!g.iridescenceMap,pe=de&&!!g.iridescenceThicknessMap,ve=Ht&&!!g.sheenColorMap,ee=Ht&&!!g.sheenRoughnessMap,te=!!g.specularMap,ge=!!g.specularColorMap,Ne=!!g.specularIntensityMap,D=qe&&!!g.transmissionMap,Q=qe&&!!g.thicknessMap,ae=!!g.gradientMap,fe=!!g.alphaMap,we=g.alphaTest>0,Ee=!!g.alphaHash,$e=!!g.extensions,oe=Di;g.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(oe=n.toneMapping);let lt=se?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ze={shaderID:J,shaderType:g.type,shaderName:g.name,vertexShader:Ue,fragmentShader:$,defines:g.defines,customVertexShaderID:ye,customFragmentShaderID:Ae,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:K,batching:Rt,batchingColor:Rt&&L._colorsTexture!==null,instancing:Be,instancingColor:Be&&L.instanceColor!==null,instancingMorph:Be&&L.morphTexture!==null,outputColorSpace:Ge===null?n.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:We,matcap:ot,envMap:gt,envMapMode:gt&&z.mapping,envMapPMREM:se,envMapMaxLod:se?lt.length-1:null,envMapSize:se?lt[0].width:null,aoMap:me,lightMap:ue,bumpMap:De,normalMap:Te,displacementMap:st,emissiveMap:He,normalMapObjectSpace:Te&&g.normalMapType===bd,normalMapTangentSpace:Te&&g.normalMapType===mc,packedNormalMap:Te&&g.normalMapType===mc&&k_(g.normalMap.format),metalnessMap:ut,roughnessMap:xt,anisotropy:bt,anisotropyMap:et,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:H,diffuseRoughness:Zt,diffuseRoughnessMap:re,dispersion:dt,retroreflection:Pt,iridescence:de,iridescenceMap:ne,iridescenceThicknessMap:pe,sheen:Ht,sheenColorMap:ve,sheenRoughnessMap:ee,specularMap:te,specularColorMap:ge,specularIntensityMap:Ne,transmission:qe,transmissionMap:D,thicknessMap:Q,gradientMap:ae,opaque:g.transparent===!1&&g.blending===Tr&&g.alphaToCoverage===!1,alphaMap:fe,alphaTest:we,alphaHash:Ee,combine:g.combine,mapUv:We&&u(g.map.channel),aoMapUv:me&&u(g.aoMap.channel),lightMapUv:ue&&u(g.lightMap.channel),bumpMapUv:De&&u(g.bumpMap.channel),normalMapUv:Te&&u(g.normalMap.channel),displacementMapUv:st&&u(g.displacementMap.channel),emissiveMapUv:He&&u(g.emissiveMap.channel),metalnessMapUv:ut&&u(g.metalnessMap.channel),roughnessMapUv:xt&&u(g.roughnessMap.channel),anisotropyMapUv:et&&u(g.anisotropyMap.channel),clearcoatMapUv:R&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:ee&&u(g.sheenRoughnessMap.channel),specularMapUv:te&&u(g.specularMap.channel),specularColorMapUv:ge&&u(g.specularColorMap.channel),specularIntensityMapUv:Ne&&u(g.specularIntensityMap.channel),transmissionMapUv:D&&u(g.transmissionMap.channel),thicknessMapUv:Q&&u(g.thicknessMap.channel),alphaMapUv:fe&&u(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Te||bt),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(We||fe),fog:!!N,useFog:g.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&Te===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Se,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:_e,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:We&&g.map.isVideoTexture===!0&&yt.getTransfer(g.map.colorSpace)===wt,decodeVideoTextureEmissive:He&&g.emissiveMap.isVideoTexture===!0&&yt.getTransfer(g.emissiveMap.colorSpace)===wt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Li,flipSided:g.side===hn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:$e&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&g.extensions.multiDraw===!0||Rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function y(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let P in g.defines)b.push(P),b.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(d(b,g),x(b,g)),b.push(g.customProgramCacheKey),b.join()}function d(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function x(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let b=f[g.type],P;if(b){let A=Fi[b];P=kd.clone(A.uniforms)}else P=g.uniforms;return P}function w(g,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new O_(n,b,g,s),c.push(P),h.set(b,P)),P}function M(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function m(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:v,acquireProgram:w,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:m}}function z_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function V_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function rp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ap(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,_,y,d,x){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:u,material:_,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:d,group:x},n[e]=v):(v.id=f.id,v.object=f,v.geometry=u,v.material=_,v.materialVariant=a(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=d,v.group=x),e++,v}function l(f,u,_,y,d,x,v){v.reversedDepth===!0&&(d=-d);let w=o(f,u,_,y,d,x);_.transmission>0?i.push(w):_.transparent===!0?s.push(w):t.push(w)}function c(f,u,_,y,d,x){let v=o(f,u,_,y,d,x);_.transmission>0?i.unshift(v):_.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,u){t.length>1&&t.sort(f||V_),i.length>1&&i.sort(u||rp),s.length>1&&s.sort(u||rp)}function p(){for(let f=e,u=n.length;f<u;f++){let _=n[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function H_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new ap,n.set(i,[a])):s>=r.length?(a=new ap,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function W_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new tt};break;case"SpotLight":t={position:new U,direction:new U,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function X_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var q_=0;function Y_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Z_(n){let e=new W_,t=X_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new mt,a=new mt;function o(c){let h=0,p=0,f=0,u=0,_=0,y=0,d=0,x=0,v=0,w=0,M=0,E=0,m=0,g=0,b=0,P=0;c.sort(Y_);for(let L=0,k=c.length;L<k;L++){let N=c[L],F=N.color,V=N.intensity,X=N.distance,z=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ms?z=N.shadow.map.texture:z=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=F.r*V,p+=F.g*V,f+=F.b*V;else if(N.isSunLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,Y=t.get(N);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[_]=Y,i.sunShadowMap[_]=z;let ce=K.getViewportCount();for(let _e=0;_e<ce;_e++)i.sunShadowMatrix[y+_e]=K.getMatrix(_e),i.sunShadowCascade[y+_e]=K._cascadeData[_e];y+=ce,_++}i.sun[u]=J,u++}else if(N.isDirectionalLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,Y=t.get(N);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,i.directionalShadow[d]=Y,i.directionalShadowMap[d]=z,i.directionalShadowMatrix[d]=N.shadow.matrix,E++}i.directional[d]=J,d++}else if(N.isSpotLight){let J=e.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(F).multiplyScalar(V),J.distance=X,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,i.spot[v]=J;let K=N.shadow;if(N.map&&(i.spotLightMap[b]=N.map,b++,K.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[v]=K.matrix,N.castShadow){let Y=t.get(N);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,i.spotShadow[v]=Y,i.spotShadowMap[v]=z,g++}v++}else if(N.isRectAreaLight){let J=e.get(N);J.color.copy(F).multiplyScalar(V),J.halfWidth.set(N.width*.5,0,0),J.halfHeight.set(0,N.height*.5,0),i.rectArea[w]=J,w++}else if(N.isPointLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){let K=N.shadow,Y=t.get(N);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,Y.shadowCameraNear=K.camera.near,Y.shadowCameraFar=K.camera.far,i.pointShadow[x]=Y,i.pointShadowMap[x]=z,i.pointShadowMatrix[x]=N.shadow.matrix,m++}i.point[x]=J,x++}else if(N.isHemisphereLight){let J=e.get(N);J.skyColor.copy(N.color).multiplyScalar(V),J.groundColor.copy(N.groundColor).multiplyScalar(V),i.hemi[M]=J,M++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=f;let A=i.hash;(A.sunLength!==u||A.directionalLength!==d||A.pointLength!==x||A.spotLength!==v||A.rectAreaLength!==w||A.hemiLength!==M||A.numSunShadows!==_||A.numDirectionalShadows!==E||A.numPointShadows!==m||A.numSpotShadows!==g||A.numSpotMaps!==b)&&(i.sun.length=u,i.directional.length=d,i.spot.length=v,i.rectArea.length=w,i.point.length=x,i.hemi.length=M,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=m,i.pointShadowMap.length=m,i.pointShadowMatrix.length=m,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,A.sunLength=u,A.directionalLength=d,A.pointLength=x,A.spotLength=v,A.rectAreaLength=w,A.hemiLength=M,A.numSunShadows=_,A.numDirectionalShadows=E,A.numPointShadows=m,A.numSpotShadows=g,A.numSpotMaps=b,i.version=q_++)}function l(c,h){let p=0,f=0,u=0,_=0,y=0,d=0,x=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let M=c[v];if(M.isSunLight){let E=i.sun[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(x),p++}else if(M.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),f++}else if(M.isSpotLight){let E=i.spot[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),_++}else if(M.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let E=i.point[u];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(x),u++}else if(M.isHemisphereLight){let E=i.hemi[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(x),d++}}}return{setup:o,setupView:l,state:i}}function op(n){let e=new Z_(n),t=[],i=[],s=[];function r(p){h.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function J_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new op(n),e.set(s,[o])):r>=a.length?(o=new op(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var K_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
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
}`,j_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Q_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],lp=new mt,qa=new U,uf=new U;function ey(n,e,t){let i=new ps,s=new he,r=new he,a=new Ut,o=new _l,l=new yl,c={},h=t.maxTextureSize,p={[ys]:hn,[hn]:ys,[Li]:Li},f=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:K_,fragmentShader:$_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let _=new qt;_.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new I(_,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zs;let x=this.type;this.render=function(m,g,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||m.length===0)return;this.type===Qu&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zs);let P=n.getRenderTarget(),A=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Vs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let N=x!==this.type;N&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=m.length;F<V;F++){let X=m[F],z=X.shadow;if(z===void 0){je("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let J=z.getFrameExtents();s.multiply(J),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,z.mapSize.y=r.y));let K=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=K,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Sr){if(X.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Gn(s.x,s.y,{format:Ms,type:fi,minFilter:An,magFilter:An,generateMipmaps:!1}),z.map.texture.name=X.name+".shadowMap",z.map.depthTexture=new Qi(s.x,s.y,Xn),z.map.depthTexture.name=X.name+".shadowMapDepth",z.map.depthTexture.format=Ei,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Vt,z.map.depthTexture.magFilter=Vt}else X.isPointLight?(z.map=new Za(s.x),z.map.depthTexture=new _a(s.x,hi)):(z.map=new Gn(s.x,s.y),z.map.depthTexture=new Qi(s.x,s.y,hi)),z.map.depthTexture.name=X.name+".shadowMap",z.map.depthTexture.format=Ei,this.type===zs?(z.map.depthTexture.compareFunction=K?ef:Qh,z.map.depthTexture.minFilter=An,z.map.depthTexture.magFilter=An):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Vt,z.map.depthTexture.magFilter=Vt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Y=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();X.isPointLight!==!0&&z.updateMatrices(X,b);let ce=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let _e=0;_e<Y;_e++){let Ue=z.getCamera(_e);if(X.isPointLight){let $=z.camera,ye=z.matrix,Ae=X.distance||$.far;Ae!==$.far&&($.far=Ae,$.updateProjectionMatrix()),qa.setFromMatrixPosition(X.matrixWorld),$.position.copy(qa),uf.copy($.position),uf.add(j_[_e]),$.up.copy(Q_[_e]),$.lookAt(uf),$.updateMatrixWorld(),ye.makeTranslation(-qa.x,-qa.y,-qa.z),lp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),z._frustum.setFromProjectionMatrix(lp,$.coordinateSystem,$.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,_e),n.clear();else{_e===0&&(n.setRenderTarget(z.map),n.clear());let $=z.getViewport(_e);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),k.viewport(a)}i=z.getFrustum(_e),M(g,b,Ue,X,ce,this.type)}z.isPointLightShadow!==!0&&this.type===Sr&&v(z,b),z.needsUpdate=!1}x=this.type,d.needsUpdate=!1,n.setRenderTarget(P,A,L)};function v(m,g){let b=e.update(y);f.defines.VSM_SAMPLES!==m.blurSamples&&(f.defines.VSM_SAMPLES=m.blurSamples,u.defines.VSM_SAMPLES=m.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),m.mapPass===null?m.mapPass=new Gn(s.x,s.y,{format:Ms,type:fi}):(m.mapPass.width!==m.map.width||m.mapPass.height!==m.map.height)&&m.mapPass.setSize(m.map.width,m.map.height),f.uniforms.shadow_pass.value=m.map.depthTexture,f.uniforms.resolution.value.set(m.map.width,m.map.height),f.uniforms.radius.value=m.radius,n.setRenderTarget(m.mapPass),n.clear(),n.renderBufferDirect(g,null,b,f,y,null),u.uniforms.shadow_pass.value=m.mapPass.texture,u.uniforms.resolution.value.set(m.map.width,m.map.height),u.uniforms.radius.value=m.radius,n.setRenderTarget(m.map),n.clear(),n.renderBufferDirect(g,null,b,u,y,null)}function w(m,g,b,P){let A=null,L=b.isPointLight===!0?m.customDistanceMaterial:m.customDepthMaterial;if(L!==void 0)A=L;else if(A=b.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let k=A.uuid,N=g.uuid,F=c[k];F===void 0&&(F={},c[k]=F);let V=F[N];V===void 0&&(V=A.clone(),F[N]=V,g.addEventListener("dispose",E)),A=V}if(A.visible=g.visible,A.wireframe=g.wireframe,P===Sr?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:p[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let k=n.properties.get(A);k.light=b}return A}function M(m,g,b,P,A,L){if(m.visible===!1)return;if(m.layers.test(A)&&(m.isMesh||m.isLine||m.isPoints)&&(m.castShadow||m.receiveShadow&&L===Sr)&&(!m.frustumCulled||m.intersectsFrustum(i))){m.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,m.matrixWorld);let F=e.update(m),V=m.material;if(Array.isArray(V)){let X=F.groups;for(let z=0,J=X.length;z<J;z++){let K=X[z],Y=V[K.materialIndex];if(Y&&Y.visible){let ce=w(m,Y,P,L);m.onBeforeShadow(n,m,g,b,F,ce,K),n.renderBufferDirect(b,null,F,ce,m,K),m.onAfterShadow(n,m,g,b,F,ce,K)}}}else if(V.visible){let X=w(m,V,P,L);m.onBeforeShadow(n,m,g,b,F,X,null),n.renderBufferDirect(b,null,F,X,m,null),m.onAfterShadow(n,m,g,b,F,X,null)}}let N=m.children;for(let F=0,V=N.length;F<V;F++)M(N[F],g,b,P,A,L)}function E(m){m.target.removeEventListener("dispose",E);for(let b in c){let P=c[b],A=m.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function ty(n,e){function t(){let D=!1,Q=new Ut,ae=null,fe=new Ut(0,0,0,0);return{setMask:function(we){ae!==we&&!D&&(n.colorMask(we,we,we,we),ae=we)},setLocked:function(we){D=we},setClear:function(we,Ee,$e,oe,lt){lt===!0&&(we*=oe,Ee*=oe,$e*=oe),Q.set(we,Ee,$e,oe),fe.equals(Q)===!1&&(n.clearColor(we,Ee,$e,oe),fe.copy(Q))},reset:function(){D=!1,ae=null,fe.set(-1,0,0,0)}}}function i(){let D=!1,Q=!1,ae=null,fe=null,we=null;return{setReversed:function(Ee){if(Q!==Ee){let $e=e.get("EXT_clip_control");Ee?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),Q=Ee;let oe=we;we=null,this.setClear(oe)}},getReversed:function(){return Q},setTest:function(Ee){Ee?Se(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(Ee){ae!==Ee&&!D&&(n.depthMask(Ee),ae=Ee)},setFunc:function(Ee){if(Q&&(Ee=Dd[Ee]),fe!==Ee){switch(Ee){case $o:n.depthFunc(n.NEVER);break;case jo:n.depthFunc(n.ALWAYS);break;case Qo:n.depthFunc(n.LESS);break;case ur:n.depthFunc(n.LEQUAL);break;case el:n.depthFunc(n.EQUAL);break;case tl:n.depthFunc(n.GEQUAL);break;case nl:n.depthFunc(n.GREATER);break;case il:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=Ee}},setLocked:function(Ee){D=Ee},setClear:function(Ee){we!==Ee&&(we=Ee,Q&&(Ee=1-Ee),n.clearDepth(Ee))},reset:function(){D=!1,ae=null,fe=null,we=null,Q=!1}}}function s(){let D=!1,Q=null,ae=null,fe=null,we=null,Ee=null,$e=null,oe=null,lt=null;return{setTest:function(ze){D||(ze?Se(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(ze){Q!==ze&&!D&&(n.stencilMask(ze),Q=ze)},setFunc:function(ze,Ce,ct){(ae!==ze||fe!==Ce||we!==ct)&&(n.stencilFunc(ze,Ce,ct),ae=ze,fe=Ce,we=ct)},setOp:function(ze,Ce,ct){(Ee!==ze||$e!==Ce||oe!==ct)&&(n.stencilOp(ze,Ce,ct),Ee=ze,$e=Ce,oe=ct)},setLocked:function(ze){D=ze},setClear:function(ze){lt!==ze&&(n.clearStencil(ze),lt=ze)},reset:function(){D=!1,Q=null,ae=null,fe=null,we=null,Ee=null,$e=null,oe=null,lt=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},p={},f={},u=new WeakMap,_=[],y=null,d=!1,x=null,v=null,w=null,M=null,E=null,m=null,g=null,b=new tt(0,0,0),P=0,A=!1,L=null,k=null,N=null,F=null,V=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(K)[1]),z=J>=1):K.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),z=J>=2);let Y=null,ce={},_e=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),$=new Ut().fromArray(_e),ye=new Ut().fromArray(Ue);function Ae(D,Q,ae,fe){let we=new Uint8Array(4),Ee=n.createTexture();n.bindTexture(D,Ee),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<ae;$e++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(Q+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return Ee}let Ge={};Ge[n.TEXTURE_2D]=Ae(n.TEXTURE_2D,n.TEXTURE_2D,1),Ge[n.TEXTURE_CUBE_MAP]=Ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[n.TEXTURE_2D_ARRAY]=Ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ge[n.TEXTURE_3D]=Ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(n.DEPTH_TEST),a.setFunc(ur),Te(!1),st(Dh),Se(n.CULL_FACE),ue(Vs);function Se(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Be(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Rt(D,Q){return D===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===Q&&f[n.READ_FRAMEBUFFER]===Q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Q),f[n.DRAW_FRAMEBUFFER]=Q,f[n.READ_FRAMEBUFFER]=Q,!0):f[D]===Q?!1:(n.bindFramebuffer(D,Q),f[D]=Q,!0)}function We(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),f[D]||null}function ot(D,Q){let ae=_,fe=!1;if(D){ae=u.get(Q),ae===void 0&&(ae=[],u.set(Q,ae));let we=D.textures;if(ae.length!==we.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Ee=0,$e=we.length;Ee<$e;Ee++)ae[Ee]=n.COLOR_ATTACHMENT0+Ee;ae.length=we.length,fe=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,fe=!0);fe&&n.drawBuffers(ae)}function gt(D){return y!==D?(n.useProgram(D),y=D,!0):!1}let se={[Hs]:n.FUNC_ADD,[td]:n.FUNC_SUBTRACT,[nd]:n.FUNC_REVERSE_SUBTRACT};se[id]=n.MIN,se[sd]=n.MAX;let me={[rd]:n.ZERO,[ad]:n.ONE,[od]:n.SRC_COLOR,[Fh]:n.SRC_ALPHA,[dd]:n.SRC_ALPHA_SATURATE,[fd]:n.DST_COLOR,[cd]:n.DST_ALPHA,[ld]:n.ONE_MINUS_SRC_COLOR,[Oh]:n.ONE_MINUS_SRC_ALPHA,[ud]:n.ONE_MINUS_DST_COLOR,[hd]:n.ONE_MINUS_DST_ALPHA,[pd]:n.CONSTANT_COLOR,[md]:n.ONE_MINUS_CONSTANT_COLOR,[gd]:n.CONSTANT_ALPHA,[xd]:n.ONE_MINUS_CONSTANT_ALPHA};function ue(D,Q,ae,fe,we,Ee,$e,oe,lt,ze){if(D===Vs){d===!0&&(Be(n.BLEND),d=!1);return}if(d===!1&&(Se(n.BLEND),d=!0),D!==ed){if(D!==x||ze!==A){if((v!==Hs||E!==Hs)&&(n.blendEquation(n.FUNC_ADD),v=Hs,E=Hs),ze)switch(D){case Tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wr:n.blendFunc(n.ONE,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ze("WebGLState: Invalid blending: ",D);break}else switch(D){case Tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Nh:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uh:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",D);break}w=null,M=null,m=null,g=null,b.set(0,0,0),P=0,x=D,A=ze}return}we=we||Q,Ee=Ee||ae,$e=$e||fe,(Q!==v||we!==E)&&(n.blendEquationSeparate(se[Q],se[we]),v=Q,E=we),(ae!==w||fe!==M||Ee!==m||$e!==g)&&(n.blendFuncSeparate(me[ae],me[fe],me[Ee],me[$e]),w=ae,M=fe,m=Ee,g=$e),(oe.equals(b)===!1||lt!==P)&&(n.blendColor(oe.r,oe.g,oe.b,lt),b.copy(oe),P=lt),x=D,A=!1}function De(D,Q){D.side===Li?Be(n.CULL_FACE):Se(n.CULL_FACE);let ae=D.side===hn;Q&&(ae=!ae),Te(ae),D.blending===Tr&&D.transparent===!1?ue(Vs):ue(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let fe=D.stencilWrite;o.setTest(fe),fe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ut(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Se(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function Te(D){L!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),L=D)}function st(D){D!==$u?(Se(n.CULL_FACE),D!==k&&(D===Dh?n.cullFace(n.BACK):D===ju?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),k=D}function He(D){D!==N&&(z&&n.lineWidth(D),N=D)}function ut(D,Q,ae){D?(Se(n.POLYGON_OFFSET_FILL),(F!==Q||V!==ae)&&(F=Q,V=ae,a.getReversed()&&(Q=-Q,ae=-ae),n.polygonOffset(Q,ae))):Be(n.POLYGON_OFFSET_FILL)}function xt(D){D?Se(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function bt(D){D===void 0&&(D=n.TEXTURE0+X-1),Y!==D&&(n.activeTexture(D),Y=D)}function B(D,Q,ae){ae===void 0&&(Y===null?ae=n.TEXTURE0+X-1:ae=Y);let fe=ce[ae];fe===void 0&&(fe={type:void 0,texture:void 0},ce[ae]=fe),(fe.type!==D||fe.texture!==Q)&&(Y!==ae&&(n.activeTexture(ae),Y=ae),n.bindTexture(D,Q||Ge[D]),fe.type=D,fe.texture=Q)}function Zt(){let D=ce[Y];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function dt(){try{n.compressedTexImage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function Pt(){try{n.compressedTexImage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function de(){try{n.texSubImage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function Ht(){try{n.texSubImage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function qe(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function et(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function R(){try{n.texStorage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function S(){try{n.texStorage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function H(){try{n.texImage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function re(){try{n.texImage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function ne(D){return p[D]!==void 0?p[D]:n.getParameter(D)}function pe(D,Q){p[D]!==Q&&(n.pixelStorei(D,Q),p[D]=Q)}function ve(D){$.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function ee(D){ye.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ye.copy(D))}function te(D,Q){let ae=c.get(Q);ae===void 0&&(ae=new WeakMap,c.set(Q,ae));let fe=ae.get(D);fe===void 0&&(fe=n.getUniformBlockIndex(Q,D.name),n.uniformBlockBinding(Q,fe,fe),ae.set(D,fe))}function ge(D,Q,ae){let we=c.get(Q).get(D);l[we]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,we,ae),l[we]=ae)}function Ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},Y=null,ce={},f={},l={},u=new WeakMap,_=[],y=null,d=!1,x=null,v=null,w=null,M=null,E=null,m=null,g=null,b=new tt(0,0,0),P=0,A=!1,L=null,k=null,N=null,F=null,V=null,$.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:Be,bindFramebuffer:Rt,getBoundFramebuffer:We,drawBuffers:ot,useProgram:gt,setBlending:ue,setMaterial:De,setFlipSided:Te,setCullFace:st,setLineWidth:He,setPolygonOffset:ut,setScissorTest:xt,activeTexture:bt,bindTexture:B,unbindTexture:Zt,compressedTexImage2D:dt,compressedTexImage3D:Pt,texImage2D:H,texImage3D:re,pixelStorei:pe,getParameter:ne,updateUBOMapping:te,uniformBlockBinding:ge,texStorage2D:R,texStorage3D:S,texSubImage2D:de,texSubImage3D:Ht,compressedTexSubImage2D:qe,compressedTexSubImage3D:et,scissor:ve,viewport:ee,reset:Ne}}function ny(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,p=new Set,f,u=new WeakMap,_=new Set,y=new FinalizationRegistry(R=>_.delete(R)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,S){return d?new OffscreenCanvas(R,S):sa("canvas")}function v(R,S,H){let re=1,ne=et(R);if((ne.width>H||ne.height>H)&&(re=H/Math.max(ne.width,ne.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let pe=Math.floor(re*ne.width),ve=Math.floor(re*ne.height);f===void 0&&(f=x(pe,ve));let ee=S?x(pe,ve):f;return ee.width=pe,ee.height=ve,ee.getContext("2d").drawImage(R,0,0,pe,ve),je("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+pe+"x"+ve+")."),ee}else return"data"in R&&je("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function w(R){return R.type===Xn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function m(R,S,H,re,ne,pe=!1){if(R!==null){if(n[R]!==void 0)return n[R];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ve;re&&(ve=e.get("EXT_texture_norm16"),ve||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=S;if(S===n.RED&&(H===n.FLOAT&&(ee=n.R32F),H===n.HALF_FLOAT&&(ee=n.R16F),H===n.UNSIGNED_BYTE&&(ee=n.R8),H===n.UNSIGNED_SHORT&&ve&&(ee=ve.R16_EXT),H===n.SHORT&&ve&&(ee=ve.R16_SNORM_EXT)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(ee=n.R8UI),H===n.UNSIGNED_SHORT&&(ee=n.R16UI),H===n.UNSIGNED_INT&&(ee=n.R32UI),H===n.BYTE&&(ee=n.R8I),H===n.SHORT&&(ee=n.R16I),H===n.INT&&(ee=n.R32I)),S===n.RG&&(H===n.FLOAT&&(ee=n.RG32F),H===n.HALF_FLOAT&&(ee=n.RG16F),H===n.UNSIGNED_BYTE&&(ee=n.RG8),H===n.UNSIGNED_SHORT&&ve&&(ee=ve.RG16_EXT),H===n.SHORT&&ve&&(ee=ve.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(ee=n.RG8UI),H===n.UNSIGNED_SHORT&&(ee=n.RG16UI),H===n.UNSIGNED_INT&&(ee=n.RG32UI),H===n.BYTE&&(ee=n.RG8I),H===n.SHORT&&(ee=n.RG16I),H===n.INT&&(ee=n.RG32I)),S===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),H===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),H===n.UNSIGNED_INT&&(ee=n.RGB32UI),H===n.BYTE&&(ee=n.RGB8I),H===n.SHORT&&(ee=n.RGB16I),H===n.INT&&(ee=n.RGB32I)),S===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),H===n.UNSIGNED_INT&&(ee=n.RGBA32UI),H===n.BYTE&&(ee=n.RGBA8I),H===n.SHORT&&(ee=n.RGBA16I),H===n.INT&&(ee=n.RGBA32I)),S===n.RGB&&(H===n.UNSIGNED_SHORT&&ve&&(ee=ve.RGB16_EXT),H===n.SHORT&&ve&&(ee=ve.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),S===n.RGBA){let te=pe?ia:yt.getTransfer(ne);H===n.FLOAT&&(ee=n.RGBA32F),H===n.HALF_FLOAT&&(ee=n.RGBA16F),H===n.UNSIGNED_BYTE&&(ee=te===wt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&ve&&(ee=ve.RGBA16_EXT),H===n.SHORT&&ve&&(ee=ve.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function g(R,S){let H;return R?S===null||S===hi||S===Xs?H=n.DEPTH24_STENCIL8:S===Xn?H=n.DEPTH32F_STENCIL8:S===Ar&&(H=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===hi||S===Xs?H=n.DEPTH_COMPONENT24:S===Xn?H=n.DEPTH_COMPONENT32F:S===Ar&&(H=n.DEPTH_COMPONENT16),H}function b(R,S){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==Vt&&R.minFilter!==An?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function P(R){let S=new WeakRef(R);i.get(R).__ref=S,_.add(S),y.register(R,S,S)}function A(R){let S=i.get(R).__ref;S!==void 0&&(_.delete(S),y.unregister(S))}function L(R){N(R.target)}function k(R){F(R.target)}function N(R){R.removeEventListener("dispose",L),A(R),X(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&p.delete(R)}function F(R){R.removeEventListener("dispose",k),A(R),J(R)}function V(){for(let R of _){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?F(S):N(S))}_.clear(),p.clear()}function X(R){let S=i.get(R);if(S.__webglInit===void 0)return;let H=R.source,re=u.get(H);if(re){let ne=re[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&z(R),Object.keys(re).length===0&&u.delete(H)}i.remove(R)}function z(R){let S=i.get(R);n.deleteTexture(S.__webglTexture);let H=R.source,re=u.get(H);delete re[S.__cacheKey],a.memory.textures--}function J(R){let S=i.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&N(H),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(S.__webglFramebuffer[ne]))for(let pe=0;pe<S.__webglFramebuffer[ne].length;pe++)n.deleteFramebuffer(S.__webglFramebuffer[ne][pe]);else n.deleteFramebuffer(S.__webglFramebuffer[ne]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ne])}else{if(Array.isArray(S.__webglFramebuffer))for(let ne=0;ne<S.__webglFramebuffer.length;ne++)n.deleteFramebuffer(S.__webglFramebuffer[ne]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ne=0;ne<S.__webglColorRenderbuffer.length;ne++)S.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ne]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let re=R.textures;for(let ne=0,pe=re.length;ne<pe;ne++){let ve=i.get(re[ne]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),a.memory.textures--),i.remove(re[ne])}i.remove(R)}let K=0;function Y(){K=0}function ce(){return K}function _e(R){K=R}function Ue(){let R=K;return R>=s.maxTextures&&je("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,R}function $(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function ye(R,S){let H=i.get(R);if(R.isVideoTexture&&Ht(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let re=R.image;if(re===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(H,R,S);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function Ae(R,S){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){ue(H,R,S);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function Ge(R,S){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){ue(H,R,S);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function Se(R,S){let H=i.get(R);if(R.version>0&&H.__version!==R.version){De(H,R,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}let Be={[Ki]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[sl]:n.MIRRORED_REPEAT},Rt={[Vt]:n.NEAREST,[Il]:n.NEAREST_MIPMAP_NEAREST,[qh]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[vd]:n.LINEAR_MIPMAP_NEAREST,[Ws]:n.LINEAR_MIPMAP_LINEAR},We={[Td]:n.NEVER,[tf]:n.ALWAYS,[wd]:n.LESS,[Qh]:n.LEQUAL,[Ad]:n.EQUAL,[ef]:n.GEQUAL,[Ed]:n.GREATER,[Cd]:n.NOTEQUAL};function ot(R,S){let H=S.magFilter,re=S.minFilter;if(S.type===Xn&&S.format!==Ei&&S.format!==Ni&&e.has("OES_texture_float_linear")===!1&&((H!==Vt||re!==Vt&&re!==Il)&&wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Vt,re=re!==Vt&&re!==An&&S.mipmaps.length>0?Il:Vt),n.texParameteri(R,n.TEXTURE_WRAP_S,Be[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Be[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Be[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Rt[H]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Rt[re]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,We[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Vt||S.minFilter!==qh&&S.minFilter!==Ws||S.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function gt(R,S){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",L),P(S));let re=S.source,ne=u.get(re);ne===void 0&&(ne={},u.set(re,ne));let pe=$(S);if(pe!==R.__cacheKey){ne[pe]===void 0&&(ne[pe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ne[pe].usedTimes++;let ve=ne[R.__cacheKey];ve!==void 0&&(ne[R.__cacheKey].usedTimes--,ve.usedTimes===0&&z(S)),R.__cacheKey=pe,R.__webglTexture=ne[pe].texture}return H}function se(R,S,H){return Math.floor(Math.floor(R/H)/S)}function me(R,S,H,re){let pe=R.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,H,re,S.data);else{pe.sort((Ne,D)=>Ne.start-D.start);let ve=0;for(let Ne=1;Ne<pe.length;Ne++){let D=pe[ve],Q=pe[Ne],ae=D.start+D.count,fe=se(Q.start,S.width,4),we=se(D.start,S.width,4);Q.start<=ae+1&&fe===we&&se(Q.start+Q.count-1,S.width,4)===fe?D.count=Math.max(D.count,Q.start+Q.count-D.start):(++ve,pe[ve]=Q)}pe.length=ve+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Ne=0,D=pe.length;Ne<D;Ne++){let Q=pe[Ne],ae=Math.floor(Q.start/4),fe=Math.ceil(Q.count/4),we=ae%S.width,Ee=Math.floor(ae/S.width),$e=fe,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,we),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(n.TEXTURE_2D,0,we,Ee,$e,oe,H,re,S.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function ue(R,S,H){let re=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(re=n.TEXTURE_3D);let ne=gt(R,S),pe=S.source;t.bindTexture(re,R.__webglTexture,n.TEXTURE0+H);let ve=i.get(pe);if(pe.version!==ve.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let oe=yt.getPrimaries(yt.workingColorSpace),lt=S.colorSpace===ts?null:yt.getPrimaries(S.colorSpace),ze=S.colorSpace===ts||oe===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let te=v(S.image,!1,s.maxTextureSize);te=qe(S,te);let ge=r.convert(S.format,S.colorSpace),Ne=r.convert(S.type),D=m(S.internalFormat,ge,Ne,S.normalized,S.colorSpace,S.isVideoTexture);ot(re,S);let Q,ae=S.mipmaps,fe=S.isVideoTexture!==!0,we=ve.__version===void 0||ne===!0,Ee=pe.dataReady,$e=b(S,te);if(S.isDepthTexture)D=g(S.format===Ni,S.type),we&&(fe?t.texStorage2D(n.TEXTURE_2D,1,D,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,D,te.width,te.height,0,ge,Ne,null));else if(S.isDataTexture)if(ae.length>0){fe&&we&&t.texStorage2D(n.TEXTURE_2D,$e,D,ae[0].width,ae[0].height);for(let oe=0,lt=ae.length;oe<lt;oe++)Q=ae[oe],fe?Ee&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,Q.width,Q.height,ge,Ne,Q.data):t.texImage2D(n.TEXTURE_2D,oe,D,Q.width,Q.height,0,ge,Ne,Q.data);S.generateMipmaps=!1}else fe?(we&&t.texStorage2D(n.TEXTURE_2D,$e,D,te.width,te.height),Ee&&me(S,te,ge,Ne)):t.texImage2D(n.TEXTURE_2D,0,D,te.width,te.height,0,ge,Ne,te.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){fe&&we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,D,ae[0].width,ae[0].height,te.depth);for(let oe=0,lt=ae.length;oe<lt;oe++)if(Q=ae[oe],S.format!==ui)if(ge!==null)if(fe){if(Ee)if(S.layerUpdates.size>0){let ze=hf(Q.width,Q.height,S.format,S.type);for(let Ce of S.layerUpdates){let ct=Q.data.subarray(Ce*ze/Q.data.BYTES_PER_ELEMENT,(Ce+1)*ze/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Ce,Q.width,Q.height,1,ge,ct)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,te.depth,ge,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,D,Q.width,Q.height,te.depth,0,Q.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,te.depth,ge,Ne,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,D,Q.width,Q.height,te.depth,0,ge,Ne,Q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{fe&&we&&t.texStorage2D(n.TEXTURE_2D,$e,D,ae[0].width,ae[0].height);for(let oe=0,lt=ae.length;oe<lt;oe++)Q=ae[oe],S.format!==ui?ge!==null?fe?Ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,Q.width,Q.height,ge,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,D,Q.width,Q.height,0,Q.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Ee&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,Q.width,Q.height,ge,Ne,Q.data):t.texImage2D(n.TEXTURE_2D,oe,D,Q.width,Q.height,0,ge,Ne,Q.data)}else if(S.isDataArrayTexture)if(fe){if(we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,D,te.width,te.height,te.depth),Ee)if(S.layerUpdates.size>0){let oe=hf(te.width,te.height,S.format,S.type);for(let lt of S.layerUpdates){let ze=te.data.subarray(lt*oe/te.data.BYTES_PER_ELEMENT,(lt+1)*oe/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,te.width,te.height,1,ge,Ne,ze)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,Ne,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,te.width,te.height,te.depth,0,ge,Ne,te.data);else if(S.isData3DTexture)fe?(we&&t.texStorage3D(n.TEXTURE_3D,$e,D,te.width,te.height,te.depth),Ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,Ne,te.data)):t.texImage3D(n.TEXTURE_3D,0,D,te.width,te.height,te.depth,0,ge,Ne,te.data);else if(S.isFramebufferTexture){if(we)if(fe)t.texStorage2D(n.TEXTURE_2D,$e,D,te.width,te.height);else{let oe=te.width,lt=te.height;for(let ze=0;ze<$e;ze++)t.texImage2D(n.TEXTURE_2D,ze,D,oe,lt,0,ge,Ne,null),oe>>=1,lt>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let oe=n.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==oe){oe.appendChild(te),p.add(S),oe.onpaint=ct=>{let Jt=ct.changedElements;for(let ei of p)Jt.includes(ei.image)&&(ei.needsUpdate=!0)},oe.requestPaint();return}let lt;try{lt=oe.getElementImageDefaultSize(te)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;oe.requestPaint();return}let ze=Math.ceil(lt.width),Ce=Math.ceil(lt.height);if(ze===0||Ce===0)return;(we||R.__width!==ze||R.__height!==Ce)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ze,Ce,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=ze,R.__height=Ce),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,te,{width:ze,height:Ce}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ae.length>0){if(fe&&we){let oe=et(ae[0]);t.texStorage2D(n.TEXTURE_2D,$e,D,oe.width,oe.height)}for(let oe=0,lt=ae.length;oe<lt;oe++)Q=ae[oe],fe?Ee&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ge,Ne,Q):t.texImage2D(n.TEXTURE_2D,oe,D,ge,Ne,Q);S.generateMipmaps=!1}else if(fe){if(we){let oe=et(te);t.texStorage2D(n.TEXTURE_2D,$e,D,oe.width,oe.height)}Ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Ne,te)}else t.texImage2D(n.TEXTURE_2D,0,D,ge,Ne,te);w(S)&&S.mipmapsAutoUpdate===!0&&M(re),ve.__version=pe.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function De(R,S,H){if(S.image.length!==6)return;let re=gt(R,S),ne=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+H);let pe=i.get(ne);if(ne.version!==pe.__version||re===!0){t.activeTexture(n.TEXTURE0+H);let ve=yt.getPrimaries(yt.workingColorSpace),ee=S.colorSpace===ts?null:yt.getPrimaries(S.colorSpace),te=S.colorSpace===ts||ve===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ge=S.isCompressedTexture||S.image[0].isCompressedTexture,Ne=S.image[0]&&S.image[0].isDataTexture,D=[];for(let Ce=0;Ce<6;Ce++)!ge&&!Ne?D[Ce]=v(S.image[Ce],!0,s.maxCubemapSize):D[Ce]=Ne?S.image[Ce].image:S.image[Ce],D[Ce]=qe(S,D[Ce]);let Q=D[0],ae=r.convert(S.format,S.colorSpace),fe=r.convert(S.type),we=m(S.internalFormat,ae,fe,S.normalized,S.colorSpace),Ee=S.isVideoTexture!==!0,$e=pe.__version===void 0||re===!0,oe=ne.dataReady,lt=b(S,Q);ot(n.TEXTURE_CUBE_MAP,S);let ze;if(S.isDepthTexture){if(we=g(S.format===Ni,S.type),$e)if(Ee)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,we,Q.width,Q.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,we,Q.width,Q.height,0,ae,fe,null)}else if(ge){Ee&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,lt,we,Q.width,Q.height);for(let Ce=0;Ce<6;Ce++){ze=D[Ce].mipmaps;for(let ct=0;ct<ze.length;ct++){let Jt=ze[ct];S.format!==ui?ae!==null?Ee?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct,0,0,Jt.width,Jt.height,ae,Jt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct,we,Jt.width,Jt.height,0,Jt.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct,0,0,Jt.width,Jt.height,ae,fe,Jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct,we,Jt.width,Jt.height,0,ae,fe,Jt.data)}}}else{if(ze=S.mipmaps,Ee&&$e){ze.length>0&&lt++;let Ce=et(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,lt,we,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(Ne){Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,D[Ce].width,D[Ce].height,ae,fe,D[Ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,we,D[Ce].width,D[Ce].height,0,ae,fe,D[Ce].data);for(let ct=0;ct<ze.length;ct++){let ei=ze[ct].image[Ce].image;Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct+1,0,0,ei.width,ei.height,ae,fe,ei.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct+1,we,ei.width,ei.height,0,ae,fe,ei.data)}}else{Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ae,fe,D[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,we,ae,fe,D[Ce]);for(let ct=0;ct<ze.length;ct++){let Jt=ze[ct];Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct+1,0,0,ae,fe,Jt.image[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ct+1,we,ae,fe,Jt.image[Ce])}}}w(S)&&S.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),pe.__version=ne.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Te(R,S,H,re,ne,pe){let ve=r.convert(H.format,H.colorSpace),ee=r.convert(H.type),te=m(H.internalFormat,ve,ee,H.normalized,H.colorSpace),ge=i.get(S),Ne=i.get(H);if(Ne.__renderTarget=S,!ge.__hasExternalTextures){let D=Math.max(1,S.width>>pe),Q=Math.max(1,S.height>>pe);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,pe,te,D,Q,S.depth,0,ve,ee,null):t.texImage2D(ne,pe,te,D,Q,0,ve,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),de(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ne,Ne.__webglTexture,0,Pt(S)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ne,Ne.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function st(R,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){let re=S.depthTexture,ne=re&&re.isDepthTexture?re.type:null,pe=g(S.stencilBuffer,ne),ve=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;de(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt(S),pe,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt(S),pe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,pe,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,R)}else{let re=S.textures;for(let ne=0;ne<re.length;ne++){let pe=re[ne],ve=r.convert(pe.format,pe.colorSpace),ee=r.convert(pe.type),te=m(pe.internalFormat,ve,ee,pe.normalized,pe.colorSpace);de(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt(S),te,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt(S),te,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,te,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(R,S,H){let re=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(S.depthTexture);ne.__renderTarget=S;let pe=re?S.depthTexture.image[0]:S.depthTexture.image;(!ne.__webglTexture||pe.width!==S.width||pe.height!==S.height)&&(pe.width=S.width,pe.height=S.height,S.depthTexture.needsUpdate=!0),re?Se(S.depthTexture,0):ye(S.depthTexture,0);let ve=ne.__webglTexture,ee=Pt(S),te=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,ge=S.depthTexture.format===Ni?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ei)de(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,te,ve,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ge,te,ve,0);else if(S.depthTexture.format===Ni)de(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,te,ve,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ge,te,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(R){let S=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let re=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),re){let ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,re.removeEventListener("dispose",ne)};re.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=re}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let re=0;re<6;re++)He(S.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?He(S.__webglFramebuffer[0],R,0):He(S.__webglFramebuffer,R,0);else if(H){S.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[re]),S.__webglDepthbuffer[re]===void 0)S.__webglDepthbuffer[re]=n.createRenderbuffer(),st(S.__webglDepthbuffer[re],R,!1);else{let ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=S.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,pe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),st(S.__webglDepthbuffer,R,!1);else{let ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(R,S,H){let re=i.get(R);S!==void 0&&Te(re.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&ut(R)}function bt(R){let S=R.texture,H=i.get(R),re=i.get(S);R.addEventListener("dispose",k),P(R);let ne=R.textures,pe=R.isWebGLCubeRenderTarget===!0,ve=ne.length>1;if(ve||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=S.version,a.memory.textures++),pe){H.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(S.mipmaps.length>0){H.__webglFramebuffer[ee]=[];for(let te=0;te<S.mipmaps.length;te++)H.__webglFramebuffer[ee][te]=n.createFramebuffer()}else H.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(S.mipmaps.length>0){H.__webglFramebuffer=[];for(let ee=0;ee<S.mipmaps.length;ee++)H.__webglFramebuffer[ee]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ve)for(let ee=0,te=ne.length;ee<te;ee++){let ge=i.get(ne[ee]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&de(R)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ee=0;ee<ne.length;ee++){let te=ne[ee];H.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ee]);let ge=r.convert(te.format,te.colorSpace),Ne=r.convert(te.type),D=m(te.internalFormat,ge,Ne,te.normalized,te.colorSpace,R.isXRRenderTarget===!0),Q=Pt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,D,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,H.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),st(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),ot(n.TEXTURE_CUBE_MAP,S);for(let ee=0;ee<6;ee++)if(S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)Te(H.__webglFramebuffer[ee][te],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else Te(H.__webglFramebuffer[ee],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);w(S)?M(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let ee=0,te=ne.length;ee<te;ee++){let ge=ne[ee],Ne=i.get(ge),D=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,Ne.__webglTexture),ot(D,ge),Te(H.__webglFramebuffer,R,ge,n.COLOR_ATTACHMENT0+ee,D,0),w(ge)&&M(D)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,re.__webglTexture),ot(ee,S),S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)Te(H.__webglFramebuffer[te],R,S,n.COLOR_ATTACHMENT0,ee,te);else Te(H.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,ee,0);w(S)?M(ee):S.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&ut(R)}function B(R){let S=R.textures;for(let H=0,re=S.length;H<re;H++){let ne=S[H];if(w(ne)&&ne.mipmapsAutoUpdate===!0){let pe=E(R),ve=i.get(ne).__webglTexture;t.bindTexture(pe,ve),M(pe),t.unbindTexture()}}}let Zt=[];function dt(R){if(R.samples>0){if(de(R)===!1){let S=R.textures,H=R.width,re=R.height,ne=n.COLOR_BUFFER_BIT,pe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(R),ee=S.length>1;if(ee)for(let ge=0;ge<S.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ge=0;ge<S.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);let Ne=i.get(S[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ne,0)}n.blitFramebuffer(0,0,H,re,0,0,H,re,ne,n.NEAREST),l===!0&&(Zt.length=0,Zt.push(n.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Zt.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Zt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let ge=0;ge<S.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);let Ne=i.get(S[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,Ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Pt(R){return Math.min(s.maxSamples,R.samples)}function de(R){let S=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ht(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function qe(R,S){let H=R.colorSpace,re=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==na&&H!==ts&&(yt.getTransfer(H)===wt?(re!==ui||ne!==Dn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",H)),S}function et(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ue,this.resetTextureUnits=Y,this.getTextureUnits=ce,this.setTextureUnits=_e,this.setTexture2D=ye,this.setTexture2DArray=Ae,this.setTexture3D=Ge,this.setTextureCube=Se,this.rebindTextures=xt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=de,this.dispose=V}function iy(n,e){function t(i,s=ts){let r,a=yt.getTransfer(s);if(i===Dn)return n.UNSIGNED_BYTE;if(i===Dl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Nl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yh)return n.BYTE;if(i===Zh)return n.SHORT;if(i===Ar)return n.UNSIGNED_SHORT;if(i===Ll)return n.INT;if(i===hi)return n.UNSIGNED_INT;if(i===Xn)return n.FLOAT;if(i===fi)return n.HALF_FLOAT;if(i===$h)return n.ALPHA;if(i===jh)return n.RGB;if(i===ui)return n.RGBA;if(i===Ei)return n.DEPTH_COMPONENT;if(i===Ni)return n.DEPTH_STENCIL;if(i===Ul)return n.RED;if(i===Fl)return n.RED_INTEGER;if(i===Ms)return n.RG;if(i===Ol)return n.RG_INTEGER;if(i===Bl)return n.RGBA_INTEGER;if(i===Ga||i===za||i===Va||i===Ha)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kl||i===Gl||i===zl||i===Vl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hl||i===Wl||i===Xl||i===ql||i===Yl||i===Wa||i===Zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hl||i===Wl)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ql)return r.COMPRESSED_R11_EAC;if(i===Yl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Wa)return r.COMPRESSED_RG11_EAC;if(i===Zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Jl||i===Kl||i===$l||i===jl||i===Ql||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc||i===lc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$l)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ql)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ec)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ic)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ac)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cc||i===hc||i===fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===cc)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uc||i===dc||i===Xa||i===pc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ry=`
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

}`,vf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ya(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Hn({vertexShader:sy,fragmentShader:ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new I(new at(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mf=class extends Ci{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,f=null,u=null,_=null,y=typeof XRWebGLBinding<"u",d=new vf,x={},v=t.getContextAttributes(),w=null,M=null,E=[],m=[],g=new he,b=null,P=null,A=new _n;A.viewport=new Ut;let L=new _n;L.viewport=new Ut;let k=[A,L],N=new Pl,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ye=E[$];return ye===void 0&&(ye=new gr,E[$]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function($){let ye=E[$];return ye===void 0&&(ye=new gr,E[$]=ye),ye.getGripSpace()},this.getHand=function($){let ye=E[$];return ye===void 0&&(ye=new gr,E[$]=ye),ye.getHandSpace()};function X($){let ye=m.indexOf($.inputSource);if(ye===-1)return;let Ae=E[ye];Ae!==void 0&&(Ae.update($.inputSource,$.frame,c||a),Ae.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",J);for(let $=0;$<E.length;$++){let ye=m[$];ye!==null&&(m[$]=null,E[$].disconnect(ye))}F=null,V=null,d.reset();for(let $ in x)delete x[$];if(e.setRenderTarget(w),u=null,f=null,p=null,s=null,M=null,Ue.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(g.width,g.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",z),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ge=null,Se=null;v.depth&&(Se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=v.stencil?Ni:Ei,Ge=v.stencil?Xs:hi);let Be={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(Be),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Gn(f.textureWidth,f.textureHeight,{format:ui,type:Dn,depthTexture:new Qi(f.textureWidth,f.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Gn(u.framebufferWidth,u.framebufferHeight,{format:ui,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ue.setContext(s),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function J($){for(let ye=0;ye<$.removed.length;ye++){let Ae=$.removed[ye],Ge=m.indexOf(Ae);Ge>=0&&(m[Ge]=null,E[Ge].disconnect(Ae))}for(let ye=0;ye<$.added.length;ye++){let Ae=$.added[ye],Ge=m.indexOf(Ae);if(Ge===-1){for(let Be=0;Be<E.length;Be++)if(Be>=m.length){m.push(Ae),Ge=Be;break}else if(m[Be]===null){m[Be]=Ae,Ge=Be;break}if(Ge===-1)break}let Se=E[Ge];Se&&Se.connect(Ae)}}function K($,ye){ye===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ye.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ye=$.near,Ae=$.far;d.texture!==null&&(d.depthNear>0&&(ye=d.depthNear),d.depthFar>0&&(Ae=d.depthFar)),N.near=L.near=A.near=ye,N.far=L.far=A.far=Ae,(F!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,V=N.far),N.layers.mask=$.layers.mask|6,A.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let Ge=$.parent,Se=N.cameras;K(N,Ge);for(let Be=0;Be<Se.length;Be++)K(Se[Be],Ge);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),Y($,N,Ge)};function Y($,ye,Ae){Ae===null?$.matrix.copy(ye.matrixWorld):($.matrix.copy(Ae.matrixWorld),$.matrix.invert(),$.matrix.multiply(ye.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ye.projectionMatrix),$.projectionMatrixInverse.copy(ye.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=al*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(N)},this.getCameraTexture=function($){return x[$]};let ce=null;function _e($,ye){if(h=ye.getViewerPose(c||a),_=ye,h!==null){let Ae=h.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let Ge=!1;Ae.length!==N.cameras.length&&(N.cameras.length=0,Ge=!0);for(let We=0;We<Ae.length;We++){let ot=Ae[We],gt=null;if(u!==null)gt=u.getViewport(ot);else{let me=p.getViewSubImage(f,ot);gt=me.viewport,We===0&&(e.setRenderTargetTextures(M,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(M))}let se=k[We];se===void 0&&(se=new _n,se.layers.enable(We),se.viewport=new Ut,k[We]=se),se.matrix.fromArray(ot.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(ot.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(gt.x,gt.y,gt.width,gt.height),We===0&&(N.matrix.copy(se.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ge===!0&&N.cameras.push(se)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=i.getBinding();let We=p.getDepthInformation(Ae[0]);We&&We.isValid&&We.texture&&d.init(We,s.renderState)}if(Se&&Se.includes("camera-access")&&y){e.state.unbindTexture(),p=i.getBinding();for(let We=0;We<Ae.length;We++){let ot=Ae[We].camera;if(ot){let gt=x[ot];gt||(gt=new ya,x[ot]=gt);let se=p.getCameraImage(ot);gt.sourceTexture=se}}}}for(let Ae=0;Ae<E.length;Ae++){let Ge=m[Ae],Se=E[Ae];Ge!==null&&Se!==void 0&&Se.update(Ge,ye,c||a)}ce&&ce($,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),_=null}let Ue=new cp;Ue.setAnimationLoop(_e),this.setAnimationLoop=function($){ce=$},this.dispose=function(){}}},ay=new mt,yp=new it;yp.set(-1,0,0,0,1,0,0,0,1);function oy(n,e){function t(d,x){d.matrixAutoUpdate===!0&&d.updateMatrix(),x.value.copy(d.matrix)}function i(d,x){x.color.getRGB(d.fogColor.value,of(n)),x.isFog?(d.fogNear.value=x.near,d.fogFar.value=x.far):x.isFogExp2&&(d.fogDensity.value=x.density)}function s(d,x,v,w,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(d,x):x.isMeshLambertMaterial?(r(d,x),x.envMap&&(d.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(d,x),p(d,x)):x.isMeshPhongMaterial?(r(d,x),h(d,x),x.envMap&&(d.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(d,x),f(d,x),x.isMeshPhysicalMaterial&&u(d,x,M)):x.isMeshMatcapMaterial?(r(d,x),_(d,x)):x.isMeshDepthMaterial?r(d,x):x.isMeshDistanceMaterial?(r(d,x),y(d,x)):x.isMeshNormalMaterial?r(d,x):x.isLineBasicMaterial?(a(d,x),x.isLineDashedMaterial&&o(d,x)):x.isPointsMaterial?l(d,x,v,w):x.isSpriteMaterial?c(d,x):x.isShadowMaterial?(d.color.value.copy(x.color),d.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(d,x){d.opacity.value=x.opacity,x.color&&d.diffuse.value.copy(x.color),x.emissive&&d.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(d.map.value=x.map,t(x.map,d.mapTransform)),x.alphaMap&&(d.alphaMap.value=x.alphaMap,t(x.alphaMap,d.alphaMapTransform)),x.bumpMap&&(d.bumpMap.value=x.bumpMap,t(x.bumpMap,d.bumpMapTransform),d.bumpScale.value=x.bumpScale,x.side===hn&&(d.bumpScale.value*=-1)),x.normalMap&&(d.normalMap.value=x.normalMap,t(x.normalMap,d.normalMapTransform),d.normalScale.value.copy(x.normalScale),x.side===hn&&d.normalScale.value.negate()),x.displacementMap&&(d.displacementMap.value=x.displacementMap,t(x.displacementMap,d.displacementMapTransform),d.displacementScale.value=x.displacementScale,d.displacementBias.value=x.displacementBias),x.emissiveMap&&(d.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,d.emissiveMapTransform)),x.specularMap&&(d.specularMap.value=x.specularMap,t(x.specularMap,d.specularMapTransform)),x.alphaTest>0&&(d.alphaTest.value=x.alphaTest);let v=e.get(x),w=v.envMap,M=v.envMapRotation;w&&(d.envMap.value=w,d.envMapRotation.value.setFromMatrix4(ay.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(yp),d.reflectivity.value=x.reflectivity,d.ior.value=x.ior,d.refractionRatio.value=x.refractionRatio),x.lightMap&&(d.lightMap.value=x.lightMap,d.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,d.lightMapTransform)),x.aoMap&&(d.aoMap.value=x.aoMap,d.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,d.aoMapTransform))}function a(d,x){d.diffuse.value.copy(x.color),d.opacity.value=x.opacity,x.map&&(d.map.value=x.map,t(x.map,d.mapTransform))}function o(d,x){d.dashSize.value=x.dashSize,d.totalSize.value=x.dashSize+x.gapSize,d.scale.value=x.scale}function l(d,x,v,w){d.diffuse.value.copy(x.color),d.opacity.value=x.opacity,d.size.value=x.size*v,d.scale.value=w*.5,x.map&&(d.map.value=x.map,t(x.map,d.uvTransform)),x.alphaMap&&(d.alphaMap.value=x.alphaMap,t(x.alphaMap,d.alphaMapTransform)),x.alphaTest>0&&(d.alphaTest.value=x.alphaTest)}function c(d,x){d.diffuse.value.copy(x.color),d.opacity.value=x.opacity,d.rotation.value=x.rotation,x.map&&(d.map.value=x.map,t(x.map,d.mapTransform)),x.alphaMap&&(d.alphaMap.value=x.alphaMap,t(x.alphaMap,d.alphaMapTransform)),x.alphaTest>0&&(d.alphaTest.value=x.alphaTest)}function h(d,x){d.specular.value.copy(x.specular),d.shininess.value=Math.max(x.shininess,1e-4)}function p(d,x){x.gradientMap&&(d.gradientMap.value=x.gradientMap)}function f(d,x){d.metalness.value=x.metalness,x.metalnessMap&&(d.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,d.metalnessMapTransform)),d.roughness.value=x.roughness,x.roughnessMap&&(d.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,d.roughnessMapTransform)),x.envMap&&(d.envMapIntensity.value=x.envMapIntensity)}function u(d,x,v){d.ior.value=x.ior,x.diffuseRoughness>0&&(d.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),x.sheen>0&&(d.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),d.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(d.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,d.sheenColorMapTransform)),x.sheenRoughnessMap&&(d.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,d.sheenRoughnessMapTransform))),x.clearcoat>0&&(d.clearcoat.value=x.clearcoat,d.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(d.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,d.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(d.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===hn&&d.clearcoatNormalScale.value.negate())),x.dispersion>0&&(d.dispersion.value=x.dispersion),x.retroreflectivity>0&&(d.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(d.iridescence.value=x.iridescence,d.iridescenceIOR.value=x.iridescenceIOR,d.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(d.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,d.iridescenceMapTransform)),x.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),x.transmission>0&&(d.transmission.value=x.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(d.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,d.transmissionMapTransform)),d.thickness.value=x.thickness,x.thicknessMap&&(d.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=x.attenuationDistance,d.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(d.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(d.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=x.specularIntensity,d.specularColor.value.copy(x.specularColor),x.specularColorMap&&(d.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,d.specularColorMapTransform)),x.specularIntensityMap&&(d.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,x){x.matcap&&(d.matcap.value=x.matcap)}function y(d,x){let v=e.get(x).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ly(n,e,t,i){let s={},r={};function a(v,w){let M=w.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,w){let M=s[v.id];M===void 0&&(_(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",d));let E=w.program;i.updateUBOMapping(v,E);let m=e.render.frame;r[v.id]!==m&&(c(v),r[v.id]=m)}function l(v){let w=n.createBuffer(),M=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],M=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let m=0,g=M.length;m<g;m++){let b=M[m];if(Array.isArray(b))for(let P=0,A=b.length;P<A;P++)h(b[P],m,P,E);else h(b,m,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,w,M,E){if(f(v,w,M,E)===!0){let m=v.__offset,g=v.value;if(Array.isArray(g)){let b=0;for(let P=0;P<g.length;P++){let A=g[P],L=y(A,!0);p(A,v.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,m,v.__data)}}function p(v,w,M){typeof v=="number"||typeof v=="boolean"?w[M]=v:v.isMatrix3?(w[M]=v.elements[0],w[M+1]=v.elements[1],w[M+2]=v.elements[2],w[M+3]=0,w[M+4]=v.elements[3],w[M+5]=v.elements[4],w[M+6]=v.elements[5],w[M+7]=0,w[M+8]=v.elements[6],w[M+9]=v.elements[7],w[M+10]=v.elements[8],w[M+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-M),M):v.toArray(w,M)}function f(v,w,M,E){let m=v.value,g=w+"_"+M;if(Array.isArray(m)){E[g]===void 0&&(E[g]=[]);let b=E[g],P=!1;for(let A=0;A<m.length;A++)u(m[A],b,A)===!0&&(P=!0);return P}return u(m,E,g)}function u(v,w,M){if(w[M]===void 0)return typeof v=="number"||typeof v=="boolean"?w[M]=v:ArrayBuffer.isView(v)?w[M]=v.slice():w[M]=v.clone(),!0;{let E=w[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return w[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function _(v){let w=v.uniforms,M=0,E=16;for(let g=0,b=w.length;g<b;g++){let P=Array.isArray(w[g])?w[g]:[w[g]];for(let A=0,L=P.length;A<L;A++){let k=P[A],N=Array.isArray(k.value)?k.value:[k.value],F=Array.isArray(w[g])||Array.isArray(k.value),V=M;for(let z=0,J=N.length;z<J;z++){let K=N[z],Y=y(K,F),ce=M%E,_e=ce%Y.boundary,Ue=ce+_e;M+=_e,Ue!==0&&E-Ue<Y.storage&&(M+=E-Ue),z===0&&(V=M),M+=Y.storage}let X=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new X((M-V)/Float32Array.BYTES_PER_ELEMENT),k.__offset=V}}let m=M%E;return m>0&&(M+=E-m),v.__size=M,v.__cache={},this}function y(v,w){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):je("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(v){let w=v.target;w.removeEventListener("dispose",d),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:x}}var cy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function hy(){return Ui===null&&(Ui=new da(cy,16,16,Ms,fi),Ui.name="DFG_LUT",Ui.minFilter=An,Ui.magFilter=An,Ui.wrapS=Ti,Ui.wrapT=Ti,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var bc=class{constructor(e={}){let{canvas:t=Pd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Dn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let y=u,d=new Set([Bl,Ol,Fl]),x=new Set([Dn,hi,Ar,Xs,Dl,Nl]),v=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,m=null,g=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,k=null,N=null,F=null,V=null;this._outputColorSpace=wn;let X=0,z=0,J=null,K=-1,Y=null,ce=new Ut,_e=new Ut,Ue=null,$=new tt(0),ye=0,Ae=t.width,Ge=t.height,Se=1,Be=null,Rt=null,We=new Ut(0,0,Ae,Ge),ot=new Ut(0,0,Ae,Ge),gt=!1,se=new ps,me=new hl,ue=!1,De=!1,Te=new mt,st=new U,He=new Ut,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function bt(){return J===null?Se:1}let B=i;function Zt(T,O){return t.getContext(T,O)}let dt,Pt,de,Ht,qe,et,R,S,H,re,ne,pe,ve,ee,te,ge,Ne,D,Q,ae,fe,we,Ee;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),B===null){let O="webgl2";if(B=Zt(O,T),B===null)throw Zt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(T){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Ze("WebGLRenderer: "+T.message),T}function $e(){dt=new M1(B),dt.init(),fe=new iy(B,dt),Pt=new h1(B,dt,e,fe),de=new ty(B,dt),Pt.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),N=B.createFramebuffer(),F=B.createFramebuffer(),V=B.createFramebuffer(),Ht=new T1(B),qe=new z_,et=new ny(B,dt,de,qe,Pt,fe,Ht),R=new v1(A),S=new Sm(B),we=new l1(B,S),H=new b1(B,S,Ht,we),re=new A1(B,H,S,we,Ht),D=new w1(B,Pt,et),te=new f1(qe),ne=new G_(A,R,dt,Pt,we,te),pe=new oy(A,qe),ve=new H_,ee=new J_(dt),Ne=new o1(A,R,de,re,_,l),ge=new ey(A,re,Pt),Ee=new ly(B,Ht,Pt,de),Q=new c1(B,dt,Ht),ae=new S1(B,dt,Ht),Ht.programs=ne.programs,A.capabilities=Pt,A.extensions=dt,A.properties=qe,A.renderLists=ve,A.shadowMap=ge,A.state=de,A.info=Ht}y!==Dn&&(P=new C1(y,t.width,t.height,o,s,r));let oe=new Mf(A,B);this.xr=oe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=dt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=dt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(T){T===void 0||T===Se||(Se=T,this.setSize(Ae,Ge,!1))},this.getSize=function(T){return T.set(Ae,Ge)},this.setSize=function(T,O,Z=!0){if(oe.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=T,Ge=O,t.width=Math.floor(T*Se),t.height=Math.floor(O*Se),Z===!0&&(t.style.width=T+"px",t.style.height=O+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Ae*Se,Ge*Se).floor()},this.setDrawingBufferSize=function(T,O,Z){Ae=T,Ge=O,Se=Z,t.width=Math.floor(T*Z),t.height=Math.floor(O*Z),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(y===Dn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ce)},this.getViewport=function(T){return T.copy(We)},this.setViewport=function(T,O,Z,W){T.isVector4?We.set(T.x,T.y,T.z,T.w):We.set(T,O,Z,W),de.viewport(ce.copy(We).multiplyScalar(bt()).round())},this.getScissor=function(T){return T.copy(ot)},this.setScissor=function(T,O,Z,W){T.isVector4?ot.set(T.x,T.y,T.z,T.w):ot.set(T,O,Z,W),de.scissor(_e.copy(ot).multiplyScalar(bt()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(T){de.setScissorTest(gt=T)},this.setOpaqueSort=function(T){Be=T},this.setTransparentSort=function(T){Rt=T},this.getClearColor=function(T){return T.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,Z=!0){let W=0;if(T){let q=!1;if(J!==null){let Me=J.texture.format;q=d.has(Me)}if(q){let Me=J.texture.type,Fe=x.has(Me),be=Ne.getClearColor(),Le=Ne.getClearAlpha(),Xe=be.r,Qe=be.g,_t=be.b;Fe?(v[0]=Xe,v[1]=Qe,v[2]=_t,v[3]=Le,B.clearBufferuiv(B.COLOR,0,v)):(w[0]=Xe,w[1]=Qe,w[2]=_t,w[3]=Le,B.clearBufferiv(B.COLOR,0,w))}else W|=B.COLOR_BUFFER_BIT}O&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),P!==null&&P.dispose(),Ne.dispose(),ve.dispose(),ee.dispose(),et.dispose(),qe.dispose(),R.dispose(),re.dispose(),H.dispose(),we.dispose(),Ee.dispose(),ne.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",ru),oe.removeEventListener("sessionend",au),Is.stop()};function lt(T){T.preventDefault(),sf("WebGLRenderer: Context Lost."),L=!0}function ze(){sf("WebGLRenderer: Context Restored."),L=!1;let T=Ht.autoReset,O=ge.enabled,Z=ge.autoUpdate,W=ge.needsUpdate,q=ge.type;$e(),Ht.autoReset=T,ge.enabled=O,ge.autoUpdate=Z,ge.needsUpdate=W,ge.type=q}function Ce(T){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ct(T){let O=T.target;O.removeEventListener("dispose",ct),Jt(O)}function Jt(T){ei(T),qe.remove(T)}function ei(T){let O=qe.get(T).programs;O!==void 0&&(O.forEach(function(Z){ne.releaseProgram(Z)}),(T.isShaderMaterial||T.isNodeMaterial)&&ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Z,W,q,Me){O===null&&(O=ut);let Fe=q.isMesh&&q.matrixWorld.determinantAffine()<0,be=a0(T,O,Z,W,q);de.setMaterial(W,Fe);let Le=Z.index,Xe=1;if(W.wireframe===!0){if(Le=H.getWireframeAttribute(Z),Le===void 0)return;Xe=2}let Qe=Z.drawRange,_t=Z.attributes.position,ke=Qe.start*Xe,pt=(Qe.start+Qe.count)*Xe;Me!==null&&(ke=Math.max(ke,Me.start*Xe),pt=Math.min(pt,(Me.start+Me.count)*Xe)),Le!==null?(ke=Math.max(ke,0),pt=Math.min(pt,Le.count)):_t!=null&&(ke=Math.max(ke,0),pt=Math.min(pt,_t.count));let Wt=pt-ke;if(Wt<0||Wt===1/0)return;we.setup(q,W,be,Z,Le);let Nt,It=Q;if(Le!==null&&(Nt=S.get(Le),It=ae,It.setIndex(Nt)),q.isMesh)W.wireframe===!0?(de.setLineWidth(W.wireframeLinewidth*bt()),It.setMode(B.LINES)):It.setMode(B.TRIANGLES);else if(q.isLine){let pn=W.linewidth;pn===void 0&&(pn=1),de.setLineWidth(pn*bt()),q.isLineSegments?It.setMode(B.LINES):q.isLineLoop?It.setMode(B.LINE_LOOP):It.setMode(B.LINE_STRIP)}else q.isPoints?It.setMode(B.POINTS):q.isSprite&&It.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))It.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let pn=q._multiDrawStarts,Oe=q._multiDrawCounts,Tn=q._multiDrawCount,St=Le?S.get(Le).bytesPerElement:1,Ls=qe.get(W).currentProgram.getUniforms();for(let mn=0;mn<Tn;mn++)Ls.setValue(B,"_gl_DrawID",mn),It.render(pn[mn]/St,Oe[mn])}else if(q.isInstancedMesh)It.renderInstances(ke,Wt,q.count);else if(Z.isInstancedBufferGeometry){let pn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Oe=Math.min(Z.instanceCount,pn);It.renderInstances(ke,Wt,Oe)}else It.render(ke,Wt)};function su(T,O,Z,W){k!==null&&T.isNodeMaterial&&k.setObject(W,T),ue===!0&&te.setState(T,Z,!1),T.transparent===!0&&T.side===Li&&T.forceSinglePass===!1?(T.side=hn,T.needsUpdate=!0,Xr(T,O,W),T.side=ys,T.needsUpdate=!0,Xr(T,O,W),T.side=Li):Xr(T,O,W)}this.compile=function(T,O,Z=null){Z===null&&(Z=T),k!==null&&k.renderStart(T,O,Z),m=ee.get(Z),m.init(O),b.push(m),Z.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),T!==Z&&T.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights(),k!==null&&k.updateLights(m.state.lightsArray),De=this.localClippingEnabled,ue=te.init(this.clippingPlanes,De),ue===!0&&te.setGlobalState(this.clippingPlanes,O),k!==null&&ge.render(m.state.shadowsArray,Z,O);let W=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Me=q.material;if(Me)if(Array.isArray(Me))for(let Fe=0;Fe<Me.length;Fe++){let be=Me[Fe];su(be,Z,O,q),W.add(be)}else su(Me,Z,O,q),W.add(Me)}),m=b.pop(),k!==null&&k.renderEnd(),W},this.compileAsync=function(T,O,Z=null){let W=this.compile(T,O,Z);return new Promise(q=>{function Me(){if(W.forEach(function(Fe){let Le=qe.get(Fe).currentProgram;(Le===void 0||Le.isReady())&&W.delete(Fe)}),W.size===0){q(T);return}setTimeout(Me,10)}dt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Xc=null;function s0(T){Xc&&Xc(T)}function ru(){Is.stop()}function au(){Is.start()}let Is=new cp;Is.setAnimationLoop(s0),typeof self<"u"&&Is.setContext(self),this.setAnimationLoop=function(T){Xc=T,oe.setAnimationLoop(T),T===null?Is.stop():Is.start()},oe.addEventListener("sessionstart",ru),oe.addEventListener("sessionend",au),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(T,O);let Z=oe.enabled===!0&&oe.isPresenting===!0,W=P!==null&&(J===null||Z)&&P.begin(A,J);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(O),O=oe.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,O,J),m=ee.get(T,b.length),m.init(O),m.state.textureUnits=et.getTextureUnits(),b.push(m),Te.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?me.setFromArrayCamera(O):se.setFromProjectionMatrix(Te,Kn,O.reversedDepth),De=this.localClippingEnabled,ue=te.init(this.clippingPlanes,De),E=ve.get(T,g.length),E.init(),g.push(E),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Fe=A.xr.getDepthSensingMesh();Fe!==null&&qc(Fe,O,-1/0,A.sortObjects)}qc(T,O,0,A.sortObjects),E.finish(),k!==null&&k.updateLights(m.state.lightsArray),A.sortObjects===!0&&E.sort(Be,Rt),xt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,xt&&Ne.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),ue===!0&&te.beginShadows();let q=m.state.shadowsArray;if(ge.render(q,T,O),ue===!0&&te.endShadows(),(W&&P.hasRenderPass())===!1){let Fe=E.opaque,be=E.transmissive;if(m.setupLights(),O.isArrayCamera){let Le=O.cameras;if(be.length>0)for(let Xe=0,Qe=Le.length;Xe<Qe;Xe++){let _t=Le[Xe];lu(Fe,be,T,_t)}xt&&Ne.render(T);for(let Xe=0,Qe=Le.length;Xe<Qe;Xe++){let _t=Le[Xe];ou(E,T,_t,_t.viewport)}}else be.length>0&&lu(Fe,be,T,O),xt&&Ne.render(T),ou(E,T,O)}J!==null&&z===0&&(et.updateMultisampleRenderTarget(J),et.updateRenderTargetMipmap(J)),W&&P.end(A),T.isScene===!0&&T.onAfterRender(A,T,O),we.resetDefaultState(),K=-1,Y=null,b.pop(),b.length>0?(m=b[b.length-1],et.setTextureUnits(m.state.textureUnits),ue===!0&&te.setGlobalState(A.clippingPlanes,m.state.camera)):m=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,k!==null&&k.renderEnd()};function qc(T,O,Z,W){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){let Fe=O.isArrayCamera?me:se;if(!T.frustumCulled||T.intersectsFrustum(Fe)){W&&He.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Te);let be=re.update(T),Le=T.material;Le.visible&&E.push(T,be,Le,Z,He.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Fe=O.isArrayCamera?me:se;if(!T.frustumCulled||T.intersectsFrustum(Fe)){let be=re.update(T),Le=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),He.copy(T.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),He.copy(be.boundingSphere.center)),He.applyMatrix4(T.matrixWorld).applyMatrix4(Te)),Array.isArray(Le)){let Xe=be.groups;for(let Qe=0,_t=Xe.length;Qe<_t;Qe++){let ke=Xe[Qe],pt=Le[ke.materialIndex];pt&&pt.visible&&E.push(T,be,pt,Z,He.z,ke,O)}}else Le.visible&&E.push(T,be,Le,Z,He.z,null,O)}}}let Me=T.children;for(let Fe=0,be=Me.length;Fe<be;Fe++)qc(Me[Fe],O,Z,W)}function ou(T,O,Z,W){let{opaque:q,transmissive:Me,transparent:Fe}=T;m.setupLightsView(Z),ue===!0&&te.setGlobalState(A.clippingPlanes,Z),W&&de.viewport(ce.copy(W)),q.length>0&&xo(q,O,Z),Me.length>0&&xo(Me,O,Z),Fe.length>0&&xo(Fe,O,Z),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function lu(T,O,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(m.state.transmissionRenderTarget[W.id]===void 0){let ke=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");m.state.transmissionRenderTarget[W.id]=new Gn(1,1,{generateMipmaps:!0,type:ke?fi:Dn,minFilter:Ws,samples:Math.max(4,Pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Me=m.state.transmissionRenderTarget[W.id],Fe=W.viewport||ce;Me.setSize(Fe.z*A.transmissionResolutionScale,Fe.w*A.transmissionResolutionScale);let be=A.getRenderTarget(),Le=A.getActiveCubeFace(),Xe=A.getActiveMipmapLevel();A.setRenderTarget(Me),A.getClearColor($),ye=A.getClearAlpha(),ye<1&&A.setClearColor(16777215,.5),A.clear(),xt&&Ne.render(Z);let Qe=A.toneMapping;A.toneMapping=Di;let _t=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),ue===!0&&te.setGlobalState(A.clippingPlanes,W),xo(T,Z,W),et.updateMultisampleRenderTarget(Me),et.updateRenderTargetMipmap(Me),dt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let pt=0,Wt=O.length;pt<Wt;pt++){let Nt=O[pt],{object:It,geometry:pn,material:Oe,group:Tn}=Nt;if(Oe.side===Li&&It.layers.test(W.layers)){let St=Oe.side;Oe.side=hn,Oe.needsUpdate=!0,cu(It,Z,W,pn,Oe,Tn),Oe.side=St,Oe.needsUpdate=!0,ke=!0}}ke===!0&&(et.updateMultisampleRenderTarget(Me),et.updateRenderTargetMipmap(Me))}A.setRenderTarget(be,Le,Xe),A.setClearColor($,ye),_t!==void 0&&(W.viewport=_t),A.toneMapping=Qe}function xo(T,O,Z){let W=O.isScene===!0?O.overrideMaterial:null;for(let q=0,Me=T.length;q<Me;q++){let Fe=T[q],{object:be,geometry:Le,group:Xe}=Fe,Qe=Fe.material;Qe.allowOverride===!0&&W!==null&&(Qe=W),be.layers.test(Z.layers)&&cu(be,O,Z,Le,Qe,Xe)}}function cu(T,O,Z,W,q,Me){k!==null&&q.isNodeMaterial&&k.setObject(T,q),T.onBeforeRender(A,O,Z,W,q,Me),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(A,O,Z,W,T,Me),q.transparent===!0&&q.side===Li&&q.forceSinglePass===!1?(q.side=hn,q.needsUpdate=!0,A.renderBufferDirect(Z,O,W,q,T,Me),q.side=ys,q.needsUpdate=!0,A.renderBufferDirect(Z,O,W,q,T,Me),q.side=Li):A.renderBufferDirect(Z,O,W,q,T,Me),T.onAfterRender(A,O,Z,W,q,Me)}function hu(T){let O=0;for(let Z of T)Z.texture!==null&&O++;return O}function Xr(T,O,Z){O.isScene!==!0&&(O=ut);let W=qe.get(T),q=m.state.lights,Me=m.state.shadowsArray,Fe=q.state.version,be=ne.getParameters(T,q.state,Me,O,Z,m.state.lightProbeGridArray),Le=ne.getProgramCacheKey(be),Xe=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let Qe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=R.get(T.envMap||W.environment,Qe),W.envMapRotation=W.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Xe===void 0&&(T.addEventListener("dispose",ct),Xe=new Map,W.programs=Xe,W.programVariants=new Map);let _t=Xe.get(Le);if(_t!==void 0){if(W.currentProgram===_t&&W.lightsStateVersion===Fe)return uu(T,be),_t}else be.uniforms=ne.getUniforms(T),k!==null&&T.isNodeMaterial&&k.build(T,Z,be),T.onBeforeCompile(be,A),_t=ne.acquireProgram(be,Le),Xe.set(Le,_t),W.uniforms=be.uniforms;let ke=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ke.clippingPlanes=te.uniform),uu(T,be),W.needsLights=l0(T),W.lightsStateVersion=Fe,W.needsLights&&(ke.ambientLightColor.value=q.state.ambient,ke.sunLights.value=q.state.sun,ke.sunLightShadows.value=q.state.sunShadow,ke.directionalLights.value=q.state.directional,ke.directionalLightShadows.value=q.state.directionalShadow,ke.spotLights.value=q.state.spot,ke.spotLightShadows.value=q.state.spotShadow,ke.rectAreaLights.value=q.state.rectArea,ke.ltc_1.value=q.state.rectAreaLTC1,ke.ltc_2.value=q.state.rectAreaLTC2,ke.pointLights.value=q.state.point,ke.pointLightShadows.value=q.state.pointShadow,ke.hemisphereLights.value=q.state.hemi,ke.sunShadowMatrix.value=q.state.sunShadowMatrix,ke.sunShadowCascade.value=q.state.sunShadowCascade,ke.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ke.spotLightMatrix.value=q.state.spotLightMatrix,ke.spotLightMap.value=q.state.spotLightMap,ke.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=hu(m.state.lightProbeGridArray),W.currentProgram=_t,W.uniformsList=null,_t}function r0(T,O,Z,W,q){let Me=qe.get(T),Fe=Me.currentProgram.id+","+W+","+q,be=Me.programVariants.get(Fe);return be===void 0?(be=Xr(T,O,Z),Me.programVariants.set(Fe,be)):(Me.currentProgram=be,Me.uniformsList=null,Me.outputColorSpace=W,Me.toneMapping=q),be}function fu(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Cr.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function uu(T,O){let Z=qe.get(T);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function a0(T,O,Z,W,q){O.isScene!==!0&&(O=ut),et.resetTextureUnits();let Me=O.fog,Fe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,be=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:yt.workingColorSpace,Le=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Xe=R.get(W.envMap||Fe,Le),Qe=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,_t=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ke=!!Z.morphAttributes.position,pt=!!Z.morphAttributes.normal,Wt=!!Z.morphAttributes.color,Nt=Di;W.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Nt=A.toneMapping);let It=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,pn=It!==void 0?It.length:0,Oe=qe.get(W),Tn=m.state.lights;if(ue===!0&&(De===!0||T!==Y)){let Ot=T===Y&&W.id===K;te.setState(W,T,Ot)}let St=!1,Ls=!1;W.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==Tn.state.version||q.isBatchedMesh&&Oe.batching===!1||!q.isBatchedMesh&&Oe.batching===!0||q.isBatchedMesh&&Oe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Oe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Oe.instancing===!1||!q.isInstancedMesh&&Oe.instancing===!0||q.isSkinnedMesh&&Oe.skinning===!1||!q.isSkinnedMesh&&Oe.skinning===!0||q.isInstancedMesh&&Oe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Oe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Oe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Oe.instancingMorph===!1&&q.morphTexture!==null||Oe.envMap!==Xe||W.fog===!0&&Oe.fog!==Me||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==te.numPlanes||Oe.numIntersection!==te.numIntersection)||Oe.vertexAlphas!==Qe||Oe.vertexTangents!==_t||Oe.morphTargets!==ke||Oe.morphNormals!==pt||Oe.morphColors!==Wt||Oe.morphTargetsCount!==pn||Oe.numLightProbeGrids!==hu(m.state.lightProbeGridArray)?St=!0:(Oe.outputColorSpace!==be||Oe.toneMapping!==Nt)&&(Ls=!0):(St=!0,Oe.__version=W.version);let mn=Oe.currentProgram;(St===!0||Ls===!0)&&(mn=Ls===!0?r0(W,O,q,be,Nt):Xr(W,O,q),k&&W.isNodeMaterial&&k.onUpdateProgram(W,mn,Oe));let _o=!1,cs=!1,Ds=!1,Mt=mn.getUniforms(),rn=Oe.uniforms;if(de.useProgram(mn.program)&&(_o=!0,cs=!0,Ds=!0),W.id!==K&&(K=W.id,cs=!0),_o||Y!==T){de.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Mt.setValue(B,"projectionMatrix",T.projectionMatrix),Mt.setValue(B,"viewMatrix",T.matrixWorldInverse);let Qt=Mt.map.cameraPosition;Qt!==void 0&&Qt.setValue(B,st.setFromMatrixPosition(T.matrixWorld)),Pt.logarithmicDepthBuffer&&Mt.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Mt.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,cs=!0,Ds=!0)}if(Oe.needsLights&&(Tn.state.sunShadowMap.length>0&&Mt.setValue(B,"sunShadowMap",Tn.state.sunShadowMap,et),Tn.state.directionalShadowMap.length>0&&Mt.setValue(B,"directionalShadowMap",Tn.state.directionalShadowMap,et),Tn.state.spotShadowMap.length>0&&Mt.setValue(B,"spotShadowMap",Tn.state.spotShadowMap,et),Tn.state.pointShadowMap.length>0&&Mt.setValue(B,"pointShadowMap",Tn.state.pointShadowMap,et)),q.isSkinnedMesh){Mt.setOptional(B,q,"bindMatrix"),Mt.setOptional(B,q,"bindMatrixInverse");let Ot=q.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),Mt.setValue(B,"boneTexture",Ot.boneTexture,et))}q.isBatchedMesh&&(Mt.setOptional(B,q,"batchingTexture"),Mt.setValue(B,"batchingTexture",q._matricesTexture,et),Mt.setOptional(B,q,"batchingIdTexture"),Mt.setValue(B,"batchingIdTexture",q._indirectTexture,et),Mt.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&Mt.setValue(B,"batchingColorTexture",q._colorsTexture,et));let ti=Z.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&D.update(q,Z,mn),(cs||Oe.receiveShadow!==q.receiveShadow)&&(Oe.receiveShadow=q.receiveShadow,Mt.setValue(B,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(rn.envMapIntensity.value=O.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=hy()),cs){if(Mt.setValue(B,"toneMappingExposure",A.toneMappingExposure),Oe.needsLights&&o0(rn,Ds),Me&&W.fog===!0&&pe.refreshFogUniforms(rn,Me),pe.refreshMaterialUniforms(rn,W,Se,Ge,m.state.transmissionRenderTarget[T.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Ot=M,Qt=0;for(let Mi of m.state.lightProbeGridArray)Mi.texture!==null&&(Ot.textures[Qt]=Mi.texture,Ot.min[Qt]=Mi.boundingBox.min,Ot.max[Qt]=Mi.boundingBox.max,Ot.resolution[Qt]=Mi.resolution,Ot.intensity[Qt]=Mi.intensity,Qt++);for(let Mi in Ot)Ot[Mi].length=Qt;rn.probesSH.value=Ot.textures,rn.probesMin.value=Ot.min,rn.probesMax.value=Ot.max,rn.probesResolution.value=Ot.resolution,rn.probesIntensity.value=Ot.intensity}Cr.upload(B,fu(Oe),rn,et)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Cr.upload(B,fu(Oe),rn,et),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Mt.setValue(B,"center",q.center),Mt.setValue(B,"modelViewMatrix",q.modelViewMatrix),Mt.setValue(B,"normalMatrix",q.normalMatrix),Mt.setValue(B,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Ot=W.uniformsGroups;for(let Qt=0,Mi=Ot.length;Qt<Mi;Qt++){let pu=Ot[Qt];Ee.update(pu,mn),Ee.bind(pu,mn)}}return mn}function o0(T,O){T.ambientLightColor.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function l0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(T,O,Z){let W=qe.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),qe.get(T.texture).__webglTexture=O,qe.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let Z=qe.get(T);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,Z=0){J=T,X=O,z=Z;let W=null,q=!1,Me=!1;if(T){let be=qe.get(T);if(be.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(B.FRAMEBUFFER,be.__webglFramebuffer),ce.copy(T.viewport),_e.copy(T.scissor),Ue=T.scissorTest,de.viewport(ce),de.scissor(_e),de.setScissorTest(Ue),K=-1;return}else if(be.__webglFramebuffer===void 0)et.setupRenderTarget(T);else if(be.__hasExternalTextures)et.rebindTextures(T,qe.get(T.texture).__webglTexture,qe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Qe=T.depthTexture;if(be.__boundDepthTexture!==Qe){if(Qe!==null&&qe.has(Qe)&&(T.width!==Qe.image.width||T.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(T)}}let Le=T.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Me=!0);let Xe=qe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xe[O])?W=Xe[O][Z]:W=Xe[O],q=!0):T.samples>0&&et.useMultisampledRTT(T)===!1?W=qe.get(T).__webglMultisampledFramebuffer:Array.isArray(Xe)?W=Xe[Z]:W=Xe,ce.copy(T.viewport),_e.copy(T.scissor),Ue=T.scissorTest}else ce.copy(We).multiplyScalar(Se).round(),_e.copy(ot).multiplyScalar(Se).round(),Ue=gt;if(Z!==0&&(W=N),de.bindFramebuffer(B.FRAMEBUFFER,W)&&de.drawBuffers(T,W),de.viewport(ce),de.scissor(_e),de.setScissorTest(Ue),q){let be=qe.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,be.__webglTexture,Z)}else if(Me){let be=O;for(let Le=0;Le<T.textures.length;Le++){let Xe=qe.get(T.textures[Le]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Le,Xe.__webglTexture,Z,be)}}else if(T!==null&&Z!==0){let be=qe.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,be.__webglTexture,Z)}K=-1};function du(T){let O=qe.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Pt.textureFormatReadable(T.format),O.__typeReadable=Pt.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,Z,W,q,Me,Fe,be=0){if(!(T&&T.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=qe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(Le=Le[Fe]),Array.isArray(Le)&&(Le=Le[0]),Le){let Xe=de.getBoundFramebuffer(B.READ_FRAMEBUFFER);de.bindFramebuffer(B.READ_FRAMEBUFFER,Le);try{let Qe=T.textures[be],_t=Qe.format,ke=Qe.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+be);let pt=du(Qe);if(pt.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-W&&Z>=0&&Z<=T.height-q&&B.readPixels(O,Z,W,q,fe.convert(_t),fe.convert(ke),Me)}finally{de.bindFramebuffer(B.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(T,O,Z,W,q,Me,Fe,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=qe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(Le=Le[Fe]),Array.isArray(Le)&&(Le=Le[0]),Le)if(O>=0&&O<=T.width-W&&Z>=0&&Z<=T.height-q){let Xe=de.getBoundFramebuffer(B.READ_FRAMEBUFFER);de.bindFramebuffer(B.READ_FRAMEBUFFER,Le);let Qe=T.textures[be],_t=Qe.format,ke=Qe.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+be);let pt=du(Qe);if(pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Wt),B.bufferData(B.PIXEL_PACK_BUFFER,Me.byteLength,B.STREAM_READ),B.readPixels(O,Z,W,q,fe.convert(_t),fe.convert(ke),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(B.READ_FRAMEBUFFER,Xe);let Nt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ld(B,Nt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Wt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Me),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Wt),B.deleteSync(Nt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,Z=0){let W=Math.pow(2,-Z),q=Math.floor(T.image.width*W),Me=Math.floor(T.image.height*W),Fe=O!==null?O.x:0,be=O!==null?O.y:0;et.setTexture2D(T,0),de.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,Fe,be,q,Me),de.unbindTexture()},this.copyTextureToTexture=function(T,O,Z=null,W=null,q=0,Me=0){let Fe,be,Le,Xe,Qe,_t,ke,pt,Wt,Nt=T.isCompressedTexture?T.mipmaps[Me]:T.image;if(Z!==null)Fe=Z.max.x-Z.min.x,be=Z.max.y-Z.min.y,Le=Z.isBox3?Z.max.z-Z.min.z:1,Xe=Z.min.x,Qe=Z.min.y,_t=Z.isBox3?Z.min.z:0;else{let Mt=Math.pow(2,-q);Fe=Math.floor(T.width*Mt),be=Math.floor(T.height*Mt),T.isDataArrayTexture?Le=Nt.depth:T.isData3DTexture?Le=Math.floor(Nt.depth*Mt):Le=1,Xe=0,Qe=0,_t=0}W!==null?(ke=W.x,pt=W.y,Wt=W.z):(ke=0,pt=0,Wt=0);let It=fe.convert(O.format),pn=fe.convert(O.type),Oe;O.isData3DTexture?(et.setTexture3D(O,0),Oe=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(et.setTexture2DArray(O,0),Oe=B.TEXTURE_2D_ARRAY):(et.setTexture2D(O,0),Oe=B.TEXTURE_2D),de.activeTexture(B.TEXTURE0),de.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),de.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),de.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let Tn=de.getParameter(B.UNPACK_ROW_LENGTH),St=de.getParameter(B.UNPACK_IMAGE_HEIGHT),Ls=de.getParameter(B.UNPACK_SKIP_PIXELS),mn=de.getParameter(B.UNPACK_SKIP_ROWS),_o=de.getParameter(B.UNPACK_SKIP_IMAGES);de.pixelStorei(B.UNPACK_ROW_LENGTH,Nt.width),de.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Nt.height),de.pixelStorei(B.UNPACK_SKIP_PIXELS,Xe),de.pixelStorei(B.UNPACK_SKIP_ROWS,Qe),de.pixelStorei(B.UNPACK_SKIP_IMAGES,_t);let cs=T.isDataArrayTexture||T.isData3DTexture,Ds=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let Mt=qe.get(T),rn=qe.get(O),ti=qe.get(Mt.__renderTarget),Ot=qe.get(rn.__renderTarget);de.bindFramebuffer(B.READ_FRAMEBUFFER,ti.__webglFramebuffer),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Qt=0;Qt<Le;Qt++)cs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qe.get(T).__webglTexture,q,_t+Qt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qe.get(O).__webglTexture,Me,Wt+Qt)),B.blitFramebuffer(Xe,Qe,Xe+Fe,Qe+be,ke,pt,ke+Fe,pt+be,B.DEPTH_BUFFER_BIT,B.NEAREST);de.bindFramebuffer(B.READ_FRAMEBUFFER,null),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||qe.has(T)){let Mt=qe.get(T),rn=qe.get(O);de.bindFramebuffer(B.READ_FRAMEBUFFER,F),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,V);for(let ti=0;ti<Le;ti++)cs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Mt.__webglTexture,q,_t+ti):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Mt.__webglTexture,q),Ds?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,rn.__webglTexture,Me,Wt+ti):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,rn.__webglTexture,Me),q!==0?B.blitFramebuffer(Xe,Qe,Xe+Fe,Qe+be,ke,pt,ke+Fe,pt+be,B.COLOR_BUFFER_BIT,B.NEAREST):Ds?B.copyTexSubImage3D(Oe,Me,ke,pt,Wt+ti,Xe,Qe,Fe,be):B.copyTexSubImage2D(Oe,Me,ke,pt,Xe,Qe,Fe,be);de.bindFramebuffer(B.READ_FRAMEBUFFER,null),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ds?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Oe,Me,ke,pt,Wt,Fe,be,Le,It,pn,Nt.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Oe,Me,ke,pt,Wt,Nt.width,Nt.height,Le,It,Nt.data):B.texSubImage3D(Oe,Me,ke,pt,Wt,Fe,be,Le,It,pn,Nt):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Me,ke,pt,Fe,be,It,pn,Nt.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Me,ke,pt,Nt.width,Nt.height,It,Nt.data):B.texSubImage2D(B.TEXTURE_2D,Me,ke,pt,Fe,be,It,pn,Nt);de.pixelStorei(B.UNPACK_ROW_LENGTH,Tn),de.pixelStorei(B.UNPACK_IMAGE_HEIGHT,St),de.pixelStorei(B.UNPACK_SKIP_PIXELS,Ls),de.pixelStorei(B.UNPACK_SKIP_ROWS,mn),de.pixelStorei(B.UNPACK_SKIP_IMAGES,_o),Me===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Oe),de.unbindTexture()},this.initRenderTarget=function(T){qe.get(T).__webglFramebuffer===void 0&&et.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?et.setTextureCube(T,0):T.isData3DTexture?et.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?et.setTexture2DArray(T,0):et.setTexture2D(T,0),de.unbindTexture()},this.resetState=function(){X=0,z=0,J=null,de.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var Ja=new U;function $n(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ja.copy(e),Ja[i]=0,Ja.normalize();let c=.5*a/(a+o),h=1-Ja.angleTo(n)/l;return Math.sign(Ja[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Ka=class n extends cn{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,c=new U,h=new U(e,t,i).divideScalar(2).subScalar(r),p=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,_=p.length/6,y=new U,d=.5/a;for(let x=0,v=0;x<p.length;x+=3,v+=2)switch(l.fromArray(p,x),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),p[x+0]=h.x*Math.sign(l.x)+c.x*r,p[x+1]=h.y*Math.sign(l.y)+c.y*r,p[x+2]=h.z*Math.sign(l.z)+c.z*r,f[x+0]=c.x,f[x+1]=c.y,f[x+2]=c.z,Math.floor(x/_)){case 0:y.set(1,0,0),u[v+0]=$n(y,c,"z","y",r,i),u[v+1]=1-$n(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),u[v+0]=1-$n(y,c,"z","y",r,i),u[v+1]=1-$n(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),u[v+0]=1-$n(y,c,"x","z",r,e),u[v+1]=$n(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),u[v+0]=1-$n(y,c,"x","z",r,e),u[v+1]=1-$n(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),u[v+0]=1-$n(y,c,"x","y",r,e),u[v+1]=1-$n(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),u[v+0]=$n(y,c,"x","y",r,e),u[v+1]=1-$n(y,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var sn=1080,Sn=1920,rs=new bc({antialias:!0,preserveDrawingBuffer:!0});rs.setSize(sn,Sn,!1);rs.shadowMap.enabled=!0;rs.shadowMap.type=zs;rs.toneMapping=Oa;var Qn=document.createElement("canvas");Qn.width=sn;Qn.height=Sn;var xe=Qn.getContext("2d");(document.getElementById("panggung")||document.body).append(Qn);var le=new la,gi=new _n(50,sn/Sn,.1,200),Cf=new La(16777215,6719573,1),Ln=new Fa(16777215,2);Ln.castShadow=!0;Ln.shadow.mapSize.set(2048,2048);Object.assign(Ln.shadow.camera,{left:-16,right:16,top:16,bottom:-16,far:80});Ln.shadow.bias=-6e-4;Ln.shadow.normalBias=.04;var Rc=new ci(16756832,0,30,1.6);le.add(Cf,Ln,Ln.target,Rc);var vp=7,Je=()=>(vp=vp*16807%2147483647)/2147483647,G=(n,e={})=>new Rn({color:n,roughness:.75,...e}),C=(n,e,t,i,s,r=0,a=0,o=0,l)=>{let c=new I(new cn(e,t,i),s.isMaterial?s:G(s,l));return c.position.set(r,a,o),c.castShadow=c.receiveShadow=!0,n.add(c),c},Ie=(n,e,t,i,s,r,a,o,l=.07)=>{let c=new I(new Ka(e,t,i,3,l),s.isMaterial?s:G(s));return c.position.set(r,a,o),c.castShadow=c.receiveShadow=!0,n.add(c),c},Tt=(n,e,t)=>{let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new xa(i);return s.colorSpace=wn,s.anisotropy=8,s},uy={};function Pp(n,e){let t=n+e,i=n.endsWith("_o");return i&&(n=n.slice(0,-2)),uy[t]??=Tt(512,512,s=>{if(s.lineCap="round",s.lineJoin="round",s.strokeStyle=s.fillStyle="#0c0a0c",[168,344].forEach((a,o)=>{let l=o?-1:1;if(s.strokeStyle=s.fillStyle="#0c0a0c",n=="happy")s.lineWidth=17,s.beginPath(),s.arc(a,232,34,Math.PI*1.1,Math.PI*1.9),s.stroke();else if(n=="blink")s.lineWidth=15,s.beginPath(),s.moveTo(a-32,226),s.lineTo(a+32,226),s.stroke();else if(n=="shock")s.fillStyle="#fff",s.lineWidth=13,s.beginPath(),s.arc(a,212,48,0,7),s.fill(),s.stroke(),s.fillStyle="#0c0a0c",s.beginPath(),s.arc(a,212,13,0,7),s.fill();else if(n=="melek"||n=="merah"){let c=n=="merah";if(s.fillStyle=c?"#ffe3df":"#fff",s.lineWidth=12,s.beginPath(),s.arc(a,212,54,0,7),s.fill(),s.stroke(),c){s.strokeStyle="#e5484d",s.lineWidth=5;for(let h=0;h<8;h++){let p=h*.785+.3;s.beginPath(),s.moveTo(a+Math.cos(p)*48,212+Math.sin(p)*48),s.lineTo(a+Math.cos(p+.18)*28,212+Math.sin(p+.18)*28),s.stroke()}s.fillStyle="#69c8ff",s.beginPath(),s.ellipse(a-l*20,296,13,24,0,0,7),s.fill()}s.fillStyle="#0c0a0c",s.beginPath(),s.arc(a,212,c?15:24,0,7),s.fill(),s.fillStyle="#fff",s.beginPath(),s.arc(a+7,203,c?4:8,0,7),s.fill(),s.strokeStyle="#0c0a0c",s.lineWidth=12,s.beginPath(),s.arc(a,176,62,Math.PI*1.25,Math.PI*1.75),s.stroke()}else n=="mejam_"?(s.lineWidth=16,s.beginPath(),s.arc(a,204,36,Math.PI*.12,Math.PI*.88),s.stroke()):n=="blank"?(s.fillStyle="#fff",s.lineWidth=10,s.beginPath(),s.ellipse(a,214,32,46,0,0,7),s.fill(),s.stroke()):(s.beginPath(),s.ellipse(a,218,25,42,0,0,7),s.fill(),s.fillStyle="#fff",s.beginPath(),s.ellipse(a+8,200,8,12,0,0,7),s.fill(),s.fillStyle="#0c0a0c");if(n=="brave"&&(s.lineWidth=20,s.beginPath(),s.moveTo(a-l*52,142),s.lineTo(a+l*40,182),s.stroke()),n=="sad"&&(s.lineWidth=16,s.beginPath(),s.moveTo(a-l*48,176),s.quadraticCurveTo(a,140,a+l*36,136),s.stroke(),s.fillStyle="#69c8ff",s.beginPath(),s.ellipse(a-l*14,304,12,22,0,0,7),s.fill()),n=="shock"&&(s.lineWidth=13,s.beginPath(),s.arc(a,170,58,Math.PI*1.25,Math.PI*1.75),s.stroke()),e&&n!="happy"){s.lineWidth=10;for(let c of[0,1])s.beginPath(),s.moveTo(a-l*26,192+c*18),s.lineTo(a-l*52,176+c*20),s.stroke()}}),s.strokeStyle=s.fillStyle="#0c0a0c",s.lineWidth=14,s.beginPath(),i)s.ellipse(256,366,n=="happy"?52:36,40,0,0,7),s.fill(),s.fillStyle="#e0566a",s.beginPath(),s.ellipse(256,388,24,14,0,0,7),s.fill(),s.fillStyle="#fff",s.fillRect(230,330,52,11);else if(n=="happy")s.moveTo(178,318),s.quadraticCurveTo(256,334,334,318),s.quadraticCurveTo(322,420,256,420),s.quadraticCurveTo(190,420,178,318),s.fill(),s.fillStyle="#fff",s.fillRect(204,328,104,20),s.fillStyle="#e0566a",s.beginPath(),s.ellipse(256,400,36,16,0,0,7),s.fill();else if(n=="merah"){s.moveTo(186,372);for(let a=0;a<5;a++)s.quadraticCurveTo(200+a*28,a%2?352:392,214+a*28,372);s.stroke()}else["norm","melek","mejam_"].includes(n)?(s.moveTo(186,338),s.quadraticCurveTo(256,398,326,338),s.stroke()):n=="sad"?(s.moveTo(196,386),s.quadraticCurveTo(256,330,316,386),s.stroke()):n=="shock"?(s.ellipse(256,372,28,38,0,0,7),s.fill()):n=="brave"?(s.moveTo(204,366),s.lineTo(308,354),s.stroke()):(s.moveTo(210,362),s.lineTo(302,362),s.stroke())})}var Ip=(()=>{let n=[[0,0]],e=.4,t=.13,i=.8;for(let s=0;s<=6;s++){let r=-Math.PI/2+s*Math.PI/12;n.push([e-t+Math.cos(r)*t,t+Math.sin(r)*t])}for(let s=0;s<=6;s++){let r=s*Math.PI/12;n.push([e-t+Math.cos(r)*t,i-t+Math.sin(r)*t])}return n.push([0,i]),new Ra(n.map(s=>new he(...s)),40)})(),Lp=new Re(.404,.404,.72,24,1,!0,-.92,1.84);function Ve(n){let e=new j,t=new j;e.add(t),t.scale.setScalar(.88);let i=G(n.skin,{roughness:.6}),s=G(n.shirt),r=G(n.pants),a=G(n.shoe||2236972),o=G(n.hair,{roughness:.45,flatShading:!0}),l=(u,_,y,d,x,v,w,M)=>Ie(u,_,y,d,x,v,w,M,.022),c=(u,_,y)=>{let d=new j;d.position.set(u,_,0);let x=_<1.5,v=x?-.62:-.3,w=x?0:.31,M=new j;M.position.y=v,d.add(M),d.lo=M;let[[E,m],[g,b,P]]=y;l(d,.61,w-v,.61,m,0,(w+v)/2,0);let A=new I(new Re(.302,.302,.6,18),m);A.rotation.z=Math.PI/2,A.position.y=v,A.castShadow=!0,d.add(A);let L=E-(w-v);return l(M,.6,L,.6,m,0,-L/2,0),l(M,.61+(P||0),g,.61+(P||0),b,0,-L-g/2,0),t.add(d),d};if(e.LL=c(-.31,1.24,[[.94,r],[.3,a,.02]]),e.RL=c(.31,1.24,[[.94,r],[.3,a,.02]]),e.LA=c(-.93,2.17,[[.94,s],[.3,i,-.015]]),e.RA=c(.93,2.17,[[.94,s],[.3,i,-.015]]),l(t,1.24,1.24,.62,s,0,1.86,0),n.skirt&&l(t,1.3,.42,.7,r,0,1.2,0),n.stripe&&C(t,1.25,.2,.63,n.stripe,0,1.9,0),n.star){let u=C(t,.3,.3,.04,n.star,0,1.95,.315);u.rotation.z=.785}let h=new j;h.position.y=2.48,t.add(h),e.hd=h;let p=new I(Ip,i);p.castShadow=p.receiveShadow=!0,h.add(p),e.fm=new nt({transparent:!0,map:Pp("norm",n.lash),toneMapped:!1});let f=new I(Lp,e.fm);f.position.y=.38,h.add(f),e.face=f;{let u=G(n.hair,{roughness:.42}),_=G(n.streak||n.hair,{roughness:.42}),y=new Ye(1,18,12),d=(m,g,b,P,A,L,k=0,N=0,F=0,V=u)=>{let X=new I(y,V);return X.position.set(m,g,b),X.scale.set(P,A,L),X.rotation.set(k,N,F),X.castShadow=!0,h.add(X),X},x=(m=.5,g=-.36,b=.45,P=u)=>{let A=new I(new Ye(m,28,16,0,6.2832,0,1.5),P);A.position.set(0,b,-.02),A.rotation.x=g,A.castShadow=!0,h.add(A)},v=(m,g,b=5,P=1)=>{for(let A=0;A<b;A++){let L=Math.PI-P+A*2*P/(b-1);d(Math.sin(L)*.38,m,Math.cos(L)*.37,.17,g,.13,0,L,0)}},w=n.style;w!="botak"&&x(.52);let M=(m,g,b,P,A=0,L=0,k)=>{let N=new I(new Ct(P,.045,8,20),G(k||n.bow||15026253));N.position.set(m,g,b),N.rotation.set(A,L,0),h.add(N)},E=(m,g,b,P,A,L,k,N=u)=>{let F=new I(new Lt(P,A,7),N);F.position.set(m,g,b),F.rotation.set(L,0,k),F.castShadow=!0,h.add(F)};if(w=="curtain"){for(let m of[-1,1])d(m*.12,.77,.4,.09,.21,.07,.25,0,m*.85,m>0?_:u),d(m*.27,.7,.35,.09,.24,.08,.1,m*.5,m*.5),d(m*.4,.58,.2,.08,.29,.14,0,m*.3,m*.12),d(m*.43,.5,-.05,.08,.32,.2);v(.38,.34);for(let m of[-1,1])for(let g=0;g<3;g++)d(m*(.09+g*.14),.89-g*.07,-.04,.1,.09,.43,0,0,-m*(.2+g*.3))}else if(w=="slick"){for(let m=0;m<5;m++){let g=-.3+m*.15;d(g,.93-Math.abs(g)*.35,.02,.1,.12,.47,-.12,0,-g*.8)}for(let m=0;m<4;m++)d(-.24+m*.16,.88,.33,.11,.17,.14,-.5,0,-(m-1.5)*.18);for(let m of[-1,1])d(m*.43,.55,-.02,.07,.24,.24),d(m*.4,.62,.24,.05,.13,.09,0,0,m*.1);v(.12,.52,5,.85)}else if(w=="curly"){for(let m=0;m<64;m++){let g=1-(m+.5)/64*1.35,b=Math.sqrt(Math.max(0,1-g*g)),P=m*2.39996,A=Math.sin(P)*b,L=.5+g*.5;A>.25&&L<.72||d(Math.cos(P)*b*.5,L,A*.48-.02,.135,.135,.135)}if(n.band){let m=new I(new Re(.5,.5,.12,32,1,!0),G(n.band,{side:2}));m.position.set(0,.67,-.01),m.rotation.x=-.12,h.add(m)}}else if(w=="bun"){for(let g=0;g<4;g++)d(-.26+g*.17,.74+g*.02,.37-Math.abs(g-1.3)*.03,.13,.2,.07,.2,0,1-g*.08);for(let g of[-1,1])d(g*.42,.5,.1,.06,.26,.13);v(.42,.3),d(0,1.08,-.2,.23,.21,.23);let m=new I(new Ct(.16,.04,8,20),G(16765803));m.position.set(0,.94,-.18),m.rotation.x=1.35,h.add(m)}else if(w=="pony"){for(let g=0;g<4;g++)d(.26-g*.17,.74+g*.02,.37-Math.abs(g-1.3)*.03,.13,.19,.07,.2,0,-1+g*.08);for(let g of[-1,1])d(g*.42,.45,.12,.05,.32,.1);v(.45,.28),d(0,.75,-.58,.15,.17,.16),d(0,.35,-.66,.17,.44,.15,.12);let m=new I(new Ct(.12,.04,8,18),G(n.bow||15026253));m.position.set(0,.78,-.47),h.add(m)}else if(w=="long"){for(let m=0;m<5;m++)d(-.25+m*.125,.73+m*.012,.385-Math.abs(m-2)*.03,.085,.16,.06,.1,0,.35);for(let m of[-1,1])d(m*.43,.3,.16,.075,.5,.1),d(m*.45,.15,-.08,.1,.68,.18);if(v(.02,.78),n.bow){let m=d(.36,.82,.24,.1,.1,.06,0,.6,.5,G(n.bow));d(.46,.74,.18,.08,.09,.05,0,.6,.5,G(n.bow))}}else if(w=="quiff"){for(let m=0;m<5;m++)d(-.24+m*.12,.98-Math.abs(m-2)*.035,.26,.1,.17,.2,-.55,0,-(m-2)*.16,m==3?_:u);for(let m=0;m<5;m++)d(-.22+m*.11,.98-Math.abs(m-2)*.03,-.08,.1,.12,.32,.15,0,0,m==3?_:u);for(let m=0;m<4;m++)d(-.24+m*.16,.78,.36,.09,.09,.06,.3,0,.4);for(let m of[-1,1])d(m*.43,.55,0,.045,.2,.22);v(.5,.18),d(0,.55,-.56,.1,.1,.13),d(0,.36,-.62,.08,.2,.08,.2,0,0,_)}else if(w=="kepang"){for(let m=0;m<5;m++)d(-.25+m*.125,.75+m*.01,.385-Math.abs(m-2)*.03,.085,.14,.06,.1,0,-.35,m==1?_:u);for(let m of[-1,1]){d(m*.43,.55,.02,.06,.22,.2);for(let b=0;b<4;b++)d(m*(.5+b*.035),.32-b*.17,.08+b*.03,.12-b*.012,.12,.12-b*.012,0,0,0,m<0&&b>1?_:u);let g=new I(new Ct(.09,.035,8,18),G(n.bow||16777215));g.position.set(m*.62,-.27,.17),g.rotation.x=1.57,h.add(g),d(m*.63,-.36,.18,.08,.1,.08)}v(.42,.3)}else if(w=="jambul"){for(let m=0;m<6;m++)d(-.26+m*.105,.76,.37-Math.abs(m-2.5)*.025,.075,.1,.06,.2,0,.2);for(let m=0;m<3;m++)d((m-1)*.09,1.1+(m==1?.1:0),.02,.06,.2,.06,-.2,0,-(m-1)*.45);for(let m of[-1,1])d(m*.43,.55,0,.05,.2,.21);v(.48,.2)}else if(w=="bando"){for(let g=0;g<7;g++)d(-.3+g*.1,.7,.385-Math.abs(g-3)*.035,.07,.15,.06);for(let g of[-1,1])d(g*.44,.28,.14,.08,.56,.13),d(g*.46,.14,-.1,.11,.7,.19);for(let g=0;g<2;g++)for(let b=0;b<4;b++)d(-.27+b*.18,.3-g*.34,-.42,.13,.36,.12,0,0,0,g&&b==1?_:u);let m=new I(new Ct(.535,.055,10,36,Math.PI),G(n.bow));m.position.set(0,.5,.08),m.rotation.x=-.12,h.add(m);for(let g of[-1,1])d(.28+g*.11,1,.14,.13,.09,.06,0,0,g*.45,G(n.bow));d(.28,1,.17,.05,.05,.05,0,0,0,G(16777215))}else if(w=="twin"){for(let m=0;m<6;m++)d(-.28+m*.112,.72+(m==2||m==3?.03:0),.385-Math.abs(m-2.5)*.03,.08,.16,.06,.1,0,(m-2.5)*.12,m==4?_:u);for(let m of[-1,1]){d(m*.43,.42,.17,.05,.3,.08),d(m*.52,.86,-.12,.15,.15,.15),M(m*.45,.8,-.1,.12,0,1.2);for(let g=0;g<6;g++)d(m*(.66+Math.sin(g*.8)*.07),.7-g*.2,-.12-g*.015,.17-g*.014,.2,.17-g*.014,0,0,m*(.25-g*.09),g>=4?_:u)}v(.45,.26)}else if(w=="duri"){for(let m=0;m<34;m++){let g=1-(m+.5)/34*1.05,b=Math.sqrt(Math.max(0,1-g*g)),P=m*2.39996,A=Math.cos(P)*b,L=Math.sin(P)*b;if(L>.45&&g<.45)continue;let k=new I(new Lt(.15,.5+m%3*.09,6),m%4==1?_:u),N=new U(A+.18,g+.35,L-.12).normalize();k.position.set(A*.44,.5+g*.45,L*.42-.02).addScaledVector(N,.14),k.quaternion.setFromUnitVectors(new U(0,1,0),N),k.castShadow=!0,h.add(k)}for(let m=0;m<5;m++)E(-.26+m*.13,.74,.39-Math.abs(m-2)*.03,.085,.34,.25,Math.PI+(m-1.5)*.22,m==3?_:u)}else if(w=="kribo"){for(let m=0;m<120;m++){let g=1-(m+.5)/120*1.45,b=Math.sqrt(Math.max(0,1-g*g)),P=m*2.39996,A=Math.sin(P)*b,L=.62+g*.62;A>.2&&L<.8||d(Math.cos(P)*b*.68,L,A*.62-.08,.17,.17,.17,0,0,0,m%9==0?_:u)}if(n.band){let m=new I(new Re(.535,.535,.13,32,1,!0),G(n.band,{side:2}));m.position.set(0,.68,0),h.add(m)}}else if(w=="kepangsamping"){for(let m=0;m<5;m++)d(.24-m*.13,.76+m*.018,.37-Math.abs(m-1.4)*.03,.13,.17,.07,.2,0,-1+m*.1);for(let m of[-1,1])d(m*.43,.46,.1,.055,.3,.13);v(.42,.3);for(let m=0;m<6;m++)d(.46+Math.sin(m*1.2)*.03,.2-m*.17,.2+m*.035,.15-m*.012,.13,.14-m*.012,0,0,m%2?.4:-.4);M(.47,-.76,.4,.075,1.57),d(.47,-.88,.41,.08,.12,.08);for(let m=0;m<6;m++){let g=m*1.047;d(-.42+Math.cos(g)*.03,.78+Math.sin(g)*.1,.22+Math.cos(g)*.1,.035,.065,.065,0,0,0,G(16777215))}d(-.46,.78,.22,.04,.05,.05,0,0,0,G(16766011))}else if(w=="botak"){for(let m of[-1,1])for(let g=0;g<4;g++)d(m*.42,.38+g%2*.14,.1-g*.12,.1,.13,.12);for(let m=0;m<7;m++){let g=Math.PI-1.1+m*.367;d(Math.sin(g)*.4,.36+m%2*.1,Math.cos(g)*.4,.13,.15,.11)}for(let m=0;m<3;m++)d((m-1)*.05,.86,0,.02,.13,.02,-.3,0,(1-m)*.5);for(let m=0;m<5;m++)d(-.2+m*.1,.07-(2-Math.abs(m-2))*.045,.37-Math.abs(m-2)*.03,.08,.13,.07)}else if(w=="mullet"){for(let m=0;m<6;m++)d(-.27+m*.108,.8,.36-Math.abs(m-2.5)*.03,.08,.12,.08,.2,0,.25);for(let m=0;m<5;m++)d(-.24+m*.12,.97-Math.abs(m-2)*.04,0,.1,.12,.36);for(let m of[-1,1])d(m*.44,.44,.04,.045,.2,.12);for(let m=0;m<3;m++)for(let g=0;g<5;g++)d(-.32+g*.16,.38-m*.17,-.4-m*.045,.12,.17,.1,.25)}else if(w=="ekorkuda"){for(let m=0;m<5;m++)d(-.26+m*.13,.8+m*.012,.33-Math.abs(m-2)*.03,.11,.12,.12,-.4,0,0);for(let m of[-1,1])d(m*.43,.5,.12,.04,.3,.06);d(0,1.08,-.22,.17,.17,.17),M(0,1.02,-.2,.14,1.2);for(let m=0;m<7;m++)d(Math.sin(m*.9)*.05,1.1-m*.2,-.44-Math.sin(m*.45)*.18,.18-m*.012,.19,.16-m*.012,0,0,0,m>4?_:u);v(.46,.24)}else if(w=="cepak"){for(let m=0;m<60;m++){let g=1-(m+.5)/60*.75,b=Math.sqrt(Math.max(0,1-g*g)),P=m*2.39996,A=Math.sin(P)*b;A>.75||d(Math.cos(P)*b*.47,.5+g*.5,A*.45-.02,.07,.09,.07)}v(.5,.16)}else if(w=="polos")v(.45,.2,5,.8);else if(w=="odango"){for(let m=0;m<5;m++)d(-.25+m*.125,.72+m*.012,.39-Math.abs(m-2)*.03,.085,.15,.06,.1,0,.3,m==3?_:u);for(let m of[-1,1]){d(m*.44,.32,.2,.05,.4,.07,0,0,m*.06,m>0?_:u),d(m*.36,1,-.06,.2,.19,.2);let g=new I(new Ct(.14,.035,8,20),G(n.bow||16777215));g.position.set(m*.29,.9,-.05),g.rotation.set(1.35,m*.6,0),h.add(g)}v(.4,.32)}else if(w=="bowl"){for(let m=0;m<7;m++)d(-.3+m*.1,.68,.385-Math.abs(m-3)*.035,.075,.13,.06);for(let m of[-1,1])d(m*.44,.52,.12,.07,.2,.16),d(m*.45,.5,-.12,.08,.23,.18);v(.44,.27),d(0,.98,-.03,.36,.1,.36)}else if(w=="side"){for(let m=0;m<6;m++)d(-.26+m*.11,.88+m*.022,.1,.1,.12,.4,-.15,0,-.35);for(let m=0;m<4;m++)d(-.2+m*.15,.84+m*.03,.36,.13,.12,.1,-.3,0,.55);for(let m of[-1,1])d(m*.43,.5,.02,.045,.24,.2);v(.45,.24)}else if(w=="wavy"){for(let m=0;m<4;m++)d(.26-m*.17,.75+m*.02,.37-Math.abs(m-1.3)*.03,.13,.17,.07,.2,0,-1+m*.08);for(let m of[-1,1])for(let g=0;g<5;g++)d(m*(.44+Math.sin(g*1.6)*.05),.5-g*.2,.06-g*.03,.12,.17,.17);for(let m=0;m<4;m++)for(let g=0;g<4;g++)d(-.27+g*.18+m%2*.05,.4-m*.21,-.4-m%2*.03,.14,.17,.12)}else if(w=="bob"){for(let m=0;m<6;m++)d(-.27+m*.108,.7,.385-Math.abs(m-2.5)*.03,.07,.13,.06);for(let m of[-1,1])d(m*.43,.36,.12,.08,.46,.15),d(m*.44,.34,-.12,.1,.48,.18);v(.3,.5)}else if(w=="mohawk"){for(let m=0;m<7;m++){let g=-.5+m*.38;d(0,.5+Math.cos(g)*.56,-Math.sin(g)*.5+.02,.1,.2,.13,-g,0,0,_)}v(.5,.2)}else{for(let m=0;m<5;m++)d(-.3+m*.15,.78+m*.02,.35-Math.abs(m-2)*.03,.12,.17,.1,.3,0,.75);d(.1,.97,.05,.36,.13,.38,0,0,-.12);for(let m of[-1,1])d(m*.42,.58,0,.05,.18,.2);v(.5,.24)}}return n.robe&&(e.mask=new j,h.add(e.mask)),e.lash=!!n.lash,e.b=t,le.add(e),e.visible=!1,e}var ie={laras:Ve({skin:13208930,shirt:15906354,pants:2784643,hair:2824726,style:"tails",bow:15026253,lash:1,skirt:1,star:16777215,shoe:15026253}),bimo:Ve({skin:13208930,shirt:4825946,pants:4017003,hair:2824726,cap:15033914,stripe:16052702}),damar:Ve({skin:12155988,shirt:8015795,pants:2961730,hair:1643552,style:"spike",stripe:14272511}),ibu:Ve({skin:13671024,shirt:13127775,pants:7023932,hair:3350554,style:"long",lash:1,skirt:1}),penjaga:Ve({skin:12155988,shirt:2827074,pants:2827074,hair:1643552,robe:1})},Dp=[];for(let n=0;n<8;n++)Dp.push(Ve({skin:[13208930,14264446,11038538][n%3],shirt:[6000593,14249100,7127200,14719560][n%4],pants:[3752026,5913917][n%2],hair:[2365461,4861213,1446688][n%3],style:["cepak","ekorkuda","kribo","twin","quiff","mullet","duri","kepangsamping"][n],bow:[0,16744368,0,3856080,0,0,0,16777215][n]||void 0,streak:[0,0,0,0,0,0,0,0][n]||void 0,lash:[1,3,5,7].includes(n)}));Dp.forEach((n,e)=>ie["k"+e]=n);var Vi=new j;le.add(Vi);C(Vi,90,.2,90,7975766,0,-.1,0).castShadow=!1;C(Vi,6,.06,80,13482128,0,.02,0).castShadow=!1;for(let n=0;n<26;n++)C(Vi,1.2+Je(),.04,.7,12166012,-2+Je()*4,.05,-34+n*2.1);var _i=G(12575733,{emissive:16762976,emissiveIntensity:0}),dy=[15784373,15246744,11128790,15983521,12825053,12114088];for(let n of[-1,1])for(let e=0;e<6;e++){let t=new j;t.position.set(n*8,0,8-e*7),t.rotation.y=-n*Math.PI/2,Vi.add(t);let i=3.6+Je()*1.4;C(t,5,i,4,dy[(e+(n>0?3:0))%6],0,i/2,0);let s=[11880763,7031354,4156285][e%3];for(let r=0;r<5;r++)C(t,5.6,.45,4.8-r*1,s,0,i+.2+r*.42,0);C(t,1,1.9,.12,8014635,0,.95,2.02),C(t,.12,.12,.1,16110443,.33,.95,2.1);for(let r of[-1.6,1.6]){C(t,1.15,1.15,.08,16777215,r,2.1,2.02),C(t,.95,.95,.1,_i,r,2.1,2.04),C(t,.06,.95,.12,16777215,r,2.1,2.05),C(t,1.2,.25,.35,9067060,r,1.42,2.15);for(let a=0;a<4;a++)C(t,.18,.2,.18,[16739201,16765286][a%2],r-.4+a*.27,1.62,2.18)}}for(let n of[-1,1])for(let e=0;e<8;e++){let t=new j;if(t.position.set(n*(4.4+Je()*.5),0,10.5-e*7),Vi.add(t),e%2){C(t,.5,1.6,.5,8016432,0,.8,0);let i=5216840+(e<<9);C(t,2,1.4,2,i,0,2.2,0),C(t,1.3,1,1.3,i,0,3.2,0)}else C(t,.16,3.2,.16,3357252,0,1.6,0),C(t,.5,.55,.5,_i,0,3.4,0),C(t,.66,.12,.66,3357252,0,3.75,0)}var Mp=Tt(512,512,n=>{n.fillStyle="#f7efd8",n.beginPath(),n.arc(256,256,250,0,7),n.fill(),n.lineWidth=22,n.strokeStyle="#5b3b24",n.beginPath(),n.arc(256,256,240,0,7),n.stroke(),n.fillStyle="#38231a",n.font="bold 62px Inter",n.textAlign="center",n.textBaseline="middle";for(let e=1;e<=12;e++)n.fillText(e,256+Math.sin(e*Math.PI/6)*186,260-Math.cos(e*Math.PI/6)*186)});function Np(n,e,t,i,s){let r=new j;r.position.set(t,i,s),n.add(r);let a=new I(new Et(e,48),G(16777215,{map:Mp,transparent:!0,emissive:16769184,emissiveMap:Mp,emissiveIntensity:.25}));r.add(a);let o=(l,c)=>{let h=new j;return h.position.z=.05,C(h,c,l,.05,10165276,0,l/2,0),r.add(h),h};return r.h=o(e*.5,e*.09),r.m=o(e*.76,e*.06),r.set=l=>{r.m.rotation.z=-l/60*Math.PI*2,r.h.rotation.z=-l/720*Math.PI*2},r}var Ps=new j;Ps.position.set(0,0,-22);Vi.add(Ps);C(Ps,6,15,6,9406359,0,7.5,0);for(let n=0;n<5;n++)C(Ps,6.3,.3,6.3,7235192,0,n*3.4+.2,0);C(Ps,7,5.6,7,8090504,0,17,0);for(let n=0;n<7;n++)C(Ps,7.8-n*1.1,.9,7.8-n*1.1,4863328,0,20.2+n*.85,0);C(Ps,2.2,3.4,.2,3810328,0,1.7,3.05);var py=Np(Ps,2.4,0,17,3.56),my=new Re(.3,.3,.7,12),Rf=new ma(new qt,new xr({color:16777215,size:.35,fog:!1}));{let n=[];for(let e=0;e<500;e++){let t=Je()*6.28,i=Je()*1.3+.1;n.push(90*Math.cos(t)*Math.cos(i),90*Math.sin(i),90*Math.sin(t)*Math.cos(i))}Rf.geometry.setAttribute("position",new rt(n,3)),le.add(Rf)}var fo=new j;Vi.add(fo);C(fo,3.4,.18,1,10117686,0,.95,0);C(fo,3.4,.7,.14,10117686,0,1.6,-.5);for(let n of[-1.4,1.4])C(fo,.18,.95,.8,3817290,n,.47,0);var ln=new j;le.add(ln);for(let n=0;n<11;n++)C(ln,1.06,.2,10,n%2?10251074:9199161,-5.5+n*1.1,-.1,0);C(ln,12,8,.2,6061987,0,4,-5);C(ln,.2,8,10,5469590,-5.6,4,0);C(ln,.2,8,10,5469590,5.6,4,0);C(ln,11,.4,.1,15260868,0,.2,-4.85);C(ln,2.4,2.4,.1,15853523,-2.6,4.6,-4.88);C(ln,2.1,2.1,.12,G(1847132,{emissive:3494031,emissiveIntensity:.8}),-2.6,4.6,-4.86);C(ln,.1,2.1,.16,15853523,-2.6,4.6,-4.84);C(ln,2.1,.1,.16,15853523,-2.6,4.6,-4.84);C(ln,2.6,.7,4.4,15327956,4,.6,-2.5);C(ln,2.65,.3,3,14047852,4,1.05,-1.8);C(ln,1.8,.35,.9,16777215,4,1.15,-4.1);var Hi=new j;ln.add(Hi);Hi.position.set(-.3,0,.2);C(Hi,3.6,.16,1.7,11039039,0,1.55,0);for(let n of[-1.6,1.6])C(Hi,.18,1.5,1.4,8213040,n,.75,0);C(Hi,.4,.1,.4,3355460,-1.35,1.68,-.3);C(Hi,.08,.6,.08,3355460,-1.35,2,-.3);C(Hi,.6,.4,.5,G(16765562,{emissive:16755251,emissiveIntensity:1.4}),-1.35,2.4,-.3);var Bc=new j;Hi.add(Bc);Bc.position.set(.1,1.68,.1);C(Bc,1.1,.06,.75,9187129);C(Bc,1.02,.08,.68,16512484,0,.02,0);var os=new j;ln.add(os);os.position.set(0,.02,2.6);C(os,2.2,.02,1.7,1313800);var gy=C(os,1.06,.14,1.9,10251074,1.7,.25,0);gy.rotation.z=.3;var qb=C(os,1.15,.22,.85,3889728,0,.1,0);C(os,1.05,.16,.87,15326392,.03,.1,.01);C(os,.16,.24,.87,13214011,-.35,.1,0);var Br=new j;le.add(Br);C(Br,30,.2,30,5913124,0,-.5,0);C(Br,6.4,.25,8.4,3889728,0,-.25,0);var bp={buku:["Buku ini milik:","LARAS","","umur 12 tahun"],buku2:["Laras,","ini bukan pertama","kalinya kamu","berusia 12 tahun."],buku3:["JANGAN TIDUR!","Jam di menara","mencuri ingatanmu.","Hentikan sebelum","TENGAH MALAM!"]},zf={};for(let n in bp)zf[n]=Tt(1024,1344,(e,t,i)=>{e.fillStyle="#f6ecd0",e.fillRect(0,0,t,i),e.strokeStyle="#c9d5dd",e.lineWidth=3;for(let s=210;s<i;s+=130)e.beginPath(),e.moveTo(40,s),e.lineTo(t-40,s),e.stroke();if(e.strokeStyle="#e59a9a",e.beginPath(),e.moveTo(110,0),e.lineTo(110,i),e.stroke(),e.fillStyle="#253a75",e.textBaseline="alphabetic",bp[n].forEach((s,r)=>{e.save();let a=/!/.test(s);a&&(e.fillStyle="#b3202a"),e.font=`${n=="buku"&&r==1?210:a?124:116}px Hand`,e.translate(140,200+r*130+(n=="buku"?r*40:0)),e.rotate(-.015+r*.006),e.fillText(s,0,0),e.restore()}),e.strokeStyle="#253a75",e.lineWidth=7,n=="buku3")e.beginPath(),e.arc(520,1060,170,0,7),e.moveTo(520,1060),e.lineTo(520,930),e.moveTo(520,1060),e.lineTo(490,970),e.stroke(),e.strokeStyle="#b3202a",e.lineWidth=16,e.beginPath(),e.moveTo(330,880),e.lineTo(710,1240),e.moveTo(710,880),e.lineTo(330,1240),e.stroke();else if(n=="buku2"){e.font="100px Hand",e.fillStyle="#b3202a";for(let s=0;s<6;s++)e.beginPath(),e.moveTo(200+s*90+(s>4?20:0),860),e.lineTo(190+s*90,1010),e.lineWidth=14,e.strokeStyle="#b3202a",e.stroke()}else{e.beginPath();for(let s of[330,560])e.moveTo(s+60,960),e.arc(s,960,60,0,7),e.moveTo(s,1020),e.lineTo(s,1170),e.moveTo(s-60,1080),e.lineTo(s+60,1080);e.stroke()}});var uo=new I(new at(6,8),G(16777215,{map:zf.buku}));uo.rotation.x=-Math.PI/2;uo.position.y=-.1;uo.receiveShadow=!0;Br.add(uo);var yi=new j;le.add(yi);C(yi,16,.2,30,4932183,0,-.1,-4);for(let n=0;n<8;n++)for(let e=0;e<4;e++)(n+e)%2&&C(yi,2.5,.02,2.5,6115952,-3.75+e*2.5,.02,6-n*2.5);C(yi,16,16,.3,3814216,0,8,-14);var xy=Np(yi,2.6,0,8.2,-13.7),zi=[];{let n=[8381439,16765803,16752331,11075486,13084415];for(let e of[-1,1])for(let t=0;t<6;t++){C(yi,1.1,.14,26,7030057,e*5.3,.7+t*1.55,-2);for(let i=0;i<20;i++)zi.push([e*5.2,1.15+t*1.55,9-i*1.15,n[(i*3+t*2+(e>0))%5]])}for(let e=0;e<4;e++)for(let t of[-1,1]){C(yi,2.6,.14,1,7030057,t*3.6,.7+e*1.55,-13.3);for(let i=0;i<3;i++)zi.push([t*3.6-.8+i*.8,1.15+e*1.55,-13.2,n[(i+e)%5]])}}var io=new $t(my,new nt({transparent:!0,opacity:.42,toneMapped:!1}),zi.length),so=new $t(new cn(.24,.3,.24),new nt({toneMapped:!1}),zi.length),kc=new $t(new Re(.24,.24,.12,10),G(9071162),zi.length);{let n=new tt,e=new mt;zi.forEach((t,i)=>{n.setHex(t[3]),io.setColorAt(i,n),so.setColorAt(i,n),e.makeTranslation(t[0],t[1]+.4,t[2]),kc.setMatrixAt(i,e),e.makeTranslation(t[0],t[1],t[2]),io.setMatrixAt(i,e),so.setMatrixAt(i,e)})}yi.add(io,so,kc);[io,so,kc].forEach(n=>n.frustumCulled=!1);var Gr=new j;C(Gr,.12,1.4,.12,9067060,0,.5,0);C(Gr,.85,.42,.42,10134448,0,1.2,0);ie.laras.RA.add(Gr);Gr.position.set(0,-1,.1);Gr.rotation.x=Math.PI/2;var Gc=420,Js=new $t(new cn(.16,.16,.04),new nt({toneMapped:!1}),Gc);{let n=new tt,e=new mt;for(let t=0;t<Gc;t++)n.setHex(zi[t*7%zi.length][3]),Js.setColorAt(t,n),Js.setMatrixAt(t,e)}Js.frustumCulled=!1;le.add(Js);var Pf=[...Array(Gc)].map(()=>[Je(),Je(),Je(),Je()]),pi=new j;le.add(pi);{C(pi,30,.3,8,7030057,0,-.15,0),C(pi,30,20,.2,2761782,0,8,-4);let n=new I(new Re(1.2,1.2,2.6,28),new Rn({color:10479871,transparent:!0,opacity:.28,roughness:.05,emissive:2787498,emissiveIntensity:.35}));n.position.y=1.32,pi.add(n);let e=new I(new Re(1,1,.4,28),G(11569722));e.position.y=2.8,e.castShadow=!0,pi.add(e),pi.core=C(pi,.7,.7,.7,new nt({color:16769162,toneMapped:!1}),0,1.45,0);let t=new I(new at(1.5,.62),new nt({map:Tt(480,200,i=>{i.fillStyle="#f6ecd0",i.fillRect(0,0,480,200),i.strokeStyle="#7a5230",i.lineWidth=12,i.strokeRect(10,10,460,180),i.fillStyle="#38231a",i.font="900 120px Inter",i.textAlign="center",i.fillText("BIMO",240,143)})}));t.position.set(0,.62,1.23),pi.add(t);for(let i=0;i<40;i++){let s=C(pi,.12+Je()*.3,.05,.1+Je()*.25,G(10476784,{roughness:.1}),(Je()-.5)*9,.03,(Je()-.3)*4);s.rotation.y=Je()*6}}var ls={hall:[1777718,1.25,16773336,1.5,[3,14,9],0],red:[2755864,1,16747120,1.3,[3,14,9],0],blue:[793660,1,8833279,1.4,[-3,12,9],0],doom:[2822200,.9,13081599,1.5,[-8,16,10],1],day:[10475765,1.5,16774102,2.8,[9,16,12],0],gray:[11186362,1.4,14673134,1.4,[6,16,10],0],night:[1317436,.75,10335487,1.3,[-8,16,10],1],dawn:[16762266,1.3,16764824,3,[-12,9,12],0],bed:[1053992,.55,9086207,.7,[-6,10,8],1],book:[2102544,.9,16767392,1.9,[-5,9,4],1],in:[1511974,.8,12167423,.9,[4,14,10],1]},is=n=>n<0?0:n>1?1:n*n*(3-2*n),_y=(n,e,t)=>n+(e-n)*t,Sp=(n,e,t)=>n.map((i,s)=>_y(i,e[s],t)),Up=0,Ys=(n,e,t,i=0,s="norm",r={})=>{let a=ie[n];a.visible=!0,a.used=Xt;let o=Xt,l=e*3+t+n.charCodeAt(1)%7;a.position.set(e,r.y||0,t),a.scale.setScalar(r.s||(n=="ibu"||n=="penjaga"?1.05:1)),a.f=s;let c=Y=>Y<0?[Y*.8,Y*.3]:[Y,-.06],[h,p]=c(r.la||0),[f,u]=c(r.ra||0),_=Math.sin(o*1.7+l),y=Math.sin(o*2.6+l*1.7),d=Math.sin(o*3.3+l*.9);r.la?(h+=y*.09,p+=d*.13-.05):(h+=_*.14-.08,p-=.3+y*.16),r.ra?(f+=d*.09,u+=y*.13-.05):(f-=_*.14+.08,u-=.3+d*.16);let x=-.1-(r.laz||0)-y*.05,v=.1+(r.raz||0)+d*.05,w=r.lean||0,M=Math.sin(o*1.5+l)*.12,E=Math.sin(o*1.9+l)*.05,m=Math.sin(o*3.8+l)*.03-.02,g=-.05+Math.sin(o*1.9+l)*.07,b=-.05-Math.sin(o*1.9+l)*.07,P=.12+Math.sin(o*3.8+l)*.05,A=.12+Math.sin(o*3.8+l)*.05;w+=Math.sin(o*3.8+l)*.025;let L=(r.hx||0)+Math.sin(o*2.4+l)*.06,k=(r.hy||0)+Math.sin(o*1.3+l*2)*.17,N=(r.hz||0)+Math.sin(o*1.7+l)*.09;if(r.walk){let Y=r.amp||.75,ce=o*r.walk+l,_e=Math.sin(ce),Ue=Math.cos(ce);g=_e*Y,b=-_e*Y,P=.1+Math.max(0,-Ue)*Y*1.35,A=.1+Math.max(0,Ue)*Y*1.35;let $=Y>.6;r.la||(h=-_e*Y*.9,p=$?-1.25:-.35),r.ra||(f=_e*Y*.9,u=$?-1.25:-.35),M+=_e*.16*Y,w+=$?.17:.04,m=Math.abs(Ue)*.13*Y,E+=Ue*.05*Y,k-=_e*.08*Y}r.sit&&(g=b=-1.45,P=A=.25),r.kneel&&(g=-1.5,P=1.5,b=.12,A=1.5,m-=.55*a.scale.x);let F=Pc&&If[Pc.voice]===n,V=!1;if(F){let Y=Pc.words.find(ce=>o>=ce[1]&&o<ce[2]);if(Y){let ce=(o-Y[1])/(Y[2]-Y[1]);V=Math.sin(ce*Math.PI*Math.max(1,Math.round(Y[0].length/3)))**2>.35,L+=Math.sin(o*9)*.05,k+=Math.sin(o*3.1)*.12,N+=Math.sin(o*4.3)*.05,M+=Math.sin(o*2.7)*.07,r.la||(h-=.55+.3*Math.sin(o*4),p-=.7+.25*Math.sin(o*5.3))}}let X=[h,x,p,f,v,u,w,M,E,L,k,N,i,g,P,b,A,m],z=a.sp;if(!z||a.sid!==Fr)a.sp=X.map(Y=>[Y,0]),a.sid=Fr,a.st=Xt;else{let Y=Math.min(.05,Math.max(0,Xt-a.st));a.st=Xt;let ce=3,_e=Y/ce;for(let Ue=0;Ue<X.length;Ue++){let $=r.walk||Ue>12?34:Ue<6?15:Ue<9?11:13,ye=r.walk||Ue>12?.9:.42,Ae=z[Ue];for(let Ge=0;Ge<ce;Ge++)Ae[1]+=($*$*(X[Ue]-Ae[0])-2*ye*$*Ae[1])*_e,Ae[0]+=Ae[1]*_e}}let J=a.sp.map(Y=>Y[0]);a.LA.rotation.set(J[0],0,J[1]),a.LA.lo.rotation.x=J[2],a.RA.rotation.set(J[3],0,J[4]),a.RA.lo.rotation.x=J[5],a.b.rotation.set(J[6],J[7],J[8]),a.hd.rotation.set(J[9],J[10],J[11]),a.rotation.y=J[12]+(r.walk||r.sit?0:Math.sin(o*1.2+l)*.06),a.LL.rotation.set(J[13],0,0),a.LL.lo.rotation.x=J[14],a.RL.rotation.set(J[15],0,0),a.RL.lo.rotation.x=J[16],a.b.position.y=J[17];let K=((o+l*.37)%2.9+2.9)%2.9<.12&&!Up&&!["happy","blank","shock","melek","merah","mejam_"].includes(s);return a.fm.map=Pp(V?s+"_o":K?"blink":s,a.lash?1:0),a},Pc=null,Fr=-1,Ic=-1,If={c:"tari",k:"mang",m:"bayu",n:null},Xt=0,yy=Math.PI,In={flash:0,shake:0};var Vf={F:"#9aa3b0",C:"#4ade80",A:"#c084fc",S:"#a3ff3c",SS:"#ff3b5c","?":"#ff9a2e"},vy={},ro=n=>vy[n]??=Tt(256,256,e=>{let t=Vf[n]||"#9aa3b0";e.beginPath();for(let i=0;i<6;i++){let s=i*Math.PI/3+Math.PI/6;e[i?"lineTo":"moveTo"](128+Math.cos(s)*108,128+Math.sin(s)*108)}e.closePath(),e.fillStyle="#0d1018",e.fill(),e.lineWidth=18,e.strokeStyle=t,e.stroke(),e.fillStyle=t,e.font=`900 ${n.length>1?92:124}px Inter`,e.textAlign="center",e.textBaseline="middle",e.fillText(n,128,136)}),Ke=n=>new nt({color:n,toneMapped:!1});function Cs(n,e,t){let i=Ke(t);n.trim=i;let s=(...r)=>{let a=C(...r);return a.castShadow=!1,a};for(let r of[-1,1])s(n.b,.045,1.2,.02,i,r*.13,1.86,.315),s(n.b,.045,.3,.02,i,r*.13,1.1,.315);s(n.b,1.26,.05,.64,i,0,1.27,0),s(n.b,.8,.07,.64,i,0,2.46,0);for(let r of[n.LA,n.RA])s(r.lo,.63,.05,.63,i,0,-.3,0),s(r,.63,.04,.63,i,0,.02,0);for(let r of[n.LL,n.RL])s(r.lo,.63,.05,.63,i,0,-.28,0);return n.bd=new I(new at(.42,.42),new nt({map:ro(e),transparent:!0,toneMapped:!1})),n.bd.position.set(.37,2.1,.33),n.b.add(n.bd),n.rank=e,n}Object.assign(ie,{jaka:Cs(Ve({skin:12155988,shirt:1914199,pants:1581102,hair:1450042,streak:16747054,style:"curtain",shoe:15234107}),"F",16751150),rendra:Cs(Ve({skin:14264446,shirt:1320220,pants:1054740,hair:14673608,style:"slick",shoe:2241311}),"S",10747708),ucup:Cs(Ve({skin:13208930,shirt:5916210,pants:3025466,hair:3809560,style:"curly",band:3850440}),"F",5232864),guru:Ve({skin:13671024,shirt:7028640,pants:2957632,hair:4860454,style:"bun",lash:1,skirt:1,star:16765803})});{let n=new j;ie.guru.hd.add(n);for(let e of[-.14,.14]){let t=new I(new Ct(.105,.016,8,24),G(2236962));t.position.set(e,.44,.4),n.add(t)}C(n,.08,.02,.02,2236962,0,.46,.42)}var dn=new j;le.add(dn);{let n=e=>(e.castShadow=!1,e);for(let e=0;e<18;e++)for(let t=0;t<4;t++)n(C(dn,2.46,.2,2.96,(t+e)%2?12173258:11186622,-3.75+t*2.5,-.1,15-e*3));n(C(dn,10,.1,54,7239302,0,-.16,-10));for(let e of[-1,1]){n(C(dn,.3,7.4,54,13616302,e*5.1,3.7,-10)),n(C(dn,.36,.3,54,3108728,e*5.05,3.75,-10));for(let t=0;t<30;t++){let i=14-t*1.6;if(t%7==5){n(C(dn,.2,3.3,1.5,7031347,e*4.95,1.65,i)),C(dn,.22,.9,.9,G(10473704,{emissive:10473704,emissiveIntensity:.4}),e*4.93,2.4,i);continue}let s=C(dn,.5,3.3,1.5,[3112838,13666874][(t/7|0)%2],e*4.75,1.65,i);s.castShadow=!1;for(let r=0;r<3;r++)C(dn,.02,.06,.8,1844272,e*4.49,2.6+r*.18,i);C(dn,.04,.3,.1,15263976,e*4.48,1.7,i-.5)}}n(C(dn,10.4,.2,54,4870244,0,7.5,-10)),n(C(dn,10.4,7.6,.3,3423058,0,3.8,-37))}var Fp=Ke(16775398);for(let n=0;n<9;n++)C(dn,3.2,.08,1.2,Fp,0,7.36,12-n*5.5).castShadow=!1;var Op=[];for(let n=0;n<4;n++)Op.push(C(dn,.5,.35,.5,Ke(16722474),n%2?3.4:-3.4,7.15,4-n*6));var po=new j;dn.add(po);C(po,1.3,1.1,1.3,3817560,0,.55,0);C(po,1.5,.14,1.5,13214011,0,1.14,0);var My=new Rn({color:12576511,emissive:6737151,emissiveIntensity:.8,roughness:.15,flatShading:!0}),zc=new I(new Pa(.62),My);zc.scale.y=1.45;zc.position.y=2.2;zc.castShadow=!0;po.add(zc);var as=new j;le.add(as);C(as,160,.2,160,7975766,0,-.1,-40);var by=[];for(let n of[0,1]){let e=new j;as.add(e),e.position.set(0,0,-34);let t=(i,s,r,a,o)=>{let l=new I(new Re(i,s,r,9,1,!1,n*Math.PI,Math.PI),G(o,{flatShading:!0,side:2}));l.position.y=a,e.add(l)};t(5,15,14,7,7305864),t(.2,5,7,17.5,16054527),by.push(e)}for(let n=0;n<14;n++){let e=(n%2?1:-1)*(6+Je()*9),t=-8-Je()*14;C(as,.4,1.4,.4,8016432,e,.7,t),C(as,1.9,2.2,1.9,4164166,e,2.4,t)}var Sy=C(as,.5,40,.5,Ke(14221194),0,18,-19),Bp="varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",kp="float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}",ao={transparent:!0,depthWrite:!1,side:2,blending:wr},Ty=[...Array(5)].map(()=>{let n=new j;le.add(n);let e=new Hn({...ao,uniforms:{t:{value:0},c:{value:new tt},k:{value:1}},vertexShader:Bp,fragmentShader:kp+"uniform float t,k;uniform vec3 c;varying vec2 v;void main(){float a=v.x*6.2832;vec2 p=vec2(cos(a)*3.+7.,sin(a)*3.+v.y*3.5-t*3.2);float q=n(p)+.5*n(p*2.3);float f=smoothstep(v.y*1.35+.02,v.y*1.35+.32,q*1.05);gl_FragColor=vec4(mix(c,vec3(1.),smoothstep(.9,1.35,q)*.5)*f*k*(1.-v.y*.6)*.5,1.);}"});for(let[o,l,c]of[[1.5,1.3,4.6],[1.25,1.1,3.7]]){let h=new I(new Re(o,l,c,36,1,!0),e);h.position.y=c/2,n.add(h)}let t=new nt({...ao,toneMapped:!1}),i=new I(new Ii(1.7,1.85,48),t),s=new I(new Ii(1.42,1.47,6),t);for(let o of[i,s])o.rotation.x=-Math.PI/2,o.position.y=.06,n.add(o);let r=new $t(new cn(.045,.7,.045),t,26);r.frustumCulled=!1,n.add(r);let a=new ci(16777215,0,12,1.5);return a.position.y=2,a.visible=!0,n.add(a),n.m=e,n.rm=t,n.st=r,n.L=a,n.rg2=s,n}),wy=0;var Vc=new Hn({transparent:!0,side:2,depthWrite:!1,uniforms:{t:{value:0},c:{value:new tt(3116287)}},vertexShader:Bp,fragmentShader:kp+"uniform float t;uniform vec3 c;varying vec2 v;void main(){vec2 p=(v-.5)*2.;float r=length(p),a=atan(p.y,p.x);float s=a+4.5/(r+.25)-t*2.4;float q=n(vec2(cos(s)*2.+5.,sin(s)*2.+r*5.));float rim=smoothstep(.55,.88,r+q*.1);vec3 k=mix(c*.12,c*1.1,q*q*1.3);k=mix(k,mix(c,vec3(1.),.75),rim*(.55+.6*q));float al=1.-smoothstep(.9,.99,r+q*.07-.03);gl_FragColor=vec4(k,al);}"}),Hf=new I(new at(1,1),Vc);le.add(Hf);var Gp=new ci(5614335,0,30,1.3);le.add(Gp);var Wf=new j;le.add(Wf);for(let n=0;n<100;n++){let e=new I(Hf.geometry,Vc),t=n*2.399,i=Math.sqrt(n+.6);e.position.set(Math.cos(t)*i*2.6,24+Math.sin(t)*i*2,-30-Je()*8),e.sz=2+Je()*3.2,e.dl=i/10,Wf.add(e)}var Dt=new j;le.add(Dt);var Lr=G(5595246,{flatShading:!0}),wc=G(4015699),ja=Ke(8254463);{let n=(e,t,i,s,r,a,o,l,c=0)=>{let h=Ie(e,t,i,s,r,a,o,l,.12);return h.rotation.z=c,h};n(Dt,2.6,2.1,1.7,Lr,0,3.5,0),n(Dt,1.9,.9,1.4,wc,0,2.2,0);for(let e of[-1,1])n(Dt,.95,1.9,1.1,Lr,e*.62,.95,0),n(Dt,1.15,.5,1.4,wc,e*.62,.25,.1);Dt.hd=new j,Dt.hd.position.set(0,4.6,.2),Dt.add(Dt.hd),n(Dt.hd,1.5,1.2,1.25,Lr,0,.6,0),n(Dt.hd,1.7,.35,1.4,wc,0,1.1,0);for(let e of[-1,1])C(Dt.hd,.36,.2,.06,ja,e*.36,.66,.64);for(let e=0;e<5;e++)C(Dt.hd,.14,.16,.06,ja,-.4+e*.2,.22,.63);Dt.A=[-1,1].map(e=>{let t=new j;return t.position.set(e*1.75,4.2,0),Dt.add(t),n(t,1.15,1.1,1.3,wc,0,0,0),n(t,.85,1.5,.95,Lr,e*.1,-1.1,0),n(t,1.2,1.3,1.25,Lr,e*.12,-2.2,.1),C(t,.1,.9,.06,ja,e*.12,-1.1,.5),t});for(let[e,t,i,s]of[[-.5,3.7,1,.5],[.4,3.3,1.1,-.5],[.1,4,.7,.2]]){let r=C(Dt,.1,i,.06,ja,e,t,.87);r.rotation.z=s}}var Hc=new $t(new Pi(.3),Lr,190);Hc.frustumCulled=!1;Hc.castShadow=!0;le.add(Hc);var Xf=new I(new at(4.4,4.4),new nt({map:ro("F"),transparent:!0,toneMapped:!1}));le.add(Xf);var Ay=["F","C","A","S"].map(n=>{let e=new I(new at(1.15,1.15),new nt({map:ro(n),transparent:!0,toneMapped:!1}));return le.add(e),e}),mo=new j;le.add(mo);C(mo,.2,.55,.2,16773596,0,.27,0);var Yb=C(mo,.13,.26,.13,Ke(16758062),0,.7,0),qf=new ci(16756816,0,8,1.5);qf.position.y=.8;mo.add(qf);var Yf=new I(new Ii(.86,1,48),new nt({...ao,color:16756832,toneMapped:!1}));le.add(Yf);var zp=new I(new Ye(.5,20,14),Ke(14221194));le.add(zp);function Tp(n){Xt=n,Iy(),Oy(),qy(),tv(),lv();for(let e of["ucup","rendra"])ie[e].bd.material.map=ro(ie[e].rank);wy=0,Ty.forEach(e=>{e.visible=!1,e.L.intensity=0}),[Hf,Wf,Dt,Hc,Xf,mo,Yf,zp,po,Sy].forEach(e=>e.visible=!1),Ay.forEach(e=>e.visible=!1),Gp.intensity=0,qf.intensity=0,Vc.uniforms.t.value=n,Fp.color.setHex(16775398),Op.forEach(e=>e.visible=!1),ja.color.setHex(8254463),ie.jaka.bd.material.map=ro("F"),Dt.rotation.set(0,0,0),Dt.scale.setScalar(1),Dt.hd.position.set(0,4.6,.2),Dt.hd.rotation.set(0,0,0),Dt.children.forEach(e=>e.visible=!0)}var Qa=n=>Math.abs(Math.sin(Xt*9+n*1.7))*.1;var Ey={set:dn,glow:1};Object.assign(ls,{gold:[15247456,1.1,16768922,2.2,[-6,12,10],0]});Vf["\u2605"]="#ffd43b";Vf.Q="#c026ff";var zr=(n,e,t)=>{let i=new j,s=G(e,{metalness:.5,roughness:.3,emissive:e,emissiveIntensity:.35,side:2});i.position.y=t,n.add(i);let r=new I(new Re(.36,.34,.13,24,1,!0),s);i.add(r);for(let a=0;a<8;a++){let o=a*Math.PI/4,l=new I(new Lt(.075,.26,4),s);l.position.set(Math.sin(o)*.35,.17,Math.cos(o)*.35),i.add(l)}return i},Vr=(n,e)=>{let t=C(n.b,1.35,2.05,.05,e,0,1.42,-.42);return t.rotation.x=.1,t};Object.assign(ie,{raja:Cs(Ve({skin:12155988,shirt:1914199,pants:1581102,hair:1450042,style:"curtain",shoe:15234107}),"\u2605",16766011),ratu:Cs(Ve({skin:12890846,shirt:2363450,pants:1444388,hair:3871072,style:"pony",bow:12592895,lash:1,skirt:1}),"Q",14239487)});zr(ie.raja.hd,16103470,1.02);Vr(ie.raja,9183023);zr(ie.ratu.hd,10494176,1.02);Vr(ie.ratu,3870044);ie.ratu.bd.visible=!1;{let n=new I(new Re(.6,1.05,1.35,10,1,!0),G(1837870,{side:2}));n.position.y=.72,n.castShadow=!0,ie.ratu.b.add(n)}var Cy=zr(ie.jaka.hd,16103470,1.04),Ry=Vr(ie.jaka,14243371),bf=[Dt.children.indexOf(Dt.hd),...Dt.A.map(n=>Dt.children.indexOf(n))],Py=[...Array(5)].map(()=>{let n=Dt.clone(!0);return n.hd=n.children[bf[0]],n.A=[n.children[bf[1]],n.children[bf[2]]],le.add(n),n});var Es=new $t(new Ye(.09,8,6),new nt({color:16769658,toneMapped:!1}),200);Es.frustumCulled=!1;le.add(Es);var Vp=(n,e=16769658)=>{Es.visible=!0,Es.material.color.setHex(e);for(let t=0;t<200;t++){let i=n(t,Pf[t],Pf[t+200]);nn.set(i[0],i[1],i[2]),Oc.setScalar(Math.max(.001,i[3])),ho.compose(nn,i0.identity(),Oc),Es.setMatrixAt(t,ho)}Es.instanceMatrix.needsUpdate=!0},Zf=new I(new Re(.28,.28,1,14).rotateX(Math.PI/2),Ke(15235583));le.add(Zf);var Hp=new I(Zf.geometry,new nt({...ao,color:10494207,toneMapped:!1}));le.add(Hp);var Wp=new I(new Ye(1.7,28,18),new nt({...ao,color:1849866,toneMapped:!1}));le.add(Wp);var kr=new j;le.add(kr);for(let n of[-1,1])C(kr,.7,6.2,.7,11880763,n*3.1,3.1,0),C(kr,.95,.25,.95,15784373,n*3.1,6.3,0);C(kr,7,1.25,.3,3108728,0,6.95,0);{let n=new I(new at(6,.95),new nt({transparent:!0,map:Tt(1200,190,e=>{e.fillStyle="#fff",e.font="900 128px Inter",e.textAlign="center",e.textBaseline="middle",e.fillText("SEKOLAH JAKA",600,102)})}));n.position.set(0,6.95,.17),kr.add(n)}function Iy(){Py.forEach(n=>n.visible=!1),[Es,Zf,Hp,Wp,kr,Cy,Ry].forEach(n=>n.visible=!1),Vc.uniforms.c.value.setHex(3116287)}Object.assign(ls,{fest:[1843536,.95,16763024,1.8,[5,14,9],1],gelap:[723484,.5,10002687,.7,[-6,12,8],1],alley:[1053482,.75,11122943,1.1,[-3,14,8],1]});Object.assign(ie,{naya:Ve({skin:13208930,shirt:15771194,pants:3813205,hair:2758418,streak:9430015,style:"odango",bow:16777215,lash:1,skirt:1,stripe:16773596,shoe:16052714}),dito:Ve({skin:13208930,shirt:14239803,pants:3099243,hair:2758418,style:"bowl",stripe:16771522,shoe:16052714}),nenek:Ve({skin:12155988,shirt:4165498,pants:7027242,hair:13225172,style:"bun",lash:1,skirt:1}),kapten:Cs(Ve({skin:13671024,shirt:2634314,pants:1778227,hair:5917248,style:"side",shoe:1316383}),"\u2605",16106818),tentara:Cs(Ve({skin:11038538,shirt:6037284,pants:2757912,hair:1840146,style:"mohawk",streak:12071466,shoe:1316383}),"\u2605",16739146),dokter:Ve({skin:14264446,shirt:16054267,pants:8365769,hair:7028520,style:"wavy",lash:1,shoe:16777215}),ibu:Ve({skin:13208930,shirt:5929144,pants:3093848,hair:2758418,style:"long",bow:9430015,lash:1,skirt:1})});ie.kapten.bd.visible=ie.tentara.bd.visible=!1;Vr(ie.kapten,9183023);for(let n of[-1,1]){let e=new I(new Ye(1,14,8),G(5917248));e.scale.set(.1,.035,.04),e.position.set(n*.075,.245,.405),e.rotation.z=-n*.2,ie.kapten.hd.add(e),C(ie.kapten.b,.5,.09,.66,16106818,n*.93,2.5,0)}C(ie.dokter.b,.34,.1,.03,15026253,0,1.95,.32);C(ie.dokter.b,.1,.34,.03,15026253,0,1.95,.32);{let n=new j;ie.nenek.hd.add(n);for(let t of[-.14,.14]){let i=new I(new Ct(.105,.014,8,24),G(14201946));i.position.set(t,.44,.4),n.add(i)}let e=Ie(ie.nenek.b,1.32,.3,.72,14263361,0,2.36,0)}var Sf=(n,e,t)=>{let i=new Vn;return i.moveTo(0,0),i.bezierCurveTo(-n*1.05,0,-n*1.15,e*.42,-n*.55,e*.62),i.quadraticCurveTo(-n*.5,e*.45,-n*.34,e*.42),i.quadraticCurveTo(-n*.32,e*.8,t*n,e),i.quadraticCurveTo(n*.2,e*.72,n*.42,e*.44),i.quadraticCurveTo(n*.6,e*.5,n*.62,e*.66),i.bezierCurveTo(n*1.2,e*.4,n*1,0,0,0),new Gs(i,14)},Ly=[Sf(.5,1.35,.12),Sf(.39,1.05,.1),Sf(.23,.62,.05)];var Dy=[...Array(14)].map(()=>{let n=new j;return le.add(n),n.m=Ly.map((e,t)=>{let i=new I(e,new nt({color:16777215,toneMapped:!1,side:2,fog:!1}));return i.position.set(0,.04*t,.03*t),n.add(i),i}),n}),Ny=[...Array(3)].map(()=>{let n=new ci(16777215,0,14,1.4);return le.add(n),n}),Uy=0,Fy=0;var Zb=new U;var mi=new j;le.add(mi);{let n=Tt(512,512,t=>{t.fillStyle="#2c2f45",t.fillRect(0,0,512,512);for(let i=0;i<8;i++)for(let s=-1;s<5;s++){let r=(s*7+i*13)%5;t.fillStyle=["#565b7c","#4f5474","#5d6386","#494e6c","#585d80"][(r+5)%5],t.fillRect(s*128+i%2*64+4,i*64+4,120,56)}});n.wrapS=n.wrapT=Ki;let e=(t,i,s,r,a,o)=>{let l=n.clone();l.repeat.set(t/4,i/4),l.needsUpdate=!0;let c=new I(new at(t,i),G(16777215,{map:l}));c.position.set(s,r,a),c.rotation.y=o,c.receiveShadow=!0,mi.add(c)};e(34,14,-3.6,7,-2,Math.PI/2),e(34,14,3.6,7,-2,-Math.PI/2),e(7.4,9,0,4.5,-18,0),C(mi,7.4,.2,34,5264746,0,-.1,-2);for(let t=0;t<9;t++)C(mi,1.6+Je()*2,.02,.9,4672352,-2+Je()*4,.02,-15+t*2.7);for(let[t,i,s]of[[-2.7,-3,1.2],[-2.5,-4.5,1],[2.7,-8,1.3],[2.6,-1.5,.9],[-2.8,-11,1.4]])C(mi,s,s,s,9068348,t,s/2,i),C(mi,s*1.03,.1,s*1.03,7030057,t,s*.5,i);for(let[t,i]of[[2.7,-4.5],[-2.7,1.2]]){let s=new I(new Re(.5,.42,1.3,14),G(4161382,{metalness:.3}));s.position.set(t,.65,i),s.castShadow=!0,mi.add(s)}for(let[t,i,s]of[[-3.55,5,-6],[3.55,5.5,-11],[3.55,4.5,-1]])C(mi,.1,1.6,1.4,G(16767370,{emissive:16758858,emissiveIntensity:.9}),t,i,s),C(mi,.14,.1,1.5,2895685,t,i,s)}var Nc=new j;le.add(Nc);{let n=(t,i,s,r,a)=>{let o=new I(new Re(t,i,s,36),G(a));o.position.y=r,o.receiveShadow=!0,Nc.add(o)};n(2.1,2.3,.3,.15,9402982),n(1.75,1.85,.2,.4,14072204);let e=new I(new Ct(1.45,.05,8,40),Ke(16761402));e.rotation.x=Math.PI/2,e.position.y=.52,Nc.add(e)}var Ss=new j;le.add(Ss);{let n=G(788246,{roughness:.5}),e=new nt({color:9055202,side:hn,toneMapped:!1,fog:!1}),t=(l,c,h,p,f,u,_,y=0)=>{for(let[d,x]of[[n,0],[e,.11]]){let v=new I(l,d);v.position.set(c,h,p-(x?.05:0)),v.scale.set(f+x,u+x,_+x),v.rotation.z=y,Ss.add(v)}},i=new Ye(1,24,16),s=new Lt(1,2,9);t(i,0,3.2,0,2.6,3,1.7),t(i,0,1,0,3.4,1.5,2);for(let l of[-1,1])t(s,l*1.4,6.2,0,.55,1.1,.5,-l*.35),t(s,l*3.1,3.6,.3,.5,1.7,.5,-l*1.15),t(s,l*3.3,1.6,.6,.5,1.5,.5,-l*1.5);t(s,0,6.7,0,.5,.9,.5);let r=Ke(16180991);Ss.ey=[];for(let l of[-1,1]){let c=new I(i,r);c.position.set(l*.95,4.1,1.55),c.scale.set(.5,.36,.12),c.rotation.z=l*.45,Ss.add(c),Ss.ey.push(c)}let a=new Vn;a.moveTo(-1.3,0);for(let l=0;l<6;l++)a.lineTo(-1.3+(l+.5)*.433,-.42),a.lineTo(-1.3+(l+1)*.433,0);for(let l=6;l>0;l--)a.lineTo(-1.3+(l-.5)*.433,.3-0),a.lineTo(-1.3+(l-1)*.433,.02);let o=new I(new Gs(a),r);o.position.set(0,2.6,1.78),Ss.add(o),Ss.mo=o}function Oy(){Uy=0,Fy=0,Dy.forEach(n=>n.visible=!1),Ny.forEach(n=>n.intensity=0),Nc.visible=Ss.visible=!1}var By={set:mi,mood:"alley",glow:1};Object.assign(ls,{arena:[9424370,1.35,16773583,2.7,[8,16,11],0],badai:[3809334,1.3,16752762,1.9,[-7,14,10],0],malam:[1317436,.8,11123967,1.4,[-6,14,9],1],senja:[15771768,1.2,16765082,2.4,[-9,10,11],0]});Object.assign(ie,{arga:Ve({skin:13208930,shirt:15759908,pants:2310251,hair:1845056,streak:3526848,style:"quiff",stripe:16774368,shoe:16052714}),baron:Ve({skin:14264446,shirt:2768783,pants:1778752,hair:2890516,streak:5752831,style:"mohawk",shoe:16052714}),kakek:Ve({skin:12155988,shirt:5077586,pants:5916210,hair:15132908,style:"curtain",shoe:5913898}),rajaP:Cs(Ve({skin:11038538,shirt:4854816,pants:1969428,hair:9146264,style:"slick",shoe:1316383}),"\u2605",16106818)});ie.rajaP.bd.visible=!1;Vr(ie.rajaP,9183023);var ky=zr(ie.rajaP.hd,16103470,1),Gy=zr(le,16103470,0);for(let[n,e,t]of[[ie.kakek,15132908,[[0,.05,.38,.26,.15,.09],[-.2,.12,.35,.1,.13,.07],[.2,.12,.35,.1,.13,.07],[0,-.08,.36,.15,.16,.08]]],[ie.rajaP,9146264,[[0,.06,.38,.22,.1,.08],[-.24,.15,.32,.07,.16,.07],[.24,.15,.32,.07,.16,.07]]]])for(let i of t){let s=new I(new Ye(1,16,10),G(e));s.position.set(i[0],i[1],i[2]),s.scale.set(i[3],i[4],i[5]),s.castShadow=!0,n.hd.add(s)}for(let n of[-1,1])C(ie.rajaP.b,.56,.12,.7,16106818,n*.93,2.5,0);{let n=new I(new at(.5,.5),new nt({transparent:!0,map:Tt(128,128,e=>{e.fillStyle="#23406b",e.font="900 120px Inter",e.textAlign="center",e.textBaseline="middle",e.fillText("5",64,70)})}));n.position.set(0,1.9,.325),ie.arga.b.add(n),n.scale.setScalar(.8)}var wp={robek:[8219224,0,5194294],emas:[16763176,.55,16774064],petir:[3116287,.35,14677247],es:[11070719,.3,16777215],merah:[14826299,0,16777215],hijau:[4175968,0,16777215],ungu:[9064400,0,16777215],raja:[3481642,0,16106818]},Rs={};for(let n in wp){let[e,t,i]=wp[n];Rs[n]=[G(e,{roughness:.35,emissive:e,emissiveIntensity:t}),G(i,{roughness:.5,emissive:i,emissiveIntensity:t*.6})]}var zy=n=>{n.gv=[];for(let e of[n.LA,n.RA]){let t=new j;t.position.y=-.52,e.lo.add(t);let i=[Ie(t,.8,.62,.82,Rs.merah[0],0,-.1,0,.2),Ie(t,.26,.34,.34,Rs.merah[0],e===n.LA?.42:-.42,0,.18,.1)],s=[Ie(t,.7,.2,.7,Rs.merah[1],0,.28,0,.05)],r=[C(t,.3,.24,.02,13218192,.1,-.05,.42),C(t,.05,.3,.03,2760986,-.2,-.12,.42),C(t,.22,.05,.03,2760986,-.2,-.1,.42)];r[0].rotation.z=.3,n.gv.push({h:t,M0:i,M1:s,pt:r})}};for(let n of["arga","baron","rajaP","kakek","k0","k1","k2","k3","k4","k5","k6","k7"])zy(ie[n]);var Vy=(n,e)=>{let t=ie[n];for(let i of t.gv)i.h.visible=!!e,e&&(i.M0.forEach(s=>s.material=Rs[e][0]),i.M1.forEach(s=>s.material=Rs[e][1]),i.pt.forEach(s=>s.visible=e=="robek"))};var Zn=new j;le.add(Zn);{let n=h=>(h.castShadow=!1,h.receiveShadow=!0,Zn.add(h),h),e=(h,p,f,u,_,y=0,d)=>{let x=n(new I(new Re(h,p,f,56),G(_,d)));return x.position.set(0,u,y),x};e(14.5,14.5,.2,-.1,13215864),e(7.2,7.4,.16,0,4870760),e(6.9,6.9,.17,.01,5923968);for(let[h,p]of[[6.2,6.45],[1.9,2.1]]){let f=n(new I(new Ii(h,p,64),G(16054010)));f.rotation.x=-Math.PI/2,f.position.y=.105}let t=(h,p,f,u)=>{let _=n(new I(new Re(h,h,p,56,1,!0),G(u,{side:2})));return _.position.y=f,_};t(14.5,2.6,1.3,9067068),t(14.45,.25,2.6,16106818);let i=[12159586,11041365];for(let h=0;h<6;h++){let p=n(new I(new Ii(14.5+h*1.5,16+h*1.5,56),G(i[h%2])));p.rotation.x=-Math.PI/2,p.position.y=2.6+h*.95,t(16+h*1.5,.95,3.05+h*.95,i[(h+1)%2])}t(23.6,3.4,10,7292464),t(23.5,.4,11.8,16106818);let s=560,r=[15026253,4952032,15905331,5419884,10118102,15761326,16052714],a=Zn.bd=new $t(new cn(.62,.8,.5),G(16777215),s),o=Zn.hd2=new $t(new cn(.42,.42,.42),G(16777215),s),l=new tt;for(let h=0;h<s;h++)a.setColorAt(h,l.setHex(r[Je()*7|0])),o.setColorAt(h,l.setHex([13208930,14264446,11038538][Je()*3|0]));a.frustumCulled=o.frustumCulled=!1,Zn.add(a,o);for(let h=0;h<12;h++){let p=h*Math.PI/6+.26,f=Math.sin(p)*14.2,u=-Math.cos(p)*14.2,_=C(Zn,1.5,2.1,.08,[13120060,3104696][h%2],f,1.4,u);_.rotation.y=-p,C(Zn,.5,.5,.1,16106818,f*.995,1.5,u*.995).rotation.set(0,-p,.785);let d=C(Zn,.7,9.5,.7,14205856,Math.sin(p)*23,8,-Math.cos(p)*23)}let c=Zn.th=new j;Zn.add(c),c.position.set(0,3.6,-14.6),C(c,6,.4,3.4,9183023,0,-.2,0),C(c,6.2,2,.3,5906480,0,-1,1.7),C(c,6.3,.16,.36,16106818,0,0,1.7),C(c,2.4,3.8,.4,16106818,0,2,-1.1),C(c,2,3.4,.5,9183023,0,1.9,-1.05);for(let h of[-1,1])C(c,.5,6,.5,14205856,h*2.8,3,-.9),C(c,.12,2.6,1.6,9183023,h*2.8,4,-.2);C(c,6.6,.5,2.6,5906480,0,6.1,-.4)}var Jb=new U(0,1,0),Un=new j;le.add(Un);{Ie(Un,1.7,.9,1.2,10835246,0,.45,0,.06);for(let n of[-.6,.6])C(Un,.16,.94,1.24,16106818,n,.46,0);C(Un,.3,.34,.06,16106818,0,.75,.62),Un.lid=new j,Un.lid.position.set(0,.9,-.6),Un.add(Un.lid),Ie(Un.lid,1.74,.34,1.24,12084282,0,.17,.6,.08);for(let n of[-.6,.6])C(Un.lid,.17,.37,1.27,16106818,n,.17,.6);Un.g=[-1,1].map(n=>{let e=new j;return e.position.set(n*.38,1,0),Un.add(e),Ie(e,.62,.62,.62,Rs.robek[0],0,0,0,.18),Ie(e,.52,.2,.52,Rs.robek[1],0,-.36,0,.05),C(e,.26,.2,.03,13218192,n*.05,.06,.32).rotation.z=.3,C(e,.05,.26,.03,2760986,-.16,-.02,.32),e})}var Or=new j;le.add(Or);{let n=(e,t,i,s)=>{let r=new I(new Re(e,e,t,28),G(s));r.position.y=i,r.castShadow=!0,Or.add(r)};n(.75,.8,.4,9068348),n(.6,.34,.97,16773596),n(.62,.1,1.12,15761326);for(let e=0;e<5;e++){let t=e*1.256;C(Or,.06,.28,.06,[4952032,15905331][e%2],Math.sin(t)*.36,1.3,Math.cos(t)*.36),C(Or,.08,.12,.08,Ke(16758062),Math.sin(t)*.36,1.5,Math.cos(t)*.36)}}var Jf=new I(new Pi(1.15),G(7107716,{flatShading:!0}));Jf.castShadow=!0;le.add(Jf);var Kf=new I(new Ye(.36,24,16),new Rn({roughness:.5,map:Tt(256,128,n=>{["#e5484d","#fff","#4b8fe0","#fff","#f2b233","#fff"].forEach((e,t)=>{n.fillStyle=e,n.fillRect(t*43,0,43,128)})})}));Kf.castShadow=!0;le.add(Kf);var Hy=(n,e)=>Tt(512,512,t=>{let i=(s,r,a)=>{t.beginPath();for(let o=0;o<24;o++){let l=o*Math.PI/12,c=o%2?r:s*(o%4?.84:1);t[o?"lineTo":"moveTo"](256+Math.cos(l)*c,256+Math.sin(l)*c)}t.closePath(),t.fillStyle=a,t.fill()};i(250,140,"#14121c"),i(232,126,n),i(170,92,e),i(105,60,"#fff")}),Wy=[["#ffb01f","#ffe45a"],["#3f9bff","#a8e6ff"]].map(n=>{let e=new I(new at(1,1),new nt({map:Hy(...n),transparent:!0,toneMapped:!1,depthTest:!1,fog:!1}));return e.renderOrder=9,le.add(e),e});var Uc=new $t(new cn(1,1,1),Ke(12577535),160);Uc.frustumCulled=!1;le.add(Uc);var Xy=0,Lf=new ci(5748735,0,10,1.4);le.add(Lf);var Kb=new U,$b=new U;function qy(){for(let n in ie)ie[n].rotation.x=ie[n].rotation.z=0,ie[n].gv&&Vy(n,null);[Un,Or,Jf,Kf,Gy,...Wy].forEach(n=>n.visible=!1),Xy=0;for(let n=0;n<160;n++)Uc.setMatrixAt(n,ho.makeScale(0,0,0));Uc.instanceMatrix.needsUpdate=!0,Lf.intensity=0,Lf.color.setHex(5748735),ky.visible=!0,Zn.th.visible=!0,Es.visible=!1,ie.rajaP.face}var Yy={set:Zn,glow:0,mood:"arena"},eo={set:Vi,glow:0,mood:"day",clock:540};var Tf={ra:-2.8,la:-2.8,raz:.12,laz:.12};Object.assign(ls,{kelas:[10473704,1.35,16773336,2,[4,12,10],0],menara:[1710134,.95,16767400,1.7,[4,12,9],1],laut:[16760970,1.3,16765856,2.6,[-8,9,10],0],kacau:[2759744,1.05,13214975,1.6,[-6,14,10],1],kamar:[1053992,1,16767408,1.5,[4,10,9],1]});var vi=(n,e)=>{for(let t of[-1,1]){let i=new I(new Ye(1,14,8),G(e));i.scale.set(.1,.035,.04),i.position.set(t*.075,.26,.405),i.rotation.z=-t*.2,n.hd.add(i)}},Ks=(n,e)=>{let t=new j;n.hd.add(t);for(let i of[-.14,.14]){let s=new I(new Ct(.11,.016,8,24),G(e));s.position.set(i,.44,.4),t.add(s)}C(t,.08,.02,.02,e,0,.46,.42)};Object.assign(ie,{caca:Ve({skin:13208930,shirt:2601120,pants:8011407,hair:3809050,streak:16744368,style:"kepang",bow:16766011,lash:1,skirt:1,stripe:16774368,shoe:16777215}),pipo:Ve({skin:13208930,shirt:16762941,pants:3895216,hair:3809050,style:"jambul",shoe:15026253,star:16777215}),lulu:Ve({skin:14726284,shirt:9206744,pants:4931466,hair:9063210,style:"wavy",lash:1,skirt:1,star:16766011,shoe:16777215}),mama:Ve({skin:14726284,shirt:15232858,pants:3297402,hair:9063210,style:"long",bow:16777215,lash:1,skirt:1}),bakso:Ve({skin:11038538,shirt:15026253,pants:3817295,hair:1840146,style:"bowl"}),bugu:Ve({skin:14264446,shirt:4952032,pants:2832998,hair:5909788,style:"bob",lash:1,skirt:1}),dokt:Ve({skin:12155988,shirt:16054267,pants:5996447,hair:2303534,style:"side",shoe:16777215}),t1:Ve({skin:13671024,shirt:1843248,pants:1316383,hair:1316383,style:"polos",shoe:789778}),t2:Ve({skin:11038538,shirt:1843248,pants:1316383,hair:1316383,style:"polos",shoe:789778})});vi(ie.bakso,1840146);Ks(ie.bugu,15026253);Ks(ie.dokt,2236962);C(ie.bakso.b,1,1.1,.04,16774368,0,1.65,.33);C(ie.bakso.b,1.28,.1,.66,16774368,0,2.2,0);{let n=new I(new Re(.44,.4,.34,20),G(16777215));n.position.y=1,ie.bakso.hd.add(n);let e=new I(new Ye(.47,20,12),G(16777215));e.scale.y=.6,e.position.y=1.2,ie.bakso.hd.add(e)}for(let n of[-1,1])C(ie.dokt.b,.05,.7,.03,3817295,n*.2,2.1,.325);C(ie.dokt.b,.3,.09,.03,15026253,.36,1.7,.325);C(ie.dokt.b,.09,.3,.03,15026253,.36,1.7,.326);for(let n of[ie.t1,ie.t2]){let e=new I(new Et(.27,28),Ke(16777215));e.position.set(0,1.9,.325),n.b.add(e);let t=new I(new Et(.17,24),Ke(789778));t.position.set(0,1.9,.33),n.b.add(t);let i=new I(new Ye(.56,26,14,0,6.283,0,1.45),G(1316383,{roughness:.3}));i.position.set(0,.56,-.02),i.castShadow=!0,n.hd.add(i);let s=new I(new Re(.62,.62,.05,28),G(1316383));s.position.set(0,.62,.06),n.hd.add(s),n.sl=new I(new Ye(.12,14,10),Ke(16722474)),n.sl.position.set(0,1.16,0),n.hd.add(n.sl),vi(n,1316383)}var Zy={},Jy=(n,e)=>Zy[n+e]??=Ky(n,e),Ky=(n,e)=>{let t=1,i=Tt(1024,460,s=>{s.font="900 150px Inter";let r=s.measureText(n).width,a=Math.min(980,r+130);r>850&&(s.font=`900 ${Math.floor(150*850/r)}px Inter`),s.fillStyle="#14121c",s.beginPath(),s.roundRect(512-a/2,20,a,300,90),s.fill(),s.beginPath(),s.moveTo(430,300),s.lineTo(470,440),s.lineTo(580,300),s.fill(),s.fillStyle=e||"#fff",s.beginPath(),s.roundRect(512-a/2+16,36,a-32,268,76),s.fill(),s.beginPath(),s.moveTo(452,290),s.lineTo(478,404),s.lineTo(556,290),s.fill(),s.fillStyle="#14121c",s.textAlign="center",s.textBaseline="middle",s.fillText(n,512,178)});return i.bw=$y(n),i},$y=n=>{let e=document.createElement("canvas").getContext("2d");return e.font="900 150px Inter",Math.min(980,e.measureText(n).width+130)/1024},$f=[0,1].map(()=>{let n=new I(new at(2.4,1.08),new nt({transparent:!0,toneMapped:!1,depthTest:!1,fog:!1}));return n.renderOrder=8,le.add(n),n}),Df=0,jy=(n,e,t,i,s,r,a=1)=>{if(s<0||Df>1)return;let o=$f[Df++];o.visible=!0,o.material.map=Jy(n,r),o.position.set(e,t+Math.sin(Xt*3)*.03,i),o.quaternion.copy(gi.quaternion);let l=Math.min(1,s*6);o.scale.setScalar(a*(l<1?l*(1.25-.25*l):1)+.001)},Qy=()=>{gi.updateMatrixWorld(!0);let n=gi.matrixWorldInverse.copy(gi.matrixWorld).invert();for(let e of tu){if(!e.visible||(e.quaternion.copy(gi.quaternion),e.scale.x<.7||e.position.z<-.9))continue;nn.copy(e.position).applyMatrix4(n);let t=-nn.z*Math.tan(25*Math.PI/180),i=t*sn/Sn,s=e.scale.x*.5;Math.abs(nn.x)>i+.5||(nn.x=Math.max(-i*.97+s,Math.min(i*.97-s,nn.x)),nn.y=Math.min(t*.93-s,nn.y),e.position.copy(nn.applyMatrix4(gi.matrixWorld)))}for(let e of $f){if(!e.visible)continue;e.quaternion.copy(gi.quaternion),nn.copy(e.position).applyMatrix4(n);let t=-nn.z,i=t*Math.tan(25*Math.PI/180),s=i*sn/Sn,r=e.material.map.bw*2.4/2,a=Math.min(e.scale.x,s*.88/r);e.scale.setScalar(a);let o=s*.95-r*a,l=i*.9-.5*a;nn.x=Math.max(-o,Math.min(o,nn.x)),nn.y=Math.min(l,nn.y),e.position.copy(nn.applyMatrix4(gi.matrixWorld))}},Oi=new j;le.add(Oi);{Ie(Oi,2.5,1.15,1.1,3112888,0,.95,0,.05),C(Oi,2.6,.1,1.2,16052714,0,1.55,0);for(let t of[-1,1]){C(Oi,.08,1.7,.08,16052714,t*1.15,2.4,-.4);let i=new I(new Re(.36,.36,.12,20),G(2237484));i.rotation.x=Math.PI/2,i.position.set(t*.75,.36,.58),i.castShadow=!0,Oi.add(i)}for(let t=0;t<7;t++)C(Oi,.4,.1,1.5,t%2?16777215:15026253,-1.2+t*.4,3.3,0);let n=new I(new Re(.4,.34,.5,22),G(12896722,{metalness:.5,roughness:.3}));n.position.set(-.6,1.85,0),Oi.add(n);for(let t=0;t<5;t++){let i=new I(new Ye(.13,12,8),G(10976092));i.position.set(-.6+Math.cos(t*1.26)*.2,2.12,Math.sin(t*1.26)*.2),Oi.add(i)}let e=new I(new at(2.2,.7),new nt({transparent:!0,map:Tt(660,210,t=>{t.fillStyle="#ffd43b",t.font="900 150px Inter",t.textAlign="center",t.textBaseline="middle",t.fillText("BAKSO",330,112)})}));e.position.set(0,.98,.56),Oi.add(e)}var Yt=new j;le.add(Yt);{for(let e=0;e<12;e++)C(Yt,1.06,.2,14,e%2?12618326:11697483,-5.8+e*1.06,-.1,0);C(Yt,13,8,.2,15916980,0,4,-4);for(let e of[-1,1])C(Yt,.2,8,14,15126428,e*6,4,0),C(Yt,.24,2.6,2.4,G(12576511,{emissive:12576511,emissiveIntensity:.5}),e*5.95,3.6,-.6);C(Yt,5.4,3,.16,9067060,0,3.6,-3.9),Yt.pp=new I(new at(5.1,2.7),new nt({toneMapped:!1})),Yt.pp.position.set(0,3.6,-3.8),Yt.add(Yt.pp);let n=e=>Tt(1020,540,t=>{t.fillStyle="#1f5a45",t.fillRect(0,0,1020,540),t.fillStyle="#f4fff6",t.font="900 210px Inter",t.textAlign="center",t.textBaseline="middle",t.fillText(e,510,280)});Yt.tx=[n("1+1 = \u2026"),n("1+1 = 2")],Yt.pp.material.map=Yt.tx[0]}var jb=[0,1].map(n=>Tt(1020,540,e=>{if(n){e.fillStyle="#07070b",e.fillRect(0,0,1020,540),e.fillStyle="#e8ecff",e.font="900 170px Inter",e.textAlign="center",e.textBaseline="middle",e.fillText("TAM\u2026",510,280);return}let t=e.createLinearGradient(0,0,0,540);t.addColorStop(0,"#ff9a62"),t.addColorStop(1,"#ffe0a0"),e.fillStyle=t,e.fillRect(0,0,1020,540),e.fillStyle="#fff3c4",e.beginPath(),e.arc(510,330,110,0,7),e.fill(),e.fillStyle="#3a2f6b",e.fillRect(0,400,1020,140);for(let[i,s]of[[400,1],[600,.85]])e.fillStyle="#1d1838",e.fillRect(i-45*s,400-190*s,90*s,120*s),e.fillRect(i-38*s,400-270*s,76*s,76*s),e.fillRect(i-40*s,400-70*s,36*s,80*s),e.fillRect(i+4*s,400-70*s,36*s,80*s)})),ev=(n,e)=>{C(Yt,1.5,.1,.8,14263391,n,1.12,e);for(let t of[-1,1])C(Yt,.1,1.1,.7,5988976,n+t*.65,.55,e)};for(let[n,e]of[[-1.3,1.4],[1.3,1.4]])ev(n,e);var Hr=new j;le.add(Hr);Ie(Hr,1.7,.3,4.2,16777215,0,1,0,.08);for(let n of[-1,1])for(let e of[-1.8,1.8])C(Hr,.12,1,.12,10134448,n*.7,.5,e);Ie(Hr,1.2,.25,.8,12574962,0,1.25,-1.6,.1);C(Hr,1.7,1.6,.1,10134448,0,1.6,-2.1);var fn=new j;le.add(fn);{let n=new I(new Re(6,6,.2,40),G(7031347));n.position.y=-.1,n.receiveShadow=!0,fn.add(n);let e=new I(new Re(3,3,.04,40),G(5914522));e.position.y=.02,e.receiveShadow=!0,fn.add(e);let t=new I(new Ii(2.6,2.75,48),G(16766011));t.rotation.x=-Math.PI/2,t.position.y=.05,fn.add(t);let i=new I(new Re(6,6,10,40,1,!0),G(7300232,{side:2}));i.position.y=5,i.receiveShadow=!0,fn.add(i);for(let a=0;a<12;a++){let o=a*Math.PI/6,l=C(fn,.35,10,.35,5326952,Math.sin(o)*5.85,5,Math.cos(o)*5.85);l.rotation.y=o}let s=new I(new Et(1.7,40),Ke(16773312));s.position.set(0,5.4,-5.6),fn.add(s);let r=new I(new Ct(1.75,.14,10,44),G(13214011));r.position.copy(s.position),fn.add(r);for(let a=0;a<12;a++){let o=a*Math.PI/6,l=C(fn,.09,.3,.04,3811864,Math.sin(o)*1.45,5.4+Math.cos(o)*1.45,-5.55);l.rotation.z=-o}fn.h1=C(fn,.1,1.1,.05,3811864,0,5.9,-5.52),C(fn,.8,.1,.05,3811864,.35,5.4,-5.52);for(let a=0;a<26;a++){let o=Je()*6.28,l=3.6+Je()*1.7;if(Math.cos(o)>.35)continue;let c=.3+Je()*1.5;C(fn,.8,c,.6,[16051416,15260864,16446952][a%3],Math.sin(o)*l,c/2,Math.cos(o)*l).rotation.y=Je()*3}Ie(fn,1.5,2.9,.3,16106818,0,1.45,-2,.1),Ie(fn,1.2,2.5,.34,9183071,0,1.4,-1.96,.1),Ie(fn,1.4,.35,1.2,9183071,0,.75,-1.5,.1)}var jf=new $t(new at(.42,.56),new Rn({side:2,roughness:.9,map:Tt(128,170,n=>{n.fillStyle="#fffaf0",n.fillRect(0,0,128,170),n.fillStyle="#5a6078";for(let e=0;e<5;e++)n.fillRect(16,22+e*24,e==4?34:96,8);n.beginPath();for(let e=0;e<3;e++)n.arc(64+e*16,122,5,0,7);n.fill()})}),150);jf.frustumCulled=!1;le.add(jf);var qn=new j;le.add(qn);{C(qn,3.2,9,.8,7300232,-3.1,4.5,0),C(qn,3.2,9,.8,7300232,3.1,4.5,0),C(qn,3.2,5,.8,7300232,0,6.8,0),C(qn,3.4,.3,1,13214011,0,4.35,0),C(qn,20,.2,14,5722222,0,-.1,3),qn.d=[-1,1].map(t=>{let i=new j;i.position.set(t*1.5,0,.1),qn.add(i),C(i,1.48,4.2,.2,8210988,-t*.75,2.1,0);for(let r of[.8,2.1,3.4])C(i,1.4,.16,.24,3817295,-t*.75,r,0);let s=new I(new Ye(.12,14,10),G(16106818,{metalness:.4}));return s.position.set(-t*1.25,2,.2),i.add(s),i});let e=Ke(16770984);qn.g=new I(new at(3,4.3),e),qn.g.position.set(0,2.15,-.5),qn.add(qn.g)}var xi=new j;le.add(xi);{let n=new I(new at(160,120),G(3114680,{roughness:.35}));n.rotation.x=-Math.PI/2,n.position.set(0,-.35,-62),xi.add(n),C(xi,40,.5,9,15323032,0,-.3,3);for(let t=0;t<9;t++)C(xi,2.6,.14,.55,t%2?10251074:9199161,0,.1,1.5-t*.6);for(let t of[-1,1])for(let i of[1.4,-1,-3.4])C(xi,.22,1.4,.22,7030057,t*1.3,-0,i);let e=new I(new Et(5,48),Ke(16771512));e.position.set(0,7,-95),xi.add(e),xi.wv=[...Array(26)].map((t,i)=>{let s=C(xi,2+Je()*4,.05,.14,12576501,-16+Je()*32,-.3,-6-Je()*34);return s.castShadow=!1,s.x0=s.position.x,s})}var ns=new j;le.add(ns);{let n=new Vn;n.moveTo(-2.6,1.2),n.lineTo(2.8,1.2),n.lineTo(2,-.5),n.lineTo(-2,-.5);let e=new ms(n,{depth:1.8,bevelEnabled:!1}),t=new I(e,G(10831150));t.position.z=-.9,t.castShadow=!0,ns.add(t),C(ns,5.3,.2,2,16052714,.1,1.25,0),Ie(ns,1.8,1,1.4,16052714,-1.1,1.85,0,.08),C(ns,2,.14,1.6,3112888,-1.1,2.4,0),C(ns,.16,5,.16,7030057,.7,3.7,0);let i=new Vn;i.moveTo(0,0),i.quadraticCurveTo(1.6,1.4,0,3.6),i.lineTo(0,0);let s=new I(new Gs(i,12),G(16774364,{side:2}));s.scale.set(1.7,1,1),s.position.set(.8,1.8,.1),s.castShadow=!0,ns.add(s),C(ns,.6,.36,.04,15026253,.4,6,0)}var Qf=new I(new Re(3.2,3.2,60,24,1,!1,0,Math.PI),G(3840976,{roughness:.3,side:2}));Qf.rotation.z=Math.PI/2;le.add(Qf);var eu=[16722474,2780159].map(n=>{let e=new ci(n,0,16,1.2);return le.add(e),e});function tv(){[...$f,Oi,Hr,jf,qn,ns,Qf].forEach(n=>n.visible=!1),Df=0,eu.forEach(n=>n.intensity=0),Yt.pp.material.map=Yt.tx[0],Hi.visible=os.visible=!1;for(let n in ie)ie[n].hd&&(ie[n].visible=ie[n].visible)}var nv={set:Yt,mood:"kelas"};var iv={set:xi,mood:"laut"},sv={set:ln,mood:"kamar",glow:1};var jt={tamat:{...eo,cam:[[.2,1.8,4.8],[0,3,9.4]],look:[[.1,1.6,0],[0,3,0]],f(n,e){Ys("caca",-.6,0,.15,"happy",{s:.92,...n>1?Tf:{},y:n>1?Qa(1):0}),Ys("pipo",.75,.35,-.1,"happy",{s:.74,...Tf,y:Qa(2)*2.5}),jy("KALIMAT!",.8,2.95,.8,n<1.5?n-.1:-1,"#ffd43b",.8),Ys("lulu",-1.95,-.6,.2,"happy",{s:.76,la:-2.5,y:Qa(3)}),Ys("mama",2.1,-.8,-.2,"happy",{ra:-2.5+Math.sin(n*9)*.3}),[["bakso",-3,-2.3],["bugu",-1.2,-2.5],["dokt",1.1,-2.5],["t1",3,-2.3]].forEach(([t,i,s],r)=>Ys(t,i,s,0,"happy",{...Tf,y:Qa(r)})),n>1.2&&Vp((t,i)=>{let s=(n*.4+i[3])%1;return[(i[0]-.5)*8,7-s*7,-2+i[1]*3.5,.9]},[16766011,16744368][0])}}},Xp=new j;Xf.add(Xp);[[.2,.9,.5,1.3],[-.1,.1,-.5,1.2],[.35,-.7,.35,1.3],[-.75,-.2,1.2,1]].forEach(n=>{let e=C(Xp,.07,n[3],.02,Ke(16777215),n[0],n[1],.05);e.rotation.z=n[2]});var qp=new I(new at(1.05,.85),new nt({side:2,map:Tt(460,380,n=>{n.fillStyle="#fff",n.fillRect(0,0,460,380),n.fillStyle="#9fd8f5",n.fillRect(22,22,416,336),n.fillStyle="#79b356",n.fillRect(22,250,416,108);let e=(t,i,s,r)=>{n.fillStyle="#2a1712",n.beginPath(),n.arc(t,i-6*s,60*s,0,7),n.fill(),n.fillStyle="#c98d62",n.beginPath(),n.roundRect(t-44*s,i-40*s,88*s,84*s,16),n.fill(),n.fillStyle="#2a1712",n.fillRect(t-46*s,i-52*s,92*s,24*s),n.fillStyle=r,n.fillRect(t-60*s,i+46*s,120*s,130*s),n.fillStyle="#0c0a0c";for(let a of[-17,17])n.beginPath(),n.ellipse(t+a*s,i-4*s,5*s,9*s,0,0,7),n.fill();n.strokeStyle="#0c0a0c",n.lineWidth=5,n.beginPath(),n.arc(t,i+14*s,14*s,.2,2.9),n.stroke()};e(175,150,1.05,"#5a78b8"),e(310,215,.72,"#f0a63a")})}));le.add(qp);Object.assign(ie,{nala:Ve({skin:13208930,shirt:16747054,pants:2310266,hair:9059106,streak:16744368,style:"twin",bow:16769357,lash:1,shoe:16777215,star:16777215}),bimo:Ve({skin:14726284,shirt:8146392,pants:2895679,hair:1451100,streak:3782911,style:"duri",shoe:10741301,stripe:16777215}),bunda:Ve({skin:14264446,shirt:15887757,pants:5914490,hair:2758418,style:"kepangsamping",bow:16766011,lash:1,skirt:1}),kakek:Ve({skin:13208930,shirt:16052194,pants:8014380,hair:16053495,style:"botak",skirt:1,shoe:5978916}),maling:Ve({skin:12155988,shirt:2764090,pants:2303279,hair:2889744,style:"kribo",band:15026253,stripe:16053492,shoe:789778}),satpam:Ve({skin:11038538,shirt:15791096,pants:1914199,hair:3810328,style:"mullet",shoe:789778}),pakgu:Ve({skin:12155988,shirt:3120759,pants:3817295,hair:5909788,style:"curly",shoe:3810328})});vi(ie.kakek,15132394);vi(ie.satpam,1316383);Ks(ie.pakgu,2236962);Ks(ie.kakek,9067060);{C(ie.maling.b,1.25,.16,.63,16053492,0,2.25,0),C(ie.maling.b,1.25,.16,.63,16053492,0,1.5,0);let n=new I(new Re(.54,.5,.3,26),G(1914199));n.position.y=.95,n.castShadow=!0,ie.satpam.hd.add(n);let e=C(ie.satpam.hd,.8,.05,.4,789778,0,.82,.42);e.rotation.x=.15,C(ie.satpam.hd,.16,.16,.04,16766011,0,.98,.53),C(ie.satpam.b,.12,.6,.04,1316383,0,2.05,.325)}var tu=[...Array(34)].map(()=>{let n=new I(new at(1,1),new nt({transparent:!0,toneMapped:!1,fog:!1}));return n.renderOrder=4,le.add(n),n}),Yp=0;var rv=(n,e,t,i,s,r,a,o={})=>{let l=Xt;Xt=Math.min(l,l-n+e);let c=Ys(t,i,s,r,a,o);return Xt=l,c};var av=()=>{let n=new j,e=new I(new Ct(.3,.17,14,28),G(14260821));e.castShadow=!0,n.add(e);let t=new I(new Ct(.3,.178,14,28),G(16744368,{roughness:.35}));t.position.z=.05,t.scale.set(.98,.98,.8),n.add(t);for(let i=0;i<12;i++){let s=i*.524,r=C(n,.07,.025,.025,[16777215,16766011,4964607][i%3],Math.cos(s)*(.24+i%2*.12),Math.sin(s)*(.24+i%2*.12),.2);r.rotation.z=s*2}return le.add(n),n},ov=[...Array(16)].map(av),ss=new j;le.add(ss);{Ie(ss,2,1.7,2,1615776,0,.85,0,.06),C(ss,.36,1.72,2.04,16758062,0,.85,0),C(ss,2.04,1.72,.36,16758062,0,.85,0);let n=ss.l=new j;n.position.set(0,1.7,0),ss.add(n),Ie(n,2.2,.4,2.2,2080952,0,.2,0,.06),C(n,.38,.42,2.23,16758062,0,.2,0),C(n,2.23,.42,.38,16758062,0,.2,0);for(let e of[-1,1]){let t=new I(new Ct(.26,.1,10,24),G(16758062));t.position.set(e*.3,.6,0),t.rotation.z=e*.5,t.scale.y=.75,t.castShadow=!0,n.add(t)}}var Bi=new j;le.add(Bi);{let n=G(16777215);Ie(Bi,.6,.5,.75,n,0,.3,0,.15),Ie(Bi,.34,.45,.34,n,0,.7,.28,.1),C(Bi,.12,.16,.26,15026253,0,.98,.28),C(Bi,.13,.1,.16,16758062,0,.7,.5);for(let e of[-1,1])C(Bi,.03,.07,.07,789004,e*.175,.78,.34),Ie(Bi,.1,.3,.45,15658734,e*.33,.34,-.02,.04),C(Bi,.05,.22,.05,16758062,e*.15,-.05,0);Ie(Bi,.3,.4,.2,n,0,.55,-.4,.06)}var Wr=new j;le.add(Wr);Ie(Wr,1.9,.25,1.6,9410211,0,.12,0,.04);Ie(Wr,1.6,.8,1.3,12173258,0,.6,0,.04);Ie(Wr,1.8,.16,1.5,9410211,0,1.05,0,.04);{let n=new I(new at(1.4,.42),new nt({map:Tt(560,168,e=>{e.fillStyle="#c9a13b",e.fillRect(0,0,560,168),e.fillStyle="#3a2a18",e.font="900 78px Inter",e.textAlign="center",e.textBaseline="middle",e.fillText("MALING AYAM",280,88,520)})}));n.position.set(0,.6,.67),Wr.add(n)}var ki=new j;le.add(ki);{let n=new I(new Re(.42,.42,.14,32),G(16758062,{metalness:.4,roughness:.3}));n.rotation.x=Math.PI/2,ki.add(n),ki.f=new I(new Et(.35,32),Ke(8254463)),ki.f.position.z=.08,ki.add(ki.f),C(ki,.05,.25,.02,1316383,0,.1,.09),C(ki,.2,.05,.02,1316383,.08,0,.09);for(let e of[-1,1])Ie(ki,.4,.7,.08,8146392,0,e*.7,-.02,.03)}var Qb=[...Array(6)].map((n,e)=>Tt(700,420,t=>{t.fillStyle="#0b1420",t.fillRect(0,0,700,420);let i=e?"#3dff8a":"#ff3b4e";if(t.lineWidth=20,t.strokeStyle=i,t.strokeRect(110,110,440,200),t.fillStyle=i,t.fillRect(562,170,34,80),e)for(let s=0;s<e;s++)t.fillRect(134+s*81,134,66,152);else t.font="900 150px Inter",t.textAlign="center",t.textBaseline="middle",t.fillText("0%",330,216)})),Yn=new j;le.add(Yn);{Ie(Yn,5,4.6,1.6,4937328,0,2.5,0,.12),Ie(Yn,5.5,.5,2,3357778,0,.25,0,.08),Ie(Yn,5.3,.4,1.9,3357778,0,4.8,0,.08);let n=new I(new at(3.3,1.98),new nt({toneMapped:!1}));n.position.set(0,3.15,.83),Yn.add(n),Yn.s=n,C(Yn,3.6,2.3,.1,13214011,0,3.15,.78),Yn.gr=[-1,1].map(e=>{let t=new j;t.position.set(e*1.75,1.25,.95),Yn.add(t);let i=new I(new Re(.5,.5,.2,24),G(13214011,{metalness:.4,roughness:.4}));i.rotation.x=Math.PI/2,t.add(i);for(let s=0;s<8;s++){let r=C(t,.22,.3,.2,G(13214011),Math.sin(s*.785)*.6,Math.cos(s*.785)*.6,0);r.rotation.z=-s*.785}return t});for(let e=0;e<7;e++)C(Yn,.22,.22,.1,Ke([16726862,16766011,4063114][e%3]),-.9+e*.3,1.35,.85);for(let e of[-1,1]){let t=new I(new Re(.22,.22,6,16),G(9081768,{metalness:.5,roughness:.35}));t.position.set(e*2.9,3,-.1),Yn.add(t)}}var Zp=new I(new at(.9,1.15),new nt({side:2,map:Tt(360,460,n=>{n.fillStyle="#fffaf0",n.fillRect(0,0,360,460),n.fillStyle="#e5484d",n.font="900 54px Inter",n.fillText("Untuk Nala",26,84),n.fillStyle="#8a90a0";for(let e=0;e<5;e++)n.fillRect(28,130+e*44,e==4?150:300,12);n.fillStyle="#7c4dd8",n.font="900 46px Inter",n.fillText("- Bimo",170,410)})}));le.add(Zp);var Jp=new I(new Ye(.11,14,10),Ke(9428223));le.add(Jp);var Kp=new I(new at(1,1),new nt({transparent:!0,toneMapped:!1,fog:!1}));le.add(Kp);function lv(){Dv(),Ev(),Mv(),pv(),Yp=0,In.grey=0,[...tu,...ov,ss,Bi,Wr,ki,Yn,Zp,Jp,Kp].forEach(n=>n.visible=!1),ss.l.position.set(0,1.7,0),ss.l.rotation.set(0,0,0);for(let n of["nala","bimo","maling"])ie[n].tb=n=="maling"?.62:n=="bimo"?.12:0;Yf.rotation.set(0,0,0)}var Ir=(n,e,t,i,s=1,r=0)=>(n.visible=!0,n.position.set(e,t,i),n.scale.setScalar(s),n.rotation.set(0,r,0),n);Object.assign(jt,{});var Nf=(n,e,t,i=1024,s=230)=>new nt({map:Tt(i,s,r=>{r.fillStyle=e,r.fillRect(0,0,i,s),r.lineWidth=14,r.strokeStyle=t,r.strokeRect(16,16,i-32,s-32),r.fillStyle=t;let a=140;r.font=`900 ${a}px Inter`;let o=r.measureText(n).width;o>i-110&&(a*=(i-110)/o,r.font=`900 ${a}px Inter`),r.textAlign="center",r.textBaseline="middle",r.fillText(n,i/2,s/2+6)})}),Fn=n=>(n.castShadow=!1,n),an=new j;le.add(an);{Fn(C(an,120,.2,120,8370266,0,-.12,-20)),Fn(C(an,7,.1,90,6120048,0,-.03,-20));for(let a=0;a<14;a++)Fn(C(an,.22,.02,1.6,16052714,0,.03,8-a*4));for(let a=0;a<6;a++)Fn(C(an,.7,.02,2.2,16777215,-2.6+a*1.04,.031,-5));for(let a of[-1,1]){Fn(C(an,1.6,.22,90,13220256,a*4.3,.04,-20));for(let o=0;o<30;o++)Fn(C(an,.3,.26,1.4,o%2?2764086:16777215,a*3.45,.05,10-o*1.5))}let n=["WARUNG BU TINI","ES KELAPA","TOKO KUE","PANGKAS RAMBUT","PECEL LELE","FOTOKOPI","TOKO MAINAN","NASI UDUK","TAMBAL BAN","TOKO BUKU"],e=[16177063,15902867,11065552,16246433,13023462,12180640],t=[[15026253,16777215],[2071951,16777215],[15900716,16774358],[3895216,16777215]],i=["#c22f3a","#137a70","#b8640f","#2b4f93"];for(let a of[-1,1])for(let o=0;o<5;o++){let l=o*2+(a>0?1:0),c=new j;c.position.set(a*7.4,0,5.5-o*6.2),c.rotation.y=-a*Math.PI/2,an.add(c);let h=4.6+l*7%3*.7;C(c,5.6,h,4,e[l%6],0,h/2,0),C(c,3.2,2.1,.1,3811876,-.7,1.15,2),C(c,3.3,.9,.6,10251074,-.7,.5,2.2);for(let _=0;_<5;_++)Ie(c,.42,.36,.36,[16766011,15026253,8046415,16747054,16744368][(_+l)%5],-2+_*.62,1.12,2.25,.1);C(c,1,2.1,.1,8014635,1.95,1.05,2.02);let p=new j;p.position.set(-.2,2.75,2),p.rotation.x=.42,c.add(p);for(let _=0;_<9;_++)C(p,.6,.08,1.5,t[l%4][_%2],-2.4+_*.6,0,.7);let f=new I(new at(4.4,.95),Nf(n[l],i[l%4],"#fff7dc"));f.position.set(0,3.55,2.06),c.add(f);for(let _ of[-1.5,1.5])h>4.9&&C(c,1,.8,.08,G(12575733,{emissive:16762976,emissiveIntensity:.15}),_,4.55,2.01);let u=new I(new Lt(4.5,1.7,4),G([11883323,11028271,12870719][l%3],{flatShading:!0}));u.rotation.y=Math.PI/4,u.scale.z=.78,u.position.y=h+.85,u.castShadow=!0,c.add(u)}let s=(a,o,l,c)=>{let h=new j;h.position.set(a,0,o),h.scale.setScalar(l),an.add(h);let p=0;for(let u=0;u<7;u++){let _=new I(new Re(.17-u*.008,.21-u*.01,.82,9),G(u%2?10121288:8871996));p+=c*u*.035,_.position.set(p,.4+u*.76,0),_.rotation.z=-c*u*.05,_.castShadow=!0,h.add(_)}let f=new j;f.position.set(p+c*.1,5.6,0),h.add(f);for(let u=0;u<9;u++){let _=u*.698,y=new j;y.rotation.y=_,f.add(y);for(let d=0;d<4;d++){let x=C(y,.62-d*.1,.05,.78,[4168266,5222485][u%2],0,.12-d*d*.12,.35+d*.66);x.rotation.x=.12+d*.24}}for(let u=0;u<4;u++){let _=new I(new Ye(.2,12,8),G(8034876));_.position.set(Math.cos(u*1.57)*.26,-.15,Math.sin(u*1.57)*.26),f.add(_)}};[[-4.5,2.6,.86,1],[4.6,-.4,.92,-1],[-4.6,-6.5,1,1],[4.6,-9.4,.95,-1],[-4.7,-14,1,1],[4.7,-17,1,-1]].forEach(a=>s(...a));for(let a=0;a<5;a++){let o=1-a*4.6;for(let l=0;l<15;l++){let c=-4.4+l*.63,h=5.9+(c/4.4)**2*.7,p=new I(new Et(.3,3),new Rn({color:l%2?16777215:14692154,side:2,roughness:.8}));p.rotation.z=-Math.PI/2,p.position.set(c,h-.12,o),an.add(p)}}for(let a of[-1,1]){for(let o=0;o<6;o++)C(an,1.9-o*.24,1.05,1.7-o*.18,o%2?12737082:11553840,a*(4+o*.09),.52+o*1.05,-22);C(an,2.1,.3,1.9,15326400,a*4,.15,-21.98),C(an,.5,.7,.5,16766011,a*4.5,6.6,-22)}let r=(a,o,l,c,h)=>{let p=new I(new Re(a,o,l,24),G(h));p.position.set(0,c,-34),an.add(p)};r(5,6,1.2,.6,15131350),r(3.2,1.2,1.8,3,16052714),r(.42,1.15,15,11,16315886),r(1.4,.7,.7,18.6,15131350);{let a=new I(new Lt(.95,2.4,14),G(16760878,{emissive:16752640,emissiveIntensity:.35,metalness:.3}));a.position.set(0,20.1,-34),an.add(a)}for(let[a,o,l,c,h]of[[-26,-74,24,24,7314104],[20,-80,30,30,6457771]]){let p=new I(new Lt(l,c,9),new nt({color:h,fog:!1}));p.position.set(a,c/2-3,o),an.add(p)}}var Pn=new j;le.add(Pn);{Fn(C(Pn,90,.2,90,6048322,0,-.1,-20)),Fn(C(Pn,5.4,.06,60,9071442,0,0,-16));for(let c=0;c<22;c++)Fn(C(Pn,5.2,.03,.12,7296322,0,.045,8-c*2));let n=["GULALI","LEMPAR BOLA","MARTABAK","KEMBANG API","ES CENDOL","BALON","SATE AYAM","BONEKA"],e=[15026253,15900716,2071951,9195480];for(let c of[-1,1])for(let h=0;h<4;h++){let p=h*2+(c>0?1:0),f=new j;f.position.set(c*4.9,0,2.6-h*4.6),f.rotation.y=-c*(Math.PI/2-.25),Pn.add(f);let u=e[p%4];for(let y of[-1.6,1.6])for(let d of[-1,1])C(f,.12,3,.12,16052714,y,1.5,d);C(f,3.4,1.05,.7,u,0,.52,.9),C(f,3.5,.1,.85,16774364,0,1.1,.9),C(f,3.4,2.6,.1,G(16767392,{emissive:16754752,emissiveIntensity:.55}),0,1.6,-1);for(let y=0;y<6;y++){let d=new I(new Ye(.2,14,10),G([16744368,16766011,4964607,8046415][(y+p)%4]));d.position.set(-1.3+y*.52,1.34,.9),d.castShadow=!0,f.add(d)}for(let y=0;y<8;y++){let d=new I(new Re(.05,2.5,1.3,3,1,!1,y*Math.PI/4,Math.PI/4),G(y%2?16777215:u,{side:2}));d.position.y=3.65,d.castShadow=!0,f.add(d)}let _=new I(new at(3,.65),Nf(n[p],"#2a1a3a","#ffd43b"));_.position.set(0,2.75,1.6),f.add(_)}let t=new $t(new Ye(.09,8,6),Ke(16768906),130);t.frustumCulled=!1,Pn.add(t);let i=new mt,s=0;for(let c=0;c<8;c++)for(let h=0;h<16;h++){let p=-4.5+h*.6;t.setMatrixAt(s++,i.makeTranslation(p,4.6+(p/4.5)**2*.9,3-c*3))}for(;s<130;)t.setMatrixAt(s++,i.makeScale(0,0,0));let r=Pn.w=new j;r.position.set(0,8.6,-20),Pn.add(r);let a=G(16052714);for(let c of[-.6,.6]){for(let h of[6.4,4.2]){let p=new I(new Ct(h,.1,8,56),a);p.position.z=c,r.add(p)}for(let h=0;h<6;h++){let p=C(r,.1,12.8,.1,a,0,0,c);p.rotation.z=h*Math.PI/6}}let o=new $t(new Ye(.15,8,6),Ke(16751312),48);o.frustumCulled=!1;for(let c=0;c<48;c++)o.setMatrixAt(c,i.makeTranslation(Math.cos(c*.1309)*6.4,Math.sin(c*.1309)*6.4,.78));r.add(o),r.c=[...Array(12)].map((c,h)=>{let p=new j;r.add(p),Ie(p,1.35,.8,1.2,[15026253,16766011,2071951,4952032][h%4],0,-1,0,.12),C(p,1.45,.12,1.3,16777215,0,-.05,0);for(let f of[-.55,.55])C(p,.07,.7,.07,16777215,f,-.4,0);return p.a=h*Math.PI/6,p});for(let c of[-1,1])for(let h of[-1.1,1.1]){let p=C(Pn,.35,9.6,.35,3895216,c*1.9,4.3,-20+h);p.rotation.z=c*.42}let l=new I(new at(6,1.1),Nf("PASAR MALAM","#c22f3a","#ffe27a",1200,220));l.position.set(0,6.7,-9.4),Pn.add(l);for(let c of[-1,1])C(Pn,.3,7,.3,12726074,c*3.1,3.5,-9.5)}var cv=n=>{Pn.w.rotation.z=n,Pn.w.c.forEach(e=>{e.position.set(Math.cos(e.a)*6.4,Math.sin(e.a)*6.4,0),e.rotation.z=-n})};Object.assign(ls,{pasar:[1711434,1.05,16764824,1.7,[4,13,10],1],beku:[1843256,1.05,12371711,1.6,[-6,14,10],1]});for(let[n,e]of[[ln,{6061987:16043940,5469590:15646096}],[Yt,{15916980:12575696,15126428:10933183}]])n.traverse(t=>{if(t.material&&t.material.color){let i=t.material.color.getHex();for(let s in e)i==+s&&t.material.color.setHex(e[s])}});{let n={set:an,mood:"day",glow:0},e={set:Pn,mood:"pasar",glow:1};for(let t of["jbuka","aturan","ayam","langit","turun"].filter(i=>jt[i]))Object.assign(jt[t],n);for(let t of["kado","kesal","lima","bangun","jelek","nyala"].filter(i=>jt[i]))Object.assign(jt[t],e);for(let t of["beku","merah","buka2","surat2","sendiri","peluk6","maaf5","klik"].filter(i=>jt[i]))Object.assign(jt[t],e,{mood:"beku"});for(let t of["kenal","donat"].filter(i=>jt[i])){Object.assign(jt[t],{set:xi,mood:"laut",glow:0});let i=jt[t].f;jt[t].f=(s,r)=>{i(s,r);for(let a of["nala","bimo"])ie[a].position.y+=.16;for(let a=0;a<Yp;a++)tu[a].position.y+=.16}}for(let t of["kado","kesal","lima","bangun","beku","merah","buka2","surat2","sendiri","peluk6","maaf5","klik","jelek","nyala"].filter(i=>jt[i])){let i=jt[t].f;jt[t].f=(s,r)=>{let a=["merah","buka2","surat2","sendiri","peluk6","maaf5","klik"].includes(t);cv(a?1:t=="beku"?1-.5*Math.exp(-s*1.1):Xt*.35),i(s,r)}}}Object.assign(ie,{dara:Ve({skin:13208930,shirt:15290212,pants:3108698,hair:1905168,streak:16766011,style:"bando",bow:16766011,lash:1,skirt:1,star:16766011,shoe:16777215}),gilang:Ve({skin:13208930,shirt:2850272,pants:2764090,hair:1905168,streak:16742958,style:"curtain",shoe:16742958,stripe:16777215}),tani:Ve({skin:11038538,shirt:6258501,pants:5916210,hair:2759702,style:"cepak",shoe:8016432}),bibi:Ve({skin:13671024,shirt:10178496,pants:8010284,hair:2758418,style:"bun",lash:1,skirt:1}),nenek:Ve({skin:13208930,shirt:3843744,pants:7028522,hair:15263982,style:"bun",skirt:1,lash:1}),paman:Ve({skin:12155988,shirt:15900716,pants:3359068,hair:1316383,style:"quiff"})});vi(ie.tani,2759702);Ks(ie.nenek,9067060);vi(ie.paman,1316383);{let n=new I(new Lt(.95,.5,28,1,!0),G(14728562,{side:2,flatShading:!0}));n.position.set(0,1.02,0),n.castShadow=!0,ie.tani.hd.add(n);for(let e=0;e<3;e++){let t=new I(new Ct(.3+e*.27,.014,6,30),G(11897410));t.rotation.x=Math.PI/2,t.position.set(0,1.12-e*.142,0),ie.tani.hd.add(t)}}var Dr=new j;ie.gilang.b.add(Dr);{for(let i of[-1,1]){let s=C(Dr,.09,.75,.03,15026253,i*.17,2.12,.33);s.rotation.z=i*.42}let n=new I(new Re(.21,.21,.07,24),G(16760878,{metalness:.4,roughness:.3}));n.rotation.x=Math.PI/2,n.position.set(0,1.72,.36),Dr.add(n);let e=new I(new Et(.1,20),Ke(16777215));e.scale.y=.7,e.position.set(0,1.72,.4),Dr.add(e);let t=new I(new Et(.045,16),Ke(1316383));t.position.set(0,1.72,.405),Dr.add(t)}var nu=new j;ie.dara.hd.add(nu);for(let n of[-1,1])for(let e of[-1,1])C(nu,.055,.2,.015,15332607,n*.14+e*.045,.6,.415).rotation.set(-.12,n*.33,e*.25);var hv=()=>{for(let n in ie){let e=ie[n];if(e.stn){e.stn=0;for(let[t,i]of e.stL)t.material=i,i===e.fm&&i.color.setHex(16777215)}}};var wf=()=>{let n=new j,e=new I(new Re(.13,.13,.34,16),G(16054527));n.add(e);let t=new I(new Re(.135,.135,.14,16),Ke(3782911));n.add(t);let i=new I(new Lt(.08,.2,12),G(2850272));return i.position.y=.27,n.add(i),le.add(n),n},fv=[wf(),wf(),wf()],uv=[...Array(6)].map(()=>{let n=new I(new Ye(.07,12,8),Ke(9428223));return le.add(n),n}),di=new j;le.add(di);{Ie(di,2.4,.16,1,11039039,0,1.45,0,.04);for(let n of[-1,1])C(di,.16,1.4,.8,8213040,n,.7,0);Ie(di,1.1,.08,.7,14925962,0,1.57,.05,.03);for(let n=0;n<4;n++){let e=new I(new Ye(.17,14,10),G(11551866,{roughness:.4}));e.position.set([-.85,-.68,.8,.35][n],1.68,[.1,.32,.15,.1][n]),e.scale.y=.85,e.castShadow=!0,di.add(e)}di.k=new j,di.add(di.k),C(di.k,.5,.24,.03,14673646,-.2,.05,0),C(di.k,.3,.1,.06,3811876,.2,.1,0)}var Nr=new j;le.add(Nr);{for(let e=0;e<3;e++)C(Nr,.07,1.7,.07,3811876,Math.sin(e*2.09)*.3,.8,Math.cos(e*2.09)*.3).rotation.set(Math.cos(e*2.09)*-.35,0,Math.sin(e*2.09)*.35);Ie(Nr,.8,.55,.5,2303534,0,1.85,0,.05);let n=new I(new Re(.2,.2,.3,20),G(9081768));n.rotation.x=Math.PI/2,n.position.set(0,1.85,-.35),Nr.add(n),C(Nr,.3,.2,.2,16052714,.2,2.2,0)}var Ac=new j,un=new j;le.add(un);var Ap=G(3813242,{roughness:.6}),$a=G(2761056,{roughness:.7});{let n=(c,h,p,f,u=1,_=1,y=1,d=Ap)=>{let x=new I(new Ye(c,30,20),d);return x.position.set(h,p,f),x.scale.set(u,_,y),x.castShadow=!0,un.add(x),x};n(2.2,0,2.3,0,1.05,1.12,.85),n(1.5,0,.7,0,1.75,.65,1.05);for(let c of[-1,1])n(.9,c*1.5,.5,.35,1,.7,1,$a),n(.65,c*2.3,.35,.1,1,.7,1,$a);for(let c=0;c<9;c++){let h=-1.25+c*.3125,p=new I(new Lt(.24,.95,8),$a);p.position.set(Math.sin(h)*2.05,2.45+Math.cos(h)*2.4,-.2),p.rotation.z=-h,p.castShadow=!0,un.add(p)}let e=Tt(256,256,c=>{let h=c.createRadialGradient(128,128,10,128,128,120);h.addColorStop(0,"#ffe27a"),h.addColorStop(1,"#ff8a2e"),c.fillStyle=h,c.beginPath(),c.arc(128,128,120,0,7),c.fill(),c.lineWidth=12,c.strokeStyle="#7a2a10",c.stroke(),c.fillStyle="#0c0a14",c.beginPath(),c.arc(128,128,58,0,7),c.fill(),c.fillStyle="#fff",c.beginPath(),c.arc(98,92,20,0,7),c.fill()}),t=G(16776168,{emissive:16773312,emissiveIntensity:.35,roughness:.3}),i=new nt({map:e,transparent:!0,toneMapped:!1});un.wh=t,un.e=[];let s=(c,h,p)=>{let f=c/2.3100000000000005,u=(h-2.3)/(2.2*1.12),_=.85*2.2*Math.sqrt(Math.max(.02,1-f*f-u*u)),y=new j;y.position.set(c,h,_-.12*p),y.rotation.set(-u*.5,f*.6,0),un.add(y);let d=new I(new Ye(p,22,16),t);d.scale.z=.7,y.add(d);let x=new j;y.add(x);let v=new I(new Et(p*.58,26),i);v.position.z=p*.72,x.add(v);let w=new I(new Ye(p*1.09,22,12,0,6.2832,0,1.5708),$a);w.scale.set(1,1,1);let M=new j;M.scale.z=.97,M.add(w),y.add(M);let E=new I(new Ct(p*1.05,p*.13,8,20,2.4),G(1511478));E.rotation.z=Math.PI+.37,E.position.z=p*.28,y.add(E),un.e.push({G:y,i_:x,l:w,r:p,bg:E})};s(-.78,2.95,.52),s(.78,2.95,.52),s(0,3.75,.4),[[-1.45,3.55,.27],[1.45,3.55,.27],[-.75,4.05,.24],[.75,4.05,.24],[-1.75,2.65,.25],[1.75,2.65,.25],[0,2.75,.2],[-1.6,1.85,.24],[1.6,1.85,.24],[-.42,4.42,.15],[.42,4.42,.15],[-1.2,2.2,.17],[1.2,2.2,.17],[-1.9,3.15,.14],[1.9,3.15,.14],[0,3.2,.12],[-1.95,2.1,.14],[1.95,2.1,.14]].forEach(c=>s(...c));let r=c=>Tt(512,300,h=>{if(h.lineCap=h.lineJoin="round",c=="tidur"){h.strokeStyle="#120c2a",h.lineWidth=20,h.beginPath(),h.arc(256,60,90,.5,2.64),h.stroke();return}if(h.fillStyle="#0c0618",h.strokeStyle="#120c2a",h.lineWidth=14,h.beginPath(),c=="sedih"){h.moveTo(120,200),h.quadraticCurveTo(256,60,392,200),h.quadraticCurveTo(256,150,120,200),h.fill(),h.stroke();return}let p=c=="buka"?270:170;h.moveTo(50,70),h.quadraticCurveTo(256,120,462,70),h.quadraticCurveTo(430,p,256,p),h.quadraticCurveTo(82,p,50,70),h.fill(),h.save(),h.clip(),h.fillStyle="#fff";for(let f=0;f<8;f++){let u=70+f*48;h.beginPath(),h.moveTo(u,60),h.lineTo(u+44,60),h.lineTo(u+22,128),h.fill()}c=="buka"&&(h.fillStyle="#e0566a",h.beginPath(),h.ellipse(256,262,90,36,0,0,7),h.fill()),h.restore(),h.stroke()});un.mt={buka:r("buka"),tutup:r("tutup"),sedih:r("sedih"),tidur:r("tidur")},un.m=new I(new at(2.3,1.35),new nt({transparent:!0,toneMapped:!1,map:un.mt.tutup})),un.m.position.set(0,1.62,1.98),un.add(un.m),un.A=[-1,1].map(c=>{let h=new j;h.position.set(c*2.05,2.2,.3),un.add(h);for(let p=0;p<6;p++){let f=new I(new Ye(.34-p*.025,14,10),Ap);f.position.set(c*(.15+p*.2),-.1-p*.16,.1+p*.16),f.castShadow=!0,h.add(f)}for(let p=0;p<4;p++){let f=new I(new _r(.075,.35,4,8),$a);f.position.set(c*(1.2+(p-1.5)*.13),-1.25,1.1),f.rotation.x=.4,f.castShadow=!0,h.add(f)}return h}),un.add(Ac);let a=new I(new Lt(1.15,1.9,24),G(15290212));a.position.set(.25,5.35,0),a.rotation.z=-.35,Ac.add(a);let o=new I(new Ct(1.1,.2,12,32),G(16777215));o.position.set(-.06,4.52,0),o.rotation.set(1.57,.35,0),Ac.add(o);let l=new I(new Ye(.3,16,12),G(16777215));l.position.set(.62,6.35,0),Ac.add(l)}var eS=["\u266A","\u266B","Z"].map(n=>Tt(200,200,e=>{e.font="900 150px Inter, sans-serif",e.textAlign="center",e.textBaseline="middle",e.lineWidth=22,e.lineJoin="round",e.strokeStyle="#1a1230",e.strokeText(n,100,104),e.fillStyle=n=="Z"?"#cfe4ff":"#ffe27a",e.fillText(n,100,104)})),dv=[...Array(9)].map(()=>{let n=new I(new at(.6,.6),new nt({transparent:!0,toneMapped:!1,fog:!1}));return n.renderOrder=6,le.add(n),n});var At=new j;le.add(At);{Fn(C(At,120,.2,120,7778638,0,-.12,-30)),Fn(C(At,4.6,.08,70,13081192,0,-0,-22));for(let r=0;r<34;r++){let a=Fn(Ie(At,.5+Je()*.5,.05,.4+Je()*.3,11765333,-1.9+Je()*3.8,.04,8-r*1.4,.02));a.rotation.y=Je()*3}for(let r of[-1,1])for(let a=0;a<4;a++)Fn(C(At,7,.5+a*.55,34,[9422682,8239694][a%2],r*(16+a*6),(.5+a*.55)/2-.1,-20)),Fn(C(At,.3,.62+a*.55,34,10121288,r*(12.6+a*6),(.62+a*.55)/2-.1,-20));let n=new $t(new Lt(.09,.7,5),G(12114e3),700);n.frustumCulled=!1;let e=new mt;for(let r=0;r<700;r++){let a=r%2?1:-1,o=(r>>1)%3;e.makeTranslation(a*(13.4+o*6+Je()*5),.75+o*.55,-5-Je()*30),n.setMatrixAt(r,e)}At.add(n);let t=(r,a,o,l,c)=>{let h=new j;h.position.set(r,0,a),h.rotation.y=o,At.add(h);for(let f of[-2,0,2])for(let u of[-1.4,1.4])C(h,.24,1.1,.24,7030057,f,.55,u);C(h,5,.2,3.8,9067060,0,1.15,.2);for(let f=0;f<9;f++)C(h,.52,2.3,3.1,f%2?l:l-657928,-2.08+f*.52,2.4,-.1);C(h,.95,1.8,.1,5913124,-.9,2.15,1.5);for(let f of[.9])C(h,1.2,1,.1,5913124,f,2.6,1.48),C(h,1,.8,.12,_i,f,2.6,1.49),C(h,.07,.8,.14,5913124,f,2.6,1.5);for(let f=0;f<3;f++)C(h,1.1,.16,.4,10251074,-.9,.25+f*.32,2.9-f*.36);for(let f=0;f<6;f++)C(h,6.2-f*.55,.34,4.9-f*.78,f%2?c:c-789e3,0,3.72+f*.3,0);for(let f of[-1,1]){let u=C(h,.14,1.5,.14,5913124,f*1.75,5.9,0);u.rotation.z=-f*.55}let p=new I(new Ye(.2,14,10),_i);p.position.set(2.2,3.1,2),h.add(p)};[[-6.2,3.2,1.25,13212258,10517062],[6.3,1.2,-1.25,12158290,9399358],[-6.6,-5.2,1.3,13805678,10122306],[6.7,-7.4,-1.3,12619610,10517062],[-7,-14,1.35,12158290,9399358],[7,-16,-1.35,13805678,10122306]].forEach(r=>t(...r));for(let r of[-1,1])for(let a=0;a<22;a++){let o=new I(new Re(.07,.07,1.1+a%3*.12,8),G(a%2?14205034:12888660));if(o.position.set(r*2.75,.55,7-a*1),o.castShadow=!0,At.add(o),a%6==0)for(let l of[.4,.85]){let c=new I(new Re(.045,.045,6,8),G(12097610));c.rotation.x=Math.PI/2,c.position.set(r*2.75,l,4-a),At.add(c)}}let i=(r,a,o)=>{let l=new j;l.position.set(r,0,a),l.scale.setScalar(o),At.add(l);let c=new I(new Re(.17,.25,2.4,10),G(10335322));c.position.y=1.2,c.castShadow=!0,l.add(c);for(let h=0;h<8;h++){let p=new j;p.position.y=2.35,p.rotation.y=h*.785,l.add(p);for(let f=0;f<3;f++){let u=C(p,.62-f*.13,.04,.8,[5221962,6734426][h%2],0,.42-f*f*.24+.1*f,.35+f*.66);u.rotation.x=-.45+f*.5}}for(let h=0;h<7;h++){let p=new I(new _r(.06,.24,4,8),G(16766011));p.position.set(.28+Math.cos(h)*.1,1.95-(h>>1)*.13,Math.sin(h*2)*.13),p.rotation.z=.5,l.add(p)}};[[-3.7,.4,1],[3.8,3.4,.95],[3.7,-3.4,1.05],[-3.8,-8.4,1.1],[3.9,-11.6,1.1]].forEach(r=>i(...r)),At.ob=[];for(let[r,a]of[[-2.45,2],[2.45,0],[-2.45,-4],[2.45,-6.5],[-2.45,-10]]){let o=new I(new Re(.06,.06,2.4,8),G(12097610));o.position.set(r,1.2,a),At.add(o);let l=new I(new Lt(.15,.45,10),Ke(16752688));l.position.set(r,2.62,a),At.add(l),At.ob.push(l)}let s=At.b=new j;s.position.set(0,0,-17),At.add(s);for(let r=0;r<9;r++){let a=r*.7,o=new I(new Re(.5,.95,7,10),G(r%2?7031347:5913898));o.position.set(Math.cos(a)*.9,3.4,Math.sin(a)*.7),o.rotation.set(Math.sin(a)*.12,0,-Math.cos(a)*.12),o.castShadow=!0,s.add(o)}for(let r=0;r<30;r++){let a=r*2.4,o=Math.sqrt(r)*.95,l=new I(new Pi(1.7+Je()*.7),G([4164166,3504702,4889168][r%3],{flatShading:!0}));l.position.set(Math.cos(a)*o,8.2+Je()*2.4-o*.22,Math.sin(a)*o*.7),l.castShadow=!0,s.add(l)}for(let r=0;r<26;r++){let a=-4.6+r*.37,o=2+Je()*2.6;C(s,.06,o,.06,7035450,a,7.2-o/2,1.2+Je()*2)}for(let[r,a,o,l,c]of[[-28,-84,26,26,7314104],[24,-90,34,34,6260392]]){let h=new I(new Lt(o,l,9),new nt({color:c,fog:!1}));h.position.set(r,l/2-3,a),At.add(h),(At.gn??=[]).push(h)}At.bl=new I(new Et(4.2,44),new nt({color:16774088,fog:!1,toneMapped:!1})),At.bl.position.set(9,30,-85),At.add(At.bl)}Object.assign(ls,{dsiang:[10345719,1.3,16773324,2.6,[6,15,10],0],night:[1581646,1.15,12110079,1.7,[-5,14,10],0],dfajar:[16762778,1.25,16768174,2.4,[-7,11,11],0]});function pv(){hv(),Up=1,[...fv,...uv,...dv,di,Nr,un].forEach(n=>n.visible=!1),nu.visible=!1,Dr.visible=!0,At.ob.forEach((n,e)=>{n.scale.set(1,1+Math.sin(Xt*13+e*2)*.2,1),n.position.y=2.62+Math.sin(Xt*13+e*2)*.03})}var mv={set:At,mood:"dsiang"},gv={set:At,mood:"night",glow:1},xv={set:At,mood:"dfajar",glow:1};Object.assign(jt,{});Object.assign(ie,{rara:Ve({skin:13208930,shirt:1684901,pants:7028640,hair:3808330,streak:16752412,style:"ekorkuda",bow:16752412,lash:1,skirt:1,star:16777215,shoe:16752412}),opa:Ve({skin:13208930,shirt:14254635,pants:4016732,hair:16053495,style:"curtain",shoe:7030057,stripe:16773320}),guru:Ve({skin:12155988,shirt:3890139,pants:2764090,hair:1839632,style:"quiff",shoe:1316383}),copet:Ve({skin:13671024,shirt:2764090,pants:4864602,hair:6958874,style:"mullet",stripe:15026253,shoe:1316383}),wati:Ve({skin:11038538,shirt:15909424,pants:11022954,hair:1316383,style:"kepangsamping",bow:16735370,lash:1,skirt:1})});vi(ie.opa,16053495);Ks(ie.opa,3811876);Ks(ie.guru,1316383);var jn=null;var _v=[...Array(10)].map(()=>{let n=new I(new Re(.035,.035,1,7),G(15257504));return n.castShadow=!0,le.add(n),n}),yv=0,tS=new U,nS=new U,iS=new U(0,1,0);var vv=[...Array(6)].map(()=>{let n=new j,e=new I(new Pi(.42),G(9278627,{flatShading:!0}));e.scale.y=.8,e.position.y=.32,e.castShadow=!0,n.add(e);let t=new I(new Ct(.11,.035,8,18),G(3817293));t.position.y=.72,n.add(t);let i=new I(new at(.56,.28),new nt({transparent:!0,toneMapped:!1,map:Tt(256,128,s=>{s.font="900 84px Inter,sans-serif",s.textAlign="center",s.textBaseline="middle",s.lineWidth=18,s.lineJoin="round",s.strokeStyle="#1a1c26",s.strokeText("10KG",128,66),s.fillStyle="#fff",s.fillText("10KG",128,66)})}));return i.position.set(0,.34,.42),n.add(i),le.add(n),n}),Ts=new j;le.add(Ts);{Ie(Ts,1.5,1.75,1.25,16054527,0,.95,0,.1),Ie(Ts,1.5,.85,1.25,15002872,0,2.28,0,.1),C(Ts,.09,.8,.1,9081768,-.55,1.15,.68),C(Ts,.09,.4,.1,9081768,-.55,2.25,.68),C(Ts,.26,2.72,1.29,15026253,.25,1.36,0);for(let n of[-1,1]){let e=new I(new Ct(.24,.08,10,20),G(15026253));e.position.set(.25+n*.24,2.92,0),e.rotation.z=n*.5,e.scale.y=.7,Ts.add(e)}}var to=new j;le.add(to);{Ie(to,.6,.45,.25,15290250,0,0,0,.08);let n=new I(new Ct(.22,.035,8,20,Math.PI),G(16766011));n.position.y=.2,to.add(n),C(to,.14,.12,.05,16766011,0,.05,.14)}var bn=new j;le.add(bn);{let n=Tt(512,512,u=>{u.fillStyle="#c9b9a6",u.fillRect(0,0,512,512);for(let _=0;_<8;_++)for(let y=0;y<8;y++){let d=(y*7+_*13)%5;u.fillStyle=["#e8dccb","#dccdb8","#e2d2c4","#d8c6b2","#ecdfd2"][d],u.beginPath(),u.roundRect(y*64+(_%2?-28:4)+0,_*64+4,56,56,14),u.fill(),_%2&&y==7&&(u.beginPath(),u.roundRect(484,_*64+4,56,56,14),u.fill())}});n.wrapS=n.wrapT=Ki,n.repeat.set(30,30);let e=new I(new at(120,120),new Rn({map:n,roughness:.9}));e.rotation.x=-Math.PI/2,e.position.z=-20,e.receiveShadow=!0,bn.add(e);let t=(u,_,y,d)=>{let x=new Vn;x.moveTo(-u/2,0),x.lineTo(u/2,0),x.lineTo(0,_),x.closePath();let v=new I(new ms(x,{depth:y,bevelEnabled:!1}),G(d));return v.castShadow=!0,v},i=(u,_)=>new nt({toneMapped:!1,color:14540253,map:Tt(512,110,y=>{y.fillStyle=_,y.fillRect(0,0,512,110),y.fillStyle="#fff8e4",y.font="900 66px Inter,sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText(u,256,58)})}),s=(u,_,y,d,x,v,w,M,E)=>{let m=new j;m.position.set(u,0,_),m.rotation.y=y,bn.add(m),C(m,x,d,3.4,v,0,d/2,-1.7);let g=t(x+.5,1.9,3.9,w);g.position.set(0,d,-3.65),m.add(g);let b=new I(new Et(.38,24),_i);b.position.set(0,d+.55,.27),m.add(b);let P=new I(new Ct(.4,.07,8,24),G(16777215));P.position.copy(b.position),m.add(P);for(let L=0;L<2;L++)for(let k of[-1,1]){let N=3.1+L*1.55;if(!(N>d-.6)){C(m,.98,1.12,.1,16777215,k*x*.25,N,.02),C(m,.8,.94,.12,_i,k*x*.25,N,.03),C(m,.06,.94,.14,16777215,k*x*.25,N,.04),Ie(m,1.05,.18,.26,11560250,k*x*.25,N-.62,.14);for(let F=0;F<4;F++){let V=new I(new Ye(.12,8,6),G([16735354,16766011,16777215,16748472][F]));V.position.set(k*x*.25-.36+F*.24,N-.48,.16),m.add(V)}}}C(m,1,1.9,.1,w,-x*.25,.95,.04),C(m,1.5,1.2,.12,_i,x*.2,1.2,.03);for(let L=0;L<7;L++){let k=C(m,x*.92/7,.07,1.05,L%2?16777215:E,-x*.46+(L+.5)*(x*.92)/7,2.12,.5);k.rotation.x=.35}let A=new I(new at(x*.8,.62),i(M,"#"+E.toString(16).padStart(6,"0")));A.position.set(0,2.5,.12),m.add(A)};[[-3.9,3.6,1,5,4.2,16767416,13194303,"BUBUR AYAM",14239791],[-3.9,-.9,1,6.2,4.2,12575696,4161386,"APOTEK",2789226],[-3.9,-5.4,1,5,4.2,16238288,11029098,"BAKSO",13187676],[-3.9,-9.9,1,6.2,4.2,13620981,4872864,"TOKO MAINAN",4151480],[3.9,3.6,-1,6.2,4.2,13625079,4157344,"ES TELER",2783424],[3.9,-.9,-1,5,4.2,16773304,13208106,"ROTI",14256666],[3.9,-5.4,-1,6.2,4.2,14929394,8014496,"SALON",9063104],[3.9,-9.9,-1,5,4.2,16765104,12081210,"SATE",12077098]].forEach(u=>s(u[0],u[1],u[2]*Math.PI/2,...u.slice(3))),[[-5,-17,.15,6,5,16769216,12079162,"KANTOR POS",14243887],[5,-17,-.15,6,5,13167320,3832426,"BANK",2789242]].forEach(u=>s(...u));let r=new j;r.position.set(0,0,-19),bn.add(r),C(r,3,9,3,15983304,0,4.5,0),C(r,3.4,.4,3.4,13194303,0,6.2,0),C(r,3.6,.45,3.6,13194303,0,9.1,0);let a=new I(new Lt(2.5,3.2,4),G(12075823));a.rotation.y=.785,a.position.y=10.9,r.add(a);let o=new I(new Et(1.1,40),new nt({toneMapped:!1,color:15658734,map:Tt(256,256,u=>{u.fillStyle="#fffdf2",u.beginPath(),u.arc(128,128,126,0,7),u.fill(),u.lineWidth=14,u.strokeStyle="#3a2a24",u.beginPath(),u.arc(128,128,119,0,7),u.stroke();for(let _=0;_<12;_++)u.save(),u.translate(128,128),u.rotate(_*.5236),u.fillStyle="#3a2a24",u.fillRect(-5,-104,10,20),u.restore();u.lineCap="round",u.lineWidth=13,u.beginPath(),u.moveTo(128,128),u.lineTo(80,92),u.moveTo(128,128),u.lineTo(158,50),u.stroke()})}));o.position.set(0,7.7,1.52),r.add(o),C(r,1.3,2.4,.1,8010282,0,1.2,1.52);let l=new j;l.position.set(0,0,-9.5),bn.add(l);let c=new I(new Re(2.2,2.3,.6,28),G(15260875));c.position.y=.3,c.receiveShadow=!0,l.add(c);let h=new I(new Re(1.95,1.95,.05,28),G(6276328,{roughness:.2}));h.position.y=.6,l.add(h);let p=new I(new Re(.25,.35,1.7,14),G(15260875));p.position.y=1.3,l.add(p);let f=new I(new Re(.95,.4,.3,22),G(15260875));f.position.y=2.1,l.add(f),bn.air=[...Array(28)].map((u,_)=>{let y=new I(new Ye(.07,8,6),Ke(13168895));return l.add(y),y});for(let[u,_]of[[-2.75,-7],[2.75,-7],[-3,1.4],[3,1.4]]){Ie(bn,.8,.6,.8,11560250,u,.3,_,.06);let y=new I(new Re(.08,.1,1.1,8),G(8016432));y.position.set(u,1,_),bn.add(y);let d=new I(new Pi(.7),G(6270554,{flatShading:!0}));d.position.set(u,1.9,_),d.castShadow=!0,bn.add(d)}bn.lam=[];for(let u=0;u<4;u++)for(let _=0;_<9;_++){let y=new I(new Ye(.13,10,8),Ke([16766011,16744368,7332095,16752704][_%4]));y.position.set(-4+_,5.3-Math.sin(_/8*3.14)*.9,1-u*4),bn.add(y),bn.lam.push(y)}}var Gi=new j;le.add(Gi);{let e=new $t(new Ye(1,18,12),G(16777215,{roughness:1,emissive:12573951,emissiveIntensity:.25}),420);e.frustumCulled=!1,e.receiveShadow=!0;let t=new mt,i=new kn;for(let a=0;a<420;a++){let o=1.1+Je()*1.5,l=(Je()-.5)*44,c=6-Je()*46;t.compose(new U(l,-o*.62+(Math.abs(l)>7?Je()*1.6:0),c),i,new U(o*1.35,o*.62,o*1.1)),e.setMatrixAt(a,t)}Gi.add(e),Gi.b=[];let s=(a,o,l,c,h=1)=>{let p=new j;p.position.set(a,o,l),p.scale.setScalar(h);let f=new I(new Ye(.6,20,16),G(c,{roughness:.35}));f.scale.y=1.15,f.castShadow=!0,p.add(f);let u=new I(new Re(.02,.02,1.6,5),G(16777215));u.position.y=-1.4,p.add(u),Gi.add(p),p.y0=o,Gi.b.push(p)};[[-3.4,4.6,-3,16735354],[3.6,5,-3.6,16766011],[-5,5.6,-7,6279423],[5.4,5.8,-8,11569919],[1.4,6.6,-9,16752442],[-1.8,6.4,-10,8052874]].forEach(a=>s(...a));let r=(a,o,l,c,h,p)=>{let f=new j;f.position.set(a,o,l),f.scale.setScalar(c),Gi.add(f),f.y0=o,Gi.b.push(f),C(f,3,2.4,2.6,h,0,1.2,0);let u=new I(new Lt(2.5,1.7,4),G(p));u.rotation.y=.785,u.position.y=3.2,u.castShadow=!0,f.add(u),C(f,.8,1.4,.1,p,-.6,.7,1.32),C(f,.9,.8,.1,_i,.75,1.4,1.32);for(let _=0;_<7;_++){let y=_*.9,d=new I(new Ye(1,14,10),G(16777215,{emissive:12573951,emissiveIntensity:.25}));d.position.set(Math.cos(y)*1.7,-.3,Math.sin(y)*1.4),d.scale.y=.6,f.add(d)}};r(-5.6,.6,-6,1,16767416,13194303),r(5.8,1,-7,1,12575696,4161386),r(-3.6,2.2,-14,1.1,16238288,11029098),r(4,2.8,-15,1.1,13620981,4872864),r(0,3.4,-20,1.4,16773304,13208106)}var oo=new j;le.add(oo);oo.c=[...Array(16)].map((n,e)=>{let t=new j;for(let i=0;i<5;i++){let s=new I(new Ye(.9+(e+i)%3*.3,14,10),G(16777215,{roughness:1,emissive:10139880,emissiveIntensity:.25}));s.position.set((i-2)*1,Math.sin(i*2+e)*.3,0),s.scale.y=.7,t.add(s)}return oo.add(t),t});Object.assign(ls,{alunS:[10149109,1.25,16773844,2.6,[6,15,10],0],awanS:[9425151,1.35,16774880,2.3,[5,14,9],0]});function Mv(){jn=null,yv=0,[..._v,...vv,Ts,to].forEach(n=>n.visible=!1);for(let n in ie)ie[n].hd.scale.set(1,1,1);ie.copet.rotation.z=0,bn.air.forEach((n,e)=>{let t=(Xt*.8+e/28)%1,i=e*2.4;n.position.set(Math.cos(i)*t*1.5,2.3+Math.sin(t*3.14)*.8-t*1.6,Math.sin(i)*t*1.5)}),Gi.b.forEach((n,e)=>{n.position.y=n.y0+Math.sin(Xt*.9+e*1.7)*.18,n.rotation.z=Math.sin(Xt*.7+e)*.05}),oo.c.forEach((n,e)=>{n.position.set((e%2?1:-1)*(2.6+e*37%5*.9),((e*2.3-Xt*9)%36+36)%36-12,-4-e*53%7)})}var bv={set:bn,mood:"alunS"},Sv={set:bn,mood:"night",glow:1},Tv={set:Gi,mood:"awanS"};Object.assign(jt,{});Object.assign(ie,{naya:Ve({skin:12155988,shirt:16761902,pants:3104688,hair:4858904,style:"bob",lash:1,shoe:15026253,star:16777215}),mbah:Ve({skin:13208930,shirt:8011674,pants:3814208,hair:15790324,style:"botak",stripe:16766011,shoe:5913124}),raksa:Ve({skin:10134440,shirt:8226701,pants:6976634,hair:5937738,style:"bowl",shoe:5858154})});vi(ie.mbah,15790324);var Lc=new j;{let n=ie.raksa,e=(t,i,s,r,a,o=6266956)=>{let l=new I(new Pi(a),G(o,{flatShading:!0}));l.position.set(i,s,r),l.scale.y=.5,l.castShadow=!0,t.add(l)};for(let t=0;t<9;t++)e(n.b,-.55+t*.14,2.5,(t%3-1)*.2,.14+t%2*.05),e(n.LA,-.2+t%3*.2,.33,(t%4-1.5)*.15,.14),e(n.RA,-.2+t%3*.2,.33,(t%4-1.5)*.15,.14);for(let[t,i]of[[-.4,2.1],[.35,1.5],[.45,2.2],[-.3,1.4]])C(n.b,.02,.3,.02,4015433,t,i,.32).rotation.z=t*2;for(let t=0;t<5;t++)C(n.b,.05,.35+t%2*.2,.04,5212736,-.5+t*.25,2.25,.33);for(let t of[-.14,.14]){let i=new I(new Et(.1,28),Ke(16769658));i.position.set(t,.44,.425),i.rotation.y=t*1.6,Lc.add(i);let s=new I(new Et(.036,20),Ke(2757640));s.position.set(t,.44,.435),s.rotation.y=t*1.6,Lc.add(s)}n.hd.add(Lc)}var $p=Ke(16757575),Ep=Ke(16743004),wv=Ke(16764784),ws=(n,e,t,i,s=1,r=$p)=>{let a=new j;a.position.set(e,t,i),a.scale.setScalar(s);let o=new I(new Ye(.3,18,14),r);o.scale.y=1.1,a.add(o);for(let l of[-1,1]){let c=new I(new Re(.13,.13,.07,14),G(5909018));c.position.y=l*.32,a.add(c)}return n.add(a),a},jp=[...Array(12)].map((n,e)=>ws(le,0,0,0,1,Ke([16757575,16747100,16767082][e%3]))),Af=[0,1,2].map(n=>jp[n].children[0].material),Ur=new j;le.add(Ur);{let n=new I(new Re(.1,.1,.42,14).rotateX(Math.PI/2),G(15026253));Ur.add(n);let e=new I(new Re(.17,.11,.18,16).rotateX(Math.PI/2),G(2764090));e.position.z=.28,Ur.add(e);let t=new I(new Et(.15,20),Ke(16774864));t.position.z=.375,Ur.add(t),Ur.on=t}var Qp=new I(new Re(1,.06,1,28,1,!0).translate(0,.5,0).rotateX(Math.PI/2),new nt({color:16773296,transparent:!0,opacity:.3,side:2,depthWrite:!1,blending:wr,toneMapped:!1}));le.add(Qp);var no=new j;le.add(no);{let n=new I(new Ye(1,32,24),Ke(16772784));no.add(n);for(let[t,i,s]of[[-.35,.4,.2],[.4,.1,.26],[-.1,-.4,.18],[.25,.6,.12],[-.55,-.1,.12]]){let r=new I(new Et(s,20),Ke(15913596)),a=Math.sqrt(1-t*t-i*i)*1.01;r.position.set(t*1.01,i*1.01,a),r.lookAt(t*3,i*3,a*3),no.add(r)}let e=new I(new Re(.35,.42,.25,20),G(13208106));e.position.y=1.02,no.add(e)}var Fc=new j;le.add(Fc);{let n=[15026253,16766011,3856032,4952032,16748472,16752442];for(let e=0;e<7;e++)for(let t=0;t<6;t++){let i=Ie(Fc,.98,.98,.12,n[(e*2+t*3)%6],(e-3)*.98,t*.98+.5,0,.05);if((e+t)%3==0){let s=new I(new Et(.22,18),Ke(16775396));s.position.set((e-3)*.98,t*.98+.5,.066),Fc.add(s)}}}var Av=[15026253,16766011,4952032,16748472].map(n=>{let e=new j;le.add(e),Ie(e,.75,.8,.06,n,0,-.5,0,.03);for(let t of[-1,1])Ie(e,.3,.34,.06,n,t*.45,-.27,0,.03).rotation.z=t*.35,C(e,.06,.18,.08,13208138,t*.25,-.03,.03);return e}),Nn=new j;le.add(Nn);{Ie(Nn,.8,.7,1,16777215,0,.75,0,.18),Ie(Nn,.5,.65,.5,16777215,0,1.35,.38,.15);let n=new I(new Lt(.13,.3,4),G(16752684));n.rotation.x=Math.PI/2,n.position.set(0,1.38,.75),Nn.add(n);for(let s=0;s<3;s++)Ie(Nn,.1,.2,.16,15026253,0,1.72+(s==1?.05:0),.25+s*.14,.04);for(let s of[-1,1]){let r=new I(new Et(.06,16),Ke(1315356));r.position.set(s*.15,1.46,.635),Nn.add(r),C(Nn,.07,.4,.07,16752684,s*.2,.2,.05),C(Nn,.2,.05,.28,16752684,s*.2,.03,.12);let a=Ie(Nn,.12,.45,.65,15264496,s*.45,.8,-.02,.06);a.rotation.x=.2}Ie(Nn,.4,.5,.2,15264496,0,1.05,-.55,.08).rotation.x=-.5;let e=new I(new Ct(.3,.04,8,24),G(2764090));e.rotation.x=1.57,e.position.set(0,1.56,.38),Nn.add(e);let t=new I(new Re(.12,.1,.12,16).rotateX(1.57),G(4147814));t.position.set(0,1.58,.68),Nn.add(t);let i=new I(new Et(.1,16),Ke(16774864));i.position.set(0,1.58,.745),Nn.add(i)}var on=new j;le.add(on);{let n=Tt(512,512,a=>{a.fillStyle="#6f9f58",a.fillRect(0,0,512,512);for(let o=0;o<900;o++)a.fillStyle=["#7bad62","#648f50","#86b86c"][o%3],a.fillRect(o*97%512,o*53%512,10,5)});n.wrapS=n.wrapT=Ki,n.repeat.set(20,20);let e=new I(new at(140,140),new Rn({map:n,roughness:1}));e.rotation.x=-Math.PI/2,e.position.z=-30,e.receiveShadow=!0,on.add(e);for(let a=0;a<34;a++)for(let o=0;o<4;o++){let l=Ie(on,1.05,.14,.8,[12166796,11114112,13088156,11575434][(a*3+o*5)%4],-1.75+o*1.15+a%2*.25,.02,8-a*.92,.06);l.castShadow=!1}let t=new I(new Ye(20,40,20,0,6.283,0,1.57),G(6263120,{flatShading:!0}));t.scale.y=.22,t.position.set(0,-.4,-36),t.receiveShadow=!0,on.add(t);for(let[a,o,l]of[[-26,-60,1.2],[24,-66,1.4],[0,-80,1.7]]){let c=new I(new Lt(16*l,18*l,7),G(6127503,{flatShading:!0}));c.position.set(a,8*l-3,o),on.add(c)}let i=(a,o,l,c,h,p=1)=>{let f=new j;f.position.set(a,0,o),f.rotation.y=l,f.scale.setScalar(p),on.add(f);for(let y of[-1.4,1.4])for(let d of[-.2,-2.8])C(f,.25,1.1,.25,5913124,y,.55,d);Ie(f,3.6,.25,3.8,9068348,0,1.1,-1.4,.05),Ie(f,3.1,2.3,2.9,c,0,2.35,-1.6,.06);for(let y=0;y<6;y++)C(f,.05,2.3,.04,7030057,-1.4+y*.56,2.35,-.13);let u=new Vn;u.moveTo(-2.3,0),u.quadraticCurveTo(-1,.6,0,3),u.quadraticCurveTo(1,.6,2.3,0),u.closePath();let _=new I(new ms(u,{depth:4,bevelEnabled:!1}),G(h));_.position.set(0,3.4,-3.6),_.castShadow=!0,f.add(_);for(let y=0;y<4;y++)C(f,4.4-y*1,.07,.05,16773320,0,3.55+y*.42,.42).scale.x=[1,.8,.62,.4][y];C(f,.8,1.5,.1,7027236,-.8,1.95,-.1);for(let[y,d]of[[.65,2.5]])C(f,1.15,1.15,.1,16773320,y,d,-.12),C(f,.95,.95,.12,_i,y,d,-.1),C(f,.06,.95,.14,16773320,y,d,-.09),C(f,.95,.06,.14,16773320,y,d,-.09);for(let y=0;y<3;y++)C(f,1,.12,.35,9068348,-.8,.9-y*.33,.55+y*.35);ws(f,-1.7,3,.35,.9),ws(f,1.75,3,.35,.9,Ep)};[[-4.3,2.6,1,15247484,9058874],[-4.4,-2.2,1,8370352,3821434],[-4.3,-7,1,15257482,8010330],[-4.6,-12,1,13208232,3828314],[4.3,2.6,-1,9089240,6961786],[4.4,-2.2,-1,15777912,4155978],[4.3,-7,-1,14191224,3820138],[4.6,-12,-1,11061384,9062954]].forEach(a=>i(a[0],a[1],a[2]*Math.PI/2,a[3],a[4])),on.gt=[];for(let a=0;a<4;a++)for(let o=0;o<7;o++){let l=ws(on,-3+o,5-Math.sin(o/6*3.14)*.8,1.5-a*4.2,.62,o%2?$p:Ep);on.gt.push(l)}for(let[a,o]of[[-2.5,-.2],[2.5,-4.8],[-2.5,-9.4]])C(on,.14,2.7,.14,5913124,a,1.35,o),C(on,.6,.1,.1,5913124,a-Math.sign(a)*.25,2.65,o),ws(on,a-Math.sign(a)*.5,2.25,o,.85);let s=new j;s.position.set(3.4,0,-19),on.add(s);for(let a of[-1,1])for(let o of[-1,1])C(s,.3,8,.3,7030057,a*1.1,4,o*1.1);for(let a=0;a<4;a++)C(s,2.5,.16,.16,9068348,0,1.4+a*1.9,1.1).rotation.z=a%2?.35:-.35;Ie(s,3.4,.3,3.4,9068348,0,8,0,.06);let r=new I(new Lt(2.6,1.9,4),G(9058874));r.rotation.y=.785,r.position.y=12,s.add(r);for(let a of[-1,1])for(let o of[-1,1])C(s,.2,3,.2,7030057,a*1.3,9.6,o*1.3);ws(s,0,9.6,0,3)}var Gt=new j;le.add(Gt);{for(let r=0;r<9;r++)Ie(Gt,.86,.2,7,[10120002,9068348,11040588][r%3],-3.5+r*.88,-.1,.8,.03);for(let r=0;r<13;r++)C(Gt,.13,1,.13,7030057,-3.7+r*.62,.5,-2.5);Ie(Gt,8,.16,.26,8213040,0,1.05,-2.5,.05);for(let r of[-1,1]){C(Gt,.3,7,.3,7030057,r*3,3.5,-2.3);for(let a=0;a<9;a++)C(Gt,.13,1,.13,7030057,r*3.75,.5,-2+a*.62);Ie(Gt,.26,.16,6.6,8213040,r*3.75,1.05,.8,.05)}Ie(Gt,7.4,.3,.5,8007728,0,6.6,-2.3,.06),Gt.big=new j,Gt.add(Gt.big),Gt.big.position.set(1.85,0,-1.2),Ie(Gt.big,1.5,.5,1.5,5913124,0,.25,0,.06);let n=ws(Gt.big,0,1.75,0,3.4,Gt.bm=Ke(16757575)),e=150,t=Gt.kt=new $t(new cn(.5,.5,.2),wv,e),i=new mt;for(let r=0;r<e;r++)i.makeTranslation((Je()-.5)*60,-9-Je()*3,-12-Je()*45),t.setMatrixAt(r,i);t.frustumCulled=!1,Gt.add(t);let s=new I(new at(200,120),G(2109498));s.rotation.x=-Math.PI/2,s.position.set(0,-13,-50),Gt.add(s);for(let r=0;r<34;r++){let a=new I(new Lt(2.4,2.6,4),G([3817322,5911632,3100501][r%3]));a.rotation.y=.785,a.position.set((Je()-.5)*56,-7.6-Je(),-14-Je()*36),Gt.add(a),C(Gt,3,2.6,3,4867680,a.position.x,a.position.y-2.4,a.position.z)}}var kt=new j;le.add(kt);{C(kt,14,.2,12,10120002,0,-.1,0),C(kt,5.2,9,.2,8366280,-4.1,4.5,-3.5),C(kt,5.2,9,.2,8366280,4.1,4.5,-3.5),C(kt,3.1,2,.2,8366280,0,1,-3.5),C(kt,3.1,3.7,.2,8366280,0,7.2,-3.5);for(let[e,t,i,s]of[[3.4,.2,0,2],[3.4,.2,0,5.3],[.2,3.4,-1.6,3.65],[.2,3.4,1.6,3.65],[.1,3.3,0,3.65],[3.2,.1,0,3.65]])C(kt,e,t,.32,16773336,i,s,-3.45);for(let e of[-1,1])C(kt,.2,9,12,8366280,e*5,4.5,0);for(let e of[-1,1]){let t=Ie(kt,.8,3.9,.15,15034477,e*2.1,3.6,-3.2,.05)}kt.rj=new j,kt.add(kt.rj),Ie(kt.rj,2.6,.6,4.2,8213040,0,.4,0,.06),Ie(kt.rj,2.4,.35,4,16775404,0,.85,0,.1),Ie(kt.rj,2.55,.3,2.6,4952032,0,1.05,.75,.1);for(let e=0;e<3;e++)Ie(kt.rj,2.57,.31,.3,16766011,0,1.055,0+e*.8,.08);Ie(kt.rj,1.5,.35,.8,16777215,0,1.12,-1.45,.14),Ie(kt.rj,2.7,1.7,.2,7030057,0,1.2,-2.1,.06),kt.l=[[-2.6,1.6,-2.2,1.5],[2.6,1.6,-2.2,1.5],[-3.6,3.4,-1.5,1],[3.6,3.2,-1.5,1],[-2.9,5.4,-2,.9],[2.9,5.2,-2,.9]].map(e=>ws(kt,...e));for(let e of[-1,1])Ie(kt,1,1.1,1,9068348,e*2.6,.55,-2.2,.06)}var sS=new tt(3814468);function Ev(){Gt.big.visible=!0,on.gt.forEach((n,e)=>n.visible=!0),[...jp,...Av,Ur,Qp,no,Fc,Nn].forEach(n=>n.visible=!1),Lc.visible=!1,ie.raksa.rotation.z=0,ie.raksa.rotation.x=0,ie.mbah.rotation.z=0,Gt.bm.color.setHex(16757575),kt.rj.visible=!0,on.gt.forEach((n,e)=>n.rotation.z=Math.sin(Xt*1.6+e)*.12),Af[0].color.setHex(16757575),Af[1].color.setHex(16747100),Af[2].color.setHex(16767082),kt.l.forEach((n,e)=>n.rotation.z=Math.sin(Xt+e)*.05),eu[1].intensity=0}var Cv={set:on,mood:"alunS"},Rv={set:on,mood:"night",glow:1},Pv={set:Gt,mood:"night",glow:1};Object.assign(jt,{});Object.assign(ie,{tari:Ve({skin:13208930,shirt:16744298,pants:2792847,hair:2364440,streak:16748496,style:"odango",bow:16766011,lash:1,skirt:1,star:16777215,shoe:16777215}),mang:Ve({skin:12155988,shirt:16052714,pants:3820138,hair:1839632,style:"side",stripe:3843669,shoe:5913124}),polis:Ve({skin:11038538,shirt:7035450,pants:4865320,hair:1316383,style:"cepak",shoe:1316383}),bayu:Ve({skin:14723194,shirt:16758062,pants:4157392,hair:5910298,style:"curly",stripe:15026253,shoe:16777215}),mamah:Ve({skin:14723194,shirt:9068480,pants:15231626,hair:3809044,style:"bun",lash:1,skirt:1,shoe:16748472})});vi(ie.mang,1839632);vi(ie.polis,1316383);{let n=ie.bayu.hd;for(let e of[-1,1]){let t=new I(new Et(.07,20),new nt({color:16744319,transparent:!0,opacity:.55,toneMapped:!1}));t.position.set(e*.235,.27,.345),t.rotation.y=e*.62,n.add(t)}}var lo={},go=(n,e,t)=>{let i=new j;ie[n].hd.add(i),t(i),i.visible=!1,(lo[e]??=[]).push(i)};var e0=n=>{let e=new I(new Re(.4,.36,.2,24,1,!0),G(16766011,{side:2,metalness:.3,roughness:.35}));e.position.y=1.06,n.add(e);for(let t=0;t<8;t++){let i=t*.785,s=new I(new Lt(.1,.26,4),G(16766011));s.position.set(Math.cos(i)*.39,1.26,Math.sin(i)*.39),n.add(s);let r=new I(new Ye(.045,10,8),Ke([16735370,6279423][t%2]));r.position.set(Math.cos(i)*.4,1.07,Math.sin(i)*.4),n.add(r)}},t0=(n,e)=>t=>{let i=new I(new Re(.85,.9,.07,30),G(n));i.position.y=.98,t.add(i);let s=new I(new Re(.42,.48,.35,26),G(n));s.position.y=1.15,t.add(s);for(let r=0;r<6;r++){let a=new I(new Ye(.11,10,8),G([16735354,16777215,16766011][r%3]));a.position.set(-.3+r*.12,1.06,.48-Math.abs(r-2.5)*.03),t.add(a)}},iu=n=>e=>{let t=new I(new Lt(.34,.8,22),G(n));t.position.y=1.35,e.add(t);let i=new I(new Ye(.11,12,10),G(16777215));i.position.y=1.76,e.add(i)};go("mang","teh",t0(16752584));go("k0","teh",iu(8052928));go("k5","teh",e0);go("tari","teh",iu(16766011));go("polis","putri",e0);{let n=new j;ie.polis.b.add(n);let e=new I(new Re(.66,1.35,1.3,16,1,!0),G(16748488,{side:2}));e.position.y=.95,n.add(e),Ie(n,1.28,.8,.68,16756952,0,2.05,0,.04);for(let a=0;a<5;a++){let o=new I(new Ye(.07,10,8),Ke(16777215));o.position.set(-.4+a*.2,2.1-Math.abs(a-2)*-.05,.37),n.add(o)}n.visible=!1,lo.putri.push(n);let t=new j;ie.polis.hd.add(t);let i=new I(new Re(.56,.47,.24,26),G(4865320));i.position.y=1,t.add(i);let s=new I(new Re(.5,.5,.05,26,1,!1,-1.1,2.2),G(1316383));s.position.set(0,.88,.14),t.add(s);let r=new I(new Et(.1,18),Ke(16766011));r.position.set(0,1,.53),t.add(r),lo.topi=[t]}var Zs=new j;le.add(Zs);{let n=new I(new Re(.38,.2,.3,26),G(16777215));Zs.add(n);let e=new I(new Ct(.37,.03,8,28),G(2850272));e.rotation.x=1.57,e.position.y=.14,Zs.add(e);let t=new I(new Et(.35,24),G(14260810));t.rotation.x=-1.57,t.position.y=.13,Zs.add(t);for(let i=0;i<4;i++){let s=new I(new Ye(.11,12,10),G(9067068));s.position.set([-.15,.13,.02,-.03][i],.18,[.05,.08,-.14,.19][i]),Zs.add(s)}}var co=new j;le.add(co);{let n=G(16777215,{side:2}),e=G(16752442,{side:2});for(let i=0;i<9;i++)for(let s of[-1,1]){let r=new I(new Ye(1,10,8),i>5?e:n),a=.34*Math.sin((i+1.5)/10.5*3.14);r.scale.set(a,.16,.03),r.position.set(s*a*.7,i*.2,0),r.rotation.z=s*.6,co.add(r)}let t=new I(new Re(.025,.04,2.7,8),G(15785136));t.position.y=.6,co.add(t)}var vt=new j;le.add(vt);{let n=Tt(1024,1024,f=>{f.fillStyle="#8cc977",f.fillRect(0,0,1024,1024),f.fillStyle="#7dbb69";for(let u=0;u<8;u++)for(let _=0;_<8;_++)(u+_)%2&&f.fillRect(u*128,_*128,128,128);f.fillStyle="#6a7080",f.fillRect(420,0,184,1024),f.fillRect(0,300,1024,120),f.strokeStyle="#fff",f.lineWidth=10,f.setLineDash([46,36]),f.beginPath(),f.moveTo(512,0),f.lineTo(512,1024),f.moveTo(0,360),f.lineTo(1024,360),f.stroke()}),e=Tt(512,512,f=>{for(let u=0;u<8;u++)f.fillStyle=u%2?"#a8d4ea":"#b8def0",f.fillRect(u*64,0,64,512);f.fillStyle="#fff3c0";for(let u=0;u<10;u++){let _=u*157%512,y=u*211%512;f.beginPath();for(let d=0;d<10;d++){let x=d*.628-1.57,v=d%2?9:22;f.lineTo(_+Math.cos(x)*v,y+Math.sin(x)*v)}f.fill()}});e.wrapS=e.wrapT=Ki,e.repeat.set(4,3);let t=new I(new at(90,70),G(13210463));t.rotation.x=-Math.PI/2,t.position.set(0,-.06,-5),t.receiveShadow=!0,vt.add(t);let i=new I(new at(22,30),new Rn({map:n,roughness:1}));i.rotation.x=-Math.PI/2,i.position.set(0,0,-4),i.receiveShadow=!0,vt.add(i);let s=new I(new at(90,60),new Rn({map:e,roughness:1}));s.position.set(0,30,-28),vt.add(s),C(vt,90,2.4,.6,16777215,0,1.2,-27.8),C(vt,10.4,22,.5,16777215,-7.5,11,-27.8),vt.gl=new I(new at(8.8,20.4),Ke(16773304)),vt.gl.position.set(-7.5,10.2,-27.5),vt.add(vt.gl),vt.pt=new j,vt.pt.position.set(-11.9,0,-27.4),vt.add(vt.pt),Ie(vt.pt,8.8,20.4,.5,15241818,4.4,10.2,0,.1);for(let f of[5.2,14.8])Ie(vt.pt,6.2,7.4,.3,14253896,4.4,f,.2,.1);let r=new I(new Ye(.55,20,16),G(16766011,{metalness:.5,roughness:.3}));r.position.set(7.8,9.6,.7),vt.pt.add(r),C(vt,10,10,.4,16777215,8.5,17,-27.8),vt.jd=new I(new at(9,9),Ke(12577535)),vt.jd.position.set(8.5,17,-27.55),vt.add(vt.jd),C(vt,.4,9,.3,16777215,8.5,17,-27.4),C(vt,9,.4,.3,16777215,8.5,17,-27.4);for(let f of[-1,1])Ie(vt,2.4,12,.6,16748410,8.5+f*5.4,16.6,-27.2,.25);Ie(vt,11,3,14,9068348,15,1.6,-19,.2),Ie(vt,10.6,1.8,13.6,7311328,15,3.8,-19,.6);let a=(f,u)=>new Rn({roughness:.8,map:Tt(256,256,y=>{y.fillStyle="#fdf0d5",y.fillRect(0,0,256,256),y.lineWidth=26,y.strokeStyle=u,y.strokeRect(13,13,230,230),y.fillStyle=u,y.font="900 170px Inter,sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText(f,128,138)})});[["A","#e5484d",-6.6,1.5,-9,.2],["B","#2b7de0",-9.4,1.5,-11,-.2],["C","#2aa65a",-7.9,4.5,-10,.35],["D","#e08a1a",7.2,1.5,-11,-.25],["E","#8a4ac0",9.9,1.5,-9.6,.15]].forEach(f=>{let u=new I(new Ka(3,3,3,3,.2),a(f[0],f[1]));u.position.set(f[2],f[3],f[4]),u.rotation.y=f[5],u.castShadow=u.receiveShadow=!0,vt.add(u)});let o=new j;o.position.set(11.5,5.2,-15),o.rotation.y=-.45,vt.add(o);let l=G(11565642,{roughness:1}),c=G(15255962,{roughness:1}),h=(f,u,_,y,d=l,x=1,v=1,w=1)=>{let M=new I(new Ye(f,26,18),d);M.position.set(u,_,y),M.scale.set(x,v,w),M.castShadow=!0,o.add(M)};h(2.2,0,2,0,l,1,1.1,.9),h(1.5,0,2,1,c,1,1.1,.7),h(1.8,0,5.6,0);for(let f of[-1,1])h(.65,f*1.3,7,0),h(.38,f*1.3,7,.4,c),h(.8,f*2.2,2.9,.5,l,.8,1.4,.8),h(.95,f*1.3,.4,1.6,l,1,1,1.3),h(.16,f*.6,5.9,1.65,G(1315356));h(.75,0,5.2,1.4,c),h(.22,0,5.4,2.1,G(3810328));for(let[f,u,_,y]of[[-4.4,6.2,1.2,15026253],[4.8,7,-.9,2858464]]){let d=new j;d.position.set(f,.3,u),d.rotation.y=_,vt.add(d);let x=new I(new Re(.3,.3,5,6).rotateZ(Math.PI/2),G(y));x.castShadow=!0,d.add(x);let v=new I(new Lt(.3,.8,6).rotateZ(-Math.PI/2),G(15782048));v.position.x=2.9,d.add(v)}let p=(f,u,_,y,d,x,v,w)=>{let M=new j;M.position.set(u,0,_),M.rotation.y=y,f.add(M),Ie(M,d,x,2.8,v,0,x/2,-1.4,.12);let E=new Vn;E.moveTo(-d/2-.3,0),E.lineTo(d/2+.3,0),E.lineTo(0,1.7),E.closePath();let m=new I(new ms(E,{depth:3.2,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2}),G(w));m.position.set(0,x,-3),m.castShadow=!0,M.add(m),Ie(M,.9,1.7,.12,w,-d*.22,.85,.02,.04);for(let[g,b]of[[d*.24,1.3],[-d*.24,x-.85],[d*.24,x-.85]])b>x-.5||b<2.2&&g<0||(C(M,.95,.95,.1,16777215,g,b,.01),C(M,.75,.75,.12,_i,g,b,.02),C(M,.06,.75,.14,16777215,g,b,.03),C(M,.75,.06,.14,16777215,g,b,.03));return M};vt.rk=p,[[-3.7,3.4,1,3.4,3.6,16747130,4943824],[-3.7,-.4,1,3.4,4.6,16767082,15034477],[-3.7,-4.2,1,3.4,3.6,8378040,16752442],[3.7,3.4,-1,3.4,4.6,9091327,15034477],[3.7,-.4,-1,3.4,3.6,16756944,6965952],[3.7,-4.2,-1,3.4,4.6,13150448,3843722]].forEach(f=>p(vt,f[0],f[1],f[2]*Math.PI/2,...f.slice(3)))}var Wc=new j;le.add(Wc);vt.rk(Wc,0,1.4,0,3.4,3.6,8378040,15034477);var As=new j;le.add(As);{let n=new I(new Re(1.15,1.15,.12,32),G(16777215));n.position.y=1.15,n.castShadow=!0,As.add(n);let e=new I(new Re(.12,.3,1.1,14),G(16756944));e.position.y=.55,As.add(e);for(let s=0;s<4;s++){let r=s*1.57+.78,a=new I(new Re(.15,.1,.18,16),G([16748472,9091327,16767082,8378040][s]));a.position.set(Math.cos(r)*.78,1.3,Math.sin(r)*.78),As.add(a)}let t=new I(new Ye(.34,20,16),G(16748472));t.position.y=1.5,t.scale.y=.85,As.add(t);let i=new I(new Re(.05,.07,.4,10),G(16748472));i.position.set(.4,1.55,0),i.rotation.z=-.9,As.add(i)}Object.assign(ls,{kmrS:[15983300,1.35,16773332,2.3,[6,16,12],0]});var Iv={set:vt,mood:"kmrS"},Lv=n=>{vt.pt.rotation.y=-1.25*n};function Dv(){[Zs,co,Wc,As].forEach(n=>n.visible=!1);for(let n in lo)lo[n].forEach(e=>e.visible=n=="topi");Lv(0),ie.bayu.rotation.z=0}Object.assign(jt,{});var bs=(n,e)=>n?parseInt(String(n).replace("#",""),16):e,Uf={alun_siang:{...bv},alun_malam:{...Sv},desa_siang:{...mv},desa_fajar:{...xv},desa_malam:{...gv},kota_siang:{...eo},kota_senja:{...eo,mood:"senja"},kota_pesta:{...eo,mood:"fest",glow:1},kota_badai:{...eo,mood:"kacau",glow:1},kelas:{...nv,dz:-1},kamar:{...sv},gang:{...By},arena:{...Yy},kapal:{...iv},bukit_siang:{...Cv},bukit_malam:{...Rv},atap:{...Pv},kamar_raksasa:{...Iv},awan:{...Tv},lorong:{...Ey,mood:"hall"},lapangan:{set:as,mood:"gold",glow:1}},Ff={kecil:.72,normal:.94,besar:1.5,raksasa:3.6},Ft=Math.sin,Dc={diam:()=>[{},"norm"],bicara:(n,e)=>[{la:-.9+Ft(n*4+e)*.35,ra:-.7+Ft(n*5.1+e)*.3},"norm"],lambai:n=>[{ra:-2.6+Ft(n*12)*.35},"happy"],tunjuk:n=>[{ra:-1.6+Ft(n*6)*.06,raz:.25},"brave"],sorak:(n,e)=>[{ra:-2.6+Ft(n*12+e)*.3,la:-2.5+Ft(n*11+e)*.3},"happy",{y:Qa(e)}],lompat:(n,e)=>[{ra:-2,la:-2},"happy",{y:Math.abs(Ft(n*5+e))*.55}],jalan:(n,e,t)=>{let i=Math.min(1,n/1.5);return[i<1?{walk:9,amp:.55,ry:t*1.3}:{},"norm",{x:-t*3.2*(1-i)}]},lari:(n,e,t)=>[{walk:14,amp:1,ry:1.35},"shock",{x:-2.1+(n*2.3+e*1.1)%4.6}],lari_tempat:(n,e)=>[{walk:14,amp:1},"shock"],joget:(n,e)=>[{ra:-1.6+Ft(n*8+e)*.8,la:-1.6-Ft(n*8+e)*.8,hz:Ft(n*8)*.2,lean:Ft(n*4)*.1},"happy",{y:Math.abs(Ft(n*8+e))*.12,x:Ft(n*4+e)*.16}],tertawa:(n,e)=>[{la:-1.2,ra:-1.2,laz:-.5,raz:-.5,hx:-.15,hz:Ft(n*15+e)*.12,lean:.12*Ft(n*12)},"happy"],membeku:n=>[{beku:1,ra:-1.3},"blank"],takut:(n,e)=>[{la:-1.95,ra:-1.95,laz:-.5,raz:-.5,hz:Ft(n*34+e)*.05},"shock",{x:Ft(n*40+e)*.015}],sedih:()=>[{hx:.32,lean:.1},"sad"],marah:n=>[{la:-.5,ra:-.5,laz:.55,raz:.55,hx:.05,hz:Ft(n*18)*.03},"brave"],pikir:n=>[{ra:-2.1,raz:-.55,hz:.12,hx:-.05},"norm"],geleng:n=>[{hy:Ft(n*9)*.55},"sad"],angguk:n=>[{hx:.15+Ft(n*8)*.2},"happy"],peluk:()=>[{la:-1.5,ra:-1.5,laz:-.35,raz:-.35},"happy"],angkat:n=>[{la:-2.8,ra:-2.8},"brave"],bawa:()=>[{la:-1.35,ra:-1.35,laz:-.4,raz:-.4},"norm"],duduk:()=>[{sit:1,la:-.5,ra:-.5},"norm",{yS:-.8}],tidur:n=>[{sit:1,hx:.35,hz:.25+Ft(n*1.5)*.06},"mejam_",{yS:-.8}],jatuh:n=>[{la:-2.4,ra:-2.4,jatuh:is(n*2.2)},"shock",{y:.32*is(n*2.2)}],terbang:(n,e)=>[{la:-1.4,ra:-1.4,laz:.9,raz:.9},"happy",{y:.9+Ft(n*2.4+e)*.25}]},Of={bakso:()=>(Ir(Zs,0,1.72,1.02,1.15),"bawa"),kue:()=>Ir(Or,0,0,1.5,.85),peti:()=>Ir(Un,0,0,1.4,.9),meja_teh:()=>Ir(As,0,0,1.1,.72),rumah_mainan:()=>Ir(Wc,0,0,-1.2,.8),bulu_ayam:()=>Ir(co,.75,1.5+Ft(Xt*9)*.1,1,.55)},Ec=(n,e,t,i)=>Vp((s,r)=>s>e?[0,-9,0,0]:i(s,r),t),Bf={kilau:(n,e)=>Ec(n,44,16769658,(t,i)=>{let s=(n*.6+i[3])%1;return[e+(i[0]-.5)*4.2,.4+i[1]*3.4+s*.5,-.9+i[2]*.3,.95*Ft(s*3.14)]}),hati:(n,e)=>Ec(n,40,16748472,(t,i)=>{let s=(n*.5+i[3])%1;return[e+(i[0]-.5)*4,.8+s*3.4,-.6+i[1]*.4,1.5*(1-s)]}),asap:(n,e)=>Ec(n,60,15263984,(t,i)=>{let s=i[0]*6.28,r=Math.min(1,n*1.2);return[e+Math.cos(s)*r*2.1*i[1],.4+i[2]*2.4*r,.9+Ft(s)*r*.6,Math.max(0,5*(1-n*.9)*(.4+i[3]))]}),salju:(n,e)=>Ec(n,150,16777215,(t,i)=>{let s=(n*.25+i[3])%1;return[e+(i[0]-.5)*6+Ft(n+t)*.2,6-s*6.4,-2+i[1]*3.5,.55]}),guncang:n=>{In.shake=Math.max(In.shake,.16*Math.exp(-n*2.4))},kilat:n=>{In.flash=Math.max(In.flash,.85*Math.exp(-n*7))},abu:n=>{In.grey=is(n*3)},angka1:n=>{jn=["1",n]},angka2:n=>{jn=["2",n]},angka3:n=>{jn=["3",n]},tanya:n=>{jn=["?",n]},seru:n=>{jn=["!",n]}},kf={kumis:n=>vi(n,n.wr),kacamata:n=>{for(let e of[-.14,.14]){let t=new I(new Ct(.105,.016,8,24),G(2236962));t.position.set(e,.44,.4),n.hd.add(t)}C(n.hd,.08,.02,.02,2236962,0,.46,.42)},mahkota:n=>zr(n.hd,16103470,1.02),jubah:n=>Vr(n,9183023),topi_polisi:n=>{let e=n.hd,t=new I(new Re(.56,.47,.24,26),G(2898524));t.position.y=1,e.add(t);let i=new I(new Re(.5,.5,.05,26,1,!1,-1.1,2.2),G(1316383));i.position.set(0,.88,.14),e.add(i);let s=new I(new Et(.1,18),Ke(16766011));s.position.set(0,1,.53),e.add(s)},topi_pesta:n=>iu(8052928)(n.hd),topi_lebar:n=>t0(16752584)(n.hd),pipi_merah:n=>{for(let e of[-1,1]){let t=new I(new Et(.07,20),new nt({color:16744319,transparent:!0,opacity:.55,toneMapped:!1}));t.position.set(e*.235,.27,.345),t.rotation.y=e*.62,n.hd.add(t)}}},Ef=[];function Nv(n){let e={skin:bs(n.kulit,13208930),shirt:bs(n.baju,6000593),pants:bs(n.celana,3752026),hair:bs(n.warnaRambut,2364440),streak:bs(n.warnaRambut2)||void 0,shoe:bs(n.sepatu,16777215),style:n.rambut||"side",bow:bs(n.pita,16766011),lash:n.bulu?1:0,skirt:n.rok?1:0,stripe:bs(n.garis)||void 0},t=Ve(e);return t.wr=e.hair,(n.aksesori||[]).forEach(i=>kf[i]&&kf[i](t)),t}var Uv=n=>{le.remove(n),n.traverse(e=>{e.geometry&&e.geometry!==Ip&&e.geometry!==Lp&&e.geometry.dispose()})},Cp={1:[[0,0]],2:[[-.86,0],[.86,0]],3:[[-1.45,-.2],[0,.35],[1.45,-.2]],4:[[-1.5,-1.1],[-.62,.3],[.72,.3],[1.55,-1.1]],5:[[-1.75,-1.3],[-1,.2],[0,-1],[1,.2],[1.75,-1.3]]},Fv=(n,e,t)=>{if(!e)return .25;let i=r=>r.toLowerCase().replace(/[^a-z0-9]/g,""),s=n.words.find(r=>i(r[0])==i(e));return s?Math.max(0,s[1]-t):.25};function Ov(n,e){let t=n.adegan||{},i=Uf[t.tempat]||Uf.alun_siang,s=i.dz||0,r=(t.tokoh||[]).filter(F=>ie[F.id]),a=r.filter(F=>F.ukuran=="raksasa"),o=r.filter(F=>F.ukuran!="raksasa").slice(0,5),l=Cp[Math.max(1,o.length)]||Cp[5],c=o.length,h=a.length>0,p=o.findIndex(F=>F.id==t.fokus),f=t.fokus&&a.some(F=>F.id==t.fokus)||!c&&h,u=[4.5,4.5,6.3,7.8,8.8,9.6][c],_=p>=0?l[p][0]:0,y=p>=0?l[p][1]:0,d=(o.length==1||p>=0)&&Ff[o[Math.max(0,p)].ukuran]||.94,x=2.2*d+.05,v=p>=0?4.5:u,w={dekat:[[.25,x+.12,v*.86],[0,x+.16,v*.74],x,x+.06],sedang:[[-.35,x,u*1.08],[.1,x+.08,u*.96],x-.18,x-.1],lebar:[[-.6,x+.5,u*1.45],[.3,x+.8,u*1.32],x-.1,x+.1],masuk:[[0,x+.25,u*1.35],[0,x+.12,v*.76],x-.1,x+.04],mundur:[[0,x+.12,v*.78],[0,x+.55,u*1.4],x,x],bawah:[[.5,.55,u*1.05],[0,.7,u*.95],x+.1,x+.25],atas:[[-.3,x+3.2,u*.95],[.2,x+2.7,u*.9],x-.5,x-.4],putar:[[-u*.5,x+.3,u*.95],[u*.5,x+.3,u*.95],x-.1,x-.1]}[t.kamera]||null,M,E,m=w||[[-.35,x,u*1.08],[.1,x+.08,u*.96],x-.18,x-.1],g=["dekat"].includes(t.kamera)?_:0,b=["dekat","masuk"].includes(t.kamera)?_:0,P=t.kamera=="mundur"?_:g;M=[[m[0][0]+P,m[0][1],m[0][2]+s+(P?y:0)],[m[1][0]+b,m[1][1],m[1][2]+s+(b?y:0)]],E=[[P,m[2],s],[b,m[3],s]],h&&(f?(M=[[.3,5.6,3+s],[0,6,1.8+s]],E=[[0,5.9,-6+s],[0,6.1,-6+s]]):(M=[[-.5,2.1,8.6+s],[.2,2.9,9+s]],E=[[0,2.7,s],[0,4.5,-4+s]]));let A=(t.efek||[]).filter(F=>Bf[F]),L=Fv(n,t.kataEfek,e),k=Math.min(8,t.warga||0),N=(F,V,X,z,J,K)=>{let Y=Ff[K||F.ukuran]||.94,ce=Dc[F.aksi]||Dc.diam;t.benda=="bakso"&&z==0&&!F.aksiTetap&&["diam","bicara",void 0].includes(F.aksi)&&(ce=Dc.bawa);let _e=V<0?-1:1,[Ue,$,ye]=ce(J,z,_e,Y),Ae=ye||{},Ge={depan:0,kiri:-1.2,kanan:1.2,belakang:yy}[F.hadap]??Ue.ry??-V*.3,Se=Ue.jatuh,Be={...Ue,s:Y,y:(Ae.y||0)+(Ae.yS||0)*Y+(F.y||0)};delete Be.ry,delete Be.jatuh;let Rt=V+(Ae.x||0),We=X+(Ae.z||0)+s,ot=F.ekspresi&&F.ekspresi!="otomatis"?F.ekspresi:$;if(Be.beku)delete Be.beku,rv(J,.1,F.id,Rt,We,Ge,ot,Be);else{let gt=Ys(F.id,Rt,We,Ge,ot,Be);Se&&(gt.rotation.x=-1.5*Se)}};return{...i,cam:M,look:E,f(F,V){o.forEach((X,z)=>N(X,l[z][0],l[z][1],z,F)),a.forEach((X,z)=>{let J=X.aksi=="diam"||!X.aksi;N({...X,aksi:X.aksi},a.length>1?z?3:-3:0,-6.6,z,F,"raksasa"),ie[X.id].position.y-=J||X.aksi!="duduk"&&X.aksi!="tidur"?1.9:0});for(let X=0;X<k;X++){let z=X%2?1:-1,J=X>>1;N({id:"k"+X,aksi:t.aksiWarga||"diam",ukuran:"normal"},z*(1.9+J%2*.75),-2-J*1.25,X,F)}t.benda&&Of[t.benda]&&Of[t.benda](F),F>=L&&A.forEach(X=>Bf[X](F-L,_))}}}var Gf=1,n0=!1;window.kualitas=(n,e)=>{Gf=n,n0=!!e,rs.setSize(Math.round(sn*n),Math.round(Sn*n),!1),Qn.width=Math.round(sn*n),Qn.height=Math.round(Sn*n),e&&Ln.shadow.mapSize.x>1024&&(Ln.shadow.mapSize.set(1024,1024),Ln.shadow.map?.dispose(),Ln.shadow.map=null)};var Cc="t_",Bv=n=>({...n,tokoh:(n.tokoh||[]).map(e=>({...e,id:Cc+e.id})),segs:n.segs.map(e=>({...e,voice:!e.voice||e.voice=="narator"||e.voice=="n"?"n":Cc+e.voice,adegan:{...e.adegan,fokus:e.adegan?.fokus?Cc+e.adegan.fokus:"",tokoh:(e.adegan?.tokoh||[]).map(t=>({...t,id:Cc+t.id}))}}))});window.muat=n=>{n=Bv(n),Ef.forEach(t=>{Uv(ie[t]),delete ie[t],delete If[t]}),Ef=[];for(let t of n.tokoh||[])ie[t.id]||(ie[t.id]=Nv(t),If[t.id]=t.id,Ef.push(t.id));Mn={part:1,et:"",...n};let e=0;return Mn.segs.forEach((t,i)=>{t.shot="a"+i,jt[t.shot]=Ov(t,e),e=t.cut}),Fr=-1,Ic=-1,Mn.segs.length};window.katalog={tempat:Object.keys(Uf),aksi:Object.keys(Dc),efek:Object.keys(Bf),benda:Object.keys(Of),aksesori:Object.keys(kf),ukuran:Object.keys(Ff)};window.potret=n=>{let e=[rs.domElement.width,rs.domElement.height];muat({total:2,tokoh:[n],judul:[],segs:[{voice:"n",start:0,end:2,cut:2,words:[],adegan:{tempat:"awan",kamera:"sedang",tokoh:[{id:n.id,aksi:"lambai"}]}}]}),frame(1);let t=document.createElement("canvas");t.width=240,t.height=320;let i=Qn.width/1080;return t.getContext("2d").drawImage(Qn,140*i,330*i,800*i,1066*i,0,0,240,320),t.toDataURL("image/jpeg",.85)};var vn=-1,Mn;window.init=async n=>{Mn=n};var ho=new mt,i0=new kn,Rp=new li,nn=new U,Oc=new U;window.frame=n=>{let e=Mn.segs.findIndex(y=>n<y.cut);e<0&&(e=Mn.segs.length-1);let t=Mn.segs[e],i=e?Mn.segs[e-1].cut:0,s=t.cut-i,r=n-i,a=r/s,o=jt[t.shot];if(vn=-1,Pc=t.voice=="n"?null:t,e!==Fr||n<Ic||n-Ic>.05){Fr=-2;for(let y in ie)ie[y].sid=-9;Fr=e;for(let y=i;y<n-.001;y+=1/30)Tp(y),In.flash=In.shake=0,o.f(y-i,(y-i)/s);for(let y in ie)ie[y].visible=!1}Ic=n,Xt=n;for(let y in ie)ie[y].visible=!1,ie[y].fm.opacity=1;[Vi,ln,Br,yi,pi,dn,as,mi,Zn,Yt,fn,xi,an,Pn,At,bn,Gi,oo,on,Gt,kt,vt].forEach(y=>y.visible=y===o.set),Tp(n),qp.visible=!1,Yt.pp.visible=!0,eu[0].color.setHex(16722474),fo.visible=!!o.bench,Hi.visible=!!o.desk,os.visible=!!o.hole,Gr.visible=!!o.hammer,Yn.s.visible=!0,o.page&&(uo.material.map=zf[o.page]);let l=ls[o.mood];if(le.background=new tt(l[0]),le.fog=o.set===Br||o.set===pi||o.set===as?null:new oa(l[0],o.set===yi?14:24,o.set===yi?42:75),Cf.intensity=l[1],Ln.color.setHex(l[2]),Ln.intensity=l[3],Rf.visible=["night","fest"].includes(o.mood),At.bl.visible=o.mood=="night",At.gn.forEach((y,d)=>y.material.color.setHex(o.mood=="night"?2503786:o.mood=="dfajar"?13668234:[7314104,6260392][d])),_i.emissiveIntensity=o.mood=="night"||o.mood=="fest"?1.6:0,o.lamp?(Rc.position.set(...o.lamp),Rc.intensity=o.lamp[3]):Rc.intensity=0,In.flash=0,In.shake=0,o.f(r,a),o.clock!=null){let y=o.clock+(o.mood=="night"?r:o.hammer?Math.min(.4,r*.15):r/60);py.set(y),xy.set(y)}let c=is(a)*.55+a*.45,h=Sp(o.cam[0],o.cam[1],c),p=Sp(o.look[0],o.look[1],c);o.follow&&(h[2]-=r*3.4,p[2]-=r*3.4),Ln.position.set(l[4][0],l[4][1],l[4][2]+(o.follow?-r*3.4:0)),Ln.target.position.set(0,0,o.follow?-r*3.4:0);let f=o.shake||0;if(vn>0&&(f=.35*Math.exp(-vn*2.5)),o.follow&&(f=.03),f+=In.shake,h[0]+=Math.sin(n*47)*f,h[1]+=Math.cos(n*39)*f,h[0]+=Math.sin(n*1.1)*.035,h[1]+=Math.sin(n*1.5+1)*.025,gi.position.set(...h),gi.lookAt(...p),Qy(),io.visible=so.visible=kc.visible=!(vn>0),Js.visible=vn>0,vn>0){for(let y=0;y<Gc;y++){let d=zi[y*7%zi.length],x=Pf[y];nn.set(d[0]*(1-vn*.35*x[0]),d[1]+vn*(x[1]*5)-vn*vn*1.6*x[3],d[2]*.7+vn*2*x[2]),Rp.set(vn*9*x[0],vn*7*x[1],x[2]*6),Oc.setScalar(1+x[3]*1.2),ho.compose(nn,i0.setFromEuler(Rp),Oc),Js.setMatrixAt(y,ho)}Js.instanceMatrix.needsUpdate=!0,Cf.intensity=.8+vn*1.6}rs.render(le,gi),xe.setTransform(1,0,0,1,0,0),xe.filter="none",xe.globalAlpha=1,xe.drawImage(rs.domElement,0,0,Qn.width,Qn.height),xe.setTransform(Gf,0,0,Gf,0,0),o.glow&&!n0&&(xe.save(),xe.globalCompositeOperation="screen",xe.globalAlpha=.4,xe.filter="blur(22px) brightness(.85)",xe.drawImage(Qn,0,0,sn,Sn),xe.restore()),In.grey>0&&(xe.save(),xe.globalCompositeOperation="saturation",xe.globalAlpha=In.grey,xe.fillStyle="#888",xe.fillRect(0,0,sn,Sn),xe.restore(),xe.fillStyle=`rgba(120,150,200,${In.grey*.16})`,xe.fillRect(0,0,sn,Sn));let u=xe.createRadialGradient(sn/2,Sn*.45,Sn*.32,sn/2,Sn*.5,Sn*.68);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,o.mood=="day"||o.mood=="dawn"?"rgba(20,10,40,.3)":"rgba(0,0,10,.62)"),xe.fillStyle=u,xe.fillRect(0,0,sn,Sn);let _=vn>0?Math.exp(-vn*3)*.95:0;if(r<.12&&e&&(t.adegan?.efek||[]).includes("kilat")&&(_=.7*(1-r/.12)),_=Math.max(_,In.flash),_>0&&(xe.fillStyle=`rgba(255,250,235,${_})`,xe.fillRect(0,0,sn,Sn)),n<t.end+.25){let y=[],d=[];for(let v of t.words)d.length&&[...d,v].map(w=>w[0]).join(" ").length>19&&(y.push(d),d=[]),d.push(v),(d.length>=3||/[.,!?]$/.test(v[0])||d.map(w=>w[0]).join(" ").length>16)&&(y.push(d),d=[]);d.length&&y.push(d);let x=t.words.filter(v=>n>=v[1]-.03).pop();if(x&&n<t.end+.2){let v=Math.min(1,(n-x[1]+.03)/.09),w=.86+.14*is(v),M=x[0].replace(/[.,]+$/,"");xe.save(),xe.translate(sn/2,1330),xe.scale(w,w),xe.textAlign="center",xe.textBaseline="middle",xe.lineJoin="round",xe.font="900 92px Inter",xe.lineWidth=20,xe.strokeStyle="#0b0a10",xe.shadowColor="rgba(0,0,0,.55)",xe.shadowBlur=14,xe.shadowOffsetY=6,xe.strokeText(M,0,0),xe.shadowColor="transparent",xe.fillStyle="#fff",xe.fillText(M,0,0),xe.restore()}}if(jn&&jn[1]>=0){let y=jn[1],d=1+.7*Math.exp(-y*9)*Math.cos(y*18);xe.save(),xe.translate(sn*.82,n<3?620:360),xe.rotate(.1+Math.sin(n*5)*.05),xe.scale(d,d),xe.textAlign="center",xe.textBaseline="middle",xe.lineJoin="round",xe.font="900 250px Inter",xe.lineWidth=52,xe.strokeStyle="#1a1230",xe.strokeText(jn[0],0,0),xe.fillStyle=["#fff","#ffe14d","#ff9f3a","#ff5c5c"][+jn[0]]||"#fff",xe.fillText(jn[0],0,0),xe.restore()}if(n<3){let y=is(n/.25+.35)*(1-is((n-2.55)/.4)),d=.9+.1*is(n/.3+.3);xe.save(),xe.globalAlpha=y,xe.translate(sn/2,300),xe.scale(d,d),xe.rotate(-.025),xe.textAlign="center",xe.textBaseline="middle",xe.lineJoin="round",(Mn.judul||[]).forEach((x,v)=>{let w=Mn.judul.length,M=170;xe.font=`900 ${M}px Inter`,M=Math.min(M,M*930/Math.max(1,xe.measureText(x).width)),xe.font=`900 ${M}px Inter`;let E=(v-(w-1)/2)*165;xe.lineWidth=34,xe.strokeStyle="#14121c",xe.strokeText(x,0,E),xe.fillStyle=v%2?"#ffd43b":"#fff",xe.fillText(x,0,E)}),xe.restore()}if(e==Mn.segs.length-1&&n>t.end+.25){let y=is((n-t.end-.25)/.4);xe.globalAlpha=y,xe.textAlign="center",xe.font=Mn.part==1?"900 120px Inter":"900 190px Inter",xe.lineWidth=24,xe.lineJoin="round",xe.strokeStyle="#120c1e",xe.strokeText(Mn.et,sn/2,Mn.part==1?1375:330),xe.fillStyle="#ffd43b",xe.fillText(Mn.et,sn/2,Mn.part==1?1375:330),xe.textAlign="left",xe.globalAlpha=1}return t.shot};window.shot=n=>(frame(n),Qn.toDataURL("image/jpeg",.93));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
